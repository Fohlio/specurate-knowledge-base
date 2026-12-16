---
id: budget-purchase-review-itemized-pricing
slug: review-itemized-pricing
title: "Review itemized pricing"
meta_description: "Find pricing gaps on a project’s specification lines in Itemized Pricing."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 5
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with permission to use this financial view"]
status: In Review
last_verified: null
related: [budget-purchase-release-project-budget, budget-purchase-review-budget-analysis]
prev: budget-purchase-release-project-budget
next: budget-purchase-review-budget-analysis
tags: [financials, review-itemized-pricing]
faq:
  - q: "Where does Spec QTY come from?"
    a: "It comes from the quantities in Specifications."
  - q: "Why are some values read-only?"
    a: "Some values are calculated, and some inputs require edit access to the relevant pricing group."
  - q: "Can I look for missing supplier costs?"
    a: "Yes. Use Missing cost under Issues when your access includes cost details."
---

# Review itemized pricing

## Summary

Open **Itemized Pricing** to review the estimate, cost, and sell figures for your specification lines. Use **Issues** to focus on lines that need attention.

## Before you start

Your project needs specification lines for the table to show values. Which estimates, costs, and sell figures you can see or edit depends on your access.

### Start with the question you need to answer

Use **Estimate** to review what you're planning for each specification line, **Cost** to review the supplier side, and **Sell** to review pricing on the client side. If you need to compare a whole category to its budget allowance, use [Budget Analysis](review-budget-analysis.md) instead.

For example, before you review furniture pricing with your team, try **Missing cost** under **Issues**. If a chair appears there, start by checking its supplier pricing rather than treating the blank as a zero cost. When you're done, clear the filter before reviewing other lines so you don't mistake the filtered results for the full project.

## Steps

1. Open your project’s **Financials** section.
2. Select **Itemized Pricing**.
3. Review the **Estimate**, **Cost**, and **Sell** column groups.
4. Open **Issues** and select the issue you want to investigate, such as **Missing cost**.

## Expected result

The table shows the lines that match the issue you selected. Clear the filter to return to all lines.

## Troubleshooting

- If you see **No lines in this project yet**, add lines in **Specifications** first.
- If you see **No pricing issues**, select **Show all lines** to return to the full view.

## FAQ

**Where does Spec QTY come from?**

It comes from the quantities in Specifications.

**Why are some values read-only?**

Some values are calculated, and some inputs require edit access to the relevant pricing group.

**Can I look for missing supplier costs?**

Yes. Use Missing cost under Issues when your access includes cost details.

## Related articles

- [Release a project budget](release-project-budget.md).
- [Compare planned and specified costs](review-budget-analysis.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Pricing tab, columns, pricing issue filters, and empty states | Deployed [PricingPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/pricing/_components/PricingPage.tsx) and [pricing labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/pricing.json). |
| Estimate, cost, and sell groups; reviewing gaps with the issue filter | Deployed [PricingPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/pricing/_components/PricingPage.tsx) and [pricing labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/pricing.json). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Check the pricing tab and issue filters on a sample line, determine access variants, and capture the table.]

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
