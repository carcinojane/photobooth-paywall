const axios = require('axios');
const config = require('./config');

const client = axios.create({
  baseURL: config.dslrboothBaseUrl,
  timeout: 5000,
  headers: {
    Authorization: `Bearer ${config.dslrboothApiPassword}`,
    'Content-Type': 'application/json'
  }
});

/**
 * Replace the endpoint paths below with the exact dslrBooth API endpoints
 * from your installed dslrBooth API / Postman documentation.
 */
async function exitLockScreen() {
  return client.post('/REPLACE_WITH_EXIT_LOCK_ENDPOINT', {});
}

async function showLockScreen() {
  return client.post('/REPLACE_WITH_SHOW_LOCK_ENDPOINT', {});
}

async function startSession(sessionType = 'Print') {
  return client.post('/REPLACE_WITH_START_SESSION_ENDPOINT', {
    session_type: sessionType
  });
}

async function printCopies(numCopies = 1) {
  return client.post('/REPLACE_WITH_PRINT_ENDPOINT', {
    num_copies: numCopies
  });
}

module.exports = {
  exitLockScreen,
  showLockScreen,
  startSession,
  printCopies
};
