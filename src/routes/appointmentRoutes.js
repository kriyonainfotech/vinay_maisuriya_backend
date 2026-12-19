const express = require('express');
const {
  listAppointments,
  getBookedSlots,
  getNextCourseSession,
  createAppointment,
  verifyAppointmentPayment,
  updateAppointment,
  deleteAppointment,
} = require('../controllers/appointmentController');
const { requireAdminAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/booked-slots', getBookedSlots);
router.get('/course-session', getNextCourseSession);
router.get('/', requireAdminAuth, listAppointments);
router.post('/', createAppointment);
router.post('/verify-payment', verifyAppointmentPayment);
router.patch('/:id', requireAdminAuth, updateAppointment);
router.delete('/:id', requireAdminAuth, deleteAppointment);

module.exports = router;
