---
title: Invoices
section: Core resources
order: 11
description: Line items, totals, and the draft-to-paid lifecycle.
---

# Invoices

An invoice is a list of lines and a state. The API computes the totals; you never
send them.

## States

| State | Means |
| --- | --- |
| `draft` | editable, nothing has been sent |
| `open` | sent, waiting to be paid |
| `paid` | paid in full |
| `void` | cancelled before payment |
| `uncollectible` | written off after the due date |

Only `draft` invoices can be edited. Sending one moves it to `open` and locks the
lines, because a customer has already seen them.

## Totals

Every amount is an integer in the currency's smallest unit. Totals are computed from
the lines, then tax, then discounts, in that order:

```json
{
  "subtotal": 420000,
  "tax": 58800,
  "total": 478800,
  "amount_paid": 0,
  "amount_due": 478800
}
```

`amount_due` is `total - amount_paid`. Partial payments are allowed and move
`amount_paid` without changing the state until it reaches `total`.

## Idempotency

Every `POST /v1/invoices` accepts an `Idempotency-Key` header. The same key with the
same body returns the original invoice instead of creating a second one. The same
key with a different body returns `409`.

## Credit notes

To reduce what a customer owes after an invoice is sent, create a credit note
against it. The invoice's `amount_due` drops; the original total never changes.
