---
id: admin-workspace-and-project-access-overview
slug: workspace-and-project-access-what-they-are-and-when-to-use-them
title: "Workspace and project access: what they are and when to use them"
meta_description: "Decide who should manage your SpeCurate workspace, which projects each teammate needs, and when to use teams to grant access."
module: Users & Permissions
stage: 06-administer-and-integrate
order: 1
plans: ["[NEEDS VERIFICATION: confirm availability of team and project access options by plan.]"]
roles: [Account Owner or workspace Admin for workspace administration]
status: In Review
last_verified: null
related: [admin-invite-a-workspace-member, admin-check-seat-coverage, admin-review-workspace-details, admin-licenses-seats-and-billing-overview]
prev: budget-purchase-match-supplier-invoice
next: admin-review-workspace-details
tags: [Owner (leaders), Feature overview, workspace access, project access]
faq:
  - q: "Should I make someone an Admin so they can work on a project?"
    a: "No. Use the Member role for project work and check their project access and license separately."
  - q: "Can a team give someone access to a project?"
    a: "Yes. A team can grant access to projects in its scope. Check that the project you intend to share is in that scope."
  - q: "Does a license seat tell me which projects someone can open?"
    a: "No. A seat and project access answer different questions; check both."
---

# Workspace and project access: what they are and when to use them

## Summary

Give teammates access to the projects they work on without making them workspace administrators. A workspace role decides who can manage the workspace; project access decides which projects a member can open.

## Before you start

This overview is for Owner (leaders). The Account Owner and workspace Admins can invite and manage members in the live workspace. Start in **Workspace settings** → **People** to review the roster and teams.

[NEEDS VERIFICATION: confirm team and project access options across production plans and roles.]

## Steps

### What workspace and project access control

| If you need to decide… | Check… |
| --- | --- |
| Who can manage members, teams, and seats | The workspace role. The **Account Owner** and **Admin** can administer access. Use **Member** for someone who doesn't need to manage the workspace. |
| Which projects a teammate can open | Their project access. A member can reach projects through access set for them or through a team. Account Owners and Admins aren't limited by member project scopes. |
| Whether a teammate can use a licensed tool on a project | Their license and the level of access it gives them. Being able to open a project does not by itself establish that they can edit its specification. |

### When to use each

- **A new designer joins a hotel project.** [Invite them as a member](invite-a-workspace-member.md), then check their access to that project and the license they need to write specs.
- **One team works on projects at several sites.** [Give the team access by region or location](../02-set-up-a-project/give-a-team-project-access.md) where those options are available, rather than using the Admin role to give everyone broader access.
- **Someone takes over workspace administration.** Consider the **Admin** role for managing members, teams, and seats. Changing project access alone doesn't give someone those workspace responsibilities.

## Expected result

You know whether to check a workspace role, project scope, or license before changing someone's access.

## Troubleshooting

If a teammate can open a project but can't edit its specification, check their project access and licensed feature access separately. Don't promote them to Admin just to resolve a project-access question.

## FAQ

### Should I make someone an Admin so they can work on a project?

No. Use the Member role for project work and check their project access and license separately.

### Can a team give someone access to a project?

Yes. A team can grant access to projects in its scope. Check that the project you intend to share is in that scope.

### Does a license seat tell me which projects someone can open?

No. A seat and project access answer different questions; check both.

## Related articles

- [Invite someone to your workspace](invite-a-workspace-member.md)
- [Check seat coverage before staffing a specification project](check-seat-coverage-before-staffing-a-specification-project.md)
- [Review your workspace details](review-workspace-details.md)
- [Licenses, seats, and billing: what they are and when to use them](licenses-seats-and-billing-what-they-are-and-when-to-use-them.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | SpeCurate capability check |
| --- | --- |
| **Workspace settings**, **People**, and role labels; Owner/Admin invitations | [English navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json#L121), [English People and invitation labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json), [People screen](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/PeopleAccessView.tsx), and [invitation governance](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/invitations/invitations.controller.ts#L73-L121). See the earlier production observations in the [invitation Evidence Log](invite-a-workspace-member.md#evidence-log). |
| Normal project reach can come from direct, personal, or team access; workspace governance isn't limited by member scope | [Project reach rule](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-access-rule.ts), [team reach](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/teams.service.ts), and the [region/location Evidence Log](../02-set-up-a-project/give-a-team-project-access.md#evidence-log). Scope here is ordinary projects, not project templates. |
| Project reach is separate from licensed feature access | [Licensed feature guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/guards/licensed-feature.guard.ts) and [seat-holder Evidence Log](review-license-seats.md#evidence-log). |

Last verified in production: Not yet verified for this article. No new screenshots or walkthrough.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Human-edited sections: None.

Gap classification: NEW overview in this repo.

[NEEDS VERIFICATION: recheck Admin/Owner and Member screens, save a team scope, and confirm included and excluded projects plus feature access as a test member. Confirm plan availability.]
