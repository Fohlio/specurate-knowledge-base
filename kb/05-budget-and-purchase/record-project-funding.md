---
id: budget-purchase-record-project-funding
slug: record-project-funding
title: "Record project funding"
meta_description: "Record money received for a project and check the available funds."
module: "Reports & Financials"
stage: 05-budget-and-purchase
order: 7
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with Financial & Procurement edit access and supplier-cost access"]
status: In Review
last_verified: null
related: [budget-purchase-review-budget-analysis, budget-purchase-request-supplier-quotes]
prev: budget-purchase-review-budget-analysis
next: budget-purchase-request-supplier-quotes
tags: [financials, record-project-funding]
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

Use **Funding** to record money your project already received and check the funds available. Recording an entry does not move money.

## Before you start

You need permission to record funding and access to supplier costs. Have the payment amount, date, and method ready.

### Record the money received, not the amount planned

Use **Funding** when money has arrived and you want to track what's available for the project. Use [Budget Planning](build-project-budget.md) to set spending allowances. A planned budget doesn't tell you how much cash you've received, and recording funding doesn't collect or send a payment.

**Example:** If a client pays $10,000 of an expected $25,000, record only the $10,000 you received. Enter the date it arrived and use **Reference** to note a bank transfer ID you can look up later. Record the balance when it arrives rather than adding it to today's entry.

If you record funding in error, reversing the entry leaves the original and its offset visible. That gives you a record of the correction before you enter the right amount.

## Steps

1. Open the project’s **Financials** section.
2. Select **Funding**.
3. Select **Record funding**.
4. Enter the **Amount** in the project currency.
5. Set the **Date received** and **Payment method**.
6. Add a **Reference** or **Notes** if you need them.
7. Select **Record funding**.

## Expected result

The entry appears in the funding list. You can check **Funds received**, **Funds spent**, and **Funds available**.

## Troubleshooting

- If you see **The date can't be in the future. Choose today or an earlier day.**, enter the date the money actually arrived.
- If you see **You can't record funding without access to supplier costs. Ask a workspace admin for access.**, contact your workspace admin.

## FAQ

**Can I record funding before the money arrives?**

No. Enter the date the money actually arrived.

**Which currency should I enter?**

Enter the amount in the project currency.

**What happens when I reverse a funding entry?**

A negative entry cancels the amount. Both entries stay in the list.

## Related articles

- [Compare planned and specified costs](review-budget-analysis.md).
- [Request quotes from suppliers](request-supplier-quotes.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Funding summary, form, and reversal | Deployed [ProjectFundingPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-funding/ui/ProjectFundingPage.tsx), [RecordFundingDialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-funding/ui/RecordFundingDialog.tsx), and [ProjectFundingController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-funding/project-funding.controller.ts). |
| Actual receipts, references, and offsetting reversal entries | Deployed [RecordFundingDialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-funding/ui/RecordFundingDialog.tsx) and [project funding service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-funding/services/project-funding.service.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Open the Funding tab and record form in an authorized test project; capture both. Verify saving and reversal with authorized sample data.]

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
