---
id: budget-purchase-issue-purchase-order
slug: issue-purchase-order
title: "Issue a purchase order"
meta_description: "Review and issue a draft purchase order, then save a PDF copy to send to your supplier."
module: "Procurement"
stage: 05-budget-and-purchase
order: 16
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with Edit access to Financial & Procurement and visibility into Supplier costs"]
status: In Review
last_verified: '2026-12-15'
related: [budget-purchase-turn-approved-selections-into-supplier-orders, budget-purchase-create-draft-purchase-orders, budget-purchase-record-goods-receipt, budget-purchase-match-supplier-invoice]
prev: budget-purchase-create-draft-purchase-orders
next: budget-purchase-record-goods-receipt
tags: [Procurement agents, How-to, procurement, issue-purchase-order]
faq:
  - q: "Does SpeCurate email the supplier when I issue the PO?"
    a: "No. Save a PDF from Preview and send it separately."
  - q: "Can I correct an issued PO?"
    a: "Use Revise when available. The current revision stays effective until the new one is issued."
  - q: "Do all POs need goods receipts?"
    a: "No. With 2-way matching, invoices are checked against the purchase order without a receipt."
---

# Issue a purchase order

## Summary

Turn a reviewed draft into an issued purchase order. Then save a PDF from **Preview** and send it to your supplier yourself; issuing the order doesn't email them.

### When to issue an order

Issue an order when the lines, delivery information, and payment terms are ready for the supplier. If a lobby furniture order will arrive in several shipments, choose **3-way** matching when you want invoices checked against both the PO and the quantities your team accepts on receipts. Use **2-way** when an invoice should be checked against the PO without a receipt.

## Before you start

[Create a draft purchase order](create-draft-purchase-orders.md) first. Have the supplier and delivery information ready, and agree with your team on how to check invoices.

- Article type: How-to
- Persona: Procurement agents
- Plan: [NEEDS VERIFICATION: plan tiers with Financial & Procurement.]
- Role: Workspace member with Edit access to Financial & Procurement and visibility into **Supplier costs**. [NEEDS VERIFICATION: effective access in production.]

## Steps

1. Find your order: open **Purchase orders** under **Procurement** in the sidebar.

   ![Purchase orders list, with a link back to Spec approved](../../assets/budget-purchase/purchase-orders.png)

2. Select the order: open the draft you want to issue.
3. Check what you're ordering: review **Line items** on the **Order** tab.
4. Check where the goods will go: review **Supplier & delivery**.
5. Check the payment schedule: review **Payment terms**.
6. Choose how bills will be checked: select **2-way** or **3-way** under **Invoice matching**.
7. Issue the order: select **Issue** when you're ready. This issues the draft without a separate confirmation.
8. Open the supplier copy: select **Preview**.
9. Save a copy to send: select **Print or save as PDF** and save the document as a PDF in the print dialog.

## Expected result

The purchase order is issued and can be used for invoice matching. The supplier doesn't receive it until you send the PDF. If you chose **3-way** matching, [record a goods receipt](record-goods-receipt.md) when a delivery arrives.

## Troubleshooting

- If you see **No purchase orders yet**, create a draft from **Spec approved**.
- If the draft is missing from the list, clear a filter or change your search.
- If you see **Add at least one line.**, add an order line before issuing.
- If you see **You have no access to Supplier costs.**, ask your workspace admin to check your access.

## FAQ

**Does SpeCurate email the supplier when I issue the PO?**

No. Save a PDF from Preview and send it separately.

**Can I correct an issued PO?**

Use Revise when available. The current revision stays effective until the new one is issued.

**Do all POs need goods receipts?**

No. With 2-way matching, invoices are checked against the purchase order without a receipt.

## Related articles

- [Turn approved selections into supplier orders](turn-approved-selections-into-supplier-orders.md).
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
| Direct draft issuance, Preview and print/save PDF, and access requirements | Deployed [PurchaseOrderPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/PurchaseOrderPage.tsx), [supplier document preview](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/PurchaseOrderPreview.tsx), [procurement labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/procurement.json), [issuance validation and cost visibility](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/purchase-order-lifecycle.service.ts), and [licensed-feature guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/guards/licensed-feature.guard.ts). |

Last verified in prod: 2026-12-15 by Devin (workspace list only).

Self-check: Workspace list and empty state observed. [NEEDS VERIFICATION: open a sample draft; check match mode, direct issuance, Preview and PDF output, and issued status without sending it to a supplier; capture the draft and result.] No production records created. Screenshots are cropped to the page content, excluding the workspace and account controls.

Human-edited sections: None.

Reviewer: Stage 5 deployed-code review; human review pending.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
