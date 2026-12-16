---
id: project-setup-give-a-team-project-access
slug: give-a-team-project-access
title: Give a team access to projects by region or location
meta_description: Create a team and choose whether it reaches all projects, projects in chosen regions and locations, or specific projects.
module: Users & Permissions
stage: 02-set-up-a-project
order: 10
plans: ["[NEEDS VERIFICATION: plan tiers that include teams]"]
roles: [Workspace Owner, Workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [project-setup-team-site-access, project-setup-set-up-regions, project-setup-add-a-location]
prev: project-setup-manage-project-tags
next: project-setup-start-a-project-prototype
tags: [Owner (leaders), teams, project-access, regions, locations, project-setup]
faq:
  - q: What does Regions and locations do?
    a: The team reaches the projects in the regions and locations you choose.
  - q: What about projects without a location?
    a: In Regions and locations, include their region or add them by name.
  - q: Can a team lead change project access?
    a: A lead manages members and projects, but only an Owner or Admin can change how the team reaches projects.
---

# Give a team access to projects by region or location

## Summary

Give teammates access to the projects they work on by choosing **Regions and locations**
under the team's **Project access**. Add a specific project by name if the team also needs
one outside that area.

### Why scope access by region or location?

Use **Regions and locations** when the team works across a set of sites. For example, give
a New York FF&E team access to its local projects and add one Miami hotel renovation by name
instead of granting access to every project at the Miami site.

## Before you start

You need the Owner or Admin role in the workspace. [Set up regions](set-up-regions.md)
and [add locations](add-a-location.md) before using them to scope access.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: which plan tiers include teams.]

## Steps

1. Open workspace controls: select **Settings** in the sidebar.
2. Open **Workspace settings**.
3. Open people settings: select **People**.
4. Find team settings: select **Teams**.
5. Start a team: select **New team**, or **Create your first team** if the list is empty.
6. Identify the team: enter a **Team name**.
7. Set the licensing approach: under **Licenses**, choose **Yes, everyone gets the same licenses** or **No, members keep their own**.
8. If the team assigns licenses, choose at least one license.
9. Limit access by geography: under **Project access**, choose **Regions and locations**.

   ![Create a team drawer showing Team name, Licenses, the three Project access options, and Members; All projects is selected in the screenshot](../../assets/project-setup/team-project-access.png)

10. Include the team's markets: choose any applicable entries in **Regions**.
11. Include any individual sites: choose them in **Locations**.
12. Open the project picker for a named exception (optional): select **Add a specific project**.
13. Include the exception if needed: choose the project by name.
14. Open the member picker: under **Members**, select **Add member**.
15. Staff the team: choose its members.
16. Save the team and its scope: select **Create team**.

## Expected result

The team appears under **Teams**. With **Regions and locations**, the reach count, such as
**Reaches 3 projects today.**, counts active projects in scope. The team scope covers
the selected regions, locations, and projects added by name. Check the team's
Specifications access as well as its project scope if members can't see those projects.
The reach count describes the rule, not every project an individual can open through
other grants.

### Tips and variations

- Choose **All projects** only when the team needs access across the workspace.
- Choose **Specific projects** for a short list of named jobs, such as two pilot renovations. Find each job in **Add a project**.
- If the reach count is lower than expected, check whether those projects have a location before widening access.

## Troubleshooting

- **Project access options are unavailable.** You see **Only an Owner or Admin can change how this team reaches projects.** Ask a workspace Owner or Admin.
- **The team can't create without licenses.** You see **Pick at least one license, or choose No.** Pick a license, or choose **No, members keep their own**.
- **Some projects aren't reached.** SpeCurate shows that some projects have no location. Give those projects a location, add their region, or add them by name with **Add a specific project**.

## FAQ

### What does Regions and locations do?

The team reaches the projects in the regions and locations you choose.

### What about projects without a location?

In **Regions and locations**, include their region or add them by name.

### Can a team lead change project access?

A lead manages members and projects, but only an Owner or Admin can change how the team reaches projects.

## Related articles

- Use-case guide: [Give a project team access to the sites it works on](give-a-project-team-access-to-the-sites-it-works-on.md).
- [Set up regions](set-up-regions.md)
- [Add and manage locations](add-a-location.md) if a site is missing from the picker.
- [Review license seats](../06-administer-and-integrate/review-license-seats.md) to check how seats are granted.

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Workspace settings** > **People** > **Teams**, empty state, **New team** | Production [Teams tab](https://app.specurate.com/settings/users?tab=teams). Deployed [TeamsTab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/teams/TeamsTab.tsx). |
| **Create a team** fields, license choice, **Project access** options, **Add member**, **Create team** | Production [Create a team](../../assets/project-setup/team-project-access.png), cancelled. Deployed [TeamSheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/teams/TeamSheet.tsx), [TeamProjectsSection](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/teams/TeamProjectsSection.tsx), and [English copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L1205-L1240). |
| Regions and Locations pickers, reach count, projects without a location, governor-only scope | Deployed [TeamProjectsSection](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/teams/TeamProjectsSection.tsx) and [English copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L1226-L1236) and [project scope copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L1620-L1633). Code-traced only. |
| Rule-based reach of new projects | [NEEDS VERIFICATION: confirm that a project added later in a chosen location joins the team.] |
| When to use each scope and how to add a named exception beside a geographic rule | Deployed [ProjectScopeEditor](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/ProjectScopeEditor.tsx#L375-L416) and [English project scope copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L1620-L1633). The office and hotel are illustrative. |

Last verified in prod: 2026-12-15 by Devin (empty Teams tab and Create a team drawer only).

Self-check: opened **Create a team** in production and confirmed the navigation, team form, and **Project access**, **Add member**, and **Create team** labels. Cancelled without saving.

[NEEDS VERIFICATION: walk the Regions and Locations pickers, add a named exception, and save the team in production with approved test data. Confirm the reach count and the included and excluded projects as a team member. The source walkthrough did not save because the action changes seats and access, and the workspace had no projects to test.]

[NEEDS VERIFICATION: capture the geography pickers and result in production after an approved walkthrough, and confirm whether Stage 6 will have a dedicated team licensing how-to.]

Independent review: [TeamsService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/teams.service.ts#L1552-L1573) resolves the live scope; [project access](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-access-rule.ts#L12-L24) combines it with personal and direct grants.

Human-edited sections: None.

Gap classification: NEW in this repo. Overlaps the team setup that Stage 6 may document; this article covers only project access. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]
