---
id: budget-purchase-build-project-budget
slug: build-project-budget
title: "Build a project budget"
meta_description: "Set a project budget from a pre-tax amount or area rates in Budget Planning."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 1
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with permission to use this financial view"]
status: In Review
last_verified: null
related: [budget-purchase-allocate-goods-budget]
prev: review-manage-public-item-pages
next: budget-purchase-allocate-goods-budget
tags: [financials, build-project-budget]
faq:
  - q: "Can I enter a budget without setting up areas?"
    a: "Yes. Choose Manual budget and enter a pre-tax amount."
  - q: "What does the goods budget leave out?"
    a: "It excludes target profit, product contingency, and the allocated soft costs."
  - q: "Do edits create a released version?"
    a: "No. The working budget is saved separately from released versions."
---

# Build a project budget

## Summary

Open **Budget Planning** and choose whether you want to type the budget or calculate it from your project’s area rates. Set the project margin and review how much remains for goods.

## Before you start

You need access to **Budget Planning** and permission to edit the budget. If you’re working from area rates, set up your project areas first.

### Choose a starting point

Use **Manual budget** when you already know the project's pre-tax client budget. Use **Area × rate** when the budget should follow the size and rate of each project area. Before relying on the area-based total, check that each area you want to include has both a size and a rate.

The client budget is not what you have available to buy goods. **Project target margin** sets aside profit from the client budget; the **Cost budget** is what remains. The **Goods budget** is what's left for goods after contingency and planned soft costs.

**Example:** Say you have a $100,000 client budget and a 20% target margin. That leaves an $80,000 cost budget. If you plan $5,000 for soft costs and have no contingency, that leaves $75,000 for goods. Use that last figure when you [allocate money to categories](allocate-goods-budget.md).

## Steps

1. Open your project from **Projects**.
2. Open the **Specs** section menu and select **Financials**.
3. Select **Budget Planning**, then **Budget build**.
4. Under **Budget source**, choose **Manual budget** or **Area × rate**.
5. For **Manual budget**, fill in **Manual budget, pre-tax**. For **Area × rate**, open **Area rates** and check **Square feet** and **Rate / sq ft** for each area.
6. Check **Project target margin**. Review the **Cost budget** and **Goods budget** in **Budget build**.

## Expected result

The changes are saved to the working budget. Releasing a version is separate.

## Troubleshooting

- If you see **This project has no areas yet.**, set up areas or use **Manual budget**.
- If you see **Enter the budget as a positive amount.**, check the amount in **Manual budget, pre-tax**.

## FAQ

**Can I enter a budget without setting up areas?**

Yes. Choose Manual budget and enter a pre-tax amount.

**What does the goods budget leave out?**

It excludes target profit, product contingency, and the allocated soft costs.

**Do edits create a released version?**

No. The working budget is saved separately from released versions.

## Related articles

- [Allocate the goods budget by category](allocate-goods-budget.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Entry, source, margins, and calculated figures | Deployed [ProjectSectionSwitcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectSectionSwitcher.tsx), [FinancialsTabs](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/_components/FinancialsTabs.tsx), and [BudgetConfigurator](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/BudgetConfigurator.tsx). |
| Area-rate fields and draft updates | Deployed [AreaRatesTable](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/AreaRatesTable.tsx) and [ProjectBudgetsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budgets.controller.ts). |
| Choosing a budget source and reading the client, cost, and goods figures in the example | Deployed [BudgetConfigurator](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/BudgetConfigurator.tsx) and [budget derivation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/budget-derivation.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Walk the Specs menu, Budget build, and Area rates in an authorized test project. Verify the current labels, autosave and resulting budget figures, and capture the two source views.]

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
