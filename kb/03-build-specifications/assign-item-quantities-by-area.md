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
---

# Assign item quantities by area

## Summary

Use **Quantity matrix** to enter the quantity of an item in a project area.

## Before you start

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

The project needs at least one specification item and an area to assign its quantity to.

## Steps

1. Open **Quantity matrix** from the project's **Specifications** sheet.
2. Find the cell where the project item and area meet. Select an editable quantity cell, not a total.
3. Enter the quantity and press Enter.

## Expected result

The area shows the entered quantity. Check **Project total** for the item's total across areas.

## Troubleshooting

If you see **No areas yet**, add a project area before assigning quantities. If you see **Enter 0 or more.**, enter a nonnegative number.

## FAQ

**Do I enter the quantity in Project total?**\
No. Enter it in the editable cell for the item and area.

**What do I need before I can allocate quantities?**\
A project item and a project area.

**What if the matrix says No items yet?**\
Add an item to the project in Standard view.

## Related articles

- [Add a Catalog item to a project specification](add-a-catalog-item-to-a-project.md)

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- NEW. Deployed [SpecificationsQuantityMatrix](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsQuantityMatrix.tsx), [quantity cell editor](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-quantity-cell-editor.tsx), [matrix labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json), and [project area allocations controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-areas/allocations/project-area-allocations.controller.ts).
- [NEEDS VERIFICATION: Confirm the matrix entry control, eligible project area and cell, commit a sample quantity, reload to prove persistence, and capture matrix entry, edit, and updated project total.]

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
