---
id: budget-purchase-build-project-budget
slug: build-project-budget
title: "Build a project budget"
meta_description: "Set a project's pre-tax client budget, target margin, and product contingency in Budget Planning so your team knows what remains for goods."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 3
plans: ["[NEEDS VERIFICATION: which plan tiers include Budget Analysis]"]
roles: ["Workspace members with Budget Analysis Edit access and Edit permission on budgets, supplier costs, and client prices as applicable"]
status: In Review
last_verified: null
related: [budget-purchase-check-specified-costs, budget-purchase-allocate-goods-budget, budget-purchase-budget-for-soft-costs, budget-purchase-release-project-budget]
prev: budget-purchase-check-specified-costs
next: budget-purchase-budget-for-soft-costs
tags: [Financial people, How-to, financials, build-project-budget, budget-planning]
faq:
  - q: "Can I enter a project budget without setting up areas first?"
    a: "Yes. Under Budget source, choose Manual budget and enter the pre-tax total in Manual budget, pre-tax."
  - q: "What is excluded from the Goods budget?"
    a: "Goods budget subtracts Target profit, Product contingency, and Soft costs total from the client budget."
  - q: "Can I override the square feet × rate total for one area?"
    a: "Yes. In Area rates, type a fixed amount for that area. You can reset it to square feet × rate later."
  - q: "Do changes in Budget build update a released budget version?"
    a: "No. Every edit saves automatically to the working draft and leaves released versions unchanged."
---

# Build a project budget

## Summary

Turn a client's pre-tax budget or area square-footage rates into a working cost and goods budget for your project. In **Budget Planning**, **Budget build** calculates **Cost budget** and **Goods budget** from your budget source, **Project target margin**, **Product contingency**, and planned soft costs.

### Why build a project budget?

Setting up the working budget before specifications grow keeps designers and purchasing aligned on how much is actually left for FF&E after profit, contingency, and soft costs. On a 40-key hotel renovation, you can build the total from **Area × rate** across guest rooms and public spaces, or enter a single **Manual budget** when the owner gives a fixed cap.

## Before you start

You need **Budget Analysis** Edit access on a writable project. Your pricing permissions determine which figures you can edit: **Edit on budgets** for the budget source, manual budget, and area rates; **Edit on client prices** with **View on supplier costs** for **Project target margin**; and **Edit on supplier costs** for **Product contingency**.

- Article type: How-to
- Persona: Financial people
- Plan: [NEEDS VERIFICATION: which plan tiers include Budget Analysis.]

[NEEDS VERIFICATION: Walk the Specs menu, Budget build, and Area rates in an authorized test project, confirm live labels and autosave behavior, and capture screenshots.]

### Choose a budget source

- Choose **Manual budget** when the client gives you a single pre-tax total for the project.
- Choose **Area × rate** when the budget should roll up from each area's size and rate (or a fixed amount per area) in **Area rates**.

The client budget is not what you can spend on goods. **Project target margin** sets aside **Target profit** to leave the **Cost budget**, and **Goods budget** is what remains after **Product contingency** and **Soft costs total**.

For example, a $100,000 client budget with a 20% **Project target margin** leaves an $80,000 **Cost budget**. With $5,000 in soft costs and 0% contingency, $75,000 remains in **Goods budget** to [allocate across categories](allocate-goods-budget.md).

## Steps

1. Open the project's financials: open your project from **Projects**, open the **Specs** section menu, and select **Financials**.
2. Open the budget builder: select **Budget Planning**, then select **Budget build**.
3. Pick how to set the client budget: under **Budget source**, select **Manual budget** or **Area × rate**.
4. Enter the client budget:
   - For **Manual budget**, enter the pre-tax total in **Manual budget, pre-tax**.
   - For **Area × rate**, select **Area rates** and enter **Square feet** and **Rate / sq ft** (or a fixed **Amount**) for each area.
5. Set your margin and contingency: back in **Budget build**, enter **Project target margin** and **Product contingency** if your workspace uses them.
6. Check the derived totals: review **Target profit**, **Cost budget**, **Soft costs total**, and **Goods budget** in **Budget build**.

## Expected result

Each figure saves automatically to the working draft and recalculates **Cost budget** and **Goods budget** immediately. Released budget versions stay unchanged until you [release a project budget](release-project-budget.md).

### Tips and variations

- In **Area rates**, you can enter a fixed amount on a single area (such as a lobby) instead of **Square feet** × **Rate / sq ft**, and select **Reset to sq ft × rate** later if you want it calculated again.
- If an area repeats across floors or room types, **Area rates** multiplies its per-instance value by **Multiplier** and rolls child areas up into their parent's total.
- If **Budget Planning** shows a read-only banner (**Your Budget Analysis access is View, so Budget Planning is read-only here.**), ask a workspace Owner or Admin for Edit access.

## Troubleshooting

- **This project has no areas yet.** — **Area × rate** needs at least one project area to calculate a total. Select **Open area rates** and **Set up areas**, or switch **Budget source** to **Manual budget**.
- **Enter the budget as a positive amount.** — **Manual budget, pre-tax** cannot be zero or negative. Enter a positive pre-tax amount.
- **Enter a margin from 0% to 99.99%.** — A margin of 100% or higher leaves no **Cost budget**. Enter a percentage below 100%.
- **Enter product contingency from 0% to 99.99%.** — A contingency of 100% or higher leaves no **Goods budget**. Enter a percentage below 100%.
- **Soft costs and contingency exceed the cost budget by [amount]. Percentage allocations use zero available funds.** — Planned soft costs plus **Product contingency** are larger than **Cost budget**. Lower soft-cost allowances, reduce contingency, or raise the budget before allocating category shares.

## FAQ

### Can I enter a project budget without setting up areas first?

Yes. Under **Budget source**, choose **Manual budget** and enter the pre-tax total in **Manual budget, pre-tax**.

### What is excluded from the Goods budget?

**Goods budget** subtracts **Target profit**, **Product contingency**, and **Soft costs total** from the client budget.

### Can I override the square feet × rate total for one area?

Yes. In **Area rates**, type a fixed amount for that area. You can reset it to **Square feet** × **Rate / sq ft** later.

### Do changes in Budget build update a released budget version?

No. Every edit saves automatically to the working draft and leaves released versions unchanged.

## Related articles

- [Check your specified costs against the budget before buying](check-your-specified-costs-against-the-budget-before-buying.md).
- [Budget and purchase](README.md) maps how budget planning connects to pricing, analysis, and purchasing.
- [Allocate the goods budget by category](allocate-goods-budget.md) to split the **Goods budget** across FF&E categories.
- [Budget for soft costs](budget-for-soft-costs.md) to set project-wide soft-cost allowances before finalizing category shares.
- [Release a project budget](release-project-budget.md) once the working draft is ready to become an active baseline.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Entry, source, margins, contingency, shortfall alert, and calculated figures | Deployed [ProjectSectionSwitcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectSectionSwitcher.tsx), [FinancialsTabs](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/_components/FinancialsTabs.tsx), [BudgetConfigurator](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/BudgetConfigurator.tsx), and [planning labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/planning.json). |
| Area-rate fields, fixed-amount override/reset, multiplier rollup, and draft updates | Deployed [AreaRatesTable](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/AreaRatesTable.tsx), [budget derivation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/budget-derivation.ts), and [ProjectBudgetsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budgets.controller.ts). |
| Pricing-group access gates for budgets, supplier costs, and client prices | Deployed [budget-pricing-access](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/model/budget-pricing-access.ts) and [ProjectBudgetsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budgets.controller.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Walk the Specs menu, Budget build, and Area rates in an authorized test project. Verify the current labels, autosave and resulting budget figures, and capture the two source views.]

Human-edited sections: None.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
