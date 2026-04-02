require('dotenv').config();

module.exports = {
  port: process.env.PORT || 8080,
  hitpayApiKey: process.env.HITPAY_API_KEY,
  hitpayBaseUrl: process.env.HITPAY_BASE_URL || 'https://api.sandbox.hit-pay.com',
  hitpayWebhookSalt: process.env.HITPAY_WEBHOOK_SALT,
  publicBaseUrl: process.env.PUBLIC_BASE_URL || 'http://localhost:8080'
};
