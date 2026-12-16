---
id: budget-purchase-allocate-goods-budget
slug: allocate-goods-budget
title: "Allocate the goods budget by category"
meta_description: "Split your project's Goods budget across FF&E categories using flexible shares or fixed amounts in Category planning."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 5
plans: ["[NEEDS VERIFICATION: which plan tiers include Budget Analysis]"]
roles: ["Workspace members with Budget Analysis Edit access and Edit permission on supplier costs"]
status: In Review
last_verified: null
related: [budget-purchase-check-specified-costs, budget-purchase-build-project-budget, budget-purchase-budget-for-soft-costs, budget-purchase-release-project-budget]
prev: budget-purchase-budget-for-soft-costs
next: budget-purchase-release-project-budget
tags: [Financial people, How-to, financials, allocate-goods-budget, category-planning]
faq:
  - q: "Can I enter a fixed dollar amount for a category instead of a percentage?"
    a: "Yes. Enter the fixed amount in Allocation instead of a percentage in Share %."
  - q: "What is Share % calculated from?"
    a: "Share % is a percentage of the Goods budget, after Target profit, Product contingency, and Soft costs total."
  - q: "Does SpeCurate block me from saving if categories are over-allocated?"
    a: "No. Over-allocated rows still save to the working draft, and SpeCurate flags Over-allocated so you can adjust them before releasing."
  - q: "Do category allocation edits change a released budget version?"
    a: "No. Edits save to the working draft and leave released versions unchanged."
---

# Allocate the goods budget by category

## Summary

Give each FF&E category a clear spending target from your project's **Goods budget** before specification work accelerates. In **Category planning**, assign each category either a **Share %** that scales with the goods budget or a fixed **Allocation** amount that stays put.

### Why allocate the goods budget by category?

Splitting the **Goods budget** by category lets you see whether lighting, seating, or casegoods have enough allowance before you compare specified costs in Budget Analysis. On a hospitality refresh, you might set a fixed **Allocation** for a custom lobby millwork package while keeping guest-room furniture and lighting on **Share %** so they scale if the overall budget moves.

## Before you start

[Build a project budget](build-project-budget.md) first so **Goods budget** is calculated, and confirm your project includes the categories you want to budget for. You need **Budget Analysis** Edit access on a writable project and **Edit on supplier costs** to change **Share %** or **Allocation**.

- Article type: How-to
- Persona: Financial people
- Plan: [NEEDS VERIFICATION: which plan tiers include Budget Analysis.]

[NEEDS VERIFICATION: Check the available categories, edit behavior, and totals in an authorized test project, and capture screenshots.]

### Choose between a percentage share and a fixed amount

- Use **Share %** when a category should keep the same proportion of **Goods budget** if the project budget changes.
- Use **Allocation** when a category has a fixed allowance that should stay at the exact amount you typed.

You only need to enter one column; the other column calculates automatically. For example, on a $60,000 **Goods budget**, a 25% **Share %** for lighting gives it $15,000. If **Goods budget** rises to $80,000, a 25% share becomes $20,000, while a typed $15,000 **Allocation** stays at $15,000.

## Steps

1. Open category planning: in your project's **Financials**, select **Budget Planning**, then select **Category planning**.
2. Locate the category: scroll to the discipline or department group and find the category you want to budget for.
3. Assign the category's budget: enter either a percentage in **Share %** (to scale with **Goods budget**) or a dollar amount in **Allocation** (to hold a fixed amount).
4. Check the balance: review **Allocated** and **Remaining to allocate** to confirm how much of **Goods budget** is assigned or left over.

## Expected result

Each cell saves automatically to the working draft and updates the discipline totals, **Allocated**, and **Remaining to allocate** right away. Released budget versions stay unchanged until you release a new version.

### Tips and variations

- Revisit **Remaining to allocate** whenever you change **Budget build** or soft-cost allowances, because mixing **Share %** and fixed **Allocation** rows can shift the remaining balance.
- If you have **Edit on client prices** (with **View on supplier costs**), you can also set a category **Default markup** in **Category planning**; that default applies to new items only and does not rewrite existing items.
- **Soft costs** columns in **Category planning** set default percentages that new items inherit, not the project-wide soft-cost budget. To budget for project-wide soft costs, use [Budget for soft costs](budget-for-soft-costs.md).

## Troubleshooting

- **No categories to plan** — The project has no categories assigned to it yet. Check the categories configured for the project before returning to **Category planning**.
- **Over-allocated** — Total category allocations exceed **Goods budget** (beyond a one-cent rounding tolerance). Your draft still saves, and the release preview warns you about the over-allocation. Review your category amounts and overall allowance before releasing.
- **Enter the share as a positive number.** / **Enter the allocation as a positive number.** — A negative or invalid value was entered. Enter a positive number in **Share %** or **Allocation**.
- **Changing allocations needs Edit on supplier costs** — Your pricing access lets you view allocations but not edit them. Ask a workspace Owner or Admin for **Edit on supplier costs**.

## FAQ

### Can I enter a fixed dollar amount for a category instead of a percentage?

Yes. Enter the fixed amount in **Allocation** instead of a percentage in **Share %**.

### What is Share % calculated from?

**Share %** is a percentage of the **Goods budget**, after **Target profit**, **Product contingency**, and **Soft costs total**.

### Does SpeCurate block me from saving if categories are over-allocated?

No. Over-allocated rows still save to the working draft, and SpeCurate flags **Over-allocated** so you can adjust them before releasing.

### Do category allocation edits change a released budget version?

No. Edits save to the working draft and leave released versions unchanged.

## Related articles

- [Check your specified costs against the budget before buying](check-your-specified-costs-against-the-budget-before-buying.md).
- [Budget and purchase](README.md) shows the full budget planning and purchasing sequence.
- [Build a project budget](build-project-budget.md) if you need to set or adjust **Goods budget** first.
- [Budget for soft costs](budget-for-soft-costs.md) to plan project-wide soft-cost allowances.
- [Release a project budget](release-project-budget.md) when your allocations are ready to lock in as an active version.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Editable allocation fields, summaries, default markup, soft-cost defaults, and stored draft | Deployed [CategoryPlanningTable](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/CategoryPlanningTable.tsx), [planning labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/planning.json), and [ProjectBudgetsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budgets.controller.ts). |
| Percentage and fixed-amount rules, recalculation, one-cent over-allocation tolerance, and remaining balance | Deployed [CategoryPlanningTable](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/CategoryPlanningTable.tsx) and [budget derivation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/budget-derivation.ts). |
| Pricing-group access gates for category allocations | Deployed [budget-pricing-access](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/model/budget-pricing-access.ts) and [CategoryPlanningTable](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/CategoryPlanningTable.tsx). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Check the available categories, edit behavior, and totals in an authorized test project; capture the table and result.]

Human-edited sections: None.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
