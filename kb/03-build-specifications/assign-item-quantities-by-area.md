---
id: specifications-assign-item-quantities-by-area
slug: assign-item-quantities-by-area
title: Assign item quantities by area
meta_description: Use the SpeCurate Quantity matrix to enter how many of a specified item belong in a project area.
module: Specifications & Catalog
stage: 03-build-specifications
order: 60
plans: ["[NEEDS VERIFICATION: availability by plan tier was not assessed]"]
roles: ["[NEEDS VERIFICATION: project and workspace access requirements have not been exercised in production]"]
status: In Review
last_verified: null
related: [specifications-add-a-catalog-item-to-a-project]
prev: specifications-add-a-catalog-item-to-a-project
next: review-discuss-specification-items
tags: [specifications, quantity matrix, allocations, areas]
faq:
  - q: Do I enter the quantity in Project total?
    a: No. Enter it in the editable cell for the item and area.
  - q: What do I need before I can allocate quantities?
    a: A project item and a project area.
  - q: What if the matrix says No items yet?
    a: Add an item to the project in Standard view.
  - q: What is the difference between Throughout and Total?
    a: Throughout is for the area itself. Total includes the area and the areas inside it.
  - q: Why is my area total larger than the quantity I entered?
    a: A repeated area or parent area can multiply the entered quantity.
---

# Assign item quantities by area

## Summary

Use **Quantity matrix** to record how many of an item you need in each project area. This helps you check both where an item goes and how many the project needs in total.

## Before you start

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

The project needs at least one specification item and an area to assign its quantity to.

### Entered quantities vs. totals

Enter the count where the item and area meet. For a repeated area, an entry is not necessarily the same as its contribution to the project: the area multiplier and any parent-area multipliers can increase it.

| What you see | How to read it |
| --- | --- |
| Editable quantity | The number you enter for the item in that area. |
| **Throughout** | A quantity for the parent area itself, not for the areas inside it. Area multipliers still apply. |
| **Total** | The calculated quantity for that area and the areas inside it. |
| **Project total** | The calculated quantity for the item across the project. Use it as a check, not as an input. |

### When to use this

- Enter different counts for the same lounge chair in the lobby and reading room.
- Check that a count for repeated guestrooms contributes the right number of lamps to the project.
- If the item itself needs a revised finish or description, [edit its Specs](edit-a-project-item.md) instead. If it doesn't exist in the project yet, [add it first](add-an-item-to-a-project.md).

## Steps

1. Open **Quantity matrix** from the project's **Specifications** sheet.
2. Find the cell where the project item and area meet.
3. Select the editable quantity cell, not a total cell.
4. Enter the quantity.
5. Press Enter to commit the edit.

## Expected result

Check the value in the area you edited, then check **Project total** for that item. Review both if you're using the quantities to prepare for a project review.

### Example: Count lounge chairs in two areas

Your hotel project needs four lounge chairs in the lobby and two in the reading room. Enter 4 for the lobby and 2 for the reading room on the same chair's row. If there are no other quantities for that chair and neither area is multiplied, **Project total** is 6. If the total differs from your count, check for quantities elsewhere in the project and for multipliers on the areas or the areas that contain them.

For a repeated area, the math is different: if there are eight identical guestrooms with two lamps in each and no other multiplier or quantity for that lamp, enter 2 for the area with multiplier 8. It contributes 16 lamps to the project.

### Tips

- Keep the room schedule nearby so you can check which areas repeat and how many times.
- For repeated areas, check whether your source count is per room or for all rooms before entering it. Don't multiply it twice.
- Use **Throughout** only for quantities that belong to the parent area itself. Record the quantities for rooms inside it separately.
- If **Project total** is unexpected, inspect the area breakdown before overwriting an entry. Compare the entered counts with the calculated totals.

### What's next

Once the totals agree with your room schedule, move on to [Review and share](../04-review-and-share/) to prepare the specification for review.

## Troubleshooting

- If the project has no areas, add a project area before assigning quantities.
- If you see **No items yet**, switch to **Standard view** and [add a project item](add-an-item-to-a-project.md) first.
- If you see **Enter 0 or more.**, enter a nonnegative number.
- If you can't edit a cell, check that you've selected an item-and-area cell rather than a total.

## FAQ

**Do I enter the quantity in Project total?**\
No. Enter it in the editable cell for the item and area.

**What do I need before I can allocate quantities?**\
A project item and a project area.

**What if the matrix says No items yet?**\
Add an item to the project in Standard view.

**What is the difference between Throughout and Total?**\
**Throughout** is for the area itself. **Total** includes the area and the areas inside it.

**Why is my area total larger than the quantity I entered?**\
A repeated area or parent area can multiply the entered quantity.

## Related articles

- [Add a Catalog item to a project specification](add-a-catalog-item-to-a-project.md)

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- NEW. Deployed [SpecificationsQuantityMatrix](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsQuantityMatrix.tsx), [quantity cell editor](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-quantity-cell-editor.tsx), [matrix labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json), and [project area allocations controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-areas/allocations/project-area-allocations.controller.ts).
- [NEEDS VERIFICATION: Confirm the matrix entry control, eligible project area and cell, commit a sample quantity, reload to prove persistence, and capture matrix entry, edit, and updated project total.]
- Expanded matrix guidance: the deployed [quantity and multiplier labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json#L55-L76) distinguish entered quantities, area multipliers and project totals. The [quantity breakdown](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-tooltip-model.ts#L147-L162) includes parent-area multipliers, and the [matrix empty state](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/ProjectAreaAllocationMatrix.tsx#L1397-L1414) offers Standard view when no items exist. The existing quantity editor evidence supports Enter and invalid-quantity recovery. The chair example assumes no other allocations and no multiplier effect.
- Total and repeat guidance: the deployed [Throughout and area Total labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json#L51-L59) distinguish direct and nested counts. The [cell breakdown](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-tooltip-model.ts#L210-L234) shows entered quantity, multiplier factors, and the contribution; the [project breakdown](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-tooltip-model.ts#L338-L360) shows contributions to the project total. The eight-room example assumes identical room quantities.

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
