# Budget and purchase

Move from planned costs to quotes, orders, receipts, and invoices. These articles are In Review and are not published.

## Guides

- [Project Financials: what they are and when to use them](project-financials-what-they-are-and-when-to-use-them.md)
- [Check your specified costs against the budget before buying](check-your-specified-costs-against-the-budget-before-buying.md)
- [Check a supplier invoice against the order and delivery](check-a-supplier-invoice-against-the-order-and-delivery.md)

## How-tos

1. [Build a project budget](build-project-budget.md).
2. [Allocate the goods budget by category](allocate-goods-budget.md).
3. [Budget for soft costs](budget-for-soft-costs.md).
4. [Release a project budget](release-project-budget.md).
5. [Review itemized pricing](review-itemized-pricing.md).
6. [Compare planned and specified costs](review-budget-analysis.md).
7. [Record project funding](record-project-funding.md).
8. [Request quotes from suppliers](request-supplier-quotes.md).
9. [Create draft purchase orders](create-draft-purchase-orders.md).
10. [Issue a purchase order](issue-purchase-order.md).
11. [Record a goods receipt](record-goods-receipt.md).
12. [Match a supplier invoice](match-supplier-invoice.md).

Previous: [Manage public item pages](../04-review-and-share/manage-public-item-pages.md). Next: [Administer and integrate](../06-administer-and-integrate/).

[Journey map](../../README.md)

<!-- INTERNAL -->

## Coverage to verify

- **Production blocker:** During Stage 2 verification, submitting the test project returned HTTP 422 (`INVALID_SPEC_DISCIPLINE`). No test project was created. [NEEDS VERIFICATION: walk the project-level Financials and Purchasing workflows and capture their key steps once a test project is available.]
- **Purchasing** is a project section in the deployed code. The workspace **Procurement** sidebar lists **Spec approved**, **Purchase orders**, **Goods receipts**, and **Supplier invoices**. Those four workspace lists were observed in production; the project equivalents and **RFQ** were not.
- [Deployed purchasing navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/purchasing/_components/ProjectPurchasingHeader.tsx) uses `procurement_finance` for purchasing tabs and `collaboration` for **RFQ**. **Submittals** additionally requires [`NEXT_PUBLIC_SUBMITTALS_ENABLED`](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/lib/feature-flags.ts). [NEEDS VERIFICATION: check the production flag and effective access before documenting Submittals.]
- [Deployed financial navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/_components/FinancialsTabs.tsx) checks `budget_analysis` for planning, analysis, and overview, and `procurement_finance` for funding. [NEEDS VERIFICATION: confirm effective permissions and tier labels in production.]
- [NEEDS VERIFICATION: check related Procurement and Requests for quote workspace settings, including PO templates, payment terms, match tolerances, and RFQ fields. Coordinate the settings articles with the Administer and integrate stage.]
- [NEEDS VERIFICATION: decide follow-up coverage after walking invoice exception resolution, advances, recording payments, PO revisions and close, and receipt reversal on authorized test data.]
