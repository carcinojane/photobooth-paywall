# Backend setup

## In VS Code
1. Open the `backend` folder in VS Code.
2. Copy `.env.example` to `.env`.
3. Fill in your HitPay values.
4. Open the terminal in VS Code.
5. Run:

```bash
npm install
npm run seed
npm start
```

## Health check
Open:
- `http://localhost:8080/health`

You should see:

```json
{"ok":true}
```

## Notes
- The backend must eventually be hosted on a public URL so HitPay can send webhooks to it.
- For local testing, you can use a tunnel like ngrok or Cloudflare Tunnel.
