const { Inquiry, INQUIRY_STATUSES } = require('../models/Inquiry');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

/**
 * GET /api/inquiries
 * Fetch project & contact inquiries ordered from newest to oldest.
 */
const listInquiries = asyncHandler(async (_req, res) => {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 });
  return sendSuccess(res, 200, 'Inquiries fetched successfully', inquiries);
});

/**
 * POST /api/inquiries
 * Public submission from Contact / Project Inquiry form.
 */
const createInquiry = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.create(req.body);
  return sendSuccess(res, 201, 'Inquiry submitted successfully', inquiry);
});

/**
 * PATCH /api/inquiries/:id
 * Update inquiry status from SuperAdmin.
 */
const updateInquiry = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (status && !INQUIRY_STATUSES.includes(status)) {
    const error = new Error('Invalid inquiry status');
    error.statusCode = 400;
    throw error;
  }

  const updated = await Inquiry.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!updated) {
    const error = new Error('Inquiry not found');
    error.statusCode = 404;
    throw error;
  }

  return sendSuccess(res, 200, 'Inquiry updated successfully', updated);
});

/**
 * DELETE /api/inquiries/:id
 * Remove an inquiry.
 */
const deleteInquiry = asyncHandler(async (req, res) => {
  const deleted = await Inquiry.findByIdAndDelete(req.params.id);
  if (!deleted) {
    const error = new Error('Inquiry not found');
    error.statusCode = 404;
    throw error;
  }
  return sendSuccess(res, 200, 'Inquiry deleted successfully', { id: req.params.id });
});

module.exports = {
  listInquiries,
  createInquiry,
  updateInquiry,
  deleteInquiry,
};
