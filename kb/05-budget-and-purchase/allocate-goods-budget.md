---
id: budget-purchase-allocate-goods-budget
slug: allocate-goods-budget
title: "Allocate the goods budget by category"
meta_description: "Assign a share or an amount of your goods budget to each category in Budget Planning."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 2
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with permission to use this financial view"]
status: In Review
last_verified: null
related: [budget-purchase-build-project-budget, budget-purchase-budget-for-soft-costs]
prev: budget-purchase-build-project-budget
next: budget-purchase-budget-for-soft-costs
tags: [financials, allocate-goods-budget]
faq:
  - q: "Can I enter a fixed amount?"
    a: "Yes. Enter an amount in Allocation instead of a percentage in Share %."
  - q: "What is the percentage based on?"
    a: "It is a share of the goods budget after target profit, contingency, and soft costs."
  - q: "Does an edit change a released version?"
    a: "No. The allocation changes in the working budget."
---

# Allocate the goods budget by category

## Summary

Use **Category planning** to give each category a percentage of the goods budget or an amount that stays fixed when the goods budget changes.

## Before you start

[Build a project budget](build-project-budget.md) first. You also need project categories to allocate the budget to.

### Choose between a share and a fixed amount

Use **Share %** when you want a category to keep the same proportion of the goods budget as the budget changes. Use **Allocation** when you have a specific amount in mind and want it to stay fixed. Either way, the other column shows what that choice works out to. You don't need to enter both.

**Example:** With a $60,000 goods budget, a 25% share for lighting gives it $15,000. If the goods budget increases to $80,000, the same share gives lighting $20,000. If you entered a fixed $15,000 instead, it stays at $15,000.

After changing the goods budget, revisit **Remaining to allocate**. A mix of percentage and fixed amounts can leave more or less room than you expected.

## Steps

1. Open **Budget Planning**.
2. Select **Category planning**.
3. Find the category you want to budget for.
4. Enter a percentage under **Share %** or an amount under **Allocation**.
5. Review **Allocated** and **Remaining to allocate**.

## Expected result

The category allocation is part of the working budget. A percentage-based allocation changes when the goods budget changes; a typed amount stays fixed.

## Troubleshooting

- If you see **No categories to plan**, check that your project includes the categories you want to budget for.
- If you see **Over-allocated**, lower one or more allocations before releasing the budget.

## FAQ

**Can I enter a fixed amount?**

Yes. Enter an amount in Allocation instead of a percentage in Share %.

**What is the percentage based on?**

It is a share of the goods budget after target profit, contingency, and soft costs.

**Does an edit change a released version?**

No. The allocation changes in the working budget.

## Related articles

- [Build a project budget](build-project-budget.md).
- [Budget for soft costs](budget-for-soft-costs.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Editable allocation fields, summaries, and stored draft | Deployed [CategoryPlanningTable](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/CategoryPlanningTable.tsx), [planning labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/planning.json), and [ProjectBudgetsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budgets.controller.ts). |
| Percentage and fixed-amount rules, recalculation, and remaining balance | Deployed [CategoryPlanningTable](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/CategoryPlanningTable.tsx) and [budget derivation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/budget-derivation.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Check the available categories, edit behavior, and totals in an authorized test project; capture the table and result.]

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
