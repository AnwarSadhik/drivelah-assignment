# API Design

## Settlement Flow

```text
booking event arrives
        ↓
check if already settled
        ↓
if yes → return existing settlement
        ↓
if no:
   calculate amount
        ↓
   capture payment
        ↓
   save to DB
        ↓
   return settlement
```

---

## Request Flow

```text
POST /events/booking-completed
        |
        v
settlement.routes.ts
        |
        v
settleBooking()
        |
        ├── calculateSettlement()
        |
        ├── capturePayment()
        |       |
        |       v
        |   POST localhost:4001/capture
        |
        └── insertSettlement()
                |
                v
             SQLite
```

---

# Folder Structure

```text
src/
├── db/                  # SQLite setup + schema
├── routes/              # HTTP route handlers
├── services/            # Business logic
├── types/               # Shared TypeScript interfaces
├── utils/               # Retry logic + logger
├── server.ts            # Settlement service
└── mock-payment.ts      # Mock payment gateway
```

---

# Tradeoffs

## SQLite instead of Postgres
- chosen for zero setup and portability
- sufficient for assignment scope

## No ORM
- raw SQL kept the project smaller and easier to reason about

## Minimal validation layer
- request payloads are assumed to follow the expected contract

## No transactional DB workflow
- settlement persistence and payment capture are not wrapped in a DB transaction
- would need stronger guarantees in production

---

# Future Improvements

With more time I would add:

- request validation
- transactional DB writes
- stronger payment gateway idempotency simulation
- integration tests
- Docker support with Postgres
- event broker integration (Kafka/SQS/etc.)

---

# How to Run

## Install dependencies

```bash
npm install
```

> Requires Node.js v22 or higher

---

## Start development servers

```bash
npm run dev
```

This starts:
- Settlement Service → `localhost:4000`
- Mock Payment Gateway → `localhost:4001`