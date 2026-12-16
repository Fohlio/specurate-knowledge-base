---
id: budget-purchase-record-project-funding
slug: record-project-funding
title: "Record project funding"
meta_description: "Record money received for a project and check the available funds."
module: "Reports & Financials"
stage: 05-budget-and-purchase
order: 9
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with Financial & Procurement edit access and supplier-cost access"]
status: In Review
last_verified: null
related: [budget-purchase-project-financials-overview, budget-purchase-review-budget-analysis, budget-purchase-request-supplier-quotes]
prev: budget-purchase-review-budget-analysis
next: budget-purchase-project-purchasing-overview
tags: [Financial people, How-to, financials, record-project-funding]
faq:
  - q: "Can I record funding before the money arrives?"
    a: "No. Enter the date the money actually arrived."
  - q: "Which currency should I enter?"
    a: "Enter the amount in the project currency."
  - q: "What happens when I reverse a funding entry?"
    a: "A negative entry cancels the amount. Both entries stay in the list."
---

# Record project funding

## Summary

Keep track of how much money your project has received and how much is available. Record actual receipts in **Funding**; an entry does not collect or transfer money.

### Why/when

If a hotel client sends $10,000 of an expected $25,000 deposit, record only the $10,000 and use the date it arrived. Use **Reference** for the bank transfer ID, and record the balance when it arrives.

## Before you start

Have the amount received, date, and payment method ready. To set spending allowances rather than log money received, [build a project budget](build-project-budget.md).

- Article type: How-to
- Persona: Financial people
- Plan: [NEEDS VERIFICATION: exact plan tiers with Financial & Procurement.]
- Role: Use a project where you can edit financial records. To record funding, you need **Financial & Procurement** at **Edit** and access to **Supplier costs**.

[NEEDS VERIFICATION: Verify the form, save and reversal with authorized sample data in production, and capture the key steps.]

## Steps

1. Open **Financials** in the project that received the money.
2. Select **Funding** to open the funding list.
3. Start an entry with **Record funding**.
4. Enter the **Amount** you received in the project currency.
5. Set **Date received** to the day the money arrived.
6. Choose how it arrived under **Payment method**.
7. If you need to identify the payment later, enter a **Reference**.
8. Add any extra context under **Notes**, if needed.
9. Save the entry with **Record funding**.

## Expected result

The receipt appears in the funding list. Check **Funds received** for the total recorded, or **Funds available** for the remaining amount shown after **Funds spent**.

## Troubleshooting

- If you see **The date can't be in the future. Choose today or an earlier day.**, enter the date the money actually arrived.
- If you see **You can't record funding without access to supplier costs. Ask a workspace admin for access.**, contact your workspace admin.

## FAQ

### Can I record funding before the money arrives?

No. Enter the date the money actually arrived.

### Which currency should I enter?

Enter the amount in the project currency.

### What happens when I reverse a funding entry?

A negative entry cancels the amount. Both entries stay in the list.

## Related articles

- [Project Financials: what they are and when to use them](project-financials-what-they-are-and-when-to-use-them.md).
- [Check your specified costs against the budget before buying](check-your-specified-costs-against-the-budget-before-buying.md) if you need to compare your selections with the spending allowance.
- To compare costs with allowances instead of checking funds, [compare planned and specified costs](review-budget-analysis.md).
- When you're ready to get supplier prices, [request quotes from suppliers](request-supplier-quotes.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Funding summary, form, and reversal | Deployed [ProjectFundingPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-funding/ui/ProjectFundingPage.tsx), [RecordFundingDialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-funding/ui/RecordFundingDialog.tsx), and [ProjectFundingController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-funding/project-funding.controller.ts). |
| Actual receipts, references, and offsetting reversal entries | Deployed [RecordFundingDialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-funding/ui/RecordFundingDialog.tsx) and [project funding service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-funding/services/project-funding.service.ts). |
| Writable funding view and remaining funds calculation | Deployed [useFundingWritable](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-funding/ui/useFundingWritable.ts) and [funding assembler](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-funding/assemblers/project-funding.assembler.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Open the Funding tab and record form in an authorized test project; capture both. Verify saving and reversal with authorized sample data.]

Human-edited sections: None.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
