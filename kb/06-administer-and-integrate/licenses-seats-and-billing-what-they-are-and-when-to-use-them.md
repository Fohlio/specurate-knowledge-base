---
id: admin-licenses-seats-and-billing-overview
slug: licenses-seats-and-billing-what-they-are-and-when-to-use-them
title: "Licenses, seats, and billing: what they are and when to use them"
meta_description: "Find out where to check who holds a SpeCurate license, who can manage the workspace plan, and where to see Lio credit usage."
module: Billing & Plans
stage: 06-administer-and-integrate
order: 4
plans: ["Depends on workspace offer and enabled licenses. [NEEDS VERIFICATION: confirm production availability by plan.]"]
roles: [Account Owner or workspace Admin for seat and usage review, Account Owner for plan checkout and payment management]
status: In Review
last_verified: null
related: [admin-review-license-seats, admin-check-ai-credit-usage, admin-check-seat-coverage]
prev: admin-invite-a-workspace-member
next: admin-check-seat-coverage
tags: [Owner (leaders), Feature overview, billing, licenses, seats]
faq:
  - q: "Where do I check who holds a seat?"
    a: "Open Licenses and choose Manage seats for the license, then open People and review Seat holders."
  - q: "Can a workspace Admin manage plan payments?"
    a: "No. The Account Owner handles checkout and payment management. An Admin can review seat holders and workspace AI credit usage."
  - q: "Are AI credits the same as seats?"
    a: "No. AI credits track Lio usage; seats are assigned access to a workspace license."
---

# Licenses, seats, and billing: what they are and when to use them

## Summary

Find out whether a workspace question is about access to a tool, the subscription, or Lio credit usage. Use **Licenses** to review seats and **Billing** to review usage. Only the Account Owner can open **Plan** and manage payments.

## Before you start

This overview is for Owner (leaders). The Account Owner and workspace Admins can inspect seat holders and AI credit usage in the live workspace, not in a sandbox.

Which licenses and purchase options appear depends on your workspace.

[NEEDS VERIFICATION: confirm production plan and offer variants, including the Owner checkout and billing portal entry points.]

## Steps

### What each one tells you

| What you need to know | Where to look |
| --- | --- |
| Which tools the workspace has enabled | **Licenses**. A license covers a set of tools, such as **Spec** for specification work. |
| Who holds a license | **Licenses** → **Manage seats** → **People**. A seat is access to that license for one person. It can come from an individual grant or a team. |
| What the subscription covers and where to manage payment | **Billing** → **Plan**, as the Account Owner. If your workspace offers checkout, the Account Owner completes it. For an existing subscription, **Payment methods and invoices** opens the billing portal when available. |
| How many Lio credits the workspace used this cycle | **Billing** → **AI credits**. If you're an Admin, Billing opens directly to usage. Credits measure usage; they aren't seat counts. |

### When to use each

- **You're staffing a new guestroom package.** [Check seat coverage](check-seat-coverage-before-staffing-a-specification-project.md) before assigning specification work.
- **A teammate appears to have lost a tool after switching teams.** [Review license seats](review-license-seats.md) and check the source of their seat before treating it as a billing problem.
- **You need to review payment details.** Ask the Account Owner to check **Plan** in the correct workspace.
- **You want to understand how much your studio used Lio this cycle.** [Check AI credit usage](check-ai-credit-usage.md) rather than using the seat count as a measure of usage.

## Expected result

You can find whether the question is about a member's seat, the subscription, or the workspace's current-cycle Lio usage.

## Troubleshooting

If **Billing** opens directly to AI credit usage, check whether you're a workspace Admin. Ask the Account Owner to review the **Plan** section if the question is about payment.

## FAQ

### Where do I check who holds a seat?

Open Licenses and choose Manage seats for the license, then open People and review Seat holders.

### Can a workspace Admin manage plan payments?

No. The Account Owner handles checkout and payment management. An Admin can review seat holders and workspace AI credit usage.

### Are AI credits the same as seats?

No. AI credits track Lio usage; seats are assigned access to a workspace license.

## Related articles

- [Review license seats](review-license-seats.md)
- [Check AI credit usage](check-ai-credit-usage.md)
- [Check seat coverage before staffing a specification project](check-seat-coverage-before-staffing-a-specification-project.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | SpeCurate capability check |
| --- | --- |
| **Licenses** and **Billing** aren't shown in sandbox settings. | Deployed [Workspace settings tab filter](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/PeopleLicensesShell.tsx#L115-L129). |
| **Licenses**, **Manage seats**, roster, team and direct grants | [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L688-L729), [seat source rules](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/model/seat-provenance.ts), and [roster controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/license-seats.controller.ts#L150-L170). Earlier read-only production observations are in the [seat Evidence Log](review-license-seats.md#evidence-log). |
| Owner-only **Plan** and payment actions; availability depends on workspace and subscription state | [Billing screen role filter and checkout entry](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/settings/%28people-licenses%29/billing/_components/BillingView.tsx#L54-L98), [plan view and portal button](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/billing-plan/ui/BillingPlanView.tsx), [English portal label](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L881), and [checkout and portal route gates](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/billing/billing.controller.ts#L49-L110). The Admin-accessible subscription summary endpoint does not grant the Admin the Plan UI or payment actions. |
| Admin lands on usage; Owner can choose **AI credits**; usage isn't seat count | [English billing labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L792-L830), [usage endpoint](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/assistant-usage.controller.ts#L54-L83), and the [AI credit Evidence Log](check-ai-credit-usage.md#evidence-log), which records the earlier Admin empty-state check. |

Last verified in production: Not yet verified for this article. No new screenshots or walkthrough.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Human-edited sections: None.

Gap classification: NEW overview in this repo.

[NEEDS VERIFICATION: confirm named plans, eligible offers and which license cards appear; review the Owner's Plan and AI credits screens, checkout eligibility and existing-subscription portal in production; confirm AI usage with a populated workspace. No payment or plan changes were exercised.]
