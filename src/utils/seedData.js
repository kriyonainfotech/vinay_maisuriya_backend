require('dotenv').config();
const mongoose = require('mongoose');
const { connectDatabase } = require('../config/db');
const { ensureSuperAdmin } = require('../controllers/authController');
const { Appointment } = require('../models/Appointment');
const { Inquiry } = require('../models/Inquiry');
const { SiteContent } = require('../models/SiteContent');
const { DEFAULT_SITE_CONTENT } = require('./defaultSiteContent');

function formatDateOffset(daysAhead) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function seedDatabase() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/vinay_maisuriya';
  await connectDatabase(mongoUri);

  await ensureSuperAdmin();

  await SiteContent.findOneAndUpdate(
    { slug: 'main' },
    { $set: DEFAULT_SITE_CONTENT },
    { upsert: true, new: true }
  );

  await Appointment.deleteMany({});
  await Inquiry.deleteMany({});

  await Appointment.insertMany([
    {
      clientName: 'Aarav Mehta',
      clientEmail: 'aarav.mehta@example.com',
      clientPhone: '+91 98250 11223',
      serviceType: 'Executive Fat Loss & Strength',
      meetingMode: 'Google Meet',
      date: formatDateOffset(1),
      timeSlot: '10:30 AM',
      duration: '45 mins',
      notes: 'Looking for a 12-week strength and travel nutrition structure.',
      status: 'Confirmed',
    },
    {
      clientName: 'Kabir Verma',
      clientEmail: 'kabir.verma@example.com',
      clientPhone: '+91 98980 44556',
      serviceType: 'Private Performance Mentorship',
      meetingMode: 'Zoom',
      date: formatDateOffset(2),
      timeSlot: '03:00 PM',
      duration: '60 mins',
      notes: 'Founder schedule optimization and morning energy protocol.',
      status: 'Pending',
    },
    {
      clientName: 'Rohan Desai',
      clientEmail: 'rohan.desai@example.com',
      clientPhone: '+91 97240 77889',
      serviceType: 'Corporate Keynote / Workshop',
      meetingMode: 'Phone Call',
      date: formatDateOffset(3),
      timeSlot: '11:30 AM',
      duration: '30 mins',
      notes: 'Annual leadership offsite keynote inquiry for 120 managers.',
      status: 'Confirmed',
    },
  ]);

  await Inquiry.insertMany([
    {
      name: 'Siddharth Nair',
      email: 'siddharth.nair@example.com',
      phone: '+91 98111 22334',
      interest: 'Private Performance Mentorship',
      preferredDate: formatDateOffset(4),
      preferredTime: '04:00 PM',
      message: 'Interested in the 6-month executive mentorship track starting next month.',
      status: 'New',
    },
  ]);

  console.log('Seeded SuperAdmin, dynamic SiteContent, appointments, and inquiries.');
  await mongoose.connection.close();
}

seedDatabase().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
