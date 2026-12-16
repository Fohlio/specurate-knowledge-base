---
id: onboarding-workspaces-overview
slug: workspaces-what-they-are-and-when-to-use-them
title: "Workspaces: what they are and when to use them"
meta_description: Learn how designers use SpeCurate workspaces to find the right team's projects and when to switch workspaces.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 6
plans: ["[NEEDS VERIFICATION: workspace switching across plan tiers was not assessed]"]
roles: [Signed-in workspace members]
status: In Review
last_verified: null
related: [onboarding-find-your-workspace, onboarding-take-the-workspace-tour, onboarding-find-your-studios-project]
prev: onboarding-create-your-first-project
next: onboarding-find-your-studios-project
tags: [Designers, workspace, feature-overview]
faq:
  - q: How do I tell which workspace I'm in?
    a: In the Workspaces menu, the check mark identifies your active workspace.
  - q: Do I switch workspaces to open another job for the same studio?
    a: No, if both jobs are in the same workspace. Look for the other job in Project list.
  - q: Does switching workspaces give me access to more projects?
    a: Switching changes where you look. You still need access to the specific project.
---

# Workspaces: what they are and when to use them

## Summary

Find the right team's projects by starting in its workspace, the space where that team keeps its jobs.
Use **Workspaces** to check or switch workspaces and **Project list** to find a job in the active workspace.

### What a workspace is

A workspace is the team's space; a project is one job inside it. The active workspace is the one you're working in now. The check mark in the **Workspaces** menu identifies it.

### Why use a workspace

Knowing which workspace is active helps you look in the right place before changing any project data.

- Start in the team space that holds your job.
- Tell whether you need to switch spaces or look for a different project in the one you're already in.
- Give your team both the workspace and project name if you need help finding a job.

### When to use a workspace and when not to

Use **Workspaces** to check or change the active workspace. If you're already in the right
workspace, use **Project list** instead. Switching workspaces doesn't move a project or grant access to it.

## Before you start

Signed-in workspace members can check their active workspace. You can only switch to another workspace listed for your account. Access to individual projects is separate.

- Article type: Feature overview
- Persona: Designers
- Role: Signed-in workspace members
- Plan: [NEEDS VERIFICATION: confirm whether workspace switching differs by plan tier.]

## Steps

[Find your workspace](find-your-workspace.md) to check which team's space is active.

### Common use cases

Check the workspace when you join a team, look for an assigned job, or switch between teams.

- You just joined a studio and want to get familiar with its sidebar. [Take the workspace tour](take-the-workspace-tour.md).
- Your project lead asked you to update the FF&E spec for a hotel lobby renovation. [Find the project your studio asked you to work on](find-the-project-your-studio-asked-you-to-work-on.md).
- You belong to both your studio's workspace and a client's workspace, and the client asks you to look up a guest-room project. [Check which workspace is active](find-your-workspace.md).

## Expected result

The check mark in **Workspaces** confirms which team's space is active.
If you can open **Project list**, it shows the jobs visible to you in that workspace.

## Troubleshooting

If the correct workspace is active but you can't open the project, [check your project access](../07-troubleshoot/open-an-unavailable-project.md) rather than looking for the job in a different workspace.

## FAQ

The active workspace determines where you look for a project, not which projects you have permission to open.

### How do I tell which workspace I'm in?

In the **Workspaces** menu, the check mark identifies your active workspace.

### Do I switch workspaces to open another job for the same studio?

No, if both jobs are in the same workspace. Look for the other job in **Project list**.

### Does switching workspaces give me access to more projects?

Switching changes where you look. You still need access to the specific project.

## Related articles

Once you're in the right workspace, use the [guide to finding your assigned project](find-the-project-your-studio-asked-you-to-work-on.md) to look up the job by name or code.

- Stage index: [Get started](README.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| The workspace menu lists workspaces for the signed-in account, identifies the active workspace, and switches to an alternate listed workspace | [Production Home](https://app.specurate.com/) and [recorded menu screenshot](../../assets/onboarding/workspace-menu.png) show the active check mark. Deployed [SidebarWorkspaceSwitcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/ui/SidebarWorkspaceSwitcher.tsx) passes the current workspace and the account's workspaces to the switcher; [useSwitchToWorkspace](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/useSwitchToWorkspace.ts) changes workspace context, not project ownership. |
| Project list uses the active workspace, and individual project access is separate | [Production Project list](https://app.specurate.com/projects) and [sidebar screenshot](../../assets/onboarding/navigation-projects.png) show the destination. Deployed [useProjectsApi](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/api/useProjectsApi.ts#L40-L70) scopes the query to the active workspace; backend [project access rule](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-access-rule.ts#L49-L74) checks access to the individual project. |
| Members can orient themselves via the workspace tour | [Workspace tour Evidence Log](take-the-workspace-tour.md#evidence-log) records the tour entry points, completion, and access-dependent stops. |
| Workspace membership and project access are separate | Deployed backend [AuthService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts) loads account workspaces and issues the new workspace context; [WorkspacesService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspaces.service.ts) requires membership to switch. |

Last verified in prod: not independently exercised for this draft. The [workspace](find-your-workspace.md#evidence-log) and [navigation](navigate-specurate.md#evidence-log) articles record observations from 2026-12-15.

Human-edited sections: None.

Gap classification: NEW in this repo.

[NEEDS VERIFICATION: use an account with two production workspaces to switch contexts, recheck the active indicator and Project list, and confirm plan and membership variants. The recorded test account listed only one workspace.]
