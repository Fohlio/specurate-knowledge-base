---
id: budget-purchase-check-supplier-invoice
slug: check-a-supplier-invoice-against-the-order-and-delivery
title: "Check a supplier invoice against the order and delivery"
meta_description: "Check what a supplier billed against your purchase order and, for three-way matching, the goods your team accepted."
module: Procurement
stage: 05-budget-and-purchase
order: 18
plans: ["[NEEDS VERIFICATION: plan tiers for Financial & Procurement]"]
roles: ["Financial & Procurement access, access to the relevant order and invoice, and permission to view supplier costs and submit supplier invoices"]
status: In Review
last_verified: null
related: [budget-purchase-project-purchasing-overview, budget-purchase-issue-purchase-order, budget-purchase-record-goods-receipt, budget-purchase-match-supplier-invoice, budget-purchase-project-financials-overview]
prev: budget-purchase-record-goods-receipt
next: budget-purchase-match-supplier-invoice
tags: [Financial people, Use-case guide, procurement, supplier invoices]
faq:
  - q: "Do I need a receipt for every invoice?"
    a: "No. Two-way matching checks the invoice against the order without a receipt. Three-way matching also checks accepted goods."
  - q: "Do rejected items count toward the receipt check?"
    a: "No. Three-way matching uses accepted quantities, not rejected quantities."
  - q: "Does Ready to pay mean the supplier has been paid?"
    a: "No. The match passed; payment is separate."
---

# Check a supplier invoice against the order and delivery

## Summary

Check what a supplier billed before you pay it. Match the invoice to the issued purchase order. If the order uses three-way matching, SpeCurate also checks whether enough goods were accepted to cover the billed quantities.

## Before you start

This guide is for Financial people with Financial & Procurement access, access to the order, and permission to view supplier costs and submit supplier invoices. Have the supplier's invoice and the issued purchase order ready. For three-way matching, check any posted goods receipts.

[NEEDS VERIFICATION: confirm production plan tiers, effective invoice and receipt permissions, and time to complete on a populated project.]

### When to use this check

- A supplier bills for the full order, but only part of the delivery has arrived.
- A casegoods invoice lists a higher unit price than the purchase order.
- A delivery arrived with damaged fixtures your team didn't accept.

### Example: check a bill after a partial delivery

A hotel project orders 20 desks and receives 18. Two are damaged, so the team records 16 as accepted. If the supplier bills for all 20, a three-way match can show **Waiting for goods** even when the order has room for the full billed quantity. Check the invoice and receipt with the purchasing team before paying.

## Steps

1. Check what was ordered. Find the [issued purchase order](issue-purchase-order.md) and check which matching method it uses. Two-way matching checks the bill against the order; three-way matching also checks accepted goods.
2. Check what was accepted. If the order uses three-way matching, follow [Record a goods receipt](record-goods-receipt.md) to post any accepted quantities that haven't been recorded. Don't count rejected items as accepted to clear a match.
3. Check what was billed. Follow [Match a supplier invoice](match-supplier-invoice.md) to enter the bill against the purchase order and select **Submit** to run the match.
4. Investigate any difference. Open **Match by line** and compare the billed quantity and unit price with the order. For three-way matching, check the accepted quantities on the receipt as well.

## Expected result

The match shows whether the invoice is **Ready to pay** or needs further review. **Ready to pay** means the match passed, not that SpeCurate has paid the supplier.

### Tips for reviewing a difference

- Ask the person who received the goods to confirm the accepted quantities if the delivery and receipt disagree.
- Compare the supplier's original invoice with the amount you entered before asking the supplier to correct a bill.

## Troubleshooting

- If the invoice shows **Waiting for goods**, check that the receipt was posted and records what your team actually accepted. Three-way matching checks available accepted quantities, not just the quantity on the order.
- If a unit price differs from the purchase order, check the supplier's bill against the issued order. The match can flag a difference outside the configured tolerance.

## FAQ

**Do I need a receipt for every invoice?**

No. Two-way matching checks the invoice against the order without a receipt. Three-way matching also checks accepted goods.

**Do rejected items count toward the receipt check?**

No. Three-way matching uses accepted quantities, not rejected quantities.

**Does Ready to pay mean the supplier has been paid?**

No. The match passed; payment is separate.

## Related articles

- [Match a supplier invoice](match-supplier-invoice.md) for the invoice entry and matching steps.
- [Record a goods receipt](record-goods-receipt.md) if the match is waiting on accepted goods.
- [Project Financials: what they are and when to use them](project-financials-what-they-are-and-when-to-use-them.md) if you need to review spending allowances or project funding instead.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Workspace Supplier invoices list | [Prior production list capture](../../assets/budget-purchase/supplier-invoices.png) and deployed [SupplierInvoicesPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoicesPage.tsx). The capture does not show a populated invoice or match. |
| Entry and submission labels, line review, and separate payment action | Deployed [SupplierInvoiceSheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoiceSheet.tsx), [SupplierInvoicePage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/SupplierInvoicePage.tsx), [procurement labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/procurement.json), and [supplier invoices controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/controllers/supplier-invoices.controller.ts). |
| Two- and three-way matching, accepted coverage, unit price and quantity rules | Deployed [match evaluator](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/procurement-match.evaluator.ts), [match service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/procurement-match.service.ts), and [goods receipts service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/goods-receipts.service.ts). |
| Financial & Procurement gate and supplier cost access at submission | Deployed [supplier invoices controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/controllers/supplier-invoices.controller.ts), [invoice actions service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/supplier-invoices-actions.service.ts), and [invoice access service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/supplier-invoice-access.service.ts). |

Last verified in prod: Not yet verified for the matching workflow; the linked list capture is from 2026-12-15.

[NEEDS VERIFICATION: submit both match types in a populated production test project; check partial and rejected receipt quantities, a price difference outside tolerance, and readiness versus recorded payment. Capture the form, posted receipt, and line match. Verify exception resolution, advances, and payment recording separately before documenting those tasks.]

Human-edited sections: None.
