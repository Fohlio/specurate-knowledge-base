---
id: admin-check-ai-credit-usage
slug: check-ai-credit-usage
title: Check AI credit usage
meta_description: "Check current-cycle Lio usage in Billing and find the AI credits section if you are the Account Owner."
module: Billing & Plans
stage: 06-administer-and-integrate
order: 6
plans: ["[NEEDS VERIFICATION: AI credit allowances and eligible seat types across plan tiers]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [admin-review-license-seats, admin-create-a-sandbox]
prev: admin-review-license-seats
next: admin-create-a-sandbox
tags: [billing, ai-credits, lio]
faq:
  - q: "Where do I find Lio credit usage?"
    a: "Open Billing in Workspace settings. Select AI credits if Billing shows a choice of sections."
  - q: "Can a workspace Admin see AI credit usage?"
    a: "Yes. Billing opens directly to usage for an Admin."
  - q: "Can I select an earlier billing cycle here?"
    a: "No. The AI credits view shows the current cycle."
---

# Check AI credit usage

## Summary

Open **Billing** in **Workspace settings** to see your workspace’s Lio credit usage for the current cycle. If you’re the Account Owner, select **AI credits** in **Billing**.

## Before you start

You need to be the Account Owner or a workspace Admin.

### What to look for

Use this view to answer “How much has this workspace used in the current cycle?” The amount used and the monthly allotment answer different questions: one is what the workspace has consumed, and the other is what it was allotted. Use them together when planning how much more you expect to use Lio in this cycle.

For example, before a team starts using Lio on a new project, check this view for a baseline. If it says **No AI credits used this cycle**, that’s the baseline for the active workspace and this cycle. It doesn’t tell you how much the team used in a previous cycle.

## Steps

1. Open **Settings → Workspace settings → Billing**.
2. If you see **AI credits**, select it. For workspace Admins, Billing opens directly to AI credit usage.
3. Review the current cycle. If no credits have been used, you’ll see **No AI credits used this cycle**.

   ![The Billing tab with no AI credits used in the current cycle](../../assets/06-administer-and-integrate/billing.png)

## Expected result

You see usage for the current cycle. When there is usage, the page shows how many credits the workspace used and its monthly allotment.

## Troubleshooting

- If you see **Couldn't load AI usage**, select **Retry**.
- If you see **No AI credits used this cycle**, there’s no usage to review for this cycle.

## FAQ

**Where do I find Lio credit usage?**

Open Billing in Workspace settings. Select AI credits if Billing shows a choice of sections.

**Can a workspace Admin see AI credit usage?**

Yes. Billing opens directly to usage for an Admin.

**Can I select an earlier billing cycle here?**

No. The AI credits view shows the current cycle.

## Related articles

- [Review license seats](review-license-seats.md)
- [Create a sandbox](create-a-sandbox.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Billing**, **AI credits**, and the current-cycle view | Production [Billing](https://app.specurate.com/settings/billing) and [Admin empty state](../../assets/06-administer-and-integrate/billing.png). Deployed [BillingView](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/settings/%28people-licenses%29/billing/_components/BillingView.tsx#L54-L84), [AI usage view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/AiUsageView.tsx), and [current-cycle query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/api/useAiUsage.ts). The [usage controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/assistant-usage.controller.ts#L54-L83) requires Admin governance for the workspace summary and member breakdown. |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| The example uses the observed current-cycle empty state; the distinction between used and allotted credits comes from the deployed summary component, not a walkthrough with populated data. | Production [empty state](../../assets/06-administer-and-integrate/billing.png); deployed [AI usage view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/AiUsageView.tsx) and [usage summary](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/UsageSummary.tsx). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened Billing as an Admin and verified the empty-state wording. No billing changes were made.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify a workspace with usage and the Account Owner’s AI credits and Plan tabs; no charges or allotment changes were exercised.]
