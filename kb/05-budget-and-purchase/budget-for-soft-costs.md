---
id: budget-purchase-budget-for-soft-costs
slug: budget-for-soft-costs
title: "Budget for soft costs"
meta_description: "Set a project-wide allowance for soft costs in the Budget build view."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 3
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with permission to use this financial view"]
status: In Review
last_verified: null
related: [budget-purchase-allocate-goods-budget, budget-purchase-release-project-budget]
prev: budget-purchase-allocate-goods-budget
next: budget-purchase-release-project-budget
tags: [financials, budget-for-soft-costs]
faq:
  - q: "Does this allocate soft costs by area?"
    a: "No. This allowance is for the whole project."
  - q: "Does this change the soft-cost defaults that new items inherit?"
    a: "No. Those defaults are separate and appear under Category planning."
  - q: "Does this change a release I already made?"
    a: "No. Updating the working budget does not rewrite a released version."
---

# Budget for soft costs

## Summary

Set a project-wide soft-cost allowance under **Soft cost allocation** in **Budget build**. This is separate from the category defaults that new items inherit.

## Before you start

[Build a project budget](build-project-budget.md) first. A positive budget lets SpeCurate convert between percentages and amounts. The soft cost you want to budget for must exist in the workspace library.

### Plan the allowance before you divide up the goods budget

Use **Soft cost allocation** for amounts you want to set aside across the project. It doesn't set the category defaults that new items inherit. For example, if you use a soft-cost line for installation, the amount you plan here is a project allowance, not a charge added to each item.

Use **% of budget** for an allowance that should scale with the client budget, before margin and contingency. Use **Draft budget** for a fixed amount. On a $100,000 client budget, 5% sets aside $5,000. If the client budget later increases to $120,000, the percentage sets aside $6,000, while an entered $5,000 stays the same.

Check the revised **Goods budget** before assigning category amounts. This helps you avoid planning to spend the same money on both goods and soft costs.

## Steps

1. Open **Budget Planning** and select **Budget build**.
2. Find **Soft cost allocation**.
3. Find the applicable **Soft cost line**.
4. Enter a value under **% of budget** or **Draft budget**.
5. Check the **Soft-cost budget** and updated **Goods budget**.

## Expected result

The allowance is saved to the working budget. It reduces what is available in the goods budget.

## Troubleshooting

- If you see **No soft costs in the workspace library yet.**, ask your workspace admin to check the library.
- If you see **Set a positive client budget to convert between percentages and amounts.**, enter the client budget before trying again.

## FAQ

**Does this allocate soft costs by area?**

No. This allowance is for the whole project.

**Does this change the soft-cost defaults that new items inherit?**

No. Those defaults are separate and appear under Category planning.

**Does this change a release I already made?**

No. Updating the working budget does not rewrite a released version.

## Related articles

- [Allocate the goods budget by category](allocate-goods-budget.md).
- [Release a project budget](release-project-budget.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Project-wide allocation, editing modes, and live figures | Deployed [SoftCostAllocationCard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/SoftCostAllocationCard.tsx), [BudgetConfigurator](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/BudgetConfigurator.tsx), and [planning labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/planning.json). |
| Project allowance versus item defaults, percentage basis, fixed amounts, and effect on goods | Deployed [SoftCostAllocationCard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/SoftCostAllocationCard.tsx) and [budget derivation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/budget-derivation.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Check that the workspace has a soft-cost library entry, verify the available controls with a positive sample budget, and capture the allocation and changed totals.]

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
