---
id: budget-purchase-match-supplier-invoice
slug: match-supplier-invoice
title: "Match a supplier invoice"
meta_description: "Enter a supplier invoice against a purchase order and check whether the match is ready to pay."
module: "Procurement"
stage: 05-budget-and-purchase
order: 19
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with Financial & Procurement edit access and supplier-cost access"]
status: In Review
last_verified: '2026-12-15'
related: [budget-purchase-check-supplier-invoice, budget-purchase-issue-purchase-order, budget-purchase-record-goods-receipt, admin-workspace-and-project-access-overview]
prev: budget-purchase-check-supplier-invoice
next: admin-workspace-and-project-access-overview
tags: [Financial people, How-to, procurement, match-supplier-invoice]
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

Check a supplier bill against the purchase order before you pay it. Enter and submit the invoice to see differences; three-way matching also checks whether enough goods have been accepted.

### Why/when

If a supplier bills for 10 lobby chairs but you've only accepted six, a three-way match can show **Waiting for goods** even when the bill agrees with the order. Check the goods receipt before continuing with payment.

## Before you start

Have the supplier's bill and an open, issued purchase order (PO). If the PO uses three-way matching, [record a goods receipt](record-goods-receipt.md) when you accept the goods.

- Article type: How-to
- Persona: Financial people
- Plan: [NEEDS VERIFICATION: exact plan tiers with Financial & Procurement.]
- Role: You need **Financial & Procurement** at **Edit** and access to **Supplier costs** to enter and submit invoices.

[NEEDS VERIFICATION: The workspace list was observed in production. Verify invoice entry, submission and both match paths on authorized sample data, and capture the form and match details.]

## Steps

1. In the sidebar, open **Procurement**.
2. Select **Supplier invoices** to see the workspace list.

   ![Supplier invoices list with the Enter invoice button and matching status counts](../../assets/budget-purchase/supplier-invoices.png)

3. Start a new entry with **Enter invoice**.
4. Select the order the bill is for using **Choose purchase order**.
5. Check the **Supplier invoice number** against the supplier's document.
6. Set **Invoice date** to the date on the bill.
7. Enter the billed lines under **Lines**.
8. Enter any charges and tax from the bill under **Soft costs, tax & deductions**.
9. Select **Submit** to run the match.
10. Review **Match by line** on the submitted invoice for differences.

## Expected result

The invoice appears in **Supplier invoices** with its match status. **Ready to pay** means the payable checks passed; submitting the invoice does not record a payment.

## Troubleshooting

- If it is **Waiting for goods**, check whether the matching receipt has been posted and whether enough goods were accepted.
- If the invoice shows a difference, check billed quantities and unit prices against the PO. For three-way matching, also check accepted quantities on the receipt.

## FAQ

### What does three-way matching compare?

It compares ordered quantities, accepted receipt quantities, and what the supplier billed.

### What if the PO does not require receipts?

The invoice is checked against the PO without requiring a goods receipt.

### Does submitting pay the invoice?

No. Submitting runs the match. Recording a payment is separate.

## Related articles

- [Check a supplier invoice against the order and delivery](check-a-supplier-invoice-against-the-order-and-delivery.md).
- If the match is waiting for goods you've accepted, [record a goods receipt](record-goods-receipt.md), then check the invoice status again.
- Next in the journey: [Workspace and project access: what they are and when to use them](../06-administer-and-integrate/workspace-and-project-access-what-they-are-and-when-to-use-them.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Workspace list, entry, and summary labels | [Production Supplier invoices](https://app.specurate.com/procurement/supplier-invoices), [capture](../../assets/budget-purchase/supplier-invoices.png), and deployed [SupplierInvoicesPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoicesPage.tsx). |
| Entry fields, submission, and match | Deployed [SupplierInvoiceSheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoiceSheet.tsx), [SupplierInvoicePage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoicePage.tsx), and [SupplierInvoicesController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/controllers/supplier-invoices.controller.ts). |
| Two-way and three-way comparisons, quantity and unit-price checks, and waiting for accepted goods | Deployed [invoice match evaluator](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/procurement-match.evaluator.ts) and [SupplierInvoicePage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoicePage.tsx). |
| Open order and Supplier costs access required for invoice writes | Deployed [invoice write service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/supplier-invoices-write.service.ts) and [invoice actions](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/supplier-invoices-actions.service.ts). |

Last verified in prod: 2026-12-15 by Devin (workspace list only).

Self-check: Workspace list and entry button observed. [NEEDS VERIFICATION: capture the populated invoice form and a submitted match using sample data. Verify receipt-dependent and receipt-free POs, tolerance and exception actions, and the advance and payment paths separately.] No production records created. Screenshots are cropped to the page content, excluding the workspace and account controls.

Human-edited sections: None.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
