const express = require('express');
const config = require('./config');
const dslrbooth = require('./dslrboothClient');
const { setCurrentOrder, getCurrentOrder, clearCurrentOrder } = require('./printStateStore');

const router = express.Router();
router.use(express.json());

router.post('/unlock-session', async (req, res) => {
  try {
    const secret = req.headers['x-agent-secret'];
    if (secret !== config.agentSecret) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { kiosk_id, order_id, print_qty, package_code } = req.body || {};
    if (kiosk_id !== config.kioskId) {
      return res.status(400).json({ error: 'Wrong kiosk' });
    }

    setCurrentOrder({
      order_id,
      print_qty,
      package_code,
      unlocked_at: new Date().toISOString()
    });

    await dslrbooth.exitLockScreen();
    await dslrbooth.startSession('Print');

    return res.json({ ok: true, order_id });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Failed to unlock session' });
  }
});

router.post('/triggers/session-end', async (req, res) => {
  try {
    const order = getCurrentOrder();
    if (!order) {
      return res.json({ ok: true, message: 'No active order' });
    }

    const extraCopies = Math.max(0, Number(order.print_qty) - 1);
    for (let i = 0; i < extraCopies; i += 1) {
      await dslrbooth.printCopies(1);
    }

    clearCurrentOrder();
    await dslrbooth.showLockScreen();

    return res.json({ ok: true, order_id: order.order_id });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Trigger handling failed' });
  }
});

module.exports = router;
