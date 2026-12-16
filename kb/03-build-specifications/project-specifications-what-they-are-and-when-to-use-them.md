---
id: specifications-project-specifications-overview
slug: project-specifications-what-they-are-and-when-to-use-them
title: "Project Specifications: what they are and when to use them"
meta_description: Build an FF&E specification for one project, revise its selections, and record how many items go in each area.
module: Specifications & Catalog
stage: 03-build-specifications
order: 1
plans: ["[NEEDS VERIFICATION: plan tiers that include Specifications]"]
roles: [Workspace members with Specifications and project access]
status: In Review
last_verified: null
related: [specifications-catalog-overview, specifications-reuse-a-finish-in-a-new-room, specifications-add-a-catalog-item-to-a-project, specifications-add-an-item-to-a-project, specifications-edit-a-project-item, specifications-assign-item-quantities-by-area]
prev: project-setup-review-project-settings
next: specifications-catalog-overview
tags: [Designers, specifications, feature-overview]
faq:
  - q: Do I need a Catalog item to start specifying?
    a: No. Start a new item in the project if the selection isn't in Catalog.
  - q: Should I add another line when a spec detail changes?
    a: No. If it's still the same selection for the same job, edit the existing project item.
  - q: Where do I enter the number of items for a room?
    a: Enter the quantity for the item and room in the Quantity matrix, not in the project total.
---

# Project Specifications: what they are and when to use them

## Summary

Give your project team one place to see what you've specified for a job and where it goes. Project Specifications is the working FF&E sheet where you add selections, revise their details, and record quantities by area.

### What Project Specifications are

The **Specifications** sheet lists the selections for one project. A project item is a line on that sheet, such as a custom headboard or a fabric you plan to use in the guest rooms.

### Why use Project Specifications

- Start with an existing product or material when it suits the job, or create a new item for a custom selection.
- Revise the details on the existing line when the choice changes, rather than tracking the new detail on a second line.
- Record quantities against project areas so you can check where an item goes and how many the job calls for.

### When to use Project Specifications

Use the project's **Specifications** sheet when you're recording selections or quantities for a particular job. If you're still looking for an existing product or material to reuse, [look in Catalog](catalog-what-it-is-and-when-to-use-it.md) first.

[NEEDS VERIFICATION: walk a populated project in production and confirm that a Catalog selection appears on the sheet, a new item and an item revision persist, and the area quantities roll up to the project total.]

## Before you start

Open the project you intend to specify. If you want to assign counts to named rooms or floors, [set up those project areas](../02-set-up-a-project/set-up-the-spaces-for-a-hotel-renovation.md) first.

- Article type: Feature overview
- Persona: Designers
- Roles: You need access to the project and to **Specifications**. Adding items, editing specification details, and changing area quantities require Specifications Edit and a writable project. [NEEDS VERIFICATION: confirm effective role and license variants in production.]
- Plans: [NEEDS VERIFICATION: confirm which plan tiers include Specifications.]

## Steps

Start with what you need to record for the job. For a fictional hotel renovation, these are four ways to build out the FF&E sheet:

- Reuse a bedside lamp you already picked for another job: [Add a Catalog item to a project specification](add-a-catalog-item-to-a-project.md).
- Specify a custom headboard that isn't in the library: [Add a new item to a project specification](add-an-item-to-a-project.md).
- Update the headboard description after the finish decision changes: [Edit a project specification item](edit-a-project-item.md).
- Count how many lamps go in each guest-room area: [Assign item quantities by area](assign-item-quantities-by-area.md).

## Expected result

The project's **Specifications** sheet shows the items you've recorded for this job. For items you've counted by area, check the **Quantity matrix** against your room schedule before you move on to review.

## Troubleshooting

If you can't add or edit a line, first check that you opened the intended project, then ask your workspace admin to confirm your project and Specifications access. If the project itself won't open, see [Open an unavailable project](../07-troubleshoot/open-an-unavailable-project.md).

## FAQ

Work in the project sheet when the information is specific to this job.

### Do I need a Catalog item to start specifying?

No. Start a new item in the project if the selection isn't in Catalog.

### Should I add another line when a spec detail changes?

No. If it's still the same selection for the same job, edit the existing project item.

### Where do I enter the number of items for a room?

Enter the quantity for the item and room in the Quantity matrix, not in the project total.

## Related articles

Follow [Reuse a finish in a new room specification](reuse-a-finish-in-a-new-room-specification.md) to go from an existing selection to a room count. Once your selections are ready for feedback, [discuss specification items](../04-review-and-share/discuss-specification-items.md).

- Stage index: [Build specifications](README.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Specifications** is a project sheet; new items and existing Catalog selections enter through separate actions | Deployed frontend [project route](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/specifications/page.tsx), [project labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json), and [Add menu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx). See the [blank-item](add-an-item-to-a-project.md#evidence-log) and [Catalog-add](add-a-catalog-item-to-a-project.md#evidence-log) Evidence Logs for the form and picker. |
| Project item details can be revised in place | The [edit-item Evidence Log](edit-a-project-item.md#evidence-log) traces the row entry, item sheet autosave, and deployed update controller. A changed headboard finish is an example of revising its description, not a claim about a named field. |
| A project item can have area quantities and a project total | The [quantity Evidence Log](assign-item-quantities-by-area.md#evidence-log) traces the deployed matrix, area and total labels, editor, and controller. |
| Non-pricing item changes use Specifications Edit and require a writable project | Deployed backend [creation controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-create.controller.ts), [non-pricing edit checks](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/shared/item-write-access.service.ts), [quantity controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-areas/allocations/project-area-allocations.controller.ts), and [project write guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/guards/project-write.guard.ts). Plan and member variants were not exercised. |

Last verified in prod: not independently exercised for this draft.

Human-edited sections: None.

Gap classification: NEW in this repo.
