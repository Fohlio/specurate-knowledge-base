---
id: admin-check-seat-coverage
slug: check-seat-coverage-before-staffing-a-specification-project
title: "Check seat coverage before staffing a specification project"
meta_description: "Check who holds a Spec seat and where each seat comes from before staff join, change teams, or take over specification work."
module: Billing & Plans
stage: 06-administer-and-integrate
order: 5
plans: ["Requires an enabled Spec license. [NEEDS VERIFICATION: confirm production plan availability and seat capacity variants.]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: null
related: [admin-invite-a-workspace-member, admin-licenses-seats-and-billing-overview, admin-review-license-seats]
prev: admin-licenses-seats-and-billing-overview
next: admin-review-license-seats
tags: [Owner (leaders), Use-case guide, specification, staffing, seats]
faq:
  - q: "Where can I check whether a designer holds a Spec seat?"
    a: "In Licenses, open Manage seats for Spec. Under People, look for the designer in Seat holders."
  - q: "What if someone holds their seat through a team?"
    a: "Note which team gives them the seat. Recheck their seat if their team membership changes."
  - q: "Does a Spec seat let someone open every project?"
    a: "No. Review the person's project access separately from their Spec seat."
---

# Check seat coverage before staffing a specification project

## Summary

Check who already holds a **Spec** seat before assigning specification work. In **Seat holders**, see whether someone's seat comes from a team or an individual grant, then check that they can open the project separately.

### Why this matters

A designer may be on the project roster but not hold a Spec seat. And when people move between teams, a seat granted by their old team is worth rechecking. A seat review tells you which access questions to resolve before the work changes hands.

### Good for

- Adding another designer to a hotel guestroom specification.
- Moving a spec writer from the guestroom team to the public-areas team.
- Handing off a finishes package to a new project lead who will edit the specification.

### Example: Staff a hotel guestroom package

A studio plans to put two designers on a hotel guest-room specification. Its Admin checks **Seat holders** and finds one designer listed through a team but doesn't find the second.

Before assigning the package, the Admin notes the seat gap and reviews each person's project access separately.

## Before you start

This guide is for Owner (leaders). Use the live workspace that owns the project. You need to be the Account Owner or a workspace Admin in a workspace where **Spec** is enabled.

## Steps

1. Find the license the team needs: in **Workspace settings**, open **Licenses** and find **Spec**.
2. Check the roster: select **Manage seats**, open **People**, and compare **Seat holders** with your staffing list. See [Review license seats](review-license-seats.md) for the full path.
3. Check where the seats come from: note any teammate whose roster entry names a team, especially if that teammate is changing teams.
4. Check the project separately: use [Workspace and project access](workspace-and-project-access-what-they-are-and-when-to-use-them.md) to review how each teammate reaches the project.

### Tips from the team

- Compare the roster with the people who will actually write or edit the spec, not everyone attending the project kickoff.
- Record the source of each seat you expect to depend on, then rerun the roster check after team changes.

## Expected result

You have a list of who holds **Spec**, which seats depend on team membership, and whose project access still needs checking.

### Things to know

Opening the roster doesn't add or remove a seat. The Account Owner appears as a holder for an enabled license rather than someone you assign a seat to. A seat also doesn't guarantee the project scope or feature access level you need.

[NEEDS VERIFICATION: confirm seat capacity displays and grant-source wording across production workspace plans.]

## Troubleshooting

If a teammate is missing from **Seat holders**, confirm you're in the right workspace and viewing **Spec**. If their seat was granted by a team, check whether they're still a member of that team.

## FAQ

### Where can I check whether a designer holds a Spec seat?

In Licenses, open Manage seats for Spec. Under People, look for the designer in Seat holders.

### What if someone holds their seat through a team?

Note which team gives them the seat. Recheck their seat if their team membership changes.

### Does a Spec seat let someone open every project?

No. Review the person's project access separately from their Spec seat.

## Related articles

- If someone hasn't joined, [invite them to your workspace](invite-a-workspace-member.md).
- If you need to discuss additional capacity, [see who can manage the plan](licenses-seats-and-billing-what-they-are-and-when-to-use-them.md).
- [Review license seats](review-license-seats.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | SpeCurate capability check |
| --- | --- |
| Admin/Owner can open the Spec roster through **Licenses**, **Manage seats**, **People**, **Seat holders** | Earlier [read-only production seat walkthrough](review-license-seats.md#evidence-log); [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L688-L729), [license drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/licenses/LicenseDrawer.tsx), and [admin-governed roster endpoint](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/license-seats.controller.ts#L150-L170). |
| Roster distinguishes team from individual grants; active license drawer displays the Owner separately from candidates | [Seat source rendering rules](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/model/seat-provenance.ts) and [drawer holder/candidate logic](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/licenses/LicenseDrawer.tsx#L346-L426). |
| Seat and project reach are separate checks | [Project reach rule](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-access-rule.ts) and [licensed feature guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/guards/licensed-feature.guard.ts). The scenario is fictional and describes reading the roster, not changing seats. |

Last verified in production: Not yet verified for this article. No new screenshots or walkthrough.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Human-edited sections: None.

Gap classification: NEW guide in this repo.

[NEEDS VERIFICATION: follow the staffing check in production with a populated roster, confirm individual and team sources and the Owner exception across workspace plans, and capture fresh screenshots.]
