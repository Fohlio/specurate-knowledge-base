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
  - q: Does Projects show work from every workspace?
    a: No. Project list is for the active workspace. Check the workspace switcher if you need to look in a different one.
  - q: Do I need to create a project to learn the sidebar?
    a: No. Open Learn on Home and choose Around your workspace for a tour.
---

# Navigate SpeCurate

## Summary

Use the sidebar to move around SpeCurate. Select **Home** to return to your starting page or **Projects** to open **Project list** for the active workspace.

### How the sidebar works

The sidebar helps you choose both where you're working and what you want to do. The workspace switcher at the top shows which workspace is active. **Home** and **Projects** take you to different pages, while **Account**, at the bottom, is for your account rather than a specific project. When you're new, start by learning those four landmarks instead of trying to memorize every menu.

## Before you start

Sign in and [check which workspace is active](find-your-workspace.md).

### When to use each destination

If you're following an onboarding checklist, start from **Home**. If a teammate asked you to look up a project, start from **Projects** once you've confirmed the workspace. A missing project is a reason to check your workspace and access, not necessarily a reason to create a new one.

| What you want to do | Where to go |
| --- | --- |
| Get your bearings or open the workspace tour | Select **Home**. Open **Learn** when you're ready to [take the tour](take-the-workspace-tour.md). |
| Find work you're doing with your team | Select **Projects** to open **Project list** for the active workspace. |
| Check which workspace you're in | Open the workspace switcher at the top of the sidebar. Look for the check mark under **Workspaces**. |
| Find your account controls | Select **Account** at the bottom of the sidebar. |

## Steps

### Start from Home

1. In the sidebar, select the house icon labeled **Home**. This is your starting point when you're not trying to open a specific project.
2. If you want a guided introduction, open **Learn**. Look for **Around your workspace**. You can leave the tour for later if you already know which project you need.

### Open Project list

1. Check the workspace name using the [workspace switcher](find-your-workspace.md). For example, if a teammate says “the Harbor Hotel lobby renovation is in the client workspace,” confirm the client workspace before navigating to the list.
2. Select **Projects**. Look for **Project list** at the top of the page and for **Projects** to be highlighted in the sidebar.

   ![Sidebar with Projects selected below the Home icon](../../assets/onboarding/navigation-projects.png)

3. Look for the project name your teammate gave you. If the list is empty or the project isn't there, check the troubleshooting notes below before starting a new project.

### Find your account controls

1. Look for the profile icon at the bottom of the sidebar.
2. Select **Account**. Use this control for your account, not to change the active workspace. To check the workspace instead, go back to the switcher at the top.

## Expected result

**Projects** is highlighted in the sidebar, and the page heading is **Project list**.

Use the page heading to tell where you landed. **Project list** tells you that you're at the list, not inside a particular project. If the task is “find the project,” that's the right starting point; if the task is “learn where things are,” return to **Home**.

## Troubleshooting

- **You're looking for an existing project.** [Check the active workspace](find-your-workspace.md) first. If you're in the right place but still can't find the project, ask your team which project you should open and whether you have access.
- **You're starting new work.** If the workspace has no projects yet and you can create one, see [Create your first project](create-your-first-project.md).

### Tips for finding your place

- **Name the destination when you ask for help.** “I'm on **Project list** in the client workspace” is a better starting point than “I can't find it.” Include the project name if you know it.
- **Use a familiar page to reorient yourself.** If you're not sure what to open next, return to **Home**. Choose **Projects** again when you want the list.
- **Don't use the sidebar as an access checklist.** If your sidebar doesn't match someone else's, ask your workspace admin to check what you can access instead of assuming a feature is missing for everybody.

## FAQ

### Where do I find my workspace's projects?

Select **Projects** in the sidebar to open **Project list**.

### How do I get back to Home?

Select the house icon in the sidebar, labeled **Home**.

### Where is the Account control?

Select the profile icon at the bottom of the sidebar, labeled **Account**.

### Does Projects show work from every workspace?

No. **Project list** is for the active workspace. Check the workspace switcher if you need to look in a different one.

### Do I need to create a project to learn the sidebar?

No. Open **Learn** on **Home** and choose **Around your workspace** for a tour.

## Related articles

- Previous: [Find your workspace](find-your-workspace.md).
- Also see: [Create your first project](create-your-first-project.md).

### What's next

Continue to [Take the workspace tour](take-the-workspace-tour.md). Now that you know how to get to **Home**, you can open **Learn** and see what the sidebar destinations are for.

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

Walkthrough evidence: the page and control labels use the desktop production evidence above. The [deployed navigation configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) defines feature gates, and the [deployed project query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/api/useProjectsApi.ts) scopes projects to the active workspace. The worked example uses fictional names, not a newly verified populated list.
