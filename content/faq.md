---
title: FAQ
section: Reference
order: 31
description: The questions that come up most.
---

# FAQ

## Is there a sandbox?

Yes. Test keys start with `sk_test_` and never send email or move money. There is no
separate host.

## How do I record a partial payment?

`POST /v1/invoices/{id}/payments` with the amount. `amount_due` drops and the state
stays `open` until it reaches zero.

## Can I change an invoice after sending it?

No. Void it and create a new one, or issue a credit note. Sent invoices are a record
of what the customer was told.

## What happens at the due date?

Nothing automatic. The invoice stays `open` and shows as overdue. Move it to
`uncollectible` yourself if you decide to write it off.

## Do you support multiple currencies on one invoice?

No. One currency per invoice, set when it is created. Amounts in different currencies
are different invoices.

## How long are webhook events kept?

Seven days. After that the event can be fetched from the API but not re-delivered.
