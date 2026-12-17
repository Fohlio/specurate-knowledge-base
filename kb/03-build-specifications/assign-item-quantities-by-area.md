---
id: specifications-assign-item-quantities-by-area
slug: assign-item-quantities-by-area
title: Assign item quantities by area
meta_description: Record FF&E quantities by room in the SpeCurate Quantity matrix and check how those counts add up across the project.
module: Specifications & Catalog
stage: 03-build-specifications
order: 60
plans: ["[NEEDS VERIFICATION: availability by plan tier was not assessed]"]
roles: [Workspace members with Specifications Edit on a writable project]
status: In Review
last_verified: null
related: [specifications-project-specifications-overview, specifications-reuse-a-finish-in-a-new-room, review-and-sharing-options-overview, review-discuss-specification-items]
prev: specifications-edit-a-project-item
next: review-and-sharing-options-overview
tags: [specifications, quantity matrix, allocations, areas]
faq:
  - q: Do I enter the quantity in Project total?
    a: No. Enter it in the editable cell for the item and area.
  - q: What do I need before I can allocate quantities?
    a: Edit access to Specifications, a project item, and a project area.
  - q: What if the matrix says No items yet?
    a: Add an item to the project in Standard view.
  - q: What is the difference between Throughout and Total?
    a: Throughout is for the area itself. Total includes the area and the areas inside it.
  - q: Why is my area total larger than the quantity I entered?
    a: A repeated area or parent area can multiply the entered quantity.
---

# Assign item quantities by area

## Summary

Turn your room schedule into quantities for the FF&E spec. Enter each area's count in **Quantity matrix**, then check **Project total** to see how many of the item the project needs.

### Why assign quantities by area?

Use the same item for different counts in different rooms, such as four lounge chairs in a hotel lobby and two in its reading room. If the count stays the same but the finish changes, [edit the item's specification](edit-a-project-item.md) instead.

## Before you start

You need **Specifications** Edit on a writable project, an existing [project item](add-an-item-to-a-project.md), and a project area for the count.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: which plan tiers include Specifications edit access.]

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

## Steps

1. Open the area grid: select **Quantity matrix** in the **Specifications** header.
2. Choose where the item goes: select the editable cell where the item and area meet, not a total cell.
3. Record the count: enter the quantity for that area.
4. Save the count: press Enter.
5. Allocate the item elsewhere as needed: repeat for each other area that needs the item.

## Expected result

The area cell shows the saved count, and **Project total** shows the calculated quantity for the item. Teammates with project **Specifications** access can check both in **Quantity matrix**.

For the lounge chair, **Project total** is 6 if those are the only counts, no quantity is unassigned, and no multiplier changes either count.

### Tips and variations

- For eight identical guestrooms with two lamps each, enter 2 in the area with multiplier 8. It contributes 16 lamps if no parent multiplier applies. Don't enter 16 and multiply twice.
- Use **Throughout** for the parent area itself, not for the rooms inside it. **Total** includes both the parent and the areas inside it.
- If the total doesn't match your room schedule, check **Unassigned**, other areas, and multipliers on those areas or their parents before changing a count.

## Troubleshooting

- If the project has no areas, add a project area before assigning quantities.
- If you see **No items yet**, switch to **Standard view** and [add a project item](add-an-item-to-a-project.md) first.
- If you see **Enter 0 or more.**, enter a nonnegative number.
- If you can't edit a cell, check that you've selected an item-and-area cell rather than a total.

## FAQ

### Do I enter the quantity in Project total?

No. Enter it in the editable cell for the item and area.

### What do I need before I can allocate quantities?

Edit access to **Specifications**, a project item, and a project area.

### What if the matrix says No items yet?

Add an item to the project in **Standard view**.

### What is the difference between Throughout and Total?

**Throughout** is for the area itself. **Total** includes the area and the areas inside it.

### Why is my area total larger than the quantity I entered?

A repeated area or parent area can multiply the entered quantity.

## Related articles

- [Project Specifications overview](project-specifications-what-they-are-and-when-to-use-them.md) and [Reuse a finish in a new room specification](reuse-a-finish-in-a-new-room-specification.md) show how adding selections and assigning quantities fit together.
- [Choose a review or sharing option](../04-review-and-share/review-and-sharing-options-what-they-are-and-when-to-use-them.md) once your schedule is ready, or [discuss an item in Specifications](../04-review-and-share/discuss-specification-items.md) if a count needs a teammate's input.
- [Add a Catalog item to a project specification](add-a-catalog-item-to-a-project.md)

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

- Independent capability check: the [project total breakdown](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-tooltip-model.ts#L338-L360) includes any unassigned quantity. The [allocation service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-areas/allocations/project-area-allocations.service.ts#L344-L367) checks the saved project area structure before writing.

- NEW. Deployed [SpecificationsQuantityMatrix](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsQuantityMatrix.tsx), [quantity cell editor](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-quantity-cell-editor.tsx), [matrix labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json), and [project area allocations controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-areas/allocations/project-area-allocations.controller.ts).
- [NEEDS VERIFICATION: Confirm the matrix entry control, eligible project area and cell, commit a sample quantity, reload to prove persistence, and capture matrix entry, edit, and updated project total.]
- Expanded matrix guidance: the deployed [quantity and multiplier labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json#L55-L76) distinguish entered quantities, area multipliers and project totals. The [quantity breakdown](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-tooltip-model.ts#L147-L162) includes parent-area multipliers, and the [matrix empty state](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/ProjectAreaAllocationMatrix.tsx#L1397-L1414) offers Standard view when no items exist. The existing quantity editor evidence supports Enter and invalid-quantity recovery. The chair example assumes no other allocations and no multiplier effect.
- Total and repeat guidance: the deployed [Throughout and area Total labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json#L51-L59) distinguish direct and nested counts. The [cell breakdown](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-tooltip-model.ts#L210-L234) shows entered quantity, multiplier factors, and the contribution; the [project breakdown](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-tooltip-model.ts#L338-L360) shows contributions to the project total. The eight-room example assumes identical room quantities.

| Claim | Source |
| --- | --- |
| Quantity matrix opens from the Specifications header | Deployed [Specifications header wiring](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsSheet.tsx#L5661-L5684) and [tab label](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/StatusTabs.tsx#L54-L68). |
| Specifications access gates reading and writing; read-only users cannot edit the cells | Deployed [allocation endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-areas/allocations/project-area-allocations.controller.ts#L46-L91) and [matrix edit lock](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/ProjectAreaAllocationMatrix.tsx#L1018-L1028). |

Last verified in production (UTC): Not yet verified.

Self-check: traced the matrix entry point, editable cells, validation, and allocation calculations in deployed code. Both quantity examples are fictional.

[NEEDS VERIFICATION: check plan tiers and confirm production access with an editor and a viewer.]


Human-edited sections: None.
