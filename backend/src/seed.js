const db = require('./db');

const kioskId = 'KIOSK_01';
const name = 'Demo Booth 1';
const agentUrl = 'http://127.0.0.1:3001';
const agentSecret = 'change_this_secret';

const exists = db.prepare('SELECT kiosk_id FROM kiosks WHERE kiosk_id = ?').get(kioskId);

if (!exists) {
  db.prepare(`
    INSERT INTO kiosks (kiosk_id, name, agent_url, agent_secret, is_active)
    VALUES (?, ?, ?, ?, 1)
  `).run(kioskId, name, agentUrl, agentSecret);
  console.log('Seeded kiosk:', kioskId);
} else {
  console.log('Kiosk already exists:', kioskId);
}
