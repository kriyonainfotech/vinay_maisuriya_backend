/**
 * Centralized Express error handler supporting Mongoose validation & cast errors.
 */
function errorHandler(err, req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let details = null;

  if (err.name === 'ValidationError') {
    statusCode = 400;
    const fieldErrors = Object.values(err.errors).map((item) => item.message);
    message = fieldErrors[0] || 'Validation failed';
    details = fieldErrors;
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid identifier format for field "${err.path}"`;
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'Duplicate record already exists';
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(details ? { details } : {}),
    ...(process.env.NODE_ENV === 'development' && statusCode === 500
      ? { stack: err.stack }
      : {}),
  });
}

module.exports = { errorHandler };
