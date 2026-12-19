const mongoose = require('mongoose');

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const appointmentSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      minlength: [2, 'Client name must be at least 2 characters'],
      maxlength: [80, 'Client name cannot exceed 80 characters'],
    },
    clientEmail: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    clientPhone: {
      type: String,
      trim: true,
      maxlength: [25, 'Phone number cannot exceed 25 characters'],
      default: '',
    },
    serviceType: {
      type: String,
      required: [true, 'Service or program is required'],
      trim: true,
    },
    meetingMode: {
      type: String,
      required: [true, 'Meeting mode is required'],
      trim: true,
      default: 'Google Meet',
    },
    date: {
      type: String,
      required: [true, 'Appointment date is required'],
      match: [/^\d{4}-\d{2}-\d{2}$/, 'Date must follow YYYY-MM-DD format'],
    },
    timeSlot: {
      type: String,
      required: [true, 'Time slot is required'],
      trim: true,
    },
    duration: {
      type: String,
      trim: true,
      default: '45 mins',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [800, 'Notes cannot exceed 800 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: STATUS_OPTIONS,
      default: 'Pending',
    },
    activeSlotKey: { type: String, select: false },
    groupSession: {
      type: new mongoose.Schema({
        programId: { type: String, required: true },
        sessionId: { type: String, required: true },
      }, { _id: false }),
      default: undefined,
    },
    payment: {
      type: new mongoose.Schema({
        orderId: { type: String, required: true },
        amount: { type: Number, required: true },
        currency: { type: String, required: true },
        paymentId: String,
      }, { _id: false }),
      default: undefined,
    },
    checkoutAttempt: { type: String, select: false },
  },
  { timestamps: true, optimisticConcurrency: true }
);

appointmentSchema.index({ date: 1, timeSlot: 1 });
appointmentSchema.index({ 'groupSession.programId': 1, status: 1 });
appointmentSchema.index({ checkoutAttempt: 1 }, { unique: true, sparse: true });
// Existing bookings keep their original records. New reservations claim a unique key.
appointmentSchema.index({ activeSlotKey: 1 }, {
  unique: true,
  partialFilterExpression: { activeSlotKey: { $type: 'string' } },
});

const Appointment = mongoose.model('Appointment', appointmentSchema);

module.exports = {
  Appointment,
  STATUS_OPTIONS,
};
