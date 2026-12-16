---
id: project-setup-give-a-team-project-access
slug: give-a-team-project-access
title: Give a team access to projects by region or location
meta_description: Create a team and choose whether it reaches all projects, projects in chosen regions and locations, or specific projects.
module: Users & Permissions
stage: 02-set-up-a-project
order: 4
plans: ["[NEEDS VERIFICATION: plan tiers that include teams]"]
roles: [Workspace Owner, Workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [project-setup-set-up-regions, project-setup-add-a-location]
prev: project-setup-manage-project-fields-and-tags
next: project-setup-start-a-project-prototype
tags: [teams, project-access, regions, locations, project-setup]
faq:
  - q: What does Regions and locations do?
    a: The team reaches the projects in the regions and locations you choose.
  - q: What about projects without a location?
    a: Only their region, or adding them by name, reaches them.
  - q: Can a team lead change project access?
    a: A lead manages members and projects, but only an Owner or Admin can change how the team reaches projects.
---

# Give a team access to projects by region or location

## Summary

Use a team to give people access to the same group of projects. When the group is defined by an office, site, or region, choose **Regions and locations** rather than adding each project by name.

### Choose the scope that fits the team's work

| Project access | When to use it |
| --- | --- |
| **All projects** | The team needs to work across the whole workspace, regardless of location. |
| **Regions and locations** | The team covers a region or individual sites, such as a specifications team that works on projects across the East coast. |
| **Specific projects** | The team needs a short, named list, such as two pilot renovations, rather than every project at those sites. |

Start with the scope that matches the work the team actually does. For example, if the New York team also needs one hotel project in Miami, choose the New York location and use **Add a specific project** for that hotel. You don't need to choose the entire Miami location just for one project.

## Before you start

- You need the Owner or Admin role in the workspace.
- Set up your regions and locations first. See [Set up regions](set-up-regions.md) and [Add and manage locations](add-a-location.md).
- For licenses and members, see the Administer and integrate stage. [NEEDS VERIFICATION: link the team licenses article once Stage 6 is reviewed.]

## Steps

1. Select **Settings** in the sidebar.
2. Select the **People** tab.
3. Select **Teams**.
4. Select **New team**. If the workspace has no teams yet, select **Create your first team**.
5. Enter a **Team name**.
6. Under **Licenses**, choose **Yes, everyone gets the same licenses** or **No, members keep their own**.
7. Under **Project access**, choose one:
   - **All projects**
   - **Regions and locations**
   - **Specific projects**

   ![Create a team drawer with Team name, Licenses, Project access set to All projects, and Members](../../assets/project-setup/team-project-access.png)

8. If you chose **Regions and locations**, pick the **Regions** and **Locations** the team reaches. [NEEDS VERIFICATION: the pickers were traced in code, not opened in production.]
   - If the team also needs a project outside that scope, select **Add a specific project** and choose the project by name. [NEEDS VERIFICATION: adding an exception and saving it were not walked in production.]
9. If you chose **Specific projects**, search for and add each project in **Add a project**.
10. Under **Members**, select **Add member** and add people.
11. Select **Create team**.

[NEEDS VERIFICATION: saving a team was not run in production. It changes seats and access, and the test workspace has no projects to reach.]

## Expected result

The team appears on the **Teams** tab. With **Regions and locations**, SpeCurate shows how many projects the team reaches today, such as **Reaches 3 projects today.** [NEEDS VERIFICATION: reach count copy traced in code only.]

Check that the chosen regions, locations, and named exceptions reflect the team's responsibilities. If the count is lower than you expected, check whether the projects you had in mind have a location before widening access for the whole team.

## Troubleshooting

- **Project access options are unavailable.** You see **Only an Owner or Admin can change how this team reaches projects.** Ask a workspace Owner or Admin.
- **The team can't create without licenses.** You see **Pick at least one license, or choose No.** Pick a license, or choose **No, members keep their own**.
- **Some projects aren't reached.** SpeCurate shows that some projects have no location. Give those projects a location, add their region, or add them by name with **Add a specific project**.

## FAQ

### What does Regions and locations do?

The team reaches the projects in the regions and locations you choose.

### What about projects without a location?

Only their region, or adding them by name, reaches them.

### Can a team lead change project access?

A lead manages members and projects, but only an Owner or Admin can change how the team reaches projects.

## Related articles

- [Set up regions](set-up-regions.md)
- [Add and manage locations](add-a-location.md)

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

Self-check: opened **Create a team** in production and confirmed steps 1 to 7 and the labels in steps 10 and 11. Cancelled without saving.

Human-edited sections: None.

Gap classification: NEW in this repo. Overlaps the team setup that Stage 6 may document; this article covers only project access. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]
