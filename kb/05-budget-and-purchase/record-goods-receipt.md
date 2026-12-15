---
id: budget-purchase-record-goods-receipt
slug: record-goods-receipt
title: "Record a goods receipt"
meta_description: "Record accepted and rejected quantities for one delivery against an issued purchase order."
module: "Procurement"
stage: 05-budget-and-purchase
order: 11
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with access to Financial & Procurement and permission to post goods receipts"]
status: In Review
last_verified: '2026-12-15'
related: [budget-purchase-issue-purchase-order, budget-purchase-match-supplier-invoice]
prev: budget-purchase-issue-purchase-order
next: budget-purchase-match-supplier-invoice
tags: [procurement, record-goods-receipt]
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

Use **Record receipt** to record what you accepted or rejected from a delivery. Record a separate receipt for each purchase order on the delivery note.

## Before you start

You need an issued purchase order that uses **3-way** invoice matching and still has quantities to receive. Have the delivery note and actual counts ready.

### Record this delivery, not the full order

When an order comes in more than one shipment, record only what arrived in this one. Count goods you can keep under **Accepted**. Put goods you can't accept under **Rejected** and record the reason. Goods that haven't arrived aren't rejected, so don't include them in either amount.

**Example:** You ordered 20 chairs. Twelve arrive, but two are damaged and you reject them. Record 10 accepted and two rejected. Don't enter the eight chairs that haven't arrived. Only the 10 accepted chairs count toward the receipt check for invoices.

Use **Save draft** if you're still confirming counts. Once they're correct, use **Post receipt** so the accepted quantities can count toward [invoice matching](match-supplier-invoice.md).

## Steps

1. In the sidebar, open **Procurement** and select **Goods receipts**.

   ![Goods receipts list with the Record receipt button](../../assets/budget-purchase/goods-receipts.png)

2. Select **Record receipt**.
3. Choose the **Purchase order**.
4. Check **Received on** and enter the **Supplier delivery note**, if available.
5. Enter the **Accepted** and **Rejected** quantities for each delivered line. If goods were rejected, record the **Reason**.
6. Select **Post receipt**.

## Expected result

The receipt appears in **Goods receipts**. Accepted quantities can satisfy the receipt check for waiting supplier invoices.

## Troubleshooting

- If you see **Nothing to receive**, check that you selected the right PO and that it still has open lines to receive.
- If you see **Enter an accepted or rejected quantity.**, enter the amount actually received or rejected.
- If a partial quantity is split across projects, make sure the project quantities add up to the amount entered for that line.

## FAQ

**Can I save a receipt without posting it?**

Yes. Select Save draft.

**What if a delivery note covers more than one PO?**

Record a separate receipt for each PO.

**Do rejected goods count as accepted for matching?**

No. The receipt check uses accepted quantities.

## Related articles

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

Last verified in prod: 2026-12-15 by Devin (workspace list only).

Self-check: Workspace list and entry button observed. [NEEDS VERIFICATION: capture the receipt form with an eligible PO and verify draft, posting, and invoice release using sample data.] No production records created. Screenshots are cropped to the page content, excluding the workspace and account controls.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
