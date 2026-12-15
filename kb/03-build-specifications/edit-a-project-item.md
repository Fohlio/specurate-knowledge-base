---
id: specifications-edit-a-project-item
slug: edit-a-project-item
title: Edit a project specification item
meta_description: Open a line in the SpeCurate Specifications sheet and update the item's project details.
module: Specifications & Catalog
stage: 03-build-specifications
order: 40
plans: ["[NEEDS VERIFICATION: availability by plan tier was not assessed]"]
roles: ["[NEEDS VERIFICATION: project and workspace access requirements have not been exercised in production]"]
status: In Review
last_verified: null
related: [specifications-add-an-item-to-a-project, specifications-add-a-catalog-item-to-a-project]
prev: specifications-add-an-item-to-a-project
next: specifications-add-a-catalog-item-to-a-project
tags: [specifications, project items, edit]
faq:
  - q: Do I need to add a new item to change a description?
    a: No. Open the existing item and edit its Specs.
  - q: Where do I open the item I want to edit?
    a: Find its line in the project's Specifications sheet.
  - q: How do I check that the change was kept?
    a: Reopen the item and check the updated field.
---

# Edit a project specification item

## Summary

Edit an existing item in **Specifications** when a project decision changes. Update the same row instead of adding a second item just to change a detail such as its description.

## Before you start

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

Open a project with an existing specification item. You need access to edit it.

### Where to make the change

The **Specifications** sheet is the list of items for the project. An item's side sheet shows its details. Use **Specs** for a detail such as the description; to change how many are needed in an area, use [**Quantity matrix**](assign-item-quantities-by-area.md) instead.

## Steps

1. In **Specifications**, find the item you want to edit and confirm it's the right one.
2. Select the item card in that row to open its side sheet.
3. Open **Specs**.
4. Update the detail you need, such as the description.

## Expected result

Open the same item again and check that the field shows the new value. If you changed more than one detail, check each updated field before sharing the specification.

### Example: Record a revised finish

The design team approves a satin finish instead of a polished finish for the hotel lobby console. Find the console's existing row, open **Specs**, and revise the description to reflect the agreed finish. Reopen the console and make sure the description names the satin finish and no longer lists the old requirement.

## Troubleshooting

- If the field doesn't show your change, look for an error beside it before retrying.
- If the detail you expect to edit isn't available, check that you're in **Specs** for the right project item and have access to edit it.

## FAQ

**Do I need to add a new item to change a description?**\
No. Open the existing item and edit its Specs.

**Where do I open the item I want to edit?**\
Find its line in the project's Specifications sheet.

**How do I check that the change was kept?**\
Reopen the item and check the updated field.

## Related articles

- [Add a new item to a project specification](add-an-item-to-a-project.md)
- [Add a Catalog item to a project specification](add-a-catalog-item-to-a-project.md)

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- NEW. Deployed [Specifications sheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsSheet.tsx), [item sheet autosave](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/useItemSheetAutosave.ts), [item sheet labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json), and [project item update controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/items/project-items.controller.ts).
- [NEEDS VERIFICATION: Confirm the row-to-sheet gesture, choose an editable project-local field, validate save behavior and persistence, and capture the row, edit, and reopened item.]
- Expanded editing guidance: the deployed [item card](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/grid/ProjectItemCardCell.tsx#L52-L77) connects to the [row-opening handler](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsSheet.tsx#L3175-L3178); the [item card test](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/ui/ag-grid/__tests__/ItemCardCell.test.tsx#L53-L64) covers activation. The item-sheet autosave and update controller linked above support checking the edited field rather than creating a second item. The finish change is an example of description text, not a separate Finish field.

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
