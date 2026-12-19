const { createHmac, timingSafeEqual } = require('node:crypto');

function paymentError(message, statusCode) {
  return Object.assign(new Error(message), { statusCode });
}

function getRazorpayConfig() {
  const key = process.env.RAZORPAY_KEY_ID?.trim();
  const secret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if ((!key && !secret) || (key === 'rzp_test_REPLACE_ME' && secret === 'REPLACE_ME')) return null;

  const amount = Number(process.env.RAZORPAY_TEST_AMOUNT_PAISE || 100);
  if (!/^rzp_test_[a-zA-Z0-9]+$/.test(key || '') || !secret || secret === 'REPLACE_ME' ||
      !Number.isSafeInteger(amount) || amount < 100) {
    throw paymentError('Razorpay test checkout is not configured correctly.', 503);
  }
  return { key, secret, amount, currency: 'INR' };
}

async function razorpayRequest(config, path, body) {
  const credentials = Buffer.from(config.key + ':' + config.secret).toString('base64');
  try {
    const response = await fetch('https://api.razorpay.com/v1/' + path, {
      method: body ? 'POST' : 'GET',
      headers: { Authorization: 'Basic ' + credentials, 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(12000),
    });
    if (response.ok) return await response.json();
  } catch {
    // Keep credentials and upstream response details out of public errors.
  }
  throw paymentError('Razorpay is currently unavailable. Please try again.', 502);
}

function hasValidSignature(secret, orderId, paymentId, signature) {
  if (typeof signature !== 'string' || !/^[0-9a-f]{64}$/i.test(signature)) return false;
  const expected = createHmac('sha256', secret).update(orderId + '|' + paymentId).digest();
  return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

module.exports = { getRazorpayConfig, razorpayRequest, hasValidSignature, paymentError };
