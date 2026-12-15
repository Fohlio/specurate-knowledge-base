---
id: budget-purchase-issue-purchase-order
slug: issue-purchase-order
title: "Issue a purchase order"
meta_description: "Review a draft purchase order, issue it, and download a PDF to send to your supplier."
module: "Procurement"
stage: 05-budget-and-purchase
order: 10
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with access to Financial & Procurement and permission to issue purchase orders"]
status: In Review
last_verified: '2026-12-15'
related: [budget-purchase-create-draft-purchase-orders, budget-purchase-record-goods-receipt, budget-purchase-match-supplier-invoice]
prev: budget-purchase-create-draft-purchase-orders
next: budget-purchase-record-goods-receipt
tags: [procurement, issue-purchase-order]
faq:
  - q: "Does SpeCurate email the supplier when I issue the PO?"
    a: "No. Download the PDF and send it separately."
  - q: "Can I correct an issued PO?"
    a: "Use Revise when available. The current revision stays effective until the new one is issued."
  - q: "Do all POs need goods receipts?"
    a: "No. When Record goods receipts is off, invoices are checked against the purchase order without a receipt."
---

# Issue a purchase order

## Summary

Open a draft in **Purchase orders**, review it, and select **Issue**. Download the PDF and send it to your supplier yourself; SpeCurate does not email purchase orders.

## Before you start

[Create a draft purchase order](create-draft-purchase-orders.md) first. Have the supplier and delivery information ready.

### Decide how you'll check invoices

A draft is where you review the order. Issue it once the lines, delivery information, and payment details are ready for your supplier. Issuing and sending are separate: after issuing, download the PDF and send it through your usual supplier channel.

- **3-way**: Check the supplier's bill against both the order and the quantities you accept. For example, if you're ordering furniture in several deliveries, record what you accept from each delivery so the invoice check has those quantities.
- **2-way**: Check the invoice against the order without requiring a receipt.

Agree on which check your team needs before issuing, so whoever handles deliveries knows whether to [post a goods receipt](record-goods-receipt.md).

## Steps

1. In the sidebar, open **Procurement** and select **Purchase orders**.

   ![Purchase orders list, with a link back to Spec approved](../../assets/budget-purchase/purchase-orders.png)

2. Open the draft you want to issue.
3. Review **Lines** and the delivery and payment details under **Order**.
4. Under **Invoice matching**, check whether **2-way** or **3-way** is selected. Choose **3-way** if invoices for goods must be matched against accepted receipts.
5. Select **Issue** and review the confirmation.
6. Confirm the issue.
7. Select **PDF** to download a copy for your supplier.

## Expected result

The purchase order is issued. It can be used for invoice matching and, if it uses **3-way** matching, for recording deliveries.

## Troubleshooting

- If you see **No purchase orders yet**, create a draft from **Spec approved**.
- If the draft is missing from the list, check **Filter** or clear the search.
- If the PO cannot be issued, review the delivery and line information identified by the app.

## FAQ

**Does SpeCurate email the supplier when I issue the PO?**

No. Download the PDF and send it separately.

**Can I correct an issued PO?**

Use Revise when available. The current revision stays effective until the new one is issued.

**Do all POs need goods receipts?**

No. When Record goods receipts is off, invoices are checked against the purchase order without a receipt.

## Related articles

- [Create draft purchase orders](create-draft-purchase-orders.md).
- [Record a goods receipt](record-goods-receipt.md).
- [Match a supplier invoice](match-supplier-invoice.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Workspace list and draft entry | [Production Purchase orders](https://app.specurate.com/procurement/purchase-orders), [capture](../../assets/budget-purchase/purchase-orders.png), and deployed [PurchaseOrdersPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/PurchaseOrdersPage.tsx). |
| Order details, receipt setting, issue, PDF, and revisions | Deployed [PurchaseOrderPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/PurchaseOrderPage.tsx), [PurchaseOrderOrderTab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/PurchaseOrderOrderTab.tsx), and [PurchaseOrdersController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/controllers/purchase-orders.controller.ts). |
| Issuing versus sending, and choosing two-way or three-way matching before issue | Deployed [PurchaseOrderPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/PurchaseOrderPage.tsx), [PurchaseOrderOrderTab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/PurchaseOrderOrderTab.tsx), and [purchase order lifecycle](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/purchase-order-lifecycle.service.ts). |

Last verified in prod: 2026-12-15 by Devin (workspace list only).

Self-check: Workspace list and empty state observed. [NEEDS VERIFICATION: open a sample draft; check match mode, exact issue confirmation, PDF contents, and issued status without sending it to a supplier; capture the draft and result.] No production records created. Screenshots are cropped to the page content, excluding the workspace and account controls.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
