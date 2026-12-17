---
id: project-setup-start-a-project-prototype
slug: start-a-project-prototype
title: Start a project prototype
meta_description: Create a project prototype from scratch, from an existing project, or from a Fohlio preset to reuse a standard project structure.
module: Standards
stage: 02-set-up-a-project
order: 11
plans: ["[NEEDS VERIFICATION: plan tiers that include Brand Standards]"]
roles: [Workspace members with Brand Standards Edit and Specifications Edit who can create projects]
status: In Review
last_verified: '2026-12-16'
related: [project-setup-prototypes-overview, project-setup-repeat-hotel-room-prototype, project-setup-review-project-settings, onboarding-create-your-first-project]
prev: project-setup-give-a-team-project-access
next: project-setup-review-project-settings
tags: [prototypes, standards, brand-standards, project-setup, How-to, Owner (leaders)]
faq:
  - q: What is a project prototype?
    a: A reusable project structure. You start new projects from it instead of setting each one up from blank.
  - q: Why are prototypes read-only for me?
    a: You need Edit access to both Brand Standards and Specifications. Ask an Owner or Admin to check your access.
  - q: What do I need to create a prototype?
    a: You need Brand Standards Edit, Specifications Edit, and permission to create projects. To copy an existing project, you also need Edit access to the source.
---

# Start a project prototype

## Summary

Set up the areas you repeat across jobs once. Create a reusable prototype from scratch, from an existing project, or from a Fohlio preset under **Standards**.

### When a prototype saves time

Use a prototype when several jobs need the same areas. A hotel lobby renovation prototype might include reception and lounge areas without carrying details unique to one property. For a one-off job, [start with a blank project](../01-getting-started/create-your-first-project.md).

| Starting point | Choose it when |
| --- | --- |
| **Create from scratch** | You know which areas to include and don't have a suitable project or preset. |
| **From existing project** | A previous project has a layout worth reusing. Choose the areas you want to carry over rather than copying spaces that were unique to that job. |
| **From Fohlio preset** | You want suggested areas to review rather than a blank layout. Preset areas are based on the project sector and spec disciplines. |

## Before you start

You need Brand Standards Edit, Specifications Edit, and permission to create projects. To create a prototype from an existing project, you also need Edit access to that source project.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: confirm which plan tiers include Brand Standards.]

## Steps

Open **Project prototypes** and choose the source that best matches the layout you want to reuse.

1. Find the workspace standards: select **Standards** in the sidebar.
2. Open the prototype list: select **Project prototypes**.
3. Open the creation menu: select **New prototype**. If the list is empty, you can also select **Create prototype**.
4. Choose your starting point: select **Create from scratch**, **From existing project**, or **From Fohlio preset**.

   ![Project prototypes page with the New prototype menu open: Create from scratch, From existing project, From Fohlio preset](../../assets/project-setup/prototype-new-menu-production.png)

### Build areas from scratch or review a preset

1. Name the prototype: enter a reusable name in **Project name**, such as *Hotel lobby renovation*.
2. Classify the prototype: choose its **Project sector**.
3. Define what you'll specify: choose at least one option under **Spec disciplines**.

   ![Prototype info with Project name, Project sector, and Spec disciplines marked as required](../../assets/project-setup/prototype-info.png)

4. Open **Area structure**: select **Next**.

   ![Area structure step in a blank prototype draft, with Add area and Create prototype available](../../assets/project-setup/prototype-area-structure.png)

5. Build the layout: use **Add area** to enter the areas you want to reuse. If you chose **From Fohlio preset**, review the suggested areas and adjust them if needed. A prototype needs at least one area.

   ![Add area dialog with a required Name and an optional Code](../../assets/project-setup/prototype-add-area.png)

   ![Preset area structure for Hospitality with the FF&E discipline selected](../../assets/project-setup/prototype-preset-areas.png)

6. Save the layout: select **Create prototype**.

### Copy areas from an existing project

1. Choose the source project: select **Use this** on its row.
2. Set the area scope: under **Select areas**, check which areas are selected and keep at least one.
3. Decide whether to copy items: turn on **Include project items** only if the prototype should carry project items as well as areas. Selecting areas does not narrow which items are copied.
4. Open the review: select **Next**.
5. Give the layout a reusable name: enter a **Prototype name** under **Name and review**.
6. Check the copy scope: review **What this copy carries**.
7. Save the copy: select **Create prototype**.

[NEEDS VERIFICATION: walk the area selection and name-and-review steps with an eligible source project. The production test workspace had no projects to copy from.]

## Expected result

After a successful save, find the prototype by name in **Project prototypes**. Open it to check that the areas you intended to keep are there.

When you start a new job, use **Prototype** under **Start from** and pick it under **Prototype to copy**. Team access to the resulting project is separate.

[NEEDS VERIFICATION: save and reopen a populated prototype, then confirm it can be selected and copied into a new project in production.]

## Troubleshooting

If you can't create a prototype, check access first, then check whether the workspace can load the prototype list.

| What you see | What to do |
| --- | --- |
| “A Specifications seat is required to create, edit, or duplicate prototypes.” | Ask an Owner or Admin to check your seat and Specifications Edit access. |
| “Your Brand Standards access is View, so prototypes are read-only.” or “Specifications is view only for you.” | Ask an Owner or Admin to check which access is set to View. You need Edit for both Brand Standards and Specifications. |
| “Couldn't load prototypes” | Select **Retry**. |
| “There are no projects to copy from yet.” | Use **Create from scratch** or **From Fohlio preset** if you don't have a source project you can copy. |
| “The prototype was created, but its areas could not be laid out.” | Check the list for the prototype before starting over. The prototype may already exist without its full area structure. |

## FAQ

### What is a project prototype?

A reusable project structure. You start new projects from it instead of setting each one up from blank.

### Why are prototypes read-only for me?

You need Edit access to both Brand Standards and Specifications. Ask an Owner or Admin to check your access.

### What do I need to create a prototype?

You need Brand Standards Edit, Specifications Edit, and permission to create projects. To copy an existing project, you also need Edit access to the source.

## Related articles

Use the [repeat hotel room guide](prepare-a-prototype-for-a-repeat-hotel-room-type.md) to decide what to keep in your prototype, or [review project settings](review-project-settings.md) once the new job is set up.

- [Project prototypes: what they are and when to use them](project-prototypes-what-they-are-and-when-to-use-them.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Project prototypes** page, empty state, **New prototype** menu options | Production [Project prototypes](https://app.specurate.com/standards/project-prototype) ([screenshot](../../assets/project-setup/prototype-new-menu.png)). Deployed [NewPrototypeMenu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/standards/(brand)/project-prototype/_components/NewPrototypeMenu.tsx#L30-L60). |
| Access requirements and their messages | Deployed [English prototype copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projectPrototypes.json#L1-L16). Code-traced only; verified with a workspace Owner. |
| **Prototype** in **Start from** on Create project | Production Create project drawer (Stage 1 evidence). |
| Setup paths, preset area source, scoped copy with optional items, and create label | Deployed [CreatePrototypeWizard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/create-prototype/ui/CreatePrototypeWizard.tsx#L124-L174) and [English wizard copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projectPrototypes.json#L115-L191). Code-traced only; hotel layout is an example. |
| Edit requirements and source eligibility | Deployed frontend [usePrototypeAccess](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/workspace-license/model/usePrototypeAccess.ts) and backend [project copy source access](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-duplications.service.ts#L412-L447). |
| Required prototype info and area selection | Deployed [ProjectDetailsForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/ProjectDetailsForm.tsx#L317-L399), [wizard validation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/create-prototype/ui/CreatePrototypeWizard.tsx#L182-L225), and [English project copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json). |
| Item copy and area selection are separate | Deployed [scope submit](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/create-prototype/api/useCreatePrototype.ts#L183-L205) and [backend copy service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/items/copy-project-from-prototype.service.ts#L195-L297). The item plan is built from the source's items; area IDs are passed separately when cloning areas. |
| Save result and partial area-save error | Deployed [useCreatePrototype](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/create-prototype/api/useCreatePrototype.ts#L93-L129) and [authoring test source](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/e2e/tests/project-prototypes/author-prototype.owner.spec.ts). The test asserts successful creation and list entry; it was read, not run. |
| New-project prototype selector | Deployed [ProjectTemplateSelector](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/ProjectTemplateSelector.tsx) and the [Stage 1 Create project evidence](../01-getting-started/create-your-first-project.md#evidence-log). |
| Production list and menu | [Project prototypes](https://app.specurate.com/standards/project-prototype) showed **No prototypes yet**, the empty-state **Create prototype** button, and all three options in **New prototype**. [List](../../assets/project-setup/prototype-empty-list.png) · [Menu](../../assets/project-setup/prototype-new-menu-production.png). |
| Production scratch and preset draft steps | Opened **Create from scratch**, verified the required fields in **Prototype info**, advanced to **Area structure**, and opened **Add area** without adding an area. In **From Fohlio preset**, selecting **Hospitality** and **FF&E** loaded a suggested area tree. [Fields](../../assets/project-setup/prototype-info.png) · [Scratch areas](../../assets/project-setup/prototype-area-structure.png) · [Add area](../../assets/project-setup/prototype-add-area.png) · [Preset areas](../../assets/project-setup/prototype-preset-areas.png). |
| Existing-project entry and empty state | Opened **From existing project**. **Select project** showed “There are no projects to copy from yet.” [Empty source picker](../../assets/project-setup/prototype-source-empty.png). Later steps were code-traced only. |

Last verified in prod: 2026-12-16 UTC by Devin (list, menu, and unsaved wizard steps only).

Independent review: both the scratch/preset create endpoint and the copy endpoint enforce the workspace permission to create projects in addition to Specifications Edit and Brand Standards Edit. A saved prototype opens its specification sheet.

Earlier self-check (2026-12-15): opened **Project prototypes** and the **New prototype** menu and closed it without choosing an option. On 2026-12-16, opened all three wizard paths, canceled or discarded each, and signed out. No data was saved or created. Screenshots are cropped to the page, wizard, or dialog to exclude unrelated account chrome; no controls in the captured surfaces were altered.

[NEEDS VERIFICATION: in a workspace with an eligible source project, walk and capture its scope and review steps. Confirm save from each starting point, reopen, cross-project reuse, and role and plan variants.]

Human-edited sections: None.

Gap classification: CHANGED in this repo; the earlier draft was classified as NEW. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]
