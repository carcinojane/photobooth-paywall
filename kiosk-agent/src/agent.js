const express = require('express');
const config = require('./config');
const routes = require('./routes');

const app = express();

app.get('/health', (req, res) => {
  res.json({ ok: true, kiosk_id: config.kioskId });
});

app.use('/', routes);

app.listen(config.port, () => {
  console.log(`Kiosk agent listening on port ${config.port}`);
});
