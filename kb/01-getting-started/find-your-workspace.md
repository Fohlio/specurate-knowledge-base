---
id: onboarding-find-your-workspace
slug: find-your-workspace
title: Find your workspace
meta_description: Check which SpeCurate workspace is active and switch to another workspace you belong to.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 2
plans: ["[NEEDS VERIFICATION: workspace switching across plan tiers was not assessed]"]
roles: [Signed-in workspace members]
status: In Review
last_verified: '2026-12-15'
related: [onboarding-start-signing-in-with-email, onboarding-navigate-specurate]
prev: onboarding-start-signing-in-with-email
next: onboarding-navigate-specurate
tags: [workspace, workspace-switcher, navigation, designers]
faq:
  - q: How do I know which workspace is active?
    a: Look for the check mark next to the workspace name in the Workspaces menu.
  - q: Do I need to switch if the right workspace is already checked?
    a: No. Close the menu and continue in the current workspace.
  - q: Can I switch if I only belong to one workspace?
    a: There is no other workspace to select if the menu lists only your current one.
  - q: Is Workspaces the same as Project list?
    a: No. Workspaces shows which workspace you're in. Project list is where you look for projects in that workspace.
  - q: Why can't I find a project in the right workspace?
    a: Ask your team to confirm the project's name and whether you can open it. Being in the right workspace doesn't tell you which projects you can access.
---

# Find your workspace

## Summary

Make sure you're looking for your design project in the right workspace.
Open the workspace icon at the top of the sidebar to find the check mark in **Workspaces**,
or select another listed workspace to switch.

### Why and when to check your workspace

A workspace is where a team keeps its projects. If your studio asks you to revise a hotel's
lobby finish schedule, check that your studio's workspace is active before looking for the
project in **Project list**.

## Before you start

[Sign in to SpeCurate](start-signing-in-with-email.md) and have the name of the workspace you want to use.

- Article type: How-to
- Persona: Designers
- Plan: Workspace switching across plan tiers was not verified.
- Role: Signed-in workspace members. To switch, you need another workspace listed in the switcher.

## Steps

The check mark in **Workspaces** shows where you're working. Leave the workspace as is if that name matches the one you need.

### Confirm where you're working

1. Open the workspace menu: Select the workspace icon at the top of the sidebar.
2. Identify the active workspace: Under **Workspaces**, find the name with the check mark.

   ![Workspaces menu with a check mark beside the active workspace](../../assets/onboarding/workspace-menu.png)

### Switch to the workspace you need

1. Switch workspaces: Select the other workspace's name under **Workspaces**, if it's listed.
2. Confirm the switch: Reopen the workspace menu and look for the check mark beside the selected workspace.

## Expected result

The workspace you want has the check mark in **Workspaces**. **Project list** shows the projects
you can see in that workspace. Switching changes where you look, not where a project is stored.

## Troubleshooting

Check whether the missing name is a workspace or a project. **Workspaces** lists workspace names, while **Project list** is where you look for projects in the active workspace.

- The workspace isn't listed: Ask your team to confirm the workspace name and which address you should use. You can only select a workspace that appears in **Workspaces**.
- Only one workspace appears: Continue there if it's the one you need. There's no other workspace to select in the menu.
- The right workspace is active but the project is missing: Ask your team to confirm the project name and your access. The check mark only identifies the workspace; it doesn't tell you which projects you can open.

## FAQ

The check mark in **Workspaces** identifies your active workspace, not a project.

### How do I know which workspace is active?

Look for the check mark next to the workspace name in the **Workspaces** menu.

### Do I need to switch if the right workspace is already checked?

No. Close the menu and continue in the current workspace.

### Can I switch if I only belong to one workspace?

There is no other workspace to select if the menu lists only your current one.

### Is Workspaces the same as Project list?

No. **Workspaces** shows which workspace you're in. **Project list** is where you look for projects in that workspace.

### Why can't I find a project in the right workspace?

Ask your team to confirm the project's name and whether you can open it. Being in the right workspace doesn't tell you which projects you can access.

## Related articles

With the right workspace active, use [Navigate SpeCurate](navigate-specurate.md) to find **Project list** and other sidebar destinations.

- Use-case guide: [Find the project your studio asked you to work on](find-the-project-your-studio-asked-you-to-work-on.md).
- Stage index: [Get started](README.md).
- Previous: [Sign in to SpeCurate with your email](start-signing-in-with-email.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Sidebar switcher, **Workspaces** menu, and current workspace check mark | Production [app root](https://app.specurate.com/), [workspace menu screenshot](../../assets/onboarding/workspace-menu.png). The name was replaced with “Example workspace” before capture to protect private data. Deployed [SidebarWorkspaceSwitcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/ui/SidebarWorkspaceSwitcher.tsx). |
| Selecting another listed workspace switches to it; selecting the current one does not switch | Deployed [SidebarWorkspaceSwitcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/ui/SidebarWorkspaceSwitcher.tsx) and [useSwitchToWorkspace](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/useSwitchToWorkspace.ts). The production test account listed only one workspace. |
| Switching requires workspace membership and does not grant project access | Deployed backend [AuthController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.controller.ts), [WorkspacesService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspaces.service.ts), and [ProjectsService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts). |

Last verified in prod: 2026-12-15 by Devin.

Self-check: returned to **Home**, opened the workspace switcher, and verified the check mark next to the only workspace. There was no second workspace to select.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

[NEEDS VERIFICATION: switch between two production workspaces and check membership and plan variants with a test account that belongs to more than one workspace. Invitation handling and workspace creation are out of scope for this article.]

Editorial expansion: the studio/client scenario is hypothetical. The active-workspace explanation uses the existing switcher evidence and deployed [project list query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/api/useProjectsApi.ts), along with the [Project list evidence](navigate-specurate.md). No additional production switch was exercised.

Walkthrough evidence: the switcher and active workspace use the code and screenshot above. The deployed [ProjectsPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/_components/ProjectsPage.tsx) calls the workspace-scoped project query. The workspace and project names are fictional; no second production workspace was available in the recorded evidence.
