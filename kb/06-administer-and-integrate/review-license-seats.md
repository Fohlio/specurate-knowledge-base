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
  - q: "Can someone hold a seat through a team?"
    a: "Yes. A team can grant a license seat. Check the source shown on the holder’s entry."
---

# Review license seats

## Summary

Open **Licenses** in **Workspace settings** to see your workspace's licenses. Select **Manage seats** on a license to review who holds seats.

Use the seat roster to check whether the people staffing a hospitality specification hold the license they need. Start with the license, not with the team list or a person’s workspace role. That helps you narrow down an access question without assigning or removing anything.

## Before you start

You need to be the Account Owner or a workspace Admin. Check that you’re in the workspace whose licenses you want to review.

### How licenses, seats, and roles differ

- **License:** The item you select in **Licenses**, such as **Spec**. Its roster is specific to that license.
- **Seat holder:** A person who holds a seat on the selected license. A seat can come from a grant to the person or from a team. If the roster shows the source, use it to tell whether the seat is tied to a team.
- **Workspace role:** The person’s administrative standing. A role and a seat answer different questions: whether someone can manage the workspace, and whether they hold the selected license.
- **Account Owner:** The Owner can hold enabled licenses by virtue of being the Owner. Don’t expect to find the Owner in the list of members eligible to be assigned a seat.

### When to review seats

- **Before staffing a new restaurant or guestroom project.** Check the **Spec** roster before treating a seat as an open onboarding item.
- **When a teammate asks how they got a seat.** Check the source shown on their entry. A team grant calls for a different follow-up than a grant to the person.
- **Before changing a team’s staffing.** Note which teammates get a seat through that team. Don’t assume that team is their only source if the roster shows another grant.

## Steps

1. Open **Settings → Workspace settings → Licenses**.
2. On **Licenses**, find the license you want to review.

   ![License cards and the Manage seats button](../../assets/06-administer-and-integrate/licenses.png)

3. Select **Manage seats** on that card.
4. Select **People** in the license overview to see **Seat holders**.

   ![People tab showing Seat holders, with member identities and the seat count obscured](../../assets/06-administer-and-integrate/license-detail.png)

## Expected result

You can see who holds seats for the license you selected. Opening **Manage seats** doesn’t assign or remove any seats.

### What happens next

After opening **Seat holders**, you can leave the roster without changing any assignment. Use what you find to decide who should follow up. If a teammate already holds the right license but still can’t open a project, check their project access separately instead of asking for a duplicate seat.

### Tips and best practices

- Start with the correct workspace and license. Being listed under one license doesn’t tell you whether a person holds another.
- Check the source next to the holder before proposing a change. A grant through one team does not rule out another source.
- Review seat assignments before sending an invitation or changing a team, not during a time-sensitive handoff.
- Keep seat and project questions separate in your follow-up. State the selected license and whether the person appears on its roster.

### Example: Check Spec seats before a hotel mock-up

Jordan is coordinating a guestroom mock-up. Two designers will update specifications. Jordan opens **Manage seats** on **Spec**, selects **People**, and checks **Seat holders**. One designer is listed with access through the Interiors team. For the second designer, Jordan checks the workspace and license again before reporting that the person is not on that roster. Jordan hasn’t changed any seats. The project lead can now follow up on the missing seat and check the designers’ access to the mock-up project separately.

## Troubleshooting

- If you see **Couldn't load licenses**, select **Retry**.
- If you see **No licenses enabled**, ask the Account Owner to check the workspace’s plan.
- If a teammate is missing from the list, check the workspace and the license shown in the drawer before escalating. If they are on the roster but can’t open a specific project, review project access separately.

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
| The roster can show team or direct grants alongside a workspace role. The Owner is excluded from candidates for direct assignment; the roster is not a project-access list. | [Seat source rules](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/model/seat-provenance.ts), [roster and assignment candidates](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/licenses/LicenseDrawer.tsx#L383-L424), and [holder lookup](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/license-holders.service.ts). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: As an Admin, opened **Licenses**, selected **Manage seats** on **Spec**, then opened **People** and confirmed the **Seat holders** roster. No seats were assigned or removed.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: compare the seat overview across plan and role variants.]
