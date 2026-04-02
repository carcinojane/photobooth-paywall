CREATE TABLE IF NOT EXISTS kiosks (
  kiosk_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  agent_url TEXT NOT NULL,
  agent_secret TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS orders (
  order_id TEXT PRIMARY KEY,
  kiosk_id TEXT NOT NULL,
  package_code TEXT NOT NULL,
  amount TEXT NOT NULL,
  currency TEXT NOT NULL,
  print_qty INTEGER NOT NULL DEFAULT 1,
  hitpay_payment_request_id TEXT,
  hitpay_checkout_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  paid_at TEXT,
  fulfilled_at TEXT,
  FOREIGN KEY (kiosk_id) REFERENCES kiosks(kiosk_id)
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_hitpay_payment_request_id
ON orders(hitpay_payment_request_id);
