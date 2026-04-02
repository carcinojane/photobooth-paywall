const axios = require('axios');
const db = require('../db');

async function sendUnlockToKiosk({ kioskId, orderId, printQty, packageCode }) {
  const kiosk = db.prepare('SELECT * FROM kiosks WHERE kiosk_id = ? AND is_active = 1').get(kioskId);
  if (!kiosk) throw new Error('Kiosk not found');

  const response = await axios.post(
    `${kiosk.agent_url}/unlock-session`,
    {
      kiosk_id: kioskId,
      order_id: orderId,
      print_qty: printQty,
      package_code: packageCode
    },
    {
      headers: {
        'x-agent-secret': kiosk.agent_secret
      },
      timeout: 5000
    }
  );

  return response.data;
}

module.exports = { sendUnlockToKiosk };
