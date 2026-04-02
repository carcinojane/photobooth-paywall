require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3001,
  kioskId: process.env.KIOSK_ID,
  agentSecret: process.env.AGENT_SECRET,
  dslrboothBaseUrl: process.env.DSLRBOOTH_BASE_URL,
  dslrboothApiPassword: process.env.DSLRBOOTH_API_PASSWORD
};
