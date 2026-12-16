---
id: budget-purchase-record-goods-receipt
slug: record-goods-receipt
title: "Record a goods receipt"
meta_description: "Record accepted and rejected quantities for one delivery against an issued purchase order."
module: "Procurement"
stage: 05-budget-and-purchase
order: 17
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with Edit access to Financial & Procurement"]
status: In Review
last_verified: '2026-12-15'
related: [budget-purchase-check-supplier-invoice, budget-purchase-issue-purchase-order, budget-purchase-match-supplier-invoice]
prev: budget-purchase-issue-purchase-order
next: budget-purchase-check-supplier-invoice
tags: [Procurement agents, How-to, procurement, record-goods-receipt]
faq:
  - q: "Can I save a receipt without posting it?"
    a: "Yes. Select Save draft."
  - q: "What if a delivery note covers more than one PO?"
    a: "Record a separate receipt for each PO."
  - q: "Do rejected goods count as accepted for matching?"
    a: "No. The receipt check uses accepted quantities."
---

# Record a goods receipt

## Summary

Record what you accepted or rejected from a delivery so invoice matching can use the accepted quantities. Post one goods receipt per purchase order on the delivery note.

### When to record a goods receipt

Use a receipt for a delivery against an order with **3-way** matching. If 12 of 20 lobby chairs arrive and two are damaged, enter 10 under **Accepted** and two under **Rejected**. Don't count the eight chairs that haven't arrived in either field.

## Before you start

You need an open, [issued purchase order](issue-purchase-order.md) with **3-way** matching and quantities left to receive. Have the delivery note, actual counts, and reasons for any rejections ready.

- Article type: How-to
- Persona: Procurement agents
- Plan: [NEEDS VERIFICATION: plan tiers with Financial & Procurement.]
- Role: Workspace member with Edit access to Financial & Procurement. [NEEDS VERIFICATION: effective access in production.]

## Steps

1. Find your receipts: open **Goods receipts** under **Procurement** in the sidebar.

   ![Goods receipts list with the Record receipt button](../../assets/budget-purchase/goods-receipts.png)

2. Start this delivery's receipt: select **Record receipt**.
3. Link the delivery to its order: under **Purchase order**, select **Choose purchase order** and pick the PO.
4. Check the delivery date: review **Received on**.
5. Add the supplier's reference, if available: enter it in **Supplier delivery note**.
6. Count only this delivery: check every prefilled **Accepted** amount and enter only quantities you accepted. Don't post the receipt with counts that include undelivered goods.
7. Enter any **Rejected** quantities.
8. Explain any rejections: select a **Reason** for each rejected quantity.
9. Post the checked quantities: select **Post receipt**. If you're still confirming counts, select **Save draft** instead.

## Expected result

The posted receipt appears in **Goods receipts**. SpeCurate rechecks waiting supplier invoices against the accepted quantities. A draft doesn't count toward matching.

## Troubleshooting

- If you see **Nothing to receive**, check that you selected the right PO and that it still has open lines to receive.
- If you see **Enter an accepted or rejected quantity.**, enter the amount actually received or rejected.
- If you see **Partial quantity: enter the split per project.**, make the project quantities add up to the amount you entered for the line.

## FAQ

**Can I save a receipt without posting it?**

Yes. Select Save draft.

**What if a delivery note covers more than one PO?**

Record a separate receipt for each PO.

**Do rejected goods count as accepted for matching?**

No. The receipt check uses accepted quantities.

## Related articles

- [Check a supplier invoice against the order and delivery](check-a-supplier-invoice-against-the-order-and-delivery.md).
- [Issue a purchase order](issue-purchase-order.md).
- [Match a supplier invoice](match-supplier-invoice.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Workspace list, receipt entry, and empty state | [Production Goods receipts](https://app.specurate.com/procurement/goods-receipts), [capture](../../assets/budget-purchase/goods-receipts.png), and deployed [GoodsReceiptsPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/GoodsReceiptsPage.tsx). |
| Fields, project splits, draft, and posting | Deployed [GoodsReceiptSheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/GoodsReceiptSheet.tsx) and [GoodsReceiptsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/controllers/goods-receipts.controller.ts). |
| Partial delivery example, accepted versus rejected quantities, and posting for rematching | Deployed [GoodsReceiptSheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/GoodsReceiptSheet.tsx) and [goods receipts service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/goods-receipts.service.ts). |
| New receipts prefill open quantities; labels and the Edit access gate | Deployed [GoodsReceiptSheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/GoodsReceiptSheet.tsx), [procurement labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/procurement.json), and [licensed-feature guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/guards/licensed-feature.guard.ts). |

Last verified in prod: 2026-12-15 by Devin (workspace list only).

Self-check: Workspace list and entry button observed. [NEEDS VERIFICATION: capture the receipt form with an eligible PO and verify draft, posting, and invoice release using sample data. Check a delivery where an entire single-line group did not arrive: the editor can submit a zero-quantity line after overriding the prefill, but posting rejects zero-quantity lines.] No production records created. Screenshots are cropped to the page content, excluding the workspace and account controls.

Human-edited sections: None.

Reviewer: Stage 5 deployed-code review; human review pending.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
