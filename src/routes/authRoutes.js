const express = require('express');
const { loginSuperAdmin, getCurrentAdmin } = require('../controllers/authController');
const { requireAdminAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/login', loginSuperAdmin);
router.get('/me', requireAdminAuth, getCurrentAdmin);

module.exports = router;
