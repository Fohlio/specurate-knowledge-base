# Budget and purchase

Set spending allowances, compare them with your selections, and move from quotes to orders, receipts, and invoices.

## Start with a guide

| Article | Type | Persona | Status |
| --- | --- | --- | --- |
| [Project Financials: what they are and when to use them](project-financials-what-they-are-and-when-to-use-them.md) | Feature overview | Financial people | In Review |
| [Check your specified costs against the budget before buying](check-your-specified-costs-against-the-budget-before-buying.md) | Use-case guide | Financial people | In Review |
| [Project Purchasing: what it is and when to use it](project-purchasing-what-it-is-and-when-to-use-it.md) | Feature overview | Procurement agents | In Review |
| [Vendor contacts: what they are and when to use them](vendor-contacts-what-they-are-and-when-to-use-them.md) | Feature overview | Procurement agents | In Review |
| [Prepare the supplier contacts for a quote request](prepare-the-supplier-contacts-for-a-quote-request.md) | Use-case guide | Procurement agents | In Review |
| [Turn approved selections into supplier orders](turn-approved-selections-into-supplier-orders.md) | Use-case guide | Procurement agents | In Review |
| [Check a supplier invoice against the order and delivery](check-a-supplier-invoice-against-the-order-and-delivery.md) | Use-case guide | Financial people | In Review |

## Tasks

| Article | Type | Persona | Status |
| --- | --- | --- | --- |
| [Build a project budget](build-project-budget.md) | How-to | Financial people | In Review |
| [Budget for soft costs](budget-for-soft-costs.md) | How-to | Financial people | In Review |
| [Allocate the goods budget by category](allocate-goods-budget.md) | How-to | Financial people | In Review |
| [Release a project budget](release-project-budget.md) | How-to | Financial people | In Review |
| [Review itemized pricing](review-itemized-pricing.md) | How-to | Financial people | In Review |
| [Compare planned and specified costs](review-budget-analysis.md) | How-to | Financial people | In Review |
| [Record project funding](record-project-funding.md) | How-to | Financial people | In Review |
| [Request quotes from suppliers](request-supplier-quotes.md) | How-to | Procurement agents | In Review |
| [Create draft purchase orders](create-draft-purchase-orders.md) | How-to | Procurement agents | In Review |
| [Issue a purchase order](issue-purchase-order.md) | How-to | Procurement agents | In Review |
| [Record a goods receipt](record-goods-receipt.md) | How-to | Procurement agents | In Review |
| [Match a supplier invoice](match-supplier-invoice.md) | How-to | Financial people | In Review |

All 19 articles are In Review and unpublished. Their Evidence Logs distinguish deployed-code review from the four previously observed workspace procurement lists. Populated project workflows, named plan tiers, and effective permissions still need a production walkthrough.

Previous: [Manage public item pages](../04-review-and-share/manage-public-item-pages.md). Next: [Workspace and project access: what they are and when to use them](../06-administer-and-integrate/workspace-and-project-access-what-they-are-and-when-to-use-them.md).

[Journey map](../../README.md)

<!-- INTERNAL -->

## Coverage to verify

- **Project creation:** The 2026-12-28 blank project save succeeded after the earlier HTTP 422 (`INVALID_SPEC_DISCIPLINE`); see the [project creation Evidence Log](../01-getting-started/create-your-first-project.md#evidence-log). [NEEDS VERIFICATION: walk the project-level Financials and Purchasing workflows and capture their key steps.]
- **Purchasing** is a project section in the deployed code. The workspace **Procurement** sidebar lists **Spec approved**, **Purchase orders**, **Goods receipts**, and **Supplier invoices**. Those four workspace lists were observed in production; the project equivalents and **RFQ** were not.
- [Deployed purchasing navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/purchasing/_components/ProjectPurchasingHeader.tsx) uses `procurement_finance` for purchasing tabs and `collaboration` for **RFQ**. **Submittals** additionally requires [`NEXT_PUBLIC_SUBMITTALS_ENABLED`](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/lib/feature-flags.ts). [NEEDS VERIFICATION: check the production flag and effective access before documenting Submittals.]
- [Deployed financial navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/_components/FinancialsTabs.tsx) checks `budget_analysis` for planning, analysis, and overview, and `procurement_finance` for funding. [NEEDS VERIFICATION: confirm effective permissions and tier labels in production.]
- [NEEDS VERIFICATION: check related Procurement and Requests for quote workspace settings, including PO templates, payment terms, match tolerances, and RFQ fields. Coordinate the settings articles with the Administer and integrate stage.]
- [NEEDS VERIFICATION: decide follow-up coverage after walking invoice exception resolution, advances, recording payments, PO revisions and close, and receipt reversal on authorized test data.]
