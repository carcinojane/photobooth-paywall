const crypto = require('crypto');
const config = require('../config');

function isValidHitPaySignature(rawBody, signatureHeader) {
  if (!signatureHeader || !config.hitpayWebhookSalt) return false;

  const expected = crypto
    .createHmac('sha256', config.hitpayWebhookSalt)
    .update(rawBody)
    .digest('hex');

  return expected === signatureHeader;
}

module.exports = { isValidHitPaySignature };
