const mongoose = require('mongoose');

const INQUIRY_STATUSES = ['New', 'Reviewed', 'Archived'];

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Your name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    phone: {
      type: String,
      trim: true,
      maxlength: [25, 'Phone number cannot exceed 25 characters'],
      default: '',
    },
    interest: {
      type: String,
      required: [true, 'Interest / program is required'],
      trim: true,
    },
    preferredDate: {
      type: String,
      trim: true,
      default: '',
    },
    preferredTime: {
      type: String,
      trim: true,
      default: '',
    },
    message: {
      type: String,
      trim: true,
      maxlength: [1500, 'Message cannot exceed 1500 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: INQUIRY_STATUSES,
      default: 'New',
    },
  },
  { timestamps: true }
);

const Inquiry = mongoose.model('Inquiry', inquirySchema);

module.exports = {
  Inquiry,
  INQUIRY_STATUSES,
};
