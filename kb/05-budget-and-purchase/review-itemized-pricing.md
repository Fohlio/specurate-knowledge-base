---
id: budget-purchase-review-itemized-pricing
slug: review-itemized-pricing
title: "Review itemized pricing"
meta_description: "Find pricing gaps on a project’s specification lines in Itemized Pricing."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 7
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Project members with at least View access to one pricing group: Budgets, Supplier costs, or Client prices"]
status: In Review
last_verified: null
related: [budget-purchase-check-specified-costs, budget-purchase-release-project-budget, budget-purchase-review-budget-analysis]
prev: budget-purchase-release-project-budget
next: budget-purchase-review-budget-analysis
tags: [Financial people, How-to, financials, review-itemized-pricing]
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

Find specification lines with incomplete pricing before you review project costs. In **Itemized Pricing**, use **Issues** to narrow the table to gaps you can investigate, such as missing supplier costs.

### Why/when

Before you review the furniture estimate for a hotel lobby, use **Missing cost** to find chairs that still need supplier pricing. Treat a missing amount as unknown, not zero.

## Before you start

Use a project with specification lines. The table only shows the pricing groups you can access.

- Article type: How-to
- Persona: Financial people
- Plan: [NEEDS VERIFICATION: exact plan tiers.]
- Role: You need project access and at least View access to one pricing group: **Budgets**, **Supplier costs**, or **Client prices**. You need **Supplier costs** access to use **Missing cost**.

[NEEDS VERIFICATION: Verify the table and issue filters on a populated production project and capture screenshots.]

## Steps

1. Open **Financials** in the project you want to check.
2. To review individual lines, select **Itemized Pricing**.
3. Read the column group that answers your question: **Estimate** for line estimates, **Cost** for supplier costs, or **Sell** for client prices.
4. To narrow the table to lines that need attention, open **Issues**.
5. Select a filter such as **Missing cost**.

## Expected result

The filtered table shows the lines that match the selected issue. Clear the filter before reviewing the full project again.

## Troubleshooting

- If you see **No lines in this project yet**, add lines in **Specifications** first.
- If you see **No pricing issues**, select **Show all lines** to return to the full view.

## FAQ

### Where does Spec QTY come from?

It comes from the quantities in Specifications.

### Why are some values read-only?

Some values are calculated, and some inputs require edit access to the relevant pricing group.

### Can I look for missing supplier costs?

Yes. Use **Missing cost** under **Issues** when your access includes cost details.

## Related articles

- [Check your specified costs against the budget before buying](check-your-specified-costs-against-the-budget-before-buying.md).
- To compare a whole category with its allowance, [compare planned and specified costs](review-budget-analysis.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Pricing tab, columns, pricing issue filters, and empty states | Deployed [PricingPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/pricing/_components/PricingPage.tsx) and [pricing labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/pricing.json). |
| Estimate, cost, and sell groups; reviewing gaps with the issue filter | Deployed [PricingPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/financials/pricing/_components/PricingPage.tsx) and [pricing labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/pricing.json). |
| Pricing groups are filtered by access; the pricing query requires at least one group | Deployed [ProjectPricingController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/pricing/project-pricing.controller.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Check the pricing tab and issue filters on a sample line, determine access variants, and capture the table.]

Human-edited sections: None.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
