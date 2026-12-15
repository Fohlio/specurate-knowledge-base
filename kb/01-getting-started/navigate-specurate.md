---
id: onboarding-navigate-specurate
slug: navigate-specurate
title: Navigate SpeCurate
meta_description: Use the SpeCurate sidebar to move between Home and Project list and find the workspace and account controls.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 3
plans: ["[NEEDS VERIFICATION: sidebar availability across plan tiers was not assessed]"]
roles: [Signed-in workspace members]
status: In Review
last_verified: '2026-12-15'
related: [onboarding-find-your-workspace, onboarding-take-the-workspace-tour, onboarding-create-your-first-project]
prev: onboarding-find-your-workspace
next: onboarding-take-the-workspace-tour
tags: [navigation, sidebar, home, projects]
faq:
  - q: Where do I find my workspace's projects?
    a: Select Projects in the sidebar to open Project list.
  - q: How do I get back to Home?
    a: Select the house icon in the sidebar, labeled Home.
  - q: Where is the Account control?
    a: Select the profile icon at the bottom of the sidebar, labeled Account.
---

# Navigate SpeCurate

## Summary

Use the sidebar to move around SpeCurate. Select **Home** to return to your starting page or **Projects** to open **Project list** for the active workspace.

## Before you start

Sign in and [check which workspace is active](find-your-workspace.md).

### Where to start

| What you want to do | Where to go |
| --- | --- |
| Get your bearings or open the workspace tour | Select **Home**. Open **Learn** when you're ready to [take the tour](take-the-workspace-tour.md). |
| Find work you're doing with your team | Select **Projects** to open **Project list** for the active workspace. |
| Check which workspace you're in | Open the workspace switcher at the top of the sidebar. Look for the check mark under **Workspaces**. |
| Find your account controls | Select **Account** at the bottom of the sidebar. |

## Steps

1. In the sidebar, select the house icon labeled **Home**.
2. In the same sidebar, select **Projects**.

   ![Sidebar with Projects selected below the Home icon](../../assets/onboarding/navigation-projects.png)

## Expected result

**Projects** is highlighted in the sidebar, and the page heading is **Project list**.

For example, if a teammate asks you to look at a project, check the workspace first and then go straight to **Projects**. If you're new and want a quick look around instead, use **Home** and open **Learn**. You don't need to create a project just to take the workspace tour.

## Troubleshooting

- **You're looking for an existing project.** [Check the active workspace](find-your-workspace.md) first. If you're in the right place but still can't find the project, ask your team which project you should open and whether you have access.
- **You're starting new work.** If the workspace has no projects yet and you can create one, see [Create your first project](create-your-first-project.md).

## FAQ

**Where do I find my workspace's projects?**

Select **Projects** in the sidebar to open **Project list**.

**How do I get back to Home?**

Select the house icon in the sidebar, labeled **Home**.

**Where is the Account control?**

Select the profile icon at the bottom of the sidebar, labeled **Account**.

## Related articles

- Previous: [Find your workspace](find-your-workspace.md).
- Next: [Take the workspace tour](take-the-workspace-tour.md).
- Also see: [Create your first project](create-your-first-project.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Home** and **Projects** controls, **Projects** selection, and **Project list** heading | Production [Home](https://app.specurate.com/) and [Project list](https://app.specurate.com/projects), [sidebar screenshot](../../assets/onboarding/navigation-projects.png). Deployed [AppShell](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/ui/AppShell.tsx) and [navigation configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts). |
| **Account** at the bottom of the sidebar | Observed in the production sidebar. Deployed [SidebarProfileMenu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/ui/SidebarProfileMenu.tsx). |
| No-projects entry | Production [Project list](https://app.specurate.com/projects), [empty-state button screenshot](../../assets/onboarding/project-create-entry.png), and deployed [ProjectsListStates](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsListStates.tsx). |

Last verified in prod: 2026-12-15 by Devin.

Self-check: selected **Home**, then **Projects**. Verified that **Project list** opened with **Projects** selected in the sidebar.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

[NEEDS VERIFICATION: menu variants by plan and workspace permissions, as well as mobile navigation, were not tested. The screenshot illustrates one production workspace on desktop; it is not an availability list.]

Editorial expansion: the destination guide combines the sidebar evidence above with the [workspace switcher](find-your-workspace.md) and [Home and Learn](take-the-workspace-tour.md) evidence. The teammate example is hypothetical; it does not assert access to any particular project or describe a new navigation path.
