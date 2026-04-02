const express = require('express');
const config = require('./config');
const paymentsRoute = require('./routes/payments');
const webhooksRoute = require('./routes/webhooks');

const app = express();

app.use((req, res, next) => {
  const chunks = [];

  req.on('data', chunk => chunks.push(chunk));
  req.on('end', () => {
    req.rawBody = Buffer.concat(chunks);
    const contentType = req.headers['content-type'] || '';

    if (req.rawBody.length > 0 && contentType.includes('application/json')) {
      try {
        req.body = JSON.parse(req.rawBody.toString('utf8'));
      } catch (error) {
        req.body = {};
      }
    } else {
      req.body = req.body || {};
    }

    next();
  });
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.use('/payments', paymentsRoute);
app.use('/webhooks', webhooksRoute);

app.listen(config.port, () => {
  console.log(`Backend listening on port ${config.port}`);
});
