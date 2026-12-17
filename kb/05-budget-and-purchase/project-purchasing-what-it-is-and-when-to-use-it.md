---
id: budget-purchase-project-purchasing-overview
slug: project-purchasing-what-it-is-and-when-to-use-it
title: "Project Purchasing: what it is and when to use it"
meta_description: "Choose where to request quotes, order approved FF&E, record deliveries, and check supplier invoices for your project."
module: Procurement
stage: 05-budget-and-purchase
order: 10
plans: ["Financial & Procurement for orders, receipts, and invoices; Collaboration for RFQ and Specifications access for draft edits and sending. [NEEDS VERIFICATION: confirm named production tiers.]"]
roles: ["Project access and permission for the action; issuing an order also requires cost access. [NEEDS VERIFICATION: confirm effective production role combinations.]"]
status: In Review
last_verified: null
related: [budget-purchase-turn-approved-selections-into-supplier-orders, budget-purchase-request-supplier-quotes, budget-purchase-record-goods-receipt, budget-purchase-match-supplier-invoice, budget-purchase-review-budget-analysis]
prev: budget-purchase-record-project-funding
next: budget-purchase-vendor-contacts-overview
tags: [Procurement agents, Feature overview, purchasing]
faq:
  - q: "Where should I start if I still need a quote?"
    a: "Start with a request for quote. A draft purchase order is for preparing an order, not asking for pricing."
  - q: "Does issuing a purchase order send it to the supplier?"
    a: "No. Issuing changes the order's status in SpeCurate. Save a PDF from Preview and share it separately."
  - q: "Should I use Purchasing to compare specified costs with the budget?"
    a: "Use Budget Analysis to compare specified costs with planned costs. Use Purchasing to work on quotes, orders, receipts, or supplier invoices."
---

# Project Purchasing: what it is and when to use it

## Summary

Move from a selection to an order, then keep track of what arrived and what the supplier billed. **Purchasing** is the project section for those records; use **Budget Analysis** instead when your question is how specified costs compare with the plan.

## Before you start

Open the project you are buying for. Work from the specifications when you are still selecting products or seeking approvals; open **Purchasing** when you are ready for quotes, orders, deliveries, or invoices.

- Article type: Feature overview
- Persona: Procurement agents
- Plans: The purchasing tabs use Financial & Procurement. **RFQ** uses Collaboration, and editing or sending a request also requires Specifications access. [NEEDS VERIFICATION: confirm which production tiers include these features.]
- Roles: You need project access and permission for the action. Issuing an order also requires cost access. [NEEDS VERIFICATION: confirm effective project and workspace role combinations.]

## Steps

Start with what you need from the supplier or what you need to record.

| Your situation | Where to start |
| --- | --- |
| You need pricing for a lobby lounge chair before you commit. | [Request quotes from suppliers](request-supplier-quotes.md). |
| Your guest-room lights are approved and you need to buy the remaining quantity. | Begin in **Spec approved** and [turn approved selections into supplier orders](turn-approved-selections-into-supplier-orders.md). |
| Your supplier delivered part of a casegoods order that uses three-way matching. | [Record a goods receipt](record-goods-receipt.md) to record what was accepted or rejected. |
| The invoice for the corridor carpet arrives. | [Match the supplier invoice](match-supplier-invoice.md) against the order and, for three-way matching, the receipt. |

[NEEDS VERIFICATION: walk the populated project Purchasing tabs, including RFQ, order creation and output, receipt posting, and invoice matching.]

## Expected result

You have a place to start for each stage of a purchase. A quote request asks for pricing; a purchase order records what you intend to buy. The receipt records what arrived, and invoice matching checks the supplier's bill against the relevant purchasing records.

## Troubleshooting

Check the job and the access you need before switching tabs. If you cannot find **RFQ**, check Collaboration access rather than trying to request pricing through **Purchase orders**. If **Purchasing** doesn't answer whether your selections are within budget, [compare planned and specified costs](review-budget-analysis.md) instead.

## FAQ

### Where should I start if I still need a quote?

Start with a request for quote. A draft purchase order is for preparing an order, not asking for pricing.

### Does issuing a purchase order send it to the supplier?

No. Issuing changes the order's status in SpeCurate. Save a PDF from **Preview** and share it separately.

### Should I use Purchasing to compare specified costs with the budget?

Use Budget Analysis to compare specified costs with planned costs. Use Purchasing to work on quotes, orders, receipts, or supplier invoices.

## Related articles

If your selections are approved, [turn them into supplier orders](turn-approved-selections-into-supplier-orders.md). If you need quotes first, [review your supplier contacts](vendor-contacts-what-they-are-and-when-to-use-them.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Project tabs and separate license checks | [Project purchasing header](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/purchasing/_components/ProjectPurchasingHeader.tsx), [project labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json), [procurement labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/procurement.json), [RFQ labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/rfq.json), and [RFQ controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/rfq/rfq.controller.ts). |
| Quote, order, receipt, and matching are separate tasks | [RFQ](request-supplier-quotes.md#evidence-log), [order](issue-purchase-order.md#evidence-log), [receipt](record-goods-receipt.md#evidence-log), and [invoice](match-supplier-invoice.md#evidence-log) evidence; workspace list observations do not establish populated project behavior. |
| Issuance requires cost access and changes order status without sending it | [Purchase order controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/controllers/purchase-orders.controller.ts) and [lifecycle service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/purchase-order-lifecycle.service.ts). |
| Budget Analysis answers a different question | [Budget Analysis evidence](review-budget-analysis.md#evidence-log). |

Last verified in production: Not yet verified for this article. Existing workspace list observations were recorded on 2026-12-15; no new walkthrough or screenshots.

Reviewer: Stage 5 deployed-code review; human review pending.

Human-edited sections: None.
