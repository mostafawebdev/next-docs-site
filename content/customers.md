---
title: Customers
section: Core resources
order: 10
description: Who an invoice is for.
---

# Customers

A customer is a name, an optional email, and an optional address. Invoices point at
a customer id; deleting a customer never deletes their invoices.

## Create

```json
{
  "name": "Northline Logistics",
  "email": "billing@northline.example",
  "address": {
    "line1": "14 Corniche El Nil",
    "city": "Cairo",
    "country": "EG"
  }
}
```

## Update

`POST /v1/customers/{id}` replaces the fields you send and leaves the rest alone.
Send `null` to clear a field.

## List

`GET /v1/customers?limit=50&starting_after=cus_8f2a` pages forward. The response has
`has_more` and the id to pass as `starting_after`.

## Search

`GET /v1/customers?email=billing@northline.example` is an exact match. `name`
searches a prefix, which is enough for a typeahead and cheap enough to run on every
keystroke.
