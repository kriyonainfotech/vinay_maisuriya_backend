/**
 * Send a standardized JSON response payload.
 * @param {import('express').Response} res
 * @param {number} statusCode
 * @param {string} message
 * @param {*} data
 */
function sendSuccess(res, statusCode, message, data = null) {
  const payload = {
    success: true,
    message,
  };

  if (data !== null) {
    payload.data = data;
  }

  return res.status(statusCode).json(payload);
}

module.exports = { sendSuccess };
