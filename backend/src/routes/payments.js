const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db');
const config = require('../config');
const { createPaymentRequest } = require('../services/hitpay');

const router = express.Router();

router.post('/create-payment', async (req, res) => {
  try {
    const { kiosk_id, package_code, amount, print_qty = 1 } = req.body || {};

    if (!kiosk_id || !package_code || !amount) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const kiosk = db.prepare('SELECT * FROM kiosks WHERE kiosk_id = ? AND is_active = 1').get(kiosk_id);
    if (!kiosk) {
      return res.status(404).json({ error: 'Unknown kiosk' });
    }

    const orderId = uuidv4();
    const now = new Date().toISOString();
    const redirectUrl = `${config.publicBaseUrl}/payment-complete`;

    const payment = await createPaymentRequest({
      amount,
      currency: 'SGD',
      referenceNumber: orderId,
      purpose: `Photobooth ${package_code} @ ${kiosk_id}`,
      redirectUrl
    });

    db.prepare(`
      INSERT INTO orders (
        order_id, kiosk_id, package_code, amount, currency, print_qty,
        hitpay_payment_request_id, hitpay_checkout_url, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      orderId,
      kiosk_id,
      package_code,
      String(amount),
      'SGD',
      Number(print_qty),
      payment.id || null,
      payment.url || null,
      'pending',
      now,
      now
    );

    return res.json({
      order_id: orderId,
      payment_request_id: payment.id,
      checkout_url: payment.url
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    return res.status(500).json({ error: 'Failed to create payment' });
  }
});

module.exports = router;
