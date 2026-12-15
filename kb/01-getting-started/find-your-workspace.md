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
---

# Find your workspace

## Summary

Open the workspace switcher at the top of the sidebar to see which workspace is active. If another workspace you belong to is listed, select its name to switch to it.

## Before you start

[Sign in to SpeCurate](start-signing-in-with-email.md).

## Steps

1. Select the workspace icon at the top of the sidebar.
2. Under **Workspaces**, look for the check mark next to the active workspace.

   ![Workspaces menu with a check mark beside the active workspace](../../assets/onboarding/workspace-menu.png)

3. If the workspace you want is not checked, select its name from the list.

## Expected result

The check mark identifies the active workspace. If you switch, reopen the menu to check that it shows the workspace you selected.

## Troubleshooting

- If you can't find the workspace you expected, check that you signed in with the email address your team invited.
- If only one workspace appears, you can continue in that workspace without switching.

## FAQ

**How do I know which workspace is active?**

Look for the check mark next to the workspace name in the **Workspaces** menu.

**Do I need to switch if the right workspace is already checked?**

No. Close the menu and continue in the current workspace.

**Can I switch if I only belong to one workspace?**

There is no other workspace to select if the menu lists only your current one.

## Related articles

- Previous: [Sign in to SpeCurate with your email](start-signing-in-with-email.md).
- Next: [Navigate SpeCurate](navigate-specurate.md).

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
