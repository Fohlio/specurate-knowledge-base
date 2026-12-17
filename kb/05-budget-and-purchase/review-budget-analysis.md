---
id: budget-purchase-review-budget-analysis
slug: review-budget-analysis
title: "Compare planned and specified costs"
meta_description: "Compare budget allowances with specified costs and planned purchasing in Budget Analysis."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 8
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Project members with Budget Analysis view access and access to the relevant pricing groups"]
status: In Review
last_verified: null
related: [budget-purchase-check-specified-costs, budget-purchase-review-itemized-pricing, budget-purchase-record-project-funding]
prev: budget-purchase-review-itemized-pricing
next: budget-purchase-record-project-funding
tags: [Financial people, How-to, financials, review-budget-analysis]
faq:
  - q: "Do all comparisons use the same budget?"
    a: "Yes, when you compare against Planning. Specified and Planned purchasing are separate comparisons against the same allowance."
  - q: "Can I group the comparison by supplier?"
    a: "Yes. Select Supplier under Group by when it is available."
  - q: "Does choosing a released budget freeze the figures from my current specifications?"
    a: "No. Released Planning figures stay fixed, while specified amounts and planned purchasing remain live."
---

# Compare planned and specified costs

## Summary

See where the project's specified costs or planned purchases differ from the budget allowance. Start in **Overview** for a project summary, then use **Budget Analysis** to inspect the groups behind it.

### Why/when

If a hotel's released lighting allowance is $20,000 and **Specified** shows $23,000, the selections are $3,000 over that allowance. Check **Planned purchasing** separately against the same $20,000; don't add the two tracks together.

## Before you start

Set up a budget and add specification lines. If you need a fixed allowance for comparison, [release a project budget](release-project-budget.md) first.

- Article type: How-to
- Persona: Financial people
- Plan: [NEEDS VERIFICATION: exact plan tiers with Budget Analysis.]
- Role: You need project access and **Budget Analysis** at **View** or higher. Which figures you see also depends on your pricing access.

[NEEDS VERIFICATION: Verify the live and released comparisons, available groups, and pricing-access combinations in a populated production project; capture the key views.]

## Steps

1. Open **Financials** in the project you want to check.
2. To get a project summary first, select **Overview**.
3. To inspect groups, select **Budget Analysis**.
4. Open **Planning** to pick your baseline.
5. Choose **Live draft** to use the current allowance or select a released version to use a fixed allowance.
6. Open **Group by** to change how lines are organized.
7. Choose a group type, such as **Category**.
8. Expand a group to see its items and inspect the **Budget**, **Specified**, and **Planned purchasing** figures you can access.

## Expected result

You can see which groups differ from the budget. A released version fixes the Planning allowance, but item budgets, specified amounts, and planned purchasing still reflect current project data.

## Troubleshooting

- If you see **No allocated budget yet**, select **Plan a budget**.
- If you see **This budget version is unavailable. Choose the current budget.**, select **Show current budget**.

## FAQ

### Do all comparisons use the same budget?

Yes, when you compare against Planning. **Specified** and **Planned purchasing** are separate comparisons against the same allowance.

### Can I group the comparison by supplier?

Yes. Select **Supplier** under **Group by** when it is available.

### Does choosing a released budget freeze the figures from my current specifications?

No. Released Planning figures stay fixed, while specified amounts and planned purchasing remain live.

## Related articles

- [Check your specified costs against the budget before buying](check-your-specified-costs-against-the-budget-before-buying.md).
- To investigate a missing amount on a specific line, [review itemized pricing](review-itemized-pricing.md).
- To track money already received separately from planned costs, [record project funding](record-project-funding.md).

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

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
