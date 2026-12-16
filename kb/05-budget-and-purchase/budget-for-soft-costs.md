---
id: budget-purchase-budget-for-soft-costs
slug: budget-for-soft-costs
title: "Budget for soft costs"
meta_description: "Set project-wide soft-cost allowances in Budget build so freight, installation, or storage come out of your cost budget before category allocations."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 4
plans: ["[NEEDS VERIFICATION: which plan tiers include Budget Analysis]"]
roles: ["Workspace members with Budget Analysis Edit access and Edit permission on budgets"]
status: In Review
last_verified: null
related: [budget-purchase-check-specified-costs, budget-purchase-build-project-budget, budget-purchase-allocate-goods-budget, budget-purchase-release-project-budget]
prev: budget-purchase-build-project-budget
next: budget-purchase-allocate-goods-budget
tags: [Financial people, How-to, financials, budget-for-soft-costs, soft-costs]
faq:
  - q: "Does Soft cost allocation split soft costs by area?"
    a: "No. Each line in Soft cost allocation sets a project-wide allowance."
  - q: "Does this change the soft-cost percentages that new specification items inherit?"
    a: "No. Item-level soft-cost defaults are configured separately under Category planning."
  - q: "What is % of budget calculated on?"
    a: "It is calculated on the client budget before Target margin and Product contingency are deducted."
  - q: "Do soft-cost edits change a released budget version?"
    a: "No. Every edit saves to the working draft and leaves released versions unchanged."
---

# Budget for soft costs

## Summary

Reserve project-wide funds for non-goods expenses—such as freight, warehousing, or installation—before dividing what remains across FF&E categories. In **Budget build**, **Soft cost allocation** lets you set each soft-cost line as a **% of budget** or a fixed **Draft budget** amount, reducing **Goods budget** automatically.

### Why budget for soft costs?

Setting project-wide soft-cost allowances before you assign category budgets prevents you from allocating the same money to both goods and logistics. On a 40-key hotel renovation, you might set freight as a **% of budget** so it scales with total scope and enter installation as a fixed **Draft budget** amount from a contractor quote.

If you instead want new specification items to inherit default soft-cost percentages by category, configure those separately in **Category planning**.

## Before you start

[Build a project budget](build-project-budget.md) first so SpeCurate has a positive client budget to convert between percentages and amounts, and confirm the soft-cost lines you need exist in the workspace library. You need **Budget Analysis** Edit access on a writable project and **Edit on budgets**.

- Article type: How-to
- Persona: Financial people
- Plan: [NEEDS VERIFICATION: which plan tiers include Budget Analysis.]

[NEEDS VERIFICATION: Confirm a workspace soft-cost library entry, verify % of budget and Draft budget editing with a positive sample budget, and capture screenshots.]

### Choose between a percentage and a fixed amount

- Use **% of budget** when the allowance should scale with the client budget (calculated before **Target margin** and **Product contingency**).
- Use **Draft budget** when you have a fixed dollar allowance that should stay put if the client budget changes.

For example, on a $100,000 client budget, entering 5% under **% of budget** sets aside $5,000. If the client budget grows to $120,000, the 5% line updates to $6,000, whereas a fixed $5,000 in **Draft budget** remains $5,000.

## Steps

1. Open budget planning: in your project's **Financials**, select **Budget Planning**, then select **Budget build**.
2. Locate the soft-cost table: scroll to **Soft cost allocation**.
3. Find the expense line: locate the **Soft cost line** you want to budget for (lines are grouped by their workspace library family).
4. Set the allowance: enter a percentage under **% of budget** (to scale with the client budget) or a dollar amount under **Draft budget** (to hold a fixed allowance).
5. Check the impact on goods: review **Soft-cost budget** at the bottom of the table and confirm the updated **Goods budget** in **Budget build** before [allocating the goods budget by category](allocate-goods-budget.md).

## Expected result

Each line saves automatically to the working draft, updates **Soft-cost budget**, and deducts the total from **Goods budget**. Released budget versions stay unchanged until you release a new version.

### Tips and variations

- Select **Manage soft costs** on the **Soft cost allocation** card if you need to review or maintain the workspace soft-cost library in Standards.
- If a previously used soft-cost line is archived in the workspace library, it stays visible in projects that already hold a value for it (labeled **Archived**) until cleared, but archived lines cannot be newly added.

## Troubleshooting

- **No soft costs in the workspace library yet.** — Your workspace has no active soft-cost lines configured. Select **Manage soft costs** or ask a workspace Admin to add soft-cost lines to the library.
- **Set a positive client budget to convert between percentages and amounts.** — Percentage lines cannot calculate dollar amounts without a positive client budget. Set a positive budget in **Budget build** first.
- **Enter a percentage from 0% to 100%.** / **Enter zero or a positive amount.** — An out-of-range or negative value was entered. Enter a percentage between 0% and 100% or a non-negative amount.
- **This soft cost is archived and can't be added.** — The line was archived in the workspace library. Choose an active soft-cost line instead.
- **Changing soft-cost percentages needs Edit on budgets** — Your pricing access lets you view the table but not edit it. Ask a workspace Owner or Admin for **Edit on budgets**.

## FAQ

### Does Soft cost allocation split soft costs by area?

No. Each line in **Soft cost allocation** sets a project-wide allowance.

### Does this change the soft-cost percentages that new specification items inherit?

No. Item-level soft-cost defaults are configured separately under **Category planning**.

### What is % of budget calculated on?

It is calculated on the client budget before **Target margin** and **Product contingency** are deducted.

### Do soft-cost edits change a released budget version?

No. Every edit saves to the working draft and leaves released versions unchanged.

## Related articles

- [Check your specified costs against the budget before buying](check-your-specified-costs-against-the-budget-before-buying.md).
- [Budget and purchase](README.md) shows how soft-cost allowances fit into the financial workflow.
- [Build a project budget](build-project-budget.md) if you still need to set the client budget.
- [Allocate the goods budget by category](allocate-goods-budget.md) to divide the revised **Goods budget** across FF&E categories.
- [Release a project budget](release-project-budget.md) once your draft budget and allowances are ready to lock in.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Project-wide allocation, editing modes, Manage soft costs link, archived-line handling, and live figures | Deployed [SoftCostAllocationCard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/SoftCostAllocationCard.tsx), [BudgetConfigurator](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/BudgetConfigurator.tsx), and [planning labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/planning.json). |
| Project allowance versus item defaults, percentage basis, fixed amounts, and effect on goods | Deployed [SoftCostAllocationCard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/SoftCostAllocationCard.tsx) and [budget derivation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/budget-derivation.ts). |
| Pricing-group access gate for soft-cost allocation | Deployed [budget-pricing-access](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/model/budget-pricing-access.ts) and [ProjectBudgetsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budgets.controller.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Check that the workspace has a soft-cost library entry, verify the available controls with a positive sample budget, and capture the allocation and changed totals.]

Human-edited sections: None.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
