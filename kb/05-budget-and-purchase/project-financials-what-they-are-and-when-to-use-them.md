---
id: budget-purchase-project-financials-overview
slug: project-financials-what-they-are-and-when-to-use-them
title: "Project Financials: what they are and when to use them"
meta_description: "Choose where to set an FF&E budget, review line pricing, compare project costs, or record funding in SpeCurate."
module: "Reports & Financials"
stage: 05-budget-and-purchase
order: 13
plans: ["[NEEDS VERIFICATION: plan tiers for the Financials tabs]"]
roles: ["Project access; Budget Analysis access for budget views; Financial & Procurement access and supplier cost visibility for Funding; pricing access controls the figures you can see"]
status: In Review
last_verified: null
related: [budget-purchase-check-specified-costs, budget-purchase-build-project-budget, budget-purchase-review-itemized-pricing, budget-purchase-review-budget-analysis, budget-purchase-record-project-funding]
prev: budget-purchase-match-supplier-invoice
next: budget-purchase-check-specified-costs
tags: [Financial people, Feature overview, financials]
faq:
  - q: "Where do I see why a category is over budget?"
    a: "Open Budget Analysis and expand the category to see what contributes to the difference."
  - q: "Where can I look for lines with no supplier cost?"
    a: "In Itemized Pricing, use Issues → Missing cost if you have access to supplier costs."
  - q: "Does recording funding collect money from the client?"
    a: "No. Funding records money you have already received for the project."
---

# Project Financials: what they are and when to use them

## Summary

Use **Financials** to answer a project money question: what you can spend, what your selections cost, or what funds have come in. Choose the tab for the decision you're making rather than treating a budget allowance, a line price, and received funds as the same figure.

## Before you start

This overview is for Financial people who plan or review FF&E costs. You need access to the project. **Overview**, **Budget Planning**, and **Budget Analysis** require Budget Analysis access. **Funding** requires Financial & Procurement access and visibility into supplier costs. Pricing access determines which figures you can see in **Itemized Pricing**.

[NEEDS VERIFICATION: confirm named production plan tiers and effective permissions for viewing and editing each tab.]

## Steps

### Choose the view that answers your question

| If you need to… | Start here |
| --- | --- |
| Set allowances for lobby furniture and guest-room lighting | Use **Budget Planning** to [build a project budget](build-project-budget.md). |
| See which part of a hotel renovation needs a closer cost review | Start in **Overview** for a project-level summary, then open **Budget Analysis** to [compare planned and specified costs](review-budget-analysis.md). |
| Find the guest-room light fixtures that still need a supplier cost | Use **Itemized Pricing** to [review specification line pricing](review-itemized-pricing.md). |
| Log a client deposit that has already arrived | Use **Funding** to [record project funding](record-project-funding.md). |

## Expected result

You can move from the project summary to the right level of detail: budget allowances, category comparisons, or individual line prices. If your question is whether a supplier bill agrees with an order and delivery, use [supplier invoice matching](check-a-supplier-invoice-against-the-order-and-delivery.md), not **Funding**.

## Troubleshooting

- If a budget tab is locked, check your access with a workspace admin. The budget tabs can stay visible even when your workspace or seat does not have access.
- If **Itemized Pricing** has no lines, check that the project has specification items. The pricing table uses the project's specification lines.

## FAQ

**Where do I see why a category is over budget?**

Open **Budget Analysis** and expand the category to see what contributes to the difference.

**Where can I look for lines with no supplier cost?**

In **Itemized Pricing**, use **Issues** → **Missing cost** if you have access to supplier costs.

**Does recording funding collect money from the client?**

No. **Funding** records money you have already received for the project.

## Related articles

- [Build a project budget](build-project-budget.md) to set the allowances you'll compare.
- [Check your specified costs against the budget before buying](check-your-specified-costs-against-the-budget-before-buying.md) to review a category before committing to an order.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Financials tabs, exact English labels, and workspace/seat locks | Deployed [FinancialsTabs](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/_components/FinancialsTabs.tsx), [useFinancialsLock](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/_components/useFinancialsLock.ts), and [pricing labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/pricing.json). |
| Budget setup, project summary, and grouped analysis | Deployed [BudgetPlanningPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/budget-planning/_components/BudgetPlanningPage.tsx), [FinancialOverview](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/budget-analysis/ui/FinancialOverview.tsx), and [BudgetAnalysisPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/budget-analysis/_components/BudgetAnalysisPage.tsx). |
| Specification line pricing, pricing access, and missing costs | Deployed [PricingPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/pricing/_components/PricingPage.tsx) and [pricing labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/pricing.json). |
| Funding records receipts; license and supplier cost visibility | Deployed [RecordFundingDialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-funding/ui/RecordFundingDialog.tsx), [funding controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-funding/project-funding.controller.ts), and [funding service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-funding/services/project-funding.service.ts). |

Last verified in prod: Not yet verified.

[NEEDS VERIFICATION: walk all five tabs in a populated production test project, confirm plan and seat permissions and field visibility, and capture the tab and pricing views.]

Human-edited sections: None.
