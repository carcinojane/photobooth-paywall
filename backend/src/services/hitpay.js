const axios = require('axios');
const querystring = require('querystring');
const config = require('../config');

async function createPaymentRequest({ amount, currency, referenceNumber, purpose, redirectUrl }) {
  const body = querystring.stringify({
    amount,
    currency,
    reference_number: referenceNumber,
    purpose,
    redirect_url: redirectUrl,
    allow_repeated_payments: 'false'
  });

  const response = await axios.post(`${config.hitpayBaseUrl}/v1/payment-requests`, body, {
    headers: {
      'X-BUSINESS-API-KEY': config.hitpayApiKey,
      'Content-Type': 'application/x-www-form-urlencoded',
      'X-Requested-With': 'XMLHttpRequest'
    }
  });

  return response.data;
}

module.exports = { createPaymentRequest };
