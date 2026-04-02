# Testing checklist

## 1. Backend
- Start backend
- Run seed script
- Confirm kiosk row exists
- Check `/health`

## 2. Kiosk agent
- Start kiosk agent
- Check `/health`

## 3. Manual unlock test
Use a REST client to call:
- `POST http://127.0.0.1:3001/unlock-session`

Headers:
- `x-agent-secret: change_this_secret`

Body:
```json
{
  "kiosk_id": "KIOSK_01",
  "order_id": "TEST-ORDER-1",
  "print_qty": 2,
  "package_code": "basic"
}
```

## 4. Create payment
Call:
- `POST http://localhost:8080/payments/create-payment`

Body:
```json
{
  "kiosk_id": "KIOSK_01",
  "package_code": "basic",
  "amount": "10.00",
  "print_qty": 2
}
```

## 5. HitPay webhook
After you host the backend publicly:
- register your webhook URL
- test successful payment
- verify the backend receives the webhook
- verify the kiosk unlock endpoint is called
