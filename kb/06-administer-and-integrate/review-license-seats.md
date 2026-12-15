---
id: admin-review-license-seats
slug: review-license-seats
title: Review license seats
meta_description: "Find enabled workspace licenses and open Manage seats to see who holds seats."
module: Billing & Plans
stage: 06-administer-and-integrate
order: 5
plans: ["[NEEDS VERIFICATION: available licenses and seat displays across plans]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [admin-add-a-workspace-location, admin-check-ai-credit-usage]
prev: admin-add-a-workspace-location
next: admin-check-ai-credit-usage
tags: [licenses, workspace-settings, seats]
faq:
  - q: "Where do I find which licenses are enabled?"
    a: "Open Licenses in Workspace settings."
  - q: "Can an Admin review license seats?"
    a: "Yes. Both the Account Owner and workspace Admins can open Licenses."
  - q: "Does opening Manage seats change who holds a seat?"
    a: "No. Opening the license overview doesn’t assign or remove seats."
---

# Review license seats

## Summary

Open **Licenses** in **Workspace settings** to see your workspace's licenses. Select **Manage seats** on a license to review who holds seats.

## Before you start

You need to be the Account Owner or a workspace Admin. Check that you’re in the workspace whose licenses you want to review.

### What the seat list tells you

Use **Seat holders** to see who has a seat on a specific license. Check the roster before onboarding a teammate or when you need to confirm someone’s assignment without changing it.

For example, if a teammate needs a **Spec** seat, select **Manage seats** on the **Spec** card and look for them under **Seat holders**. If they’re not listed, follow up on their Spec seat rather than assuming they’re missing from the workspace.

## Steps

1. Open **Settings → Workspace settings → Licenses**.
2. On **Licenses**, find the license you want to review.

   ![License cards and the Manage seats button](../../assets/06-administer-and-integrate/licenses.png)

3. Select **Manage seats** on that card.
4. Select **People** in the license overview to see **Seat holders**.

   ![People tab showing Seat holders, with member identities and the seat count obscured](../../assets/06-administer-and-integrate/license-detail.png)

## Expected result

You can see who holds seats for the license you selected. Opening **Manage seats** doesn’t assign or remove any seats.

## Troubleshooting

- If you see **Couldn't load licenses**, select **Retry**.
- If you see **No licenses enabled**, ask the Account Owner to check the workspace’s plan.

## FAQ

**Where do I find which licenses are enabled?**

Open Licenses in Workspace settings.

**Can an Admin review license seats?**

Yes. Both the Account Owner and workspace Admins can open Licenses.

**Does opening Manage seats change who holds a seat?**

No. Opening the license overview doesn’t assign or remove seats.

## Related articles

- [Add a workspace location](add-a-workspace-location.md)
- [Invite someone to your workspace](invite-a-workspace-member.md)
- [Check AI credit usage](check-ai-credit-usage.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Licenses**, **Manage seats**, **People**, and **Seat holders** | Production [Licenses](https://app.specurate.com/settings/licenses), [license cards](../../assets/06-administer-and-integrate/licenses.png), and [seat roster](../../assets/06-administer-and-integrate/license-detail.png). Private roster details and counts are obscured. Deployed [LicenseDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/licenses/LicenseDrawer.tsx) and [workspace licenses controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/workspace-licenses.controller.ts). |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| Seat holders is a roster for the selected license. The onboarding example uses the observed Spec card and does not imply a seat is assigned by opening it. | Production [license cards](../../assets/06-administer-and-integrate/licenses.png) and [seat roster](../../assets/06-administer-and-integrate/license-detail.png); deployed [LicenseDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/licenses/LicenseDrawer.tsx). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: As an Admin, opened **Licenses**, selected **Manage seats** on **Spec**, then opened **People** and confirmed the **Seat holders** roster. No seats were assigned or removed.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: compare the seat overview across plan and role variants.]
