---
title: Rate limits
section: Operations
order: 21
description: The numbers, the headers, and how to stay under them.
---

# Rate limits

Limits are per key, counted per second.

| Scope | Limit |
| --- | --- |
| `read` | 100 requests per second |
| `write` | 25 requests per second |
| `send` | 10 requests per second |

Every response includes the state:

```
RateLimit-Limit: 100
RateLimit-Remaining: 87
RateLimit-Reset: 0
```

`RateLimit-Reset` is seconds until the window refills, so a client that hits `429`
knows exactly how long to wait.

## Staying under the limit

- Batch reads with `limit=100` instead of fetching one object at a time.
- Cache customers; they change rarely.
- Do not poll for payments, use [webhooks](/docs/webhooks/).

## When you are limited

The `429` response carries the same headers, plus `Retry-After`. Wait that long,
then retry. Requests that arrive while limited are not queued.
