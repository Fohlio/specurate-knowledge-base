---
id: admin-check-ai-credit-usage
slug: check-ai-credit-usage
title: Check AI credit usage
meta_description: "Review the Lio credits your workspace has used this month and compare them with its monthly allotment."
module: Billing & Plans
stage: 06-administer-and-integrate
order: 7
plans: ["[NEEDS VERIFICATION: AI credit allowances and eligible seat types across plan tiers]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: '2026-12-28'
related: [admin-review-license-seats, admin-create-a-sandbox, admin-licenses-seats-and-billing-overview, admin-check-seat-coverage]
prev: admin-review-license-seats
next: admin-create-a-sandbox
tags: [Owner (leaders), How-to, billing, ai-credits, lio]
faq:
  - q: "Where do I find Lio credit usage?"
    a: "Open Billing in Workspace settings. Select AI credits if Billing shows a choice of sections."
  - q: "Can a workspace Admin see AI credit usage?"
    a: "Yes. Billing opens directly to usage for an Admin."
  - q: "Can I select an earlier billing cycle here?"
    a: "No. The AI credits view shows the current cycle."
  - q: "When does the AI credit cycle start?"
    a: "The cycle starts on the first day of the calendar month in UTC."
---

# Check AI credit usage

## Summary

See how many AI credits your workspace has used this cycle without changing the plan or anyone’s access. In **Workspace settings**, open **Billing**: usage opens directly for Admins, and the Account Owner selects **AI credits**.

### When to check AI credits

If your team has been using Lio to work on lobby furniture specifications, check credits used against the monthly allotment before the next round of work. Note the workspace and month so you compare readings from the same cycle.

## Before you start

You need to be the Account Owner or a workspace Admin. Switch to the live workspace you want to review; the **Billing** tab isn't shown in a sandbox.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: AI credit allowances and eligible seat types across plan tiers.]

## Steps

1. Open the settings sidebar: select **Settings**.
2. Open workspace controls: select **Workspace settings**.
3. Find the billing area: select **Billing**.
4. Open usage: if you’re the Account Owner, select **AI credits**. If you’re an Admin, **Billing** opens directly to usage.
5. Check the workspace totals: compare **Credits used** with **Monthly allotment** when usage is shown.

   ![The Billing tab with no AI credits used in the current cycle](../../assets/06-administer-and-integrate/billing.png)

## Expected result

The page shows usage for the current UTC calendar month. If it says **No AI credits used this cycle**, there’s no recorded usage to review for that workspace and cycle.

### Tips and variations

- Use the summary for workspace totals and the member breakdown for individual usage. The workspace allotment is not what any one member can use.
- **Credits used** counts credits, not Lio chats or projects. When sharing the numbers, include the workspace and cycle.

## Troubleshooting

- **Couldn't load AI usage** — Select **Retry** to reload usage.
- If a total changed near the start of the month, check whether the UTC cycle rolled over.

## FAQ

**Where do I find Lio credit usage?**

Open Billing in Workspace settings. Select AI credits if Billing shows a choice of sections.

**Can a workspace Admin see AI credit usage?**

Yes. Billing opens directly to usage for an Admin.

**Can I select an earlier billing cycle here?**

No. The AI credits view shows the current cycle.

**When does the AI credit cycle start?**

The cycle starts on the first day of the calendar month in UTC.

## Related articles

- [Review license seats](review-license-seats.md)
- [Create a sandbox](create-a-sandbox.md)
- [Licenses, seats, and billing: what they are and when to use them](licenses-seats-and-billing-what-they-are-and-when-to-use-them.md)
- [Check seat coverage before staffing a specification project](check-seat-coverage-before-staffing-a-specification-project.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Billing isn't shown in a sandbox. | Deployed [Workspace settings tab filter](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/PeopleLicensesShell.tsx#L115-L129). |
| **Billing**, **AI credits**, and the current-cycle view | Production [Billing](https://app.specurate.com/settings/billing) and [Admin empty state](../../assets/06-administer-and-integrate/billing.png). Deployed [BillingView](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/settings/%28people-licenses%29/billing/_components/BillingView.tsx#L54-L84), [AI usage view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/AiUsageView.tsx), and [current-cycle query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/api/useAiUsage.ts). The [usage controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/assistant-usage.controller.ts#L54-L83) requires Admin governance for the workspace summary and member breakdown. |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| **Credits used**, **Monthly allotment**, empty-state and retry labels | Deployed [UsageSummary](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/UsageSummary.tsx) and [English billing labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L794-L832). |
| The current-cycle empty state was observed in production. The distinction between used and allotted credits comes from the deployed summary component, not a walkthrough with populated data. | Production [empty state](../../assets/06-administer-and-integrate/billing.png); deployed [AI usage view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/AiUsageView.tsx) and [usage summary](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/UsageSummary.tsx). |
| Cycle starts on the first calendar day in UTC; workspace usage sums recorded credit charges in that window, and the workspace allotment is calculated from eligible seats. | [Cycle utility](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/utils/assistant-cycle.util.ts), [workspace usage calculation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/assistant-usage.service.ts#L454-L499), and [event aggregation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/repositories/assistant-usage-event.repository.ts#L125-L157). |
| The workspace summary and member table answer separate questions when usage is present. | [Usage view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/AiUsageView.tsx#L93-L135), [summary](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/UsageSummary.tsx), and [member table](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/MemberUsageTable.tsx). |

Last verified in prod: 2026-12-28 UTC by Devin. Opened **Billing** from **Workspace settings** and saw **No AI credits used this cycle**. No checkout or payment action was taken.

Self-check: Opened Billing as an Admin and verified the empty-state wording. No billing changes were made.

Human-edited sections: None.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: confirm the Credits used and Monthly allotment labels and member breakdown in a workspace with recorded usage. Confirm the Account Owner’s AI credits and Plan tabs. Refresh production screenshots, including the Owner’s tab and populated summary.]
