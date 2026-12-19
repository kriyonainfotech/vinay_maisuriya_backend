const express = require('express');
const appointmentRoutes = require('./appointmentRoutes');
const authRoutes = require('./authRoutes');
const inquiryRoutes = require('./inquiryRoutes');
const siteContentRoutes = require('./siteContentRoutes');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Vinay Maisuriya API is healthy',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/site-content', siteContentRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/inquiries', inquiryRoutes);

module.exports = router;
