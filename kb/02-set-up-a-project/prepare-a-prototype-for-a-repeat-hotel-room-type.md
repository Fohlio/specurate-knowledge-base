---
id: project-setup-repeat-hotel-room-prototype
slug: prepare-a-prototype-for-a-repeat-hotel-room-type
title: Prepare a prototype for a repeat hotel room type
meta_description: Give hotel project leads a repeatable starting layout for a guest room type and decide which FF&E items belong in the prototype.
module: Standards
stage: 02-set-up-a-project
order: 5
plans: ["[NEEDS VERIFICATION: plan tiers that include Brand Standards]"]
roles: [Workspace members with Brand Standards Edit and Specifications Edit who can create projects]
status: In Review
last_verified: '2026-12-16'
related: [project-setup-prototypes-overview, project-setup-start-a-project-prototype, project-setup-review-project-settings]
prev: project-setup-prototypes-overview
next: project-setup-set-up-regions
tags: [prototypes, hotel, FF&E, Use-case guide, Owner (leaders)]
faq:
  - q: Can I start with just the room areas?
    a: Yes. Build the area structure from scratch, or copy an existing project's areas with Include project items off.
  - q: Does selecting the bathroom copy only bathroom items?
    a: No. The area selection limits what areas are copied, not which source items are copied when Include project items is on.
  - q: Can I use the saved room layout to start another project?
    a: Yes. Choose Prototype under Start from when creating a new project and select the saved prototype.
---

# Prepare a prototype for a repeat hotel room type

## Summary

Give each new hotel job the same starting layout for a repeat room type. Save the shared areas in a project prototype, then use that prototype when you start a new job. Include specification items only if they belong in the shared starting point.

### When this helps

- Use one shared layout for king rooms that will be specified across several properties.
- Carry over the areas of a previous guest-room renovation without reusing its FF&E selections.
- Reuse specification items as well as areas when the source is already limited to the room type you want to repeat.

### Example: a standard king guest room

A hotel project lead wants the same starting layout for king rooms at several properties. Use *King guest room* as the top-level area, with *Entry*, *Sleeping area*, and *Bathroom* beneath it. Keep an unusual bathroom finish selected for one property in that property's project, not in the shared prototype.

## Before you start

To create a prototype, you need Brand Standards Edit, Specifications Edit, and permission to create projects. Copying an existing project also requires Edit access to the source.

To use a saved prototype when creating a new project, you need at least Brand Standards View, Specifications Edit, and permission to create projects.

- Article type: Use-case guide
- Persona: Owner (leaders)
- Module: Standards
- Plan: [NEEDS VERIFICATION: confirm which plan tiers include Brand Standards.]
- Time to complete: [NEEDS VERIFICATION: time a production walkthrough with a representative room layout.]

## Steps

Decide which parts of the room repeat before building the prototype.

1. List the areas that belong in every room of this type, and set aside any that only one property needs.
2. [Start a project prototype](start-a-project-prototype.md). Use **Create from scratch** for a new layout or **From existing project** if an earlier job already has the areas.
3. Keep only the areas you want to reuse. In a scratch prototype, use **Add area** and choose a **Parent area** to put the entry, sleeping area, or bathroom under the guest room.

   ![Add area dialog for the first area in an unsaved prototype](../../assets/project-setup/prototype-add-area.png)

4. If you're copying a project, leave **Include project items** off unless you want its item list too. Selecting room areas doesn't filter that item list.
5. Save the layout with **Create prototype**.
6. Reopen the saved prototype from **Project prototypes** and check the area names and nesting. If you copied items, also review the specification sheet for anything that belongs only to the source property.

[NEEDS VERIFICATION: save and reopen this layout in production, and confirm the areas and items shown for both area-only and item-copy variants.]

## Expected result

You have one saved layout for the room type, separate from any individual hotel job. To start a job from it, choose **Prototype** under **Start from** and choose your saved prototype under **Prototype to copy**.

[NEEDS VERIFICATION: create a test project from a populated prototype, then check which areas, items, and item quantities carry over.]

## Troubleshooting

If the source project contains the right areas but the wrong specification items, leave **Include project items** off. As a naming convention, use the room type, such as *King guest room*, rather than the name of the property that supplied the layout.

If the prototype is read-only or you can't save it, [check the prototype creation requirements](start-a-project-prototype.md#before-you-start).

## FAQ

Choose the areas you want to reuse separately from whether to carry over source items.

### Can I start with just the room areas?

Yes. Build the area structure from scratch, or copy an existing project's areas with **Include project items** off.

### Does selecting the bathroom copy only bathroom items?

No. The area selection limits what areas are copied, not which source items are copied when **Include project items** is on.

### Can I use the saved room layout to start another project?

Yes. Choose **Prototype** under **Start from** when creating a new project and select the saved prototype.

## Related articles

Once the new job is set up, [review its project settings](review-project-settings.md) for details specific to that property. If you're deciding whether to reuse a layout at all, see the [prototype overview](project-prototypes-what-they-are-and-when-to-use-them.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Prototype creation entry points and permissions | [Prototype how-to Evidence Log](start-a-project-prototype.md#evidence-log) includes the recorded production menu and deployed access and wizard sources. |
| Scratch draft for a hotel room and the Add area dialog | In [production](https://app.specurate.com/standards/project-prototype), entered the example name in an unsaved draft, selected **Hospitality** and **FF&E**, advanced to **Area structure**, opened **Add area**, then discarded the draft. [Scratch draft](../../assets/project-setup/prototype-area-structure.png) · [First area dialog](../../assets/project-setup/prototype-add-area.png). |
| Nested areas and the Parent area field | Deployed [AddDraftAreaModal](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/create-prototype/ui/AddDraftAreaModal.tsx#L150-L169) and [area writes](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/create-prototype/api/useCreatePrototype.ts#L135-L174). **Parent area** is code-traced only; the first-area dialog does not show it. The room names are recommendations, not product defaults. |
| Item toggle and area scope are separate; copied areas and copied items use different inputs | Deployed [wizard copy request](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/create-prototype/api/useCreatePrototype.ts#L183-L205), [backend copy service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/items/copy-project-from-prototype.service.ts#L195-L297), and [item plan built from source items](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/items/copy-project-from-prototype.service.ts#L398-L410). No claim that area selection filters the copied item list. |
| Populated prototype and project reuse | Deployed [project starting-point labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L238-L255), [populated prototype test source](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/e2e/tests/project-prototypes/prototype-view.owner.spec.ts), and [project copy with items test source](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/e2e/tests/project-prototypes/copy-to-project-with-items.owner.spec.ts). Tests were read, not run. Production Stage 1 evidence only covers the starting point in the drawer. |

Last verified in prod: 2026-12-16 UTC by Devin (scratch draft setup and first-area dialog only). The workspace had no saved prototype or source project. Nothing was saved or created.

Human-edited sections: None.

Gap classification: NEW in this repo.

[NEEDS VERIFICATION: verify the Parent area field with a draft that already has an area. Time the full workflow, save and reopen a populated prototype, and copy it into a test project. Confirm area hierarchy, specification items, and quantities against the source, along with plan access. Compare against the previous Help Center once its location is provided.]
