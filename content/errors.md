---
title: Errors
section: Operations
order: 20
description: What each status means and what to do about it.
---

# Errors

Errors are JSON with a stable `code`, a human `message`, and the `field` when the
problem is one field.

```json
{
  "error": {
    "code": "amount_too_large",
    "message": "amount must be at most 999999999",
    "field": "lines[0].amount"
  }
}
```

## Status codes

| Status | Meaning | What to do |
| --- | --- | --- |
| `400` | the request is malformed | fix it, do not retry |
| `401` | missing or bad key | check the header |
| `403` | key lacks the scope | use a key with the scope |
| `404` | no such object | check the id |
| `409` | conflict, often an idempotency key reused with a new body | use a new key |
| `429` | rate limited | back off, see the headers |
| `500` | our fault | retry with backoff |

## Retrying

Retry `429` and `5xx`, never `4xx`. Use exponential backoff with jitter, and cap the
attempts. Because writes take an `Idempotency-Key`, a retry of a create is safe.

## Debugging

Every response carries `Request-Id`. Quote it when you ask for help; it ties the
request to the exact log line.
