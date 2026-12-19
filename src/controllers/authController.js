const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { AdminUser } = require('../models/AdminUser');
const { getJwtSecret } = require('../middleware/authMiddleware');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');

const DEFAULT_SUPERADMIN_EMAIL = 'vinaymaisuriya@superadmin.com';
const DEFAULT_SUPERADMIN_PASSWORD = 'VMsuperadmin@123';
const LEGACY_SUPERADMIN_EMAIL = 'vinaymaisuriya@sa.com';
const PREVIOUS_SUPERADMIN_EMAIL = 'vinaymaisuriya@sa.co';

/**
 * Provision the configured SuperAdmin and apply its password when supplied.
 */
async function ensureSuperAdmin() {
  const email = (process.env.SUPERADMIN_EMAIL?.trim() || DEFAULT_SUPERADMIN_EMAIL).toLowerCase();

  let admin = await AdminUser.findOne({ email });

  if (!admin && email === LEGACY_SUPERADMIN_EMAIL) {
    admin = await AdminUser.findOneAndUpdate(
      { email: PREVIOUS_SUPERADMIN_EMAIL, role: 'superadmin' },
      { $set: { email } },
      { new: true }
    );
  }

  const defaultPassword = email === DEFAULT_SUPERADMIN_EMAIL ? DEFAULT_SUPERADMIN_PASSWORD : undefined;
  const password = process.env.SUPERADMIN_PASSWORD?.trim()
    ? process.env.SUPERADMIN_PASSWORD
    : defaultPassword;
  if (!password?.trim()) {
    if (!admin) {
      console.warn('Set SUPERADMIN_PASSWORD to provision the SuperAdmin account.');
    }
    return;
  }

  if (admin) {
    if (admin.role !== 'superadmin' || await admin.comparePassword(password)) return;

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await AdminUser.updateOne(
      { _id: admin._id, role: 'superadmin', passwordHash: admin.passwordHash },
      { $set: { passwordHash } }
    );
    if (result.modifiedCount > 0) {
      console.log(`SuperAdmin password updated: ${email}`);
    }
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
