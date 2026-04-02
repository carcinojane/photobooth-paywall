# Photobooth Paywall Starter Pack

This starter pack gives you a working foundation for:
- creating HitPay payment requests
- receiving HitPay webhooks
- routing successful payments to the correct kiosk
- calling a local dslrBooth adapter from each kiosk PC

## Can you run this on VS Code?
Yes. This project is designed to be run in VS Code.

You will need:
- Node.js 18+ installed
- VS Code terminal
- one folder for the backend
- one folder for the kiosk agent
- dslrBooth installed on the kiosk PC

## Structure
- `backend/` cloud or local server app
- `kiosk-agent/` local Windows app running on each kiosk PC
- `docs/` setup notes

## Quick start
See:
- `docs/setup-backend.md`
- `docs/setup-kiosk-agent.md`
- `docs/testing-checklist.md`

## Important
The dslrBooth API adapter contains placeholder endpoint paths.
You need to replace them with the exact endpoint paths from your installed dslrBooth API / Postman docs.
