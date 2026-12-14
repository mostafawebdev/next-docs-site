---
title: Ledger API
section: Start here
order: 1
description: Invoicing for products that cannot afford to lose a number.
---

# Ledger API

Ledger is an invoicing API. You create customers, put line items on invoices, send
them, and record what gets paid. Every amount is an integer in the smallest unit of
the currency, so nothing is ever rounded on the way through.

This documentation is a working demo: nine pages, a sidebar, anchors, previous and
next links, and a search box that runs entirely in the browser.

## What it is good at

- **Money that adds up.** Integer amounts, a currency per invoice, and totals the
  API computes rather than trusts.
- **Idempotent writes.** Every `POST` takes an `Idempotency-Key`, so a retry after a
  timeout cannot create a second invoice.
- **Events you can trust.** Webhooks are signed and retried with backoff for 24
  hours.

## How the docs are built

Each page is a markdown file with a little front matter:

```markdown
---
title: Authentication
section: Start here
order: 3
---
```

At build time the site reads the folder, renders the markdown, gives every heading
an id for the anchor links, builds the sidebar from the `section` and `order`
fields, works out previous and next from that order, and writes a search index to
`public/search-index.json`. The whole site is exported as static files: no server
runs when you read it.

## Where to go next

Start with [Getting started](/docs/getting-started/) if you want to make your first
request, or read [Invoices](/docs/invoices/) if you already have a key.
