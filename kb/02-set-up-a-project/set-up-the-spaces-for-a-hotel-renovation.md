---
id: project-setup-hotel-renovation-spaces
slug: set-up-the-spaces-for-a-hotel-renovation
title: Set up the spaces for a hotel renovation
meta_description: Give your hotel renovation a property and a floor-and-room structure so your FF&E team knows where each item belongs.
module: Projects & Properties
stage: 02-set-up-a-project
order: 2
plans: ["[NEEDS VERIFICATION: plan tiers with Specifications Edit and area authoring]"]
roles: [Workspace users with project creation permission or edit access to the existing project and Specifications Edit]
status: In Review
last_verified: null
related: [project-setup-overview, onboarding-create-your-first-project, project-setup-add-a-location, project-setup-review-project-settings, specifications-assign-item-quantities-by-area]
prev: project-setup-overview
next: project-setup-team-site-access
tags: [Owner (leaders), project-setup, areas, use-case-guide]
faq:
  - q: Should I create a location for every floor?
    a: No. Use one location for the hotel property and create floors and rooms as areas inside the project.
  - q: What do I do if Add Areas is unavailable on a new project?
    a: "If no hierarchy has been saved, start with Set up hierarchy. If the area controls are read-only, ask a workspace Owner or Admin to check your edit access. [NEEDS VERIFICATION: confirm both states in production.]"
  - q: Does adding a room also add the furniture for it?
    a: No. An area names a space. Add specification items and assign their quantities separately.
---

# Set up the spaces for a hotel renovation

## Summary

Give your renovation's FF&E team a shared list of the spaces it will specify. Use the hotel as the project's location, then create floors and their rooms or spaces as areas inside the job.

### Why set up spaces before specifying?

Set up areas before assigning item quantities so the team can refer to the same spaces. A lobby lounge chair and a guest-room bedside lamp can then be assigned quantities against different areas of one job.

### When this approach fits

Use a floor-and-space structure when the same job covers multiple spaces at one property.

- A ground-floor refresh includes the lobby, reception, and a lounge.
- A guest-room renovation covers several floors that appear separately on the drawings.
- A phased renovation starts with public spaces, but the same project will later cover guest rooms.

### Example scenario

A small design studio receives drawings for a hotel lobby and two guest floors. Its lead plans a Floor level above a Room level, with Lobby under Ground floor and Room 201 under Level 2, before the team begins the lighting and furniture schedule.

[NEEDS VERIFICATION: set up and save this area structure in production. Blank project creation and entry to Project settings were rechecked; the area saves are code-traced.]

## Before you start

Have the hotel's saved workspace location and a list of the spaces from your drawings. Open the existing job if your team has already created one.

- Article type: Use-case guide
- Persona: Owner (leaders)
- Role: Permission to create projects if starting from scratch, plus **Specifications** Edit and permission to edit the project when adding areas. [NEEDS VERIFICATION: confirm role and license variants in production.]
- Plans: [NEEDS VERIFICATION: confirm plan tiers with Specifications Edit and area authoring.]
- Time to complete: [NEEDS VERIFICATION: time the full workflow, including the area saves, in production.]

## Steps

Set the property first, then name the levels and add the spaces from the top down.

1. Record the property: [Add or find the saved hotel location](add-a-location.md).
2. Give the job a specification: [Create the project](../01-getting-started/create-your-first-project.md), selecting the hotel in **Location**. If the job exists, [review its location](review-project-settings.md).
3. Open the space list: in the project's section menu, select **Project settings**, then **Areas**.
4. Define the levels: if no hierarchy has been set up, choose **Set up hierarchy**. Set the **Level name** fields to match your drawings, such as Floor and Room, and select **Save hierarchy**.
5. Name the first floor: in **Add area**, select Floor in **Hierarchy level**, enter Ground floor in **Name**, and select **Save**. If the form isn't open, select **Add your first Area**, or open **Add** → **Add Areas**.
6. Put a space under that floor: open **Add** → **Add Areas**, choose Room under **Hierarchy level**, select Ground floor in **Parent area**, enter Lobby in **Name**, and select **Save**. Repeat for the other spaces.

### Naming recommendations

Use the same floor and room names your team sees on the drawings. Add parent floors first, and agree on the hierarchy before the team starts adding rooms.

## Expected result

Check that the job points to the hotel and the saved **Areas** tree shows Lobby beneath Ground floor. Adding areas gives the team named spaces; it does not create specification items or assign quantities.

## Troubleshooting

If **Add Areas** is unavailable, check whether the hierarchy is set up and whether you can edit the project. If the list shows **Areas could not be loaded**, select **Retry**. [NEEDS VERIFICATION: confirm the empty, read-only, and load error states in production.]

## FAQ

Use a location for the hotel property and areas for the spaces where the FF&E goes.

### Should I create a location for every floor?

No. Use one location for the hotel property and create floors and rooms as areas inside the project.

### What do I do if Add Areas is unavailable on a new project?

If no hierarchy has been saved, start with **Set up hierarchy**. If the area controls are read-only, ask a workspace Owner or Admin to check your edit access. [NEEDS VERIFICATION: confirm both states in production.]

### Does adding a room also add the furniture for it?

No. An area names a space. Add specification items and assign their quantities separately.

## Related articles

Once the spaces are ready, [give the team access to the job](give-a-project-team-access-to-the-sites-it-works-on.md) and [assign item quantities by area](../03-build-specifications/assign-item-quantities-by-area.md) after the spec items are in the project.

- Overview: [Project setup: what it is and when to use it](project-setup-what-it-is-and-when-to-use-it.md).
- Stage index: [Set up a project](README.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Select an existing property in the new project and open Project settings | [Project creation Evidence Log](../01-getting-started/create-your-first-project.md#evidence-log) and [project settings Evidence Log](review-project-settings.md#evidence-log). The 2026-12-28 walkthrough saved a blank project with an existing location and opened its settings. |
| The Areas tab opens the area list; an unconfigured list offers hierarchy setup before area creation | Deployed [ProjectSettingsAreasTab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/[id]/settings/_components/ProjectSettingsAreasTab.tsx) and [ProjectAreaList](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-list/ui/ProjectAreaList.tsx#L516-L544). |
| The hierarchy form saves level names; the area form uses levels, parents, and names | Deployed [hierarchy form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-areas/ui/modals/ManageAreaHierarchyModal.tsx), [add area form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-areas/ui/modals/AddAreaModal.tsx), and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json#L245-L310). |
| Hierarchy and area writes require Specifications access and a writable project | Deployed [ProjectAreasController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-areas/project-areas.controller.ts#L185-L211) and [ProjectAreasService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-areas/project-areas.service.ts#L1390-L1465). Item quantities are a separate workflow in the [quantity matrix Evidence Log](../03-build-specifications/assign-item-quantities-by-area.md#evidence-log). |

Last verified in prod: not independently exercised for this draft.

Human-edited sections: None.

Independent review: the Areas toolbar opens **Add Areas** from **Add** and disables it until the hierarchy exists. The empty state can open the hierarchy form first; saving it can open the area form.

Gap classification: NEW in this repo.
