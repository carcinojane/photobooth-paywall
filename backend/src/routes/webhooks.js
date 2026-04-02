const express = require('express');
const db = require('../db');
const { isValidHitPaySignature } = require('../services/signature');
const { sendUnlockToKiosk } = require('../services/kioskRouter');

const router = express.Router();

router.post('/hitpay', async (req, res) => {
  try {
    const rawBody = req.rawBody;
    const signature = req.headers['hitpay-signature'];

    if (!isValidHitPaySignature(rawBody, signature)) {
      return res.status(401).send('Invalid signature');
    }

    const payload = JSON.parse(rawBody.toString('utf8'));
    if (payload.status !== 'completed') {
      return res.status(200).send('Ignored');
    }

    const orderId = payload.reference_number;
    const existing = db.prepare('SELECT * FROM orders WHERE order_id = ?').get(orderId);

    if (!existing) {
      return res.status(404).send('Order not found');
    }

    if (existing.status === 'paid' || existing.status === 'fulfilled') {
      return res.status(200).send('Already processed');
    }

    const now = new Date().toISOString();
    db.prepare('UPDATE orders SET status = ?, paid_at = ?, updated_at = ? WHERE order_id = ?')
      .run('paid', now, now, orderId);

    await sendUnlockToKiosk({
      kioskId: existing.kiosk_id,
      orderId: existing.order_id,
      printQty: existing.print_qty,
      packageCode: existing.package_code
    });

    const fulfilledAt = new Date().toISOString();
    db.prepare('UPDATE orders SET status = ?, fulfilled_at = ?, updated_at = ? WHERE order_id = ?')
      .run('fulfilled', fulfilledAt, fulfilledAt, orderId);

    return res.status(200).send('OK');
  } catch (error) {
    console.error(error.message);
    return res.status(500).send('Webhook processing failed');
  }
});

module.exports = router;
