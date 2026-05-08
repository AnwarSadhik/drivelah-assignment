CREATE TABLE IF NOT EXISTS settlements (
  id TEXT PRIMARY KEY,
  bookingId TEXT UNIQUE,
  userId TEXT NOT NULL,
  amountCents INTEGER NOT NULL,
  status TEXT NOT NULL,
  paymentRef TEXT,
  createdAt TEXT NOT NULL
);