---
title: Changelog
section: Reference
order: 30
description: What changed, newest first.
---

# Changelog

## 2026-12-01

- Credit notes can now be applied to a partially paid invoice.
- `GET /v1/invoices` accepts `status` as a repeated parameter.

## 2026-10-15

- `Idempotency-Key` is required on every `POST`. Keys are kept for 24 hours.
- Added `Request-Id` to every response.

## 2026-08-02

- New scope `send`, separate from `write`, so a worker can send without being able to
  edit drafts.
- Webhook retries extended from 6 hours to 24 hours.

## 2026-05-20

- `amount_due` is now computed on read rather than stored, which fixes a rounding
  drift after partial payments.
