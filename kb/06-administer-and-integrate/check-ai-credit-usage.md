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
  - q: "When does the AI credit cycle start?"
    a: "The cycle starts on the first day of the calendar month in UTC."
---

# Check AI credit usage

## Summary

Open **Billing** in **Workspace settings** to see your workspace’s Lio credit usage for the current cycle. If you’re the Account Owner, select **AI credits** in **Billing**.

When a hospitality team starts using Lio across guestroom or public-area specifications, a workspace-level usage check gives you a starting point for planning the rest of the month. Use **Billing** to see what has been used, without changing the plan or anyone’s access.

## Before you start

You need to be the Account Owner or a workspace Admin.

### How AI credits are counted

**Used credits** are the AI credits recorded against usage in the selected workspace during the current cycle. They are not a count of chats, projects, or license seats. **Allotted credits** are the workspace total the summary calculates from eligible seats. The two figures tell you what was used and what was allotted; they don’t tell you that any particular teammate has the whole workspace total available.

The cycle follows the calendar month in UTC. If you check near a month boundary, confirm that you are comparing readings for the same cycle. The workspace view also has a member breakdown when there is usage; distinguish that breakdown from the workspace total before you relay the numbers to a teammate.

### When to check AI credits

- **Before introducing Lio on a new brand rollout.** Record the active workspace and current cycle as a baseline.
- **After a busy specification week.** Compare current-cycle usage with the allotment to prepare a conversation about upcoming work. Don’t compare it with a reading from a different cycle without noting that difference.
- **When a teammate asks whether the workspace has used Lio this month.** Check for **No AI credits used this cycle**. If you see that message, report the scope honestly: this workspace, this cycle.

## Steps

1. Open **Settings → Workspace settings → Billing**.
2. If you see **AI credits**, select it. For workspace Admins, Billing opens directly to AI credit usage.
3. Review the current cycle. If no credits have been used, you’ll see **No AI credits used this cycle**.

   ![The Billing tab with no AI credits used in the current cycle](../../assets/06-administer-and-integrate/billing.png)

## Expected result

You see usage for the current cycle. When there is usage, the page shows how many credits the workspace used and its monthly allotment.

### What happens next

Viewing usage doesn’t adjust the allotment. When the workspace has recorded usage, use the summary for the workspace figures and the member breakdown to see how usage is distributed. If you’re raising a planning question with the Account Owner, include the workspace, cycle, and figures you reviewed rather than just saying usage looks high.

### Tips and best practices

- Record the cycle along with the numbers, especially around the first day of a month.
- Confirm you’re in the workspace you mean to review; the summary isn’t an organization-wide total across workspaces.
- Compare figures in credits, not in number of chats or specifications. The usage total adds recorded credit charges rather than counting conversations.
- Keep usage review and plan decisions separate. If you’re an Admin and need a plan change, raise it with the Account Owner.

### Example: Take a baseline before a furniture specification sprint

Rosa is an Admin preparing a two-week furniture specification sprint. Before the team starts, she opens **Billing** and sees **No AI credits used this cycle**. She notes the workspace and month. At the next check, she first makes sure the cycle is the same. If usage is shown, she compares credits used with the allotment. She can share that comparison with the Account Owner before scheduling another sprint, without treating the totals as an invoice or as a guarantee of any individual’s access.

## Troubleshooting

- If you see **Couldn't load AI usage**, select **Retry**.
- If you see **No AI credits used this cycle**, there’s no usage to review for this cycle.
- If a teammate’s figure doesn’t match the workspace total, check whether you’re comparing one member with the entire workspace. If a reading changed near the start of the month, check whether the UTC cycle rolled over.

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

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Billing**, **AI credits**, and the current-cycle view | Production [Billing](https://app.specurate.com/settings/billing) and [Admin empty state](../../assets/06-administer-and-integrate/billing.png). Deployed [BillingView](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/settings/%28people-licenses%29/billing/_components/BillingView.tsx#L54-L84), [AI usage view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/AiUsageView.tsx), and [current-cycle query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/api/useAiUsage.ts). The [usage controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/assistant-usage.controller.ts#L54-L83) requires Admin governance for the workspace summary and member breakdown. |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| The example uses the observed current-cycle empty state; the distinction between used and allotted credits comes from the deployed summary component, not a walkthrough with populated data. | Production [empty state](../../assets/06-administer-and-integrate/billing.png); deployed [AI usage view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/AiUsageView.tsx) and [usage summary](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/UsageSummary.tsx). |
| Cycle starts on the first calendar day in UTC; workspace usage sums recorded credit charges in that window, and the workspace allotment is calculated from eligible seats. | [Cycle utility](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/utils/assistant-cycle.util.ts), [workspace usage calculation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/assistant-usage.service.ts#L454-L499), and [event aggregation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/repositories/assistant-usage-event.repository.ts#L125-L157). |
| The workspace summary and member table answer separate questions when usage is present. The baseline example uses the observed empty state; subsequent readings are conditional on usage. | [Usage view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/AiUsageView.tsx#L93-L135), [summary](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/UsageSummary.tsx), and [member table](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/ai-usage/ui/MemberUsageTable.tsx). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened Billing as an Admin and verified the empty-state wording. No billing changes were made.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify a workspace with usage and the Account Owner’s AI credits and Plan tabs; no charges or allotment changes were exercised.]
