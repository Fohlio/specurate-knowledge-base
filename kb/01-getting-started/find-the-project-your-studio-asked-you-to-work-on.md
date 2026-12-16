---
id: onboarding-find-your-studios-project
slug: find-the-project-your-studio-asked-you-to-work-on
title: Find the project your studio asked you to work on
meta_description: Find and open the existing SpeCurate project your studio assigned you so you can work on the right FF&E specification.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 7
plans: ["[NEEDS VERIFICATION: plan tiers that provide access to Project list]"]
roles: [Signed-in workspace members with access to Projects and the specific project]
status: In Review
last_verified: null
related: [onboarding-workspaces-overview, onboarding-start-signing-in-with-email, onboarding-find-your-workspace, onboarding-navigate-specurate]
prev: onboarding-workspaces-overview
next: project-setup-set-up-regions
tags: [Designers, projects, use-case-guide]
faq:
  - q: Can I search for a project by code?
    a: Yes. In Project list, enter the project code or name in Search all projects….
  - q: What if the right workspace is active but the project isn't listed?
    a: Ask your project lead to confirm the name or code and check your access to the project.
  - q: Should I create a new project if I can't find the one my studio assigned me?
    a: No. Ask your project lead to confirm where the existing project lives before creating anything.
---

# Find the project your studio asked you to work on

## Summary

Find the right FF&E spec in the project your studio already set up. In the active workspace's
**Project list**, use **Search all projects…** to find the job by name or code, then select its name.

### Why this matters

Start from the existing job when your team asks you to work on its spec. A lobby refresh and
a guest-room renovation at the same hotel may be separate projects. Confirm the workspace
and the project name or code before opening either one.

### Good for

Use this approach when the job already exists and you need to pick up work on its spec.

- You just joined the studio and need to open your first assigned project.
- You're covering a colleague's finish selections while they're out.
- You're returning to a hotel renovation and the studio has separate projects for the lobby and guest rooms.

### Example scenario

Suppose your studio has separate lobby and guest-room jobs at Harbor Hotel. To update the
lobby's lounge chair selection, use the workspace name and code `HH-LOBBY` from your lead.

## Before you start

Ask your project lead for the workspace name and the project's name or code.

- Article type: Use-case guide
- Persona: Designers
- Role: Signed-in workspace member with access to **Projects** and the specific job. Opening a job does not give you permission to edit its spec.
- Plans: [NEEDS VERIFICATION: confirm which plan tiers provide access to Project list.]

## Steps

Use the team's workspace name and the job's name or code to narrow the search before you open anything.

1. Get to your team's account: [Sign in to SpeCurate with your email](start-signing-in-with-email.md).
2. Check where to look: [Confirm that the team's workspace is active](find-your-workspace.md).
3. Open the team's project list: Select **Projects** in the sidebar.
4. Find the job: Enter the project name or code in **Search all projects…**.
5. Open the matching job: Select its name.

### Tips from the team

Ask your lead for the workspace name and project code together, especially when multiple jobs have similar names.

- If two jobs share the same hotel name, confirm the project code rather than picking the first result.
- If the job doesn't appear, confirm its name and access with your lead before starting a new project.

## Expected result

Selecting the project's name opens its **Specifications** page. Check that it's the right job
before making changes, if you have edit access.

## Troubleshooting

**Search all projects…** only searches the active workspace. If a job is missing, check for
applied filters, then ask your lead to confirm your project access. If a listed project won't
open, see [What to do when a project won't open](../07-troubleshoot/open-an-unavailable-project.md).

## FAQ

You can search for an existing job by name or code in the active workspace.

### Can I search for a project by code?

Yes. In **Project list**, enter the project code or name in **Search all projects…**.

### What if the right workspace is active but the project isn't listed?

Ask your project lead to confirm the name or code and check your access to the project.

### Should I create a new project if I can't find the one my studio assigned me?

No. Ask your project lead to confirm where the existing project lives before creating anything.

## Related articles

Once you've opened the right job and have access to Catalog, [find products and materials for your spec](../03-build-specifications/find-products-and-materials-in-catalog.md).

- Feature overview: [Workspaces: what they are and when to use them](workspaces-what-they-are-and-when-to-use-them.md).
- Stage index: [Get started](README.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Sign in with the intended email and check the active workspace | Recorded production flows in [sign-in](start-signing-in-with-email.md#evidence-log) and [workspace navigation](find-your-workspace.md#evidence-log). |
| **Projects** opens **Project list**; the list search is scoped to the active workspace and matches name or code | [Production Project list](https://app.specurate.com/projects) and [sidebar screenshot](../../assets/onboarding/navigation-projects.png). Deployed [ProjectsPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/_components/ProjectsPage.tsx), [English toolbar labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L630-L633), [list query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/api/useProjectsApi.ts#L40-L70), and backend [name/code search](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/repositories/project.repository.ts#L807-L824). |
| The project name opens the project, and opening it requires project access | Deployed [project name link](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsListTable.tsx#L356-L370), [route target](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/_components/ProjectsPage.tsx#L222-L227), and backend [project access check](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-access-rule.ts#L49-L74). The sidebar [navigation config](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts#L140-L150) gates **Projects** on the Specifications feature. |
| A list result opens **Specifications** without changing project permissions | Deployed [project cards](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsCards.tsx) use the same destination as the table, and backend [project reads](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.controller.ts) return the caller's project access level. |

Last verified in prod: not independently exercised for this draft. The [navigation Evidence Log](navigate-specurate.md#evidence-log) records opening an empty **Project list** on 2026-12-15.

Human-edited sections: None.

Gap classification: NEW in this repo.

[NEEDS VERIFICATION: use a populated, authorized production workspace to confirm the search label, find a known project by name and code, and open its Specifications page. Confirm production feature, plan, and role variants for list visibility and project access.]
