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
  - q: Do I need to select Save after editing Description?
    a: No. For an editable Description, leave the field to commit the change. SpeCurate saves it automatically.
  - q: Why do two items show different fields in Specs?
    a: The fields shown depend in part on the item's classification.
---

# Edit a project specification item

## Summary

Edit an existing item in **Specifications** when a project decision changes. Update the same row instead of adding a second item just to change a detail such as its description.

## Before you start

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

Open a project with an existing specification item. You need access to edit it.

### Where to make the change

The **Specifications** sheet lists the project items. Select the item card to open the side sheet, where **Specs** shows the item's classification and details. The fields available can vary by classification. Where shown, **Description** holds written requirements and **Link** holds a reference URL.

You don't need to save the entire sheet after editing an existing item. For an editable **Description** or **Link**, move out of the field to commit the change. SpeCurate saves the change automatically. Reopen the item to check that the new value was kept.

### When to use this

- Update the description after the design team approves a different finish or clarifies a requirement.
- Correct a name or replace a reference link on an existing item without creating a new row.
- If the product is staying the same but the number needed in a room changes, [assign quantities by area](assign-item-quantities-by-area.md). For a separate piece that needs its own row, [add a new project item](add-an-item-to-a-project.md).

## Steps

1. In **Specifications**, find the item you want to edit and confirm it's the right one.
2. Select the item card in that row to open its side sheet.
3. Open **Specs**.
4. Update the detail you need, such as the description.
5. For a text field such as **Description**, move out of the field to commit the edit.

## Expected result

Open the same item again and check that the field shows the new value. If you changed more than one detail, check each updated field before sharing the specification.

### Example: Record a revised finish

The design team approves a satin finish instead of a polished finish for the hotel lobby console. Find the console's existing row, open **Specs**, and revise the description to reflect the agreed finish. Reopen the console and make sure the description names the satin finish and no longer lists the old requirement.

### Tips

- If several rows have similar names, check the item's description or reference before editing.
- Rewrite the relevant sentence instead of appending a contradictory note. The next reader should be able to tell which requirement applies.
- If you update a **Link**, confirm it points to the exact product or technical document you intend to reference.
- Verify the changed field before the next project review, especially if the change affects another trade.

### What's next

Once the item's details are correct, [check its quantities in each area](assign-item-quantities-by-area.md) before preparing the project for review.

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

**Do I need to select Save after editing Description?**\
No. For an editable **Description**, leave the field to commit the change. SpeCurate saves it automatically.

**Why do two items show different fields in Specs?**\
The fields shown depend in part on the item's classification.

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
- Existing-item saves: the deployed [Specs card](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/item-side-panel/ui/sections/SpecificationsCard.tsx#L201-L217) commits changed Description and Link fields on blur. The [existing-item adapter](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/api/useProjectItemSidePanelAdapterData.ts#L1127-L1144) passes effective columns and commit callbacks; the [edit handler](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/model/useProjectItemEditHandlers.ts#L53-L90) writes just the edited field. This documents the existing item's save path, not the new-item creation flow.

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
