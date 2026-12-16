---
id: project-setup-team-site-access
slug: give-a-project-team-access-to-the-sites-it-works-on
title: Give a project team access to the sites it works on
meta_description: Give an FF&E team access to projects at the properties it covers, then check the result from a member's account.
module: Users & Permissions
stage: 02-set-up-a-project
order: 9
plans: ["[NEEDS VERIFICATION: plan tiers with Teams and geographic project access]"]
roles: [Workspace Owners and Admins]
status: In Review
last_verified: null
related: [project-setup-overview, admin-invite-a-workspace-member, project-setup-add-a-location, project-setup-set-up-regions, project-setup-give-a-team-project-access]
prev: project-setup-hotel-renovation-spaces
next: specifications-find-products-and-materials-in-catalog
tags: [Owner (leaders), teams, project-access, use-case-guide]
faq:
  - q: Should I choose a region if the team works at only one property?
    a: Choose the location if the team should cover that property, not the other sites in the region.
  - q: Can I add just one project outside the team's locations?
    a: "Yes. Use Add a specific project instead of adding the entire site. [NEEDS VERIFICATION: save a named exception in production.]"
  - q: Why can a member still open a project outside the team's locations?
    a: "The team rule is one source of access. Check other teams and direct project access before assuming the rule is wrong. [NEEDS VERIFICATION: confirm the overlap in production.]"
---

# Give a project team access to the sites it works on

## Summary

Give one FF&E team access to the projects at the properties it covers. Set the team's **Project access** to **Regions and locations**, choose the relevant sites, and check one included project and one excluded project from a test member's account.

### Why scope access by site?

Use a site rule when several jobs share the same property. If the team only needs one job there, choose **Specific projects** instead of granting access by site.

### When this approach fits

Choose sites or regions that match how you assign work.

- One team covers both the lobby and guest-room specifications at the same hotel.
- A firm assigns one regional team to projects across several hotels in that region.
- A site team needs one FF&E package at a second property, but not that property's other jobs.

### Example scenario

A small studio assigns a team to one hotel's lobby furniture and guest-room lighting projects. The lead chooses that hotel's location, not the entire region, and adds one separate reception renovation by name instead of selecting its site.

[NEEDS VERIFICATION: save the geographic rule and named exception, then confirm included and excluded projects as a test member in production.]

## Before you start

Know which sites the team covers and have a test member who does not already have access to the excluded project through another team or a direct assignment.

- Article type: Use-case guide
- Persona: Owner (leaders)
- Role: Workspace Owner or Admin to change how the team reaches projects. [NEEDS VERIFICATION: confirm Owner, Admin, team lead, and member variants in production.]
- Plans: [NEEDS VERIFICATION: confirm which plan tiers include Teams and geographic project access.]
- Time to complete: [NEEDS VERIFICATION: time the workflow with an authorized test team.]

## Steps

Match projects to their sites, add the right people, and test access before handing over the work.

1. Prepare the sites: [check the projects' locations](review-project-settings.md) and [add missing locations](add-a-location.md). If you need to cover an entire grouping of sites, [check the region](set-up-regions.md).
2. Bring in teammates: [invite anyone who isn't a workspace member](../06-administer-and-integrate/invite-a-workspace-member.md).
3. Find the team: in **Workspace settings**, open **People**, then **Teams**. Select **New team** or open the existing team.
4. Set the team's scope: under **Project access**, choose **Regions and locations**. Select the sites in **Locations**; use **Regions** only when the team covers the whole region.
5. Add exceptions by job: use **Add a specific project** for any job outside the selected sites or regions. [NEEDS VERIFICATION: open the geographic pickers and add a named exception in production.]
6. Review the roster and save: check **Members** and **Licenses**, then select **Create team** or **Save changes**. If a confirmation opens, review it before selecting **Apply changes**. See [the team access how-to](give-a-team-project-access.md) for the form. [NEEDS VERIFICATION: confirm the save and any access or seat confirmation in production.]
7. Check the handoff: have the test member look for an included and an excluded project in **Project list**. Check whether the member can open the included project with the intended access.

### Access recommendations

Start with the narrowest scope that matches the team's work. Review **Specifications** access separately from the project's inclusion in the rule; a team grant is not the only source of access, and a rule does not replace the member's license.

## Expected result

The test member can open the intended job and does not gain access to the excluded job from this team. Your own workspace Owner or Admin view is not a substitute for testing from a member's account.

## Troubleshooting

If an intended job is missing, check its saved location or region, the member's team membership, and their **Specifications** access. If an excluded job is still visible, check other teams and direct project access before broadening or changing the rule. [NEEDS VERIFICATION: test these access combinations in production.]

## FAQ

Choose locations for whole sites and add projects by name for individual exceptions.

### Should I choose a region if the team works at only one property?

Choose the location if the team should cover that property, not the other sites in the region.

### Can I add just one project outside the team's locations?

Yes. Use **Add a specific project** instead of adding the entire site. [NEEDS VERIFICATION: save a named exception in production.]

### Why can a member still open a project outside the team's locations?

The team rule is one source of access. Check other teams and direct project access before assuming the rule is wrong. [NEEDS VERIFICATION: confirm the overlap in production.]

## Related articles

Once the team can open the jobs it needs, have members [find their assigned project](../01-getting-started/find-the-project-your-studio-asked-you-to-work-on.md) and [start finding products and materials](../03-build-specifications/find-products-and-materials-in-catalog.md).

- Overview: [Project setup: what it is and when to use it](project-setup-what-it-is-and-when-to-use-it.md).
- Stage index: [Set up a project](README.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Workspace invitation and team project access are separate decisions | [Invitation Evidence Log](../06-administer-and-integrate/invite-a-workspace-member.md#evidence-log) and [team access Evidence Log](give-a-team-project-access.md#evidence-log) record the production invite and team forms; the team save was not walked. |
| Owners and Admins can scope by location, region, or explicit project; scope interacts with Specifications access | Deployed [TeamProjectsSection](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/teams/TeamProjectsSection.tsx), [team save and confirmation flow](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/teams/TeamSheet.tsx), and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L1220-L1236). |
| Geographic matching uses a project's location or region; named and other grants can also provide access | Deployed [team project matching](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/repositories/team.repository.ts#L859-L995) and [project admission rule](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-access-rule.ts#L49-L74). The admission rule also explains why testing as an Owner or Admin doesn't check ordinary member reach. |

Last verified in prod: not independently exercised for this draft.

Human-edited sections: None.

Gap classification: NEW in this repo.
