---
id: budget-purchase-check-specified-costs
slug: check-your-specified-costs-against-the-budget-before-buying
title: "Check your specified costs against the budget before buying"
meta_description: "Find which FF&E selections exceed their allowances before purchasing, and check the line prices behind the difference."
module: "Reports & Financials"
stage: 05-budget-and-purchase
order: 14
plans: ["[NEEDS VERIFICATION: plan tiers for Budget Analysis and pricing access]"]
roles: ["Project access, Budget Analysis access, and permission to view supplier costs; budget release requires additional access"]
status: In Review
last_verified: null
related: [budget-purchase-project-financials-overview, budget-purchase-build-project-budget, budget-purchase-allocate-goods-budget, budget-purchase-release-project-budget, budget-purchase-review-budget-analysis, budget-purchase-review-itemized-pricing, budget-purchase-create-draft-purchase-orders]
prev: budget-purchase-project-financials-overview
next: budget-purchase-check-supplier-invoice
tags: [Financial people, Use-case guide, financials, budget]
faq:
  - q: "Do I need a released budget to compare costs?"
    a: "No. Use Live draft for the current working budget. Choose a released version to compare against a fixed allowance."
  - q: "Do specified and planned purchasing costs get added together?"
    a: "No. They are separate comparisons against the budget."
  - q: "Does changing a specification change a released allowance?"
    a: "No. The released allowance stays fixed, but the current specification figures can change."
---

# Check your specified costs against the budget before buying

## Summary

Find out whether your selections fit their allowances before they become purchase orders. Compare the working or released budget with **Specified** in **Budget Analysis**, then check individual line prices in **Itemized Pricing** if a group is over budget or missing costs.

## Before you start

This guide is for Financial people with project access, Budget Analysis access, and permission to view supplier costs. Start with a project budget, category allowances, and specification lines. You don't need to release a budget to review it; you'll need budget release permission if you want to create a fixed baseline.

[NEEDS VERIFICATION: confirm production plan tiers, effective view and release permissions, and time to complete on a populated project.]

### When this comparison helps

- Check whether a change in guest-room lighting fits the allowance before requesting quotes.
- Find what pushed the lobby furniture category over budget after substitutions.
- Review an apparent underrun when some specification lines may not have supplier costs yet.

### Example: review the lighting allowance before placing orders

A hotel renovation has a $20,000 released lighting allowance. **Specified** shows $23,000. The finance team expands the lighting category to see what's driving the $3,000 difference and checks line pricing before deciding which selections to revisit with the designer.

## Steps

1. Set the allowance. [Build the project budget](build-project-budget.md) and [allocate the goods budget by category](allocate-goods-budget.md) if those figures aren't in place.
2. Choose what to measure against. In **Budget Analysis**, use **Planning** to select **Live draft** or a released version. If you need a fixed allowance and don't have one, follow [Release a project budget](release-project-budget.md).
3. Find the category to review. Follow [Compare planned and specified costs](review-budget-analysis.md) to group by **Category** and expand the group. For a supplier-cost comparison, compare **Specified · Cost** with **Allowance · Cost**. Read **Planned purchasing** as a separate comparison with the same budget.
4. Check the line prices behind the total. Open **Itemized Pricing**, then use **Issues** → **Missing cost** to look for lines that may make a comparison incomplete.

## Expected result

You can identify the categories that need a cost or selection review. A released version fixes the planning allowance; it doesn't freeze the current specification or planned purchasing figures.

### Tips for the cost review

- Review the agreed budget version with the team so everyone is comparing the same allowance.
- Start with the category difference, then check individual line prices before deciding which selections to revisit.

## Troubleshooting

- If an apparent saving includes lines with missing costs, review those lines before treating the difference as money you can spend. A missing cost leaves the comparison incomplete.
- If the allowance looks different from the one you agreed on, check the version selected in **Planning**. **Live draft** uses the current working budget, which can differ from the released version.

## FAQ

**Do I need a released budget to compare costs?**

No. Use **Live draft** for the current working budget. Choose a released version to compare against a fixed allowance.

**Do specified and planned purchasing costs get added together?**

No. They are separate comparisons against the budget.

**Does changing a specification change a released allowance?**

No. The released allowance stays fixed, but the current specification figures can change.

## Related articles

- [Project Financials: what they are and when to use them](project-financials-what-they-are-and-when-to-use-them.md).
- [Review itemized pricing](review-itemized-pricing.md) to investigate gaps.
- [Create draft purchase orders](create-draft-purchase-orders.md) when your selections are approved and you're ready to prepare orders.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Version choice, category grouping, and comparison labels | Deployed [BudgetAnalysisPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/budget-analysis/_components/BudgetAnalysisPage.tsx) and [Budget Analysis labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/budgetAnalysis.json). |
| Released planning values versus current specification and purchasing figures | Deployed [budget analysis service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/budget-analysis/budget-analysis.service.ts), [FinancialOverview](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/budget-analysis/ui/FinancialOverview.tsx), and [budget version controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budget-versions.controller.ts). |
| Missing supplier costs and incomplete comparisons | Deployed [PricingPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/pricing/_components/PricingPage.tsx), [pricing labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/pricing.json), and [Budget Analysis labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/budgetAnalysis.json). |

Last verified in prod: Not yet verified.

[NEEDS VERIFICATION: release a test budget in a populated project, reconcile a category across both comparisons, change a specification value to confirm the released allowance stays fixed, and capture the version picker, comparisons and missing-cost filter.]

Human-edited sections: None.
