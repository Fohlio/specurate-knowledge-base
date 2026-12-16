---
id: admin-review-license-seats
slug: review-license-seats
title: Review license seats
meta_description: "Check who holds a workspace license seat before staffing a project or following up on an access request."
module: Billing & Plans
stage: 06-administer-and-integrate
order: 6
plans: ["[NEEDS VERIFICATION: available licenses and seat displays across plans]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [project-setup-give-a-team-project-access, admin-invite-a-workspace-member, admin-check-ai-credit-usage, admin-check-seat-coverage]
prev: admin-check-seat-coverage
next: admin-check-ai-credit-usage
tags: [Owner (leaders), How-to, licenses, workspace-settings, seats]
faq:
  - q: "Where do I find which licenses are enabled?"
    a: "Open Licenses in Workspace settings."
  - q: "Can an Admin review license seats?"
    a: "Yes. Both the Account Owner and workspace Admins can open Licenses."
  - q: "Does opening Manage seats change who holds a seat?"
    a: "No. Opening the license overview doesn’t assign or remove seats."
  - q: "Can someone hold a seat through a team?"
    a: "Yes. A team can grant a license seat. Check the source shown on the holder’s entry."
---

# Review license seats

## Summary

Check who holds a seat for a specific workspace license without changing anyone’s access. Open **Licenses** in **Workspace settings**, select **Manage seats** for that license, then open **People**.

### When to review seats

Before staffing a hotel guest-room refresh, check the **Spec** roster to see which designers already hold a seat. If a designer has a seat but can’t open the project, check their project access separately.

## Before you start

You need to be the Account Owner or a workspace Admin. Open the live workspace whose licenses you want to review; the **Licenses** tab isn't shown in a sandbox.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: available licenses and seat displays across plans.]

## Steps

1. Open the settings sidebar: select **Settings**.
2. Open workspace controls: select **Workspace settings**.
3. Find enabled licenses: select **Licenses**.

   ![License cards and the Manage seats button](../../assets/06-administer-and-integrate/licenses.png)

4. Open the license overview: select **Manage seats** on the card for the license you want to check.
5. Find the roster: select **People** to see **Seat holders**.

   ![People tab showing Seat holders, with member identities and the seat count obscured](../../assets/06-administer-and-integrate/license-detail.png)

## Expected result

The roster shows who holds the selected license. Reviewing it doesn’t assign or remove seats or change what teammates can access.

### Tips and variations

- Check the source under the person’s name. A seat can come from a direct grant or through a team, and a person can have more than one source. Their workspace role is shown separately from the grant source.
- The Account Owner holds active licenses because they’re the Owner. You don’t need to assign them a seat.

## Troubleshooting

- **Couldn't load licenses** — Select **Retry** to reload the licenses.
- **No licenses enabled** or **No licenses enabled yet** — Confirm you’re in the right workspace. If you’re an Admin, ask the Account Owner to check which licenses are enabled.
- If a teammate is missing, confirm the selected workspace and license. If they’re listed but can’t open a project, check their project access rather than looking for a second seat.

## FAQ

**Where do I find which licenses are enabled?**

Open Licenses in Workspace settings.

**Can an Admin review license seats?**

Yes. Both the Account Owner and workspace Admins can open Licenses.

**Does opening Manage seats change who holds a seat?**

No. Opening the license overview doesn’t assign or remove seats.

**Can someone hold a seat through a team?**

Yes. A team can grant a license seat. Check the source shown on the holder’s entry.

## Related articles

- [Give a team access to projects by region or location](../02-set-up-a-project/give-a-team-project-access.md) if the designers hold seats but still need project access.
- [Invite someone to your workspace](invite-a-workspace-member.md) if they haven’t joined yet.
- [Check AI credit usage](check-ai-credit-usage.md) to review Lio usage separately from seats.
- Use-case guide: [Check seat coverage before staffing a specification project](check-seat-coverage-before-staffing-a-specification-project.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| The **Licenses** tab is for the live workspace. | Deployed [Workspace settings tab filter](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/PeopleLicensesShell.tsx#L115-L129) and [seat controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/license-seats.controller.ts#L60-L67). |
| **Licenses**, **Manage seats**, **People**, and **Seat holders** | Production [Licenses](https://app.specurate.com/settings/licenses), [license cards](../../assets/06-administer-and-integrate/licenses.png), and [seat roster](../../assets/06-administer-and-integrate/license-detail.png). Private roster details and counts are obscured. Deployed [LicenseDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/licenses/LicenseDrawer.tsx) and [workspace licenses controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/workspace-licenses.controller.ts). |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| **Couldn't load licenses**, **Retry**, and the two empty-state labels | Deployed [LicensesView](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/LicensesView.tsx#L330-L366), [English error labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L695-L699), and [English empty-state labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L785-L790). The empty-state title depends on whether the Account Owner has available license offers. |
| Seat holders is a roster for the selected license. The onboarding example uses the observed Spec card and does not imply a seat is assigned by opening it. | Production [license cards](../../assets/06-administer-and-integrate/licenses.png) and [seat roster](../../assets/06-administer-and-integrate/license-detail.png); deployed [LicenseDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/licenses/LicenseDrawer.tsx). |
| The roster can show team or direct grants alongside a workspace role. The Owner is excluded from candidates for direct assignment; the roster is not a project-access list. | [Seat source rules](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/model/seat-provenance.ts), [roster and assignment candidates](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/licenses/LicenseDrawer.tsx#L383-L424), and [holder lookup](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/license-holders.service.ts). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: As an Admin, opened **Licenses**, selected **Manage seats** on **Spec**, then opened **People** and confirmed the **Seat holders** roster. No seats were assigned or removed.

Human-edited sections: None.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: compare the seat overview across plan and role variants, including how direct and team grants and the Account Owner appear in a populated roster. Recheck the path and refresh the screenshots in production.]
