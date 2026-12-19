const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { AdminUser } = require('../models/AdminUser');
const { getJwtSecret } = require('../middleware/authMiddleware');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const DEFAULT_SUPERADMIN_EMAIL = 'vinaymaisuriya@superadmin.com';
const LEGACY_SUPERADMIN_EMAIL = 'vinaymaisuriya@sa.com';
const PREVIOUS_SUPERADMIN_EMAIL = 'vinaymaisuriya@sa.co';

/**
 * Ensure the default SuperAdmin user exists in MongoDB.
 */
async function ensureSuperAdmin() {
  const email = (process.env.SUPERADMIN_EMAIL?.trim() || DEFAULT_SUPERADMIN_EMAIL).toLowerCase();

  const existing = await AdminUser.findOne({ email });
  if (existing) return;

  if (email === LEGACY_SUPERADMIN_EMAIL) {
    const migration = await AdminUser.updateOne(
      { email: PREVIOUS_SUPERADMIN_EMAIL, role: 'superadmin' },
      { $set: { email } }
    );
    if (migration.matchedCount > 0) return;
  }

  const password = process.env.SUPERADMIN_PASSWORD;
  if (!password?.trim()) {
    console.warn('Set SUPERADMIN_PASSWORD to provision the SuperAdmin account.');
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const result = await AdminUser.updateOne(
    { email },
    { $setOnInsert: { name: 'Vinay Maisuriya', role: 'superadmin', passwordHash } },
    { upsert: true }
  );
  if (result.upsertedCount > 0) {
    console.log(`Default SuperAdmin provisioned: ${email}`);
  }
}

/**
 * POST /api/auth/login
 * Authenticate SuperAdmin and return a signed JWT.
 */
const loginSuperAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    const error = new Error('Email and password are required.');
    error.statusCode = 400;
    throw error;
  }

  const admin = await AdminUser.findOne({ email: email.toLowerCase().trim() });
  if (!admin || !(await admin.comparePassword(password))) {
    const error = new Error('Invalid SuperAdmin credentials.');
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign(
    { id: admin._id, email: admin.email, name: admin.name, role: admin.role },
    getJwtSecret(),
    { expiresIn: '7d' }
  );

  return sendSuccess(res, 200, 'Login successful', {
    token,
    admin: {
      id: admin._id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    },
  });
});

/**
 * GET /api/auth/me
 * Return authenticated SuperAdmin profile.
 */
const getCurrentAdmin = asyncHandler(async (req, res) => {
  return sendSuccess(res, 200, 'Authenticated', req.admin);
});

module.exports = {
  ensureSuperAdmin,
  loginSuperAdmin,
  getCurrentAdmin,
};
