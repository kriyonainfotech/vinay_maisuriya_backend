const jwt = require('jsonwebtoken');

function getJwtSecret() {
  return process.env.JWT_SECRET || 'vinay_maisuriya_superadmin_jwt_secret_2026';
}

/**
 * Protect SuperAdmin routes with Bearer JWT authentication.
 */
function requireAdminAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';

  if (!token) {
    const error = new Error('SuperAdmin authentication required.');
    error.statusCode = 401;
    return next(error);
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());
    if (decoded.role !== 'superadmin') {
      const error = new Error('Forbidden: SuperAdmin access required.');
      error.statusCode = 403;
      return next(error);
    }
    req.admin = decoded;
    return next();
  } catch {
    const error = new Error('Session expired or invalid token. Please log in again.');
    error.statusCode = 401;
    return next(error);
  }
}

module.exports = { requireAdminAuth, getJwtSecret };
