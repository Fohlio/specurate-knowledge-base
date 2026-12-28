---
id: onboarding-navigate-specurate
slug: navigate-specurate
title: Navigate SpeCurate
meta_description: Find Home, your active workspace's Project list, the workspace switcher, and My Profile in the SpeCurate desktop sidebar.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 3
plans: ["[NEEDS VERIFICATION: sidebar availability across plan tiers was not assessed]"]
roles: [Signed-in workspace members]
status: In Review
last_verified: '2026-12-28'
related: [onboarding-find-your-workspace, onboarding-take-the-workspace-tour, onboarding-create-your-first-project]
prev: onboarding-find-your-workspace
next: onboarding-take-the-workspace-tour
tags: [navigation, sidebar, home, projects, designers]
faq:
  - q: Where do I find my workspace's projects?
    a: If you have access to Projects, select it in the sidebar to open Project list for the active workspace.
  - q: How do I get back to Home?
    a: Home is the house icon in the sidebar.
  - q: Where is My Profile?
    a: My Profile is the profile button at the bottom of the sidebar.
  - q: Does Projects show work from every workspace?
    a: No. Project list is for the active workspace shown at the top of the sidebar.
  - q: Do I need to create a project to learn the sidebar?
    a: No. The Around your workspace tour is available from Learn on Home without a project.
---

# Navigate SpeCurate

## Summary

Find where to work on your design project from the SpeCurate desktop sidebar.
If you have access, **Projects** opens **Project list** for the active workspace.
**Home** opens the starting page, and **My Profile** opens your account menu.

### Why and when to use this reference

Check the sidebar when switching between onboarding and project work. For example, **Home** is where you'll find **Learn** for a tour, but **Projects** is where you'd look for a hotel renovation before revising its finish schedule.

## Before you start

This reference covers the desktop sidebar for signed-in workspace members.

- Article type: Reference
- Persona: Designers
- Plan: Sidebar availability across plan tiers was not verified.
- Role: Signed-in workspace members. Access to **Projects** depends on your workspace's feature access.

## Steps

The workspace switcher shows where you're working. **Home**, **Projects**, and **My Profile** serve different purposes within the app.

### Desktop sidebar destinations

| Destination | Where to find it | What it's for |
| --- | --- | --- |
| Workspace switcher | Workspace icon at the top of the sidebar | The **Workspaces** menu marks the active workspace with a check mark. See [Find your workspace](find-your-workspace.md). |
| **Home** | House icon in the sidebar | The starting page, including **Learn**. See [Take the workspace tour](take-the-workspace-tour.md). |
| **Projects** | Sidebar navigation | Opens **Project list** for the active workspace if your feature access allows it. |
| **My Profile** | Profile button at the bottom of the sidebar | Account controls, separate from the workspace switcher. |

![Sidebar with Projects selected below the Home icon](../../assets/onboarding/navigation-projects.png)

## Expected result

The **Project list** heading and the highlighted **Projects** icon identify the workspace's project list, not an individual project.

## Troubleshooting

If an existing project is missing from **Project list**, [check the active workspace](find-your-workspace.md) first. The list is scoped to that workspace.

If you're in the right workspace, ask your team to confirm the project's name and your access.
If you're starting new work instead, see [Create your first project](create-your-first-project.md).

## FAQ

**Home** is the starting page; **Projects** is where you look for projects in the active workspace.

### Where do I find my workspace's projects?

If you have access to **Projects**, select it in the sidebar to open **Project list** for the active workspace.

### How do I get back to Home?

**Home** is the house icon in the sidebar.

### Where is My Profile?

**My Profile** is the profile button at the bottom of the sidebar.

### Does Projects show work from every workspace?

No. **Project list** is for the active workspace shown at the top of the sidebar.

### Do I need to create a project to learn the sidebar?

No. The **Around your workspace** tour is available from **Learn** on **Home** without a project.

## Related articles

For a guided introduction to the sidebar, [take the workspace tour](take-the-workspace-tour.md).

- Use-case guide: [Find the project your studio asked you to work on](find-the-project-your-studio-asked-you-to-work-on.md).
- Stage index: [Get started](README.md).
- Previous: [Find your workspace](find-your-workspace.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Home** and **Projects** controls, **Projects** selection, and **Project list** heading | Production [Home](https://app.specurate.com/) and [Project list](https://app.specurate.com/projects), [sidebar screenshot](../../assets/onboarding/navigation-projects.png). Deployed [AppShell](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/ui/AppShell.tsx) and [navigation configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts). |
| **My Profile** at the bottom of the sidebar | Observed in the production sidebar. Deployed [SidebarProfileMenu](https://github.com/Fohlio/fohlio-spechub/blob/ff6c7ada837472700d603e8a4436c3d51fed4ded/src/_widgets/app-shell/ui/SidebarProfileMenu.tsx). |
| **Projects** is a direct link when available; the list is scoped to workspace and project access | Deployed [SidebarNavGroup](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/ui/SidebarNavGroup.tsx) and [English navigation labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). Backend [ProjectsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.controller.ts) requests the workspace list, and [ProjectsService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts) scopes by the caller's project access. |
| No-projects entry | Production [Project list](https://app.specurate.com/projects), [empty-state button screenshot](../../assets/onboarding/project-create-entry.png), and deployed [ProjectsListStates](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsListStates.tsx). |

Last verified in prod: 2026-12-28 UTC by Devin. Checked **Projects** on a populated list and confirmed **My Profile** on both the sidebar trigger and its menu item.

Previous self-check (2026-12-15): selected **Home**, then **Projects**. Verified that **Project list** opened with **Projects** selected in the sidebar.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

[NEEDS VERIFICATION: menu variants by plan and workspace permissions, as well as mobile navigation, were not tested. The screenshot illustrates one production workspace on desktop; it is not an availability list.]

Editorial expansion: the destination guide combines the sidebar evidence above with the [workspace switcher](find-your-workspace.md) and [Home and Learn](take-the-workspace-tour.md) evidence. The teammate example is hypothetical; it does not assert access to any particular project or describe a new navigation path.

Walkthrough evidence: the page and control labels use the desktop production evidence above. The [deployed navigation configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) defines feature gates, and the [deployed project query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/api/useProjectsApi.ts) scopes projects to the active workspace. The worked example uses fictional names, not a newly verified populated list.
