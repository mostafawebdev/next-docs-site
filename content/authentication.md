---
title: Authentication
section: Start here
order: 3
description: Bearer keys, scopes, and how to rotate one without downtime.
---

# Authentication

Every request carries a bearer token:

```
Authorization: Bearer sk_live_...
```

A missing key returns `401`, a key without the scope you need returns `403`.

## Scopes

| Scope | Allows |
| --- | --- |
| `read` | every `GET` |
| `write` | create and update customers, invoices, payments |
| `send` | send invoices and credit notes |
| `admin` | keys, webhook endpoints, settings |

Give each service the smallest set it needs. A worker that sends invoices does not
need `admin`.

## Rotating a key

1. Create the new key. Both keys work at once.
2. Deploy it to every service.
3. Watch the old key's `last_used_at` in the dashboard until it stops moving.
4. Revoke the old key.

Revoking is immediate. A request already in flight finishes; the next one fails.

## Test and live

Test keys never send real email and never move money. The objects are shaped the
same, so a test that passes against a test key is a fair rehearsal.

## What not to do

- Do not put a key in a URL. It ends up in logs, in browser history and in the
  `Referer` header of anything the page loads.
- Do not share one key across customers. Use one per integration, so revoking one
  does not break the others.
