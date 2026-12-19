const { Appointment, STATUS_OPTIONS } = require('../models/Appointment');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { getRazorpayConfig, razorpayRequest, hasValidSignature } = require('../utils/razorpay');
const { isCourse, findPublishedProgram, findNextGroupSession, getUpcomingGroupSessions, availableSeatKeys, sessionTimeLabel } = require('../utils/courseSessions');

const PUBLIC_FIELDS = [
  'clientName', 'clientEmail', 'clientPhone', 'serviceType', 'meetingMode',
  'date', 'timeSlot', 'duration', 'notes',
];
const clinicDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
});

function appointmentError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function isAppointmentDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

async function claimSlot(date, timeSlot, excludeId) {
  await Appointment.init();
  const filter = { date, timeSlot, groupSession: { $exists: false }, status: { $ne: 'Cancelled' } };
  if (excludeId) filter._id = { $ne: excludeId };
  if (await Appointment.exists(filter)) throw slotConflict(date, timeSlot);
  return date + '|' + timeSlot;
}

function slotConflict(date, timeSlot) {
  return appointmentError(`The ${timeSlot} slot on ${date} is already reserved. Please pick another time.`, 409);
}

async function saveAppointment(appointment, seatKeys) {
  if (seatKeys) {
    for (const seatKey of seatKeys) {
      appointment.activeSlotKey = seatKey;
      try {
        return await saveAppointment(appointment);
      } catch (error) {
        if (!error.keyPattern?.activeSlotKey) throw error;
      }
    }
    throw appointmentError('This group session is full. Check the next available date.', 409);
  }
  try {
    await appointment.save();
  } catch (error) {
    if (error.code === 11000 && error.keyPattern?.activeSlotKey && !appointment.groupSession) {
      throw slotConflict(appointment.date, appointment.timeSlot);
    }
    if (error.name === 'VersionError') {
      throw appointmentError('This appointment was updated. Reload the booking and try again.', 409);
    }
    throw error;
  }
  const result = appointment.toObject();
  delete result.activeSlotKey;
  delete result.checkoutAttempt;
  return result;
}

/**
 * GET /api/appointments
 * Supports optional query filters: status, serviceType, date, search.
 */
const listAppointments = asyncHandler(async (req, res) => {
  const { status, serviceType, date, search } = req.query;
  const query = {};

  if (status && status !== 'All') {
    query.status = status;
  }
  if (serviceType && serviceType !== 'All') {
    query.serviceType = serviceType;
  }
  if (date) {
    query.date = date;
  }
  if (search && search.trim()) {
    const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    query.$or = [{ clientName: regex }, { clientEmail: regex }, { notes: regex }];
  }

  const appointments = await Appointment.find(query).sort({ date: 1, timeSlot: 1, createdAt: -1 });
  return sendSuccess(res, 200, 'Appointments fetched successfully', appointments);
});

/**
 * GET /api/appointments/booked-slots?date=YYYY-MM-DD
 * Returns active time slots already booked for a given date.
 */
const getBookedSlots = asyncHandler(async (req, res) => {
  const { date, excludeId } = req.query;

  if (!isAppointmentDate(date)) {
    const error = new Error('A valid date query parameter (YYYY-MM-DD) is required');
    error.statusCode = 400;
    throw error;
  }

  const filter = {
    date,
    groupSession: { $exists: false },
    status: { $ne: 'Cancelled' },
  };
  if (excludeId) {
    filter._id = { $ne: excludeId };
  }

  const existing = await Appointment.find(filter).select('timeSlot');
  const slots = [...new Set(existing.map((item) => item.timeSlot))];

  return sendSuccess(res, 200, 'Booked slots fetched successfully', slots);
});

const getNextCourseSession = asyncHandler(async (req, res) => {
  const { programId } = req.query;
  if (typeof programId !== 'string' || !programId) throw appointmentError('A program ID is required.', 400);
  const program = await findPublishedProgram(programId);
  if (!isCourse(program) || !program.groupSessions?.length) {
    return sendSuccess(res, 200, 'Group sessions unavailable', { session: null });
  }
  const upcoming = getUpcomingGroupSessions(program.groupSessions);
  const next = await findNextGroupSession(program, upcoming);
  const session = next && { id: next.id, date: next.date, timeSlot: next.timeSlot, remaining: next.remaining };
  const full = !session && upcoming.length > 0;
  return sendSuccess(res, 200, 'Group session availability loaded', { session, full });
});

/**
 * POST /api/appointments
 * Create a new consultation appointment after checking slot availability.
 */
const createAppointment = asyncHandler(async (req, res) => {
  const input = Object.fromEntries(PUBLIC_FIELDS.map((key) => [key, req.body[key]]));
  const { programId, groupSessionId } = req.body;
  if ((programId !== undefined && typeof programId !== 'string') ||
      (groupSessionId !== undefined && typeof groupSessionId !== 'string')) {
    throw appointmentError('Invalid program or group session.', 400);
  }
  const program = typeof input.serviceType === 'string' && await findPublishedProgram(programId, input.serviceType.trim());
  if (programId && (!program || program.title !== input.serviceType)) {
    throw appointmentError('This program changed. Reload the booking form and try again.', 409);
  }
  const course = isCourse(program) ? program : null;
  const selectedSession = course?.groupSessions?.find(({ id }) => id === groupSessionId);
  if (course?.groupSessions?.length || groupSessionId) {
    if (!selectedSession) throw appointmentError('Choose the next available group session.', 409);
    input.date = selectedSession.date;
    input.timeSlot = sessionTimeLabel(selectedSession.time);
    input.meetingMode = course.format?.trim() || 'Google Meet';
    input.duration = course.duration || undefined;
  }
  const appointment = new Appointment(input);
  if (!isAppointmentDate(appointment.date) || appointment.date < clinicDate.format(new Date())) {
    throw appointmentError('Choose a valid appointment date today or later.', 400);
  }
  await appointment.validate();
  if (selectedSession) appointment.groupSession = { programId: course.id, sessionId: selectedSession.id };
  const sellingAmount = course?.priceInPaise;
  const config = sellingAmount === 0 ? null : getRazorpayConfig();
  if (sellingAmount > 0 && !config) throw appointmentError('Online checkout for this course is unavailable.', 503);
  const attempt = req.body.checkoutAttempt;
  const validAttempt = typeof attempt === 'string' && /^[\da-f]{32}$/i.test(attempt);
  if (config && !validAttempt) {
    throw appointmentError('Reload the page to start a Razorpay test checkout.', 400);
  }
  const checkout = (booking) => ({
    appointmentId: booking.id,
    key: config.key,
    orderId: booking.payment.orderId,
    amount: booking.payment.amount,
    currency: booking.payment.currency,
  });
  if (validAttempt) {
    const existing = await Appointment.findOne({ checkoutAttempt: attempt });
    if (existing) {
      if (existing.status === 'Cancelled' || existing.groupSession?.sessionId !== selectedSession?.id ||
          PUBLIC_FIELDS.some((key) => existing[key] !== appointment[key])) {
        throw appointmentError('Start a new checkout for these booking details.', 409);
      }
      if (!existing.payment || existing.payment.paymentId) {
        return sendSuccess(res, 200, 'Consultation already booked', { id: existing.id });
      }
      if (!config) throw appointmentError('Razorpay test checkout is unavailable.', 503);
      return sendSuccess(res, 200, 'Razorpay test checkout ready', checkout(existing));
    }
    appointment.checkoutAttempt = attempt;
  }
  let seatKeys;
  if (selectedSession) {
    await Appointment.init();
    const next = await findNextGroupSession(course);
    if (next?.id !== selectedSession.id) {
      throw appointmentError('The available group session has changed. Check the next date before booking.', 409);
    }
    seatKeys = availableSeatKeys(course.id, next);
  } else {
    appointment.activeSlotKey = await claimSlot(appointment.date, appointment.timeSlot);
  }
  if (config) {
    const amount = sellingAmount ?? config.amount;
    const order = await razorpayRequest(config, 'orders', {
      amount,
      currency: config.currency,
      receipt: 'appointment_' + appointment.id,
    });
    if (!/^order_[a-zA-Z0-9]+$/.test(order.id || '') || order.amount !== amount || order.currency !== config.currency) {
      throw appointmentError('Razorpay returned an unexpected order.', 502);
    }
    appointment.payment = { orderId: order.id, amount, currency: config.currency };
    await saveAppointment(appointment, seatKeys);
    return sendSuccess(res, 201, 'Razorpay test checkout ready', checkout(appointment));
  }
  return sendSuccess(res, 201, 'Consultation booked successfully', await saveAppointment(appointment, seatKeys));
});

const verifyAppointmentPayment = asyncHandler(async (req, res) => {
  const config = getRazorpayConfig();
  if (!config) throw appointmentError('Razorpay test checkout is unavailable.', 503);
  const { appointmentId, razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = req.body;
  if (typeof appointmentId !== 'string' || !/^[\da-f]{24}$/i.test(appointmentId) ||
      typeof paymentId !== 'string' || !/^pay_[a-zA-Z0-9]+$/.test(paymentId)) {
    throw appointmentError('Invalid Razorpay payment details.', 400);
  }

  const booking = await Appointment.findById(appointmentId);
  if (!booking?.payment || booking.payment.orderId !== orderId ||
      !hasValidSignature(config.secret, booking.payment.orderId, paymentId, signature)) {
    throw appointmentError('Razorpay payment verification failed.', 400);
  }
  if (booking.status === 'Cancelled') throw appointmentError('This appointment was cancelled.', 409);
  if (booking.payment.paymentId === paymentId) return sendSuccess(res, 200, 'Consultation booked successfully', { id: booking.id });

  const payment = await razorpayRequest(config, 'payments/' + paymentId);
  if (payment.id !== paymentId || payment.order_id !== booking.payment.orderId ||
      payment.amount !== booking.payment.amount || payment.currency !== booking.payment.currency) {
    throw appointmentError('Razorpay payment does not match the booking.', 400);
  }
  if (payment.status === 'authorized') {
    throw appointmentError('Razorpay is still confirming the test payment. Retry this booking to check again.', 425);
  }
  if (payment.status !== 'captured') throw appointmentError('Razorpay has not captured this test payment.', 409);

  const verified = await Appointment.findOneAndUpdate({
    _id: booking.id,
    status: { $ne: 'Cancelled' },
    'payment.orderId': orderId,
    $or: [{ 'payment.paymentId': { $exists: false } }, { 'payment.paymentId': paymentId }],
  }, { $set: { 'payment.paymentId': paymentId }, $inc: { __v: 1 } });
  if (!verified) throw appointmentError('This booking changed before the payment could be recorded.', 409);
  return sendSuccess(res, 200, 'Consultation booked successfully', { id: booking.id });
});

/**
 * PATCH /api/appointments/:id
 * Update or reschedule an appointment.
 */
const updateAppointment = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const existing = await Appointment.findById(id).select('+activeSlotKey');

  if (!existing) {
    const error = new Error('Appointment not found');
    error.statusCode = 404;
    throw error;
  }
  if (existing.payment && !existing.payment.paymentId && req.body.status !== 'Cancelled') {
    throw appointmentError('Verify the test payment before updating this booking.', 409);
  }

  if (req.body.status !== undefined && !STATUS_OPTIONS.includes(req.body.status)) {
    const error = new Error('Invalid appointment status');
    error.statusCode = 400;
    throw error;
  }

  if (req.body.date !== undefined && !isAppointmentDate(req.body.date)) {
    throw appointmentError('Choose a valid appointment date.', 400);
  }
  if (existing.groupSession) {
    if (existing.status === 'Cancelled' && req.body.status && req.body.status !== 'Cancelled') {
      throw appointmentError('Book a new place to rejoin a group session.', 409);
    }
    if (['date', 'timeSlot', 'meetingMode', 'serviceType', 'duration'].some((key) =>
      req.body[key] !== undefined && req.body[key] !== existing[key])) {
      throw appointmentError('Group dates and times are set for the entire batch.', 400);
    }
  }
  const wasCancelled = existing.status === 'Cancelled';
  [...PUBLIC_FIELDS, 'status'].forEach((field) => {
    if (req.body[field] !== undefined) {
      existing[field] = req.body[field];
    }
  });

  if (existing.status === 'Cancelled') {
    existing.activeSlotKey = undefined;
  } else if (wasCancelled || existing.isModified('date') || existing.isModified('timeSlot')) {
    await existing.validate();
    existing.activeSlotKey = await claimSlot(existing.date, existing.timeSlot, id);
  }
  return sendSuccess(res, 200, 'Appointment updated successfully', await saveAppointment(existing));
});

/**
 * DELETE /api/appointments/:id
 * Permanently remove an appointment record.
 */
const deleteAppointment = asyncHandler(async (req, res) => {
  const deleted = await Appointment.findByIdAndDelete(req.params.id);

  if (!deleted) {
    const error = new Error('Appointment not found');
    error.statusCode = 404;
    throw error;
  }

  return sendSuccess(res, 200, 'Appointment deleted successfully', { id: req.params.id });
});

module.exports = {
  listAppointments,
  getBookedSlots,
  getNextCourseSession,
  createAppointment,
  verifyAppointmentPayment,
  updateAppointment,
  deleteAppointment,
};
