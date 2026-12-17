---
id: budget-purchase-turn-approved-selections-into-supplier-orders
slug: turn-approved-selections-into-supplier-orders
title: "Turn approved selections into supplier orders"
meta_description: "Prepare and issue supplier orders from approved FF&E selections without re-entering the items you still need to buy."
module: Procurement
stage: 05-budget-and-purchase
order: 14
plans: ["Financial & Procurement. [NEEDS VERIFICATION: confirm named production tiers.]"]
roles: ["Project access and permission to create and issue orders; issue requires cost access. [NEEDS VERIFICATION: confirm effective production role combinations.]"]
status: In Review
last_verified: null
related: [budget-purchase-project-purchasing-overview, budget-purchase-create-draft-purchase-orders, budget-purchase-issue-purchase-order, budget-purchase-record-goods-receipt]
prev: budget-purchase-request-supplier-quotes
next: budget-purchase-create-draft-purchase-orders
tags: [Procurement agents, Use-case guide, purchase orders]
faq:
  - q: "Can I select lines from more than one supplier?"
    a: "Yes. Review the supplier groups before you create the drafts; SpeCurate prepares separate drafts by supplier."
  - q: "Do I order the full specified quantity again?"
    a: "Check To purchase for the remaining quantity before you create a draft."
  - q: "Is issuing an order the same as sending it?"
    a: "No. Issue the order in SpeCurate, save a PDF from Preview, and share it separately."
---

# Turn approved selections into supplier orders

## Summary

Turn approved FF&E selections into draft purchase orders using the quantities left to buy. Review the drafts by supplier, issue each order when ready, then download its PDF to share separately.

### Why this matters

An approved specification tells you what the project needs, but it doesn't tell a supplier to ship anything. Working from the remaining quantities helps you avoid ordering the full specification again when part of it has already been ordered.

### Good for

- Ordering approved guest-room fixtures from more than one supplier.
- Buying the remaining units when an earlier order covered part of a selection.
- Checking shipping and payment details before you issue a supplier's order.

### Example scenario

A hotel renovation team has approved guest-room reading lights and lounge chairs. Its procurement agent checks the remaining quantities, reviews the draft for each supplier, and issues and downloads each order separately.

## Before you start

Have approved specification lines, identified suppliers, and the shipping and payment details you want on the orders.

- Article type: Use-case guide
- Persona: Procurement agents
- Plans: Financial & Procurement. [NEEDS VERIFICATION: confirm named production tiers.]
- Roles: You need access to the project and permission to create and issue orders. Issuing also requires cost access. [NEEDS VERIFICATION: confirm effective project and workspace role combinations.]
- Time to complete: [NEEDS VERIFICATION: time a populated walkthrough before estimating.]

## Steps

Prepare orders from the quantities you still need rather than starting again from the original schedule.

1. Identify what is left to buy. In **Purchasing** → **Spec approved**, select the lines for this order and check **To purchase**.
2. Check which supplier gets each line. Select **Create PO** and review the groups before you [create the drafts](create-draft-purchase-orders.md).
3. Confirm what each supplier should fulfill. Open the draft in **Purchase orders**, then check the lines, delivery details, and payment terms using [Issue a purchase order](issue-purchase-order.md).
4. Make the reviewed order official. Select **Issue** when ready; the draft issues without a separate confirmation.
5. Prepare the supplier's copy. Open **Preview**, select **Print or save as PDF**, and save a PDF in your print dialog to share separately.

[NEEDS VERIFICATION: walk approval eligibility, remaining quantities, multi-supplier grouping, issuing, and PDF output on a populated production project.]

### Tips from the team

- Compare each line's unit and remaining quantity with what you intend to buy before creating drafts.
- Review drafts supplier by supplier; use the same review pass to check delivery and payment terms before issuing.

## Expected result

Each draft you issue becomes an issued order. The PDF you save is the copy you can share with that supplier.

### Things to know

Creating a draft doesn't issue the order, and issuing doesn't send it. If you still need pricing before you commit, [request a supplier quote](request-supplier-quotes.md) instead of treating an order as a quote request.

## Troubleshooting

If an approved selection isn't available to order, check for a remaining quantity before assuming it needs another draft. If **Issue** doesn't complete, review the problems shown on the order and correct the draft before trying again. [NEEDS VERIFICATION: check production issue validation messages and permission refusals.]

## FAQ

### Can I select lines from more than one supplier?

Yes. Review the supplier groups before you create the drafts; SpeCurate prepares separate drafts by supplier.

### Do I order the full specified quantity again?

Check **To purchase** for the remaining quantity before you create a draft.

### Is issuing an order the same as sending it?

No. Issue the order in SpeCurate, save a PDF from **Preview**, and share it separately.

## Related articles

See [Project Purchasing](project-purchasing-what-it-is-and-when-to-use-it.md) for the full workflow. When the supplier delivers the goods, [record a goods receipt](record-goods-receipt.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Project approved board, remaining quantities, and supplier groups | [Project approved board](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/ReadyToOrderPage.tsx), [draft dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/CreatePurchaseOrdersDialog.tsx), [procurement labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/procurement.json), and [draft preview](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/purchase-order-drafts-preview.util.ts). See the [workspace list capture and draft evidence](create-draft-purchase-orders.md#evidence-log). |
| Order details, issue validation and PDF are separate from delivery | [Order page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/PurchaseOrderPage.tsx), [issue controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/controllers/purchase-orders.controller.ts), and [lifecycle service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/purchase-order-lifecycle.service.ts); see [issue evidence](issue-purchase-order.md#evidence-log). |

Last verified in production: Not yet verified for this article. No new screenshots or end-to-end walkthrough.

Reviewer: Stage 5 deployed-code review; human review pending.

Human-edited sections: None.
