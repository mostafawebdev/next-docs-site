---
title: Getting started
section: Start here
order: 2
description: One key, one request, one invoice.
---

# Getting started

You need an API key and a customer. Everything else is optional.

## 1. Get a key

Create a key in the dashboard. Test keys start with `sk_test_` and never touch real
money; live keys start with `sk_live_`.

```bash
export LEDGER_KEY=sk_test_your_key_here
```

Keep the key on your server. Anything in a browser can be read by the person using
the browser.

## 2. Create a customer

```bash
curl https://api.ledger.example/v1/customers \
  -H "Authorization: Bearer $LEDGER_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "Northline Logistics", "email": "billing@northline.example"}'
```

The response carries an `id` that starts with `cus_`. You will use it on every
invoice for that customer.

## 3. Create an invoice

```bash
curl https://api.ledger.example/v1/invoices \
  -H "Authorization: Bearer $LEDGER_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: inv-2026-12-14-001" \
  -d '{
    "customer": "cus_8f2a",
    "currency": "EGP",
    "lines": [
      {"description": "Monthly care plan", "amount": 420000, "quantity": 1}
    ]
  }'
```

`amount` is in the smallest unit: 420000 is 4,200.00 EGP.

## 4. Send it

An invoice stays a draft until you send it. Sending locks the line items and starts
the clock on the payment terms.

```bash
curl -X POST https://api.ledger.example/v1/invoices/inv_19f3/send \
  -H "Authorization: Bearer $LEDGER_KEY"
```

## Next

- [Authentication](/docs/authentication/) for keys, scopes and rotation.
- [Webhooks](/docs/webhooks/) so you hear about payments instead of polling.
