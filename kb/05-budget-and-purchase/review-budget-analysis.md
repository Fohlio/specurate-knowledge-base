---
id: budget-purchase-review-budget-analysis
slug: review-budget-analysis
title: "Compare planned and specified costs"
meta_description: "Compare budget allowances with specified costs and planned purchasing in Budget Analysis."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 6
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with permission to use this financial view"]
status: In Review
last_verified: null
related: [budget-purchase-review-itemized-pricing, budget-purchase-record-project-funding]
prev: budget-purchase-review-itemized-pricing
next: budget-purchase-record-project-funding
tags: [financials, review-budget-analysis]
faq:
  - q: "Do all comparisons use the same budget?"
    a: "Yes. The analysis compares each track against the same budget."
  - q: "Can I group the comparison by supplier?"
    a: "Yes. Select Supplier under Group by when it is available."
  - q: "Does choosing a released budget freeze the figures from my current specifications?"
    a: "No. Released Planning figures stay fixed, while specified amounts and planned purchasing remain live."
---

# Compare planned and specified costs

## Summary

Use **Budget Analysis** to compare the same budget with what you specified and what you plan to buy. Use **Overview** for a summary and **Budget Analysis** to inspect groups.

## Before you start

For a meaningful comparison, set up a budget and add specification lines. You need access to **Budget Analysis**.

### Pick the right comparison

Use **Live draft** to see how your current budget edits compare with the project. Choose a released version when you want to measure against a fixed allowance. A released version freezes the budget side of the comparison, not the current specification or purchasing figures.

**Example:** Say a released budget allows $20,000 for lighting and **Specified** shows $23,000. The current selection is $3,000 above that allowance. Look at **Planned purchasing** separately to see how the purchase plan compares with the same $20,000. You don't add the two figures together: they answer different questions about the same budget.

Start in **Overview** if you're looking for which part of the project needs attention. In **Budget Analysis**, group by **Category** to find the allowance in question, then expand it to see what contributes to the difference.

## Steps

1. Open your project’s **Financials** section.
2. Select **Overview** for a project summary, then open **Budget Analysis** to inspect the details.
3. Open **Planning** and choose **Live draft** or a released version, if available.
4. Open **Group by** and select a grouping, such as **Category**.
5. Expand a group and compare **Budget**, **Specified**, and **Planned purchasing**.

## Expected result

You can see which groups differ from the budget. Released Planning figures are frozen, but specified amounts and planned purchasing remain live.

## Troubleshooting

- If you see **No allocated budget yet**, select **Plan a budget**.
- If you see **This budget version is unavailable. Choose the current budget.**, select **Show current budget**.

## FAQ

**Do all comparisons use the same budget?**

Yes. The analysis compares each track against the same budget.

**Can I group the comparison by supplier?**

Yes. Select Supplier under Group by when it is available.

**Does choosing a released budget freeze the figures from my current specifications?**

No. Released Planning figures stay fixed, while specified amounts and planned purchasing remain live.

## Related articles

- [Review itemized pricing](review-itemized-pricing.md).
- [Record project funding](record-project-funding.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Overview, Planning selector, and comparisons | Deployed [FinancialOverview](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/budget-analysis/ui/FinancialOverview.tsx), [BudgetAnalysisControls](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/budget-analysis/ui/BudgetAnalysisControls.tsx), [BudgetAnalysisPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/budget-analysis/_components/BudgetAnalysisPage.tsx), and [BudgetAnalysisController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/budget-analysis/budget-analysis.controller.ts). |
| Released baseline versus live comparison tracks and how to read them | Deployed [FinancialOverview](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/budget-analysis/ui/FinancialOverview.tsx) and [budget analysis service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/budget-analysis/budget-analysis.service.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Check Overview, version selection, available grouping and populated comparisons in an authorized test project; capture Overview and the analysis table.]

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
