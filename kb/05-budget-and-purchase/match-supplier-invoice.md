---
id: budget-purchase-match-supplier-invoice
slug: match-supplier-invoice
title: "Match a supplier invoice"
meta_description: "Enter a supplier invoice against a purchase order and check whether the match is ready to pay."
module: "Procurement"
stage: 05-budget-and-purchase
order: 12
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with access to Financial & Procurement and permission to submit supplier invoices"]
status: In Review
last_verified: '2026-12-15'
related: [budget-purchase-issue-purchase-order, budget-purchase-record-goods-receipt]
prev: budget-purchase-record-goods-receipt
next: budget-purchase-project-purchasing-overview
tags: [procurement, match-supplier-invoice]
faq:
  - q: "What does three-way matching compare?"
    a: "It compares ordered quantities, accepted receipt quantities, and what the supplier billed."
  - q: "What if the PO does not require receipts?"
    a: "The invoice is checked against the PO without requiring a goods receipt."
  - q: "Does submitting pay the invoice?"
    a: "No. Submitting runs the match. Recording a payment is separate."
---

# Match a supplier invoice

## Summary

Enter the supplier invoice against its purchase order and select **Submit** to run the match. If the PO uses three-way matching, billed goods also need to match accepted receipt quantities.

## Before you start

Have the supplier’s invoice and an issued purchase order. If the PO uses **3-way** invoice matching, record accepted goods when they arrive.

### Know what the match is checking

In two-way matching, SpeCurate checks what the supplier billed against what you ordered, including quantities and unit prices. Three-way matching adds a check against accepted goods. Rejected goods don't count toward that check.

**Example:** You ordered 10 chairs and the supplier bills for all 10, but you've only accepted six. With three-way matching, the invoice can show **Waiting for goods** even though it agrees with the order. Check whether a [goods receipt](record-goods-receipt.md) still needs to be posted. If the other chairs haven't arrived or were rejected, don't mark them accepted just to clear the match.

When the invoice is **Ready to pay**, continue with your payment process. Submitting the invoice for matching does not pay it.

## Steps

1. In the sidebar, open **Procurement** and select **Supplier invoices**.

   ![Supplier invoices list with the Enter invoice button and matching status counts](../../assets/budget-purchase/supplier-invoices.png)

2. Select **Enter invoice**.
3. Choose the **Purchase order**.
4. Check the **Supplier invoice number** and invoice date against the supplier’s document.
5. Enter the billed lines, charges, and tax from the invoice.
6. Select **Submit**.
7. Open the submitted invoice and check **Match by line** for any differences.

## Expected result

The invoice appears in **Supplier invoices**. **Ready to pay** means the payable checks passed; it does not mean a payment was made.

## Troubleshooting

- If it is **Waiting for goods**, check whether the matching receipt has been posted and whether enough goods were accepted.
- If the invoice shows a difference, compare the supplier’s invoice with the PO and receipt. Fix the source of the difference before recording payment.

## FAQ

**What does three-way matching compare?**

It compares ordered quantities, accepted receipt quantities, and what the supplier billed.

**What if the PO does not require receipts?**

The invoice is checked against the PO without requiring a goods receipt.

**Does submitting pay the invoice?**

No. Submitting runs the match. Recording a payment is separate.

## Related articles

- [Issue a purchase order](issue-purchase-order.md).
- [Record a goods receipt](record-goods-receipt.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Workspace list, entry, and summary labels | [Production Supplier invoices](https://app.specurate.com/procurement/supplier-invoices), [capture](../../assets/budget-purchase/supplier-invoices.png), and deployed [SupplierInvoicesPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoicesPage.tsx). |
| Entry fields, submission, and match | Deployed [SupplierInvoiceSheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoiceSheet.tsx), [SupplierInvoicePage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoicePage.tsx), and [SupplierInvoicesController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/controllers/supplier-invoices.controller.ts). |
| Two-way and three-way comparisons, quantity and unit-price checks, and waiting for accepted goods | Deployed [invoice match evaluator](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/procurement-match.evaluator.ts) and [SupplierInvoicePage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoicePage.tsx). |

Last verified in prod: 2026-12-15 by Devin (workspace list only).

Self-check: Workspace list and entry button observed. [NEEDS VERIFICATION: capture the populated invoice form and a submitted match using sample data. Verify receipt-dependent and receipt-free POs, tolerance and exception actions, and the advance and payment paths separately.] No production records created. Screenshots are cropped to the page content, excluding the workspace and account controls.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
