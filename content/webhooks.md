---
title: Webhooks
section: Core resources
order: 12
description: Signed events, retries, and the order they arrive in.
---

# Webhooks

Register an endpoint and Ledger posts an event to it whenever something happens to
an invoice.

## Events

- `invoice.sent`
- `invoice.paid`
- `invoice.voided`
- `payment.failed`

Each delivery has an id, a type, and the object that changed.

## Verifying a signature

Every request carries `Ledger-Signature: t=1734170000,v1=...`, an HMAC of
`{timestamp}.{body}` with your endpoint secret.

```js
import crypto from 'node:crypto';

export function verify(body, header, secret) {
  const parts = Object.fromEntries(header.split(',').map((part) => part.split('=')));
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${parts.t}.${body}`)
    .digest('hex');

  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1));
}
```

Compare with a constant-time function and reject anything older than five minutes.

## Retries

A non-2xx response, or no response within ten seconds, is retried at 1, 5, 30
minutes, then hourly for 24 hours. Respond `2xx` before doing slow work: queue it.

## Order

Deliveries are not guaranteed to arrive in order. Use the event's `created` time, or
fetch the object, rather than assuming the last delivery you saw is the newest.
