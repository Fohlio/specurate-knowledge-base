---
id: project-setup-start-a-project-prototype
slug: start-a-project-prototype
title: Start a project prototype
meta_description: Create a project prototype from scratch, from an existing project, or from a Fohlio preset to reuse a standard project structure.
module: Standards
stage: 02-set-up-a-project
order: 5
plans: ["[NEEDS VERIFICATION: plan tiers that include Brand Standards]"]
roles: [Members with Brand Standards access above View and a Specifications seat]
status: In Review
last_verified: '2026-12-15'
related: [project-setup-review-project-settings, onboarding-create-your-first-project]
prev: project-setup-give-a-team-project-access
next: project-setup-review-project-settings
tags: [prototypes, standards, brand-standards, project-setup]
faq:
  - q: What is a project prototype?
    a: A reusable project structure. You start new projects from it instead of setting each one up from blank.
  - q: Why are prototypes read-only for me?
    a: Your Brand Standards access is View. An Owner or Admin can raise it in Settings, Teams.
  - q: What do I need to create a prototype?
    a: Brand Standards access and a Specifications seat.
---

# Start a project prototype

## Summary

A project prototype is a standard project structure you reuse across new projects. Create one under **Standards**, then choose **Prototype** in **Start from** when you create a project.

## Before you start

- You need Brand Standards access above View.
- You need a Specifications seat to create, edit, or duplicate prototypes.

## Steps

1. Select **Standards** in the sidebar.
2. Open **Project prototypes**.
3. Select **New prototype**. If the list is empty, you can also select **Create prototype**.
4. Choose how to start:
   - **Create from scratch**
   - **From existing project**
   - **From Fohlio preset**

   ![Project prototypes page with the New prototype menu open: Create from scratch, From existing project, From Fohlio preset](../../assets/project-setup/prototype-new-menu.png)

5. [NEEDS VERIFICATION: the prototype form and save steps. Creating a prototype was not run because project creation fails in the test workspace (see Internal notes).]

## Expected result

The prototype appears in **Project prototypes**. You can choose it under **Prototype** in **Start from** when you create a project. [NEEDS VERIFICATION: not observed in production.]

## Troubleshooting

- **New prototype is unavailable.** You see **A Specifications seat is required to create, edit, or duplicate prototypes.** Ask an Owner or Admin for a Specifications seat.
- **Prototypes are read-only.** You see **Your Brand Standards access is View, so prototypes are read-only.** Ask an Owner or Admin to raise it in **Settings**, **Teams**.
- **You see Couldn't load prototypes.** Select **Retry**.

## FAQ

### What is a project prototype?

A reusable project structure. You start new projects from it instead of setting each one up from blank.

### Why are prototypes read-only for me?

Your Brand Standards access is View. An Owner or Admin can raise it in Settings, Teams.

### What do I need to create a prototype?

Brand Standards access and a Specifications seat.

## Related articles

- [Review project settings](review-project-settings.md)
- [Create your first project](../01-getting-started/create-your-first-project.md)

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Project prototypes** page, empty state, **New prototype** menu options | Production [Project prototypes](https://app.specurate.com/standards/project-prototype) ([screenshot](../../assets/project-setup/prototype-new-menu.png)). Deployed [NewPrototypeMenu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/standards/(brand)/project-prototype/_components/NewPrototypeMenu.tsx#L30-L60). |
| Access requirements and their messages | Deployed [English prototype copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projectPrototypes.json#L1-L16). Code-traced only; verified with a workspace Owner. |
| **Prototype** in **Start from** on Create project | Production Create project drawer (Stage 1 evidence). |

Last verified in prod: 2026-12-15 by Devin (list and menu only).

Self-check: opened **Project prototypes** and the **New prototype** menu in production and closed it without choosing an option.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]
