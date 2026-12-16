---
id: specifications-edit-a-project-item
slug: edit-a-project-item
title: Edit a project specification item
meta_description: Update a description or reference link on an existing SpeCurate specification item without adding another row to your FF&E spec.
module: Specifications & Catalog
stage: 03-build-specifications
order: 40
plans: ["[NEEDS VERIFICATION: availability by plan tier was not assessed]"]
roles: [Workspace members with Specifications Edit on a writable project]
status: In Review
last_verified: null
related: [specifications-project-specifications-overview, specifications-reuse-a-finish-in-a-new-room, specifications-assign-item-quantities-by-area, specifications-add-an-item-to-a-project]
prev: specifications-add-an-item-to-a-project
next: specifications-assign-item-quantities-by-area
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

Keep your FF&E specification current without adding a duplicate row. Edit the existing item's **Description** in **Specs** and leave the field to save it.

### Why edit the existing item?

If the team switches a hotel lobby console from polished to satin, update the description on the existing console so the spec shows the agreed finish. If only the number needed changes, [assign quantities by area](assign-item-quantities-by-area.md) instead.

## Before you start

You need an existing item and **Specifications** Edit on a writable project.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: which plan tiers include Specifications edit access.]

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

## Steps

1. Find the existing item's row in **Specifications**.
2. Open the item's side sheet: select the item card in that row.
3. Find its specification details: select **Specs**.
4. Record the revised requirement: edit **Description**.
5. Save the edit: move out of **Description**. There is no separate save step for this field.

## Expected result

Reopen the same item to check that **Description** shows the revised requirement. Teammates who can view the project item can see the updated description on the existing item.

### Tips and variations

- Rewrite the relevant sentence instead of appending a contradictory note. The next reader should be able to tell which requirement applies.
- For a revised reference, edit **Link** where shown and leave the field to save. Check that it opens the intended product or technical document.

## Troubleshooting

- If **Description** doesn't keep the edit, check the message next to the field, then correct the value and leave the field again.
- If **Description** is missing or read-only, check that you're in **Specs** for the right item and have edit access. The fields shown can depend on the item's classification.

## FAQ

### Do I need to add a new item to change a description?

No. Open the existing item and edit its **Specs**.

### Where do I open the item I want to edit?

Find its line in the project's Specifications sheet.

### How do I check that the change was kept?

Reopen the item and check the updated field.

### Do I need to select Save after editing Description?

No. For an editable **Description**, leave the field to commit the change. SpeCurate saves it automatically.

### Why do two items show different fields in Specs?

The fields shown depend in part on the item's classification.

## Related articles

- [Project Specifications overview](project-specifications-what-they-are-and-when-to-use-them.md) and [Reuse a finish in a new room specification](reuse-a-finish-in-a-new-room-specification.md) explain when to edit a selection in place.
- [Assign item quantities by area](assign-item-quantities-by-area.md) to check how many you need in each space.
- [Add a new item to a project specification](add-an-item-to-a-project.md) if the selection needs its own row.
- [Add a Catalog item to a project specification](add-a-catalog-item-to-a-project.md)

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

- NEW. Deployed [Specifications sheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsSheet.tsx), [item sheet autosave](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/useItemSheetAutosave.ts), [item sheet labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json), and [project item update controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/items/project-items.controller.ts).
- [NEEDS VERIFICATION: Confirm the row-to-sheet gesture, choose an editable project-local field, validate save behavior and persistence, and capture the row, edit, and reopened item.]
- Expanded editing guidance: the deployed [item card](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/grid/ProjectItemCardCell.tsx#L52-L77) connects to the [row-opening handler](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsSheet.tsx#L3175-L3178); the [item card test](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/ui/ag-grid/__tests__/ItemCardCell.test.tsx#L53-L64) covers activation. The item-sheet autosave and update controller linked above support checking the edited field rather than creating a second item. The finish change is an example of description text, not a separate Finish field.
- Existing-item saves: the deployed [Specs card](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/item-side-panel/ui/sections/SpecificationsCard.tsx#L201-L217) commits changed Description and Link fields on blur. The [existing-item adapter](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/api/useProjectItemSidePanelAdapterData.ts#L1127-L1144) passes effective columns and commit callbacks; the [edit handler](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/model/useProjectItemEditHandlers.ts#L53-L90) writes just the edited field. This documents the existing item's save path, not the new-item creation flow.

| Claim | Source |
| --- | --- |
| Project access and Specifications edit are needed for this task; other authorized viewers can read the project item | Deployed [edit gate](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/model/useCanEditProjectItem.ts#L15-L26), [field-write gate](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/shared/item-write-access.service.ts#L29-L46), and [project item read route](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/items/project-items.controller.ts#L273-L304). |
| A changed Description commits when you leave the field; errors display beside the visible field | Deployed [Specs field and commit callback](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/item-side-panel/ui/sections/SpecificationsCard.tsx#L640-L655) and [existing-item edit handler](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/model/useProjectItemEditHandlers.ts#L53-L71). |

Last verified in production (UTC): Not yet verified.

Self-check: traced the existing-item card, Specs labels, on-blur commit and update route in deployed code. The satin finish example is fictional description text.

[NEEDS VERIFICATION: check plan tiers, production access for an editor and viewer, and the exact error text shown for a rejected edit.]


Human-edited sections: None.
