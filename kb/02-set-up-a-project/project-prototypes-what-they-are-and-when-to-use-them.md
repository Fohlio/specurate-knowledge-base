---
id: project-setup-prototypes-overview
slug: project-prototypes-what-they-are-and-when-to-use-them
title: "Project prototypes: what they are and when to use them"
meta_description: Decide when to use a SpeCurate project prototype to reuse area layouts and specification items across similar jobs.
module: Standards
stage: 02-set-up-a-project
order: 4
plans: ["[NEEDS VERIFICATION: plan tiers that include Brand Standards]"]
roles: [Workspace members with Brand Standards View or Edit]
status: In Review
last_verified: '2026-12-16'
related: [project-setup-overview, project-setup-repeat-hotel-room-prototype, project-setup-start-a-project-prototype, onboarding-create-your-first-project]
prev: project-setup-team-site-access
next: project-setup-repeat-hotel-room-prototype
tags: [prototypes, brand-standards, Feature overview, Owner (leaders)]
faq:
  - q: Is a prototype the same as a project?
    a: No. A prototype is a source for future jobs. A project is where you work on a particular job.
  - q: Does a prototype have to include specification items?
    a: No. You can save and reuse an area structure without specification items.
  - q: Can I use a prototype if I only have Brand Standards View?
    a: Yes, if you also have Specifications Edit and permission to create projects. Changing the prototype itself requires Brand Standards Edit.
---

# Project prototypes: what they are and when to use them

## Summary

Start similar jobs with the same areas instead of rebuilding the layout each time. A project prototype is a saved starting point in **Standards**. When you use one to start a project, you can copy its area structure with or without its specification items.

### Why use a prototype?

- Give similar jobs the same starting areas, such as a guest room, bathroom, and entry.
- Keep the layout separate from the project for a particular property.
- Start with specification items only when the source contains items you want to reuse.

### When to use a prototype

Use a prototype if you'll reuse the setup across several jobs. For a one-off job with no suitable starting layout, use **Blank project**. For a one-off copy of a particular job, use **Existing project** rather than creating a separate prototype.

## Before you start

Brand Standards View lets you list and open prototypes. Changing one requires Brand Standards Edit and Specifications Edit. Creating one also requires permission to create projects.

To use a prototype when creating a new project, you need at least Brand Standards View, Specifications Edit, and permission to create projects.

- Article type: Feature overview
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: confirm which plan tiers include Brand Standards.]

## Steps

Find saved prototypes in **Standards** under **Project prototypes**. Use the guide that matches what you need to do:

![Project prototypes shows No prototypes yet and offers New prototype and Create prototype](../../assets/project-setup/prototype-empty-list.png)

- Standardize a king guest room and its bathroom across properties: [prepare a prototype for a repeat hotel room type](prepare-a-prototype-for-a-repeat-hotel-room-type.md).
- Reuse the layout from a previous lobby renovation: [start a prototype from an existing project](start-a-project-prototype.md#copy-areas-from-an-existing-project).
- Reuse an active project's setup rather than picking individual areas: look for **Convert to Project Prototype** in [Project settings](review-project-settings.md#reuse-a-projects-setup). [NEEDS VERIFICATION: confirm the conversion result and what carries over in production.]
- Review suggested areas for a new type of job: [start a prototype from a Fohlio preset](start-a-project-prototype.md#build-areas-from-scratch-or-review-a-preset).

## Expected result

An opened prototype has its own specification sheet. **Settings** includes **Project info** and **Areas**. The **Quantity matrix** is a view of quantities by area, not another prototype.

[NEEDS VERIFICATION: open a populated prototype and confirm its settings and matrix in production.]

## Troubleshooting

If you can open prototypes but can't edit them, ask an Owner or Admin to check for Edit access to both Brand Standards and Specifications. If you can use a prototype but can't start a project, check your separate permission to create projects.

## FAQ

A prototype is a starting point, not the job that uses it.

### Is a prototype the same as a project?

No. A prototype is a source for future jobs. A project is where you work on a particular job.

### Does a prototype have to include specification items?

No. You can save and reuse an area structure without specification items.

### Can I use a prototype if I only have Brand Standards View?

Yes, if you also have Specifications Edit and permission to create projects. Changing the prototype itself requires Brand Standards Edit.

## Related articles

[Prepare a prototype for a repeat hotel room type](prepare-a-prototype-for-a-repeat-hotel-room-type.md) to plan a layout, then [start a project prototype](start-a-project-prototype.md) to save it.

See the [project setup overview](project-setup-what-it-is-and-when-to-use-it.md) if you are deciding what the job needs.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Location of prototype list and creation options | Opened **Standards** → **Project prototypes** in [production](https://app.specurate.com/standards/project-prototype) on 2026-12-16. The test workspace showed **No prototypes yet**. [List](../../assets/project-setup/prototype-empty-list.png) · [New prototype menu](../../assets/project-setup/prototype-new-menu-production.png). |
| Suggested areas from a preset | Opened **From Fohlio preset**, selected **Hospitality** and **FF&E**, and saw a suggested area tree with **Guest room** in it. [Unsaved preset draft](../../assets/project-setup/prototype-preset-areas.png). |
| Project starting points, including copying a prototype or an existing project | Deployed [ProjectTemplateSelector](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/ProjectTemplateSelector.tsx) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L238-L255). **Prototype** under **Start from** was observed in the Stage 1 project drawer. |
| Separate source and target records; areas and items can be copied | Deployed [project copy service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/items/copy-project-from-prototype.service.ts#L195-L299) builds a new project, clones items and area structure, and returns the new project ID. Code-traced only. |
| Prototype read, write, and new-project copy permissions | Deployed [usePrototypeAccess](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/workspace-license/model/usePrototypeAccess.ts), [project copy source access](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-duplications.service.ts#L412-L447), and [prototype workspace actions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/standards/(brand)/project-prototype/[id]/_components/PrototypeWorkspaceTools.tsx). Code-traced only for the permission variants. |
| Specification sheet, settings tabs, and Quantity matrix | Deployed [prototype specification sheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/standards/(brand)/project-prototype/[id]/page.tsx), [settings tabs](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/standards/(brand)/project-prototype/_components/PrototypeSettingsPage.tsx#L159-L197), [matrix routing](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/standards/(brand)/project-prototype/[id]/allocation-matrix/route.ts), and [matrix labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json#L19-L27). Not observed in production. |

Last verified in prod: 2026-12-16 UTC by Devin (list, menu, and unsaved preset only). No prototype was saved or created; there was no existing prototype to open for settings or matrix.

Human-edited sections: None.

Gap classification: NEW in this repo.

[NEEDS VERIFICATION: reopen a populated prototype, confirm settings and matrix, and check plan and role variations. The earlier production evidence covered the list and menu, not a saved prototype. Compare against the previous Help Center once its location is provided.]
