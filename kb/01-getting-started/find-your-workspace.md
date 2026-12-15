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
tags: [workspace, workspace-switcher, navigation]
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

Open the workspace switcher at the top of the sidebar to see which workspace is active. If another workspace you belong to is listed, select its name to switch to it.

### What a workspace is

A workspace is where a team keeps its projects. The **active workspace** is the one you're working in right now. **Workspaces** helps you choose the team space; **Project list** helps you find work inside it. Switching workspaces changes where you're looking. It doesn't move a project from one workspace to another.

## Before you start

[Sign in to SpeCurate](start-signing-in-with-email.md). If someone sent you to work on a project, ask for both the workspace name and the project name. They're two different things to look up.

### When to check the active workspace

Check when you first sign in, before you create a project, or when someone asks you to look for work in another workspace. For example, suppose you belong to your design studio's **Studio North** workspace and a client's **Harbor Hotel** workspace. If the client asks you to open a lobby renovation in **Harbor Hotel**, check for that workspace before looking for the project. You don't need to switch if it already has the check mark.

## Steps

### Find the workspace you're in

1. Select the workspace icon at the top of the sidebar. This opens the workspace switcher, not the account controls at the bottom of the sidebar.
2. Find **Workspaces** in the menu. Look at the name beside the check mark: that's where you're working now. In the screenshot, “Example workspace” stands in for a workspace name.

   ![Workspaces menu with a check mark beside the active workspace](../../assets/onboarding/workspace-menu.png)

### Decide whether to switch

| What the menu shows | What to do |
| --- | --- |
| The workspace you want is checked | Close the menu and continue where you are. |
| The workspace you want is listed but not checked | Select its name. Reopen the menu to check which workspace is active before continuing. |
| The workspace you want isn't listed | Check which email address you used to sign in. Ask your team to confirm the workspace name and the address they invited. |

### Switch if you need to

1. Select the name of the other workspace under **Workspaces**. Choose the workspace that owns the job, not simply the one whose name looks familiar.
2. Reopen the switcher and check that the selected workspace now has the check mark. If it doesn't, don't start creating a project yet.
3. Open **Projects** to look for the job. Use the project's name here; the workspace switcher is for finding the team space, not the project itself.

## Expected result

The check mark identifies the active workspace. If you switch, reopen the menu to check that it shows the workspace you selected.

From there, open **Projects** to look for your work. Confirming the workspace doesn't tell you which individual projects you can open; it tells you where you're looking.

For example, if the check mark is next to **Harbor Hotel** but the lobby renovation isn't in **Project list**, you've already checked the workspace. Ask the client to confirm the name of the project and your access before trying a different workspace.

## Troubleshooting

- If you can't find the workspace you expected, check that you signed in with the email address your team invited.
- If only one workspace appears, you can continue in that workspace without switching.
- If the right workspace is checked but a particular project is missing, ask your team where the project lives and whether you have access to it.

### Tips when you work across teams

- **Check the name, not just the icon.** Use the name beside the check mark, especially if different teams use similar logos.
- **Check before creating, not after.** If a new project belongs in the client's workspace rather than your studio's, confirm the client's workspace first. Then open the project form.
- **Separate workspace and project problems.** “I don't see the workspace in the switcher” is different from “I see the workspace, but not the project.” Give your team the workspace name and, when relevant, the project name so they know what to check.

## FAQ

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

- Previous: [Sign in to SpeCurate with your email](start-signing-in-with-email.md).

### What's next

With the right workspace active, continue to [Navigate SpeCurate](navigate-specurate.md). You'll use the sidebar to get back to **Home**, open **Project list**, or find the account controls.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Sidebar switcher, **Workspaces** menu, and current workspace check mark | Production [app root](https://app.specurate.com/), [workspace menu screenshot](../../assets/onboarding/workspace-menu.png). The name was replaced with “Example workspace” before capture to protect private data. Deployed [SidebarWorkspaceSwitcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/ui/SidebarWorkspaceSwitcher.tsx). |
| Selecting another listed workspace switches to it; selecting the current one does not switch | Deployed [SidebarWorkspaceSwitcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/ui/SidebarWorkspaceSwitcher.tsx) and [useSwitchToWorkspace](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/useSwitchToWorkspace.ts). The production test account listed only one workspace. |

Last verified in prod: 2026-12-15 by Devin.

Self-check: returned to **Home**, opened the workspace switcher, and verified the check mark next to the only workspace. There was no second workspace to select.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

[NEEDS VERIFICATION: switch between two production workspaces and check membership and plan variants with a test account that belongs to more than one workspace. Invitation handling and workspace creation are out of scope for this article.]

Editorial expansion: the studio/client scenario is hypothetical. The active-workspace explanation uses the existing switcher evidence and deployed [project list query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/api/useProjectsApi.ts), along with the [Project list evidence](navigate-specurate.md). No additional production switch was exercised.

Walkthrough evidence: the switcher and active workspace use the code and screenshot above. The deployed [ProjectsPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/_components/ProjectsPage.tsx) calls the workspace-scoped project query. The workspace and project names are fictional; no second production workspace was available in the recorded evidence.
