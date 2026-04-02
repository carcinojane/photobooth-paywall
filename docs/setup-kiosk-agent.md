# Kiosk agent setup

## In VS Code
1. Open the `kiosk-agent` folder in VS Code.
2. Copy `.env.example` to `.env`.
3. Make sure `KIOSK_ID` and `AGENT_SECRET` match the backend kiosk record.
4. Replace the placeholder endpoints in `src/dslrboothClient.js` with the real dslrBooth API endpoints.
5. Run:

```bash
npm install
npm start
```

## Health check
Open:
- `http://localhost:3001/health`

You should see kiosk info.

## dslrBooth
Enable the API in dslrBooth and note:
- base URL / port
- API password or token
- exact endpoint paths

Also configure a dslrBooth trigger for session end to call:
- `http://127.0.0.1:3001/triggers/session-end`
