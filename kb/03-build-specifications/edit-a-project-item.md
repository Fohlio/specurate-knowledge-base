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

Open an item in the project's **Specifications** sheet to update its details.

## Before you start

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

Open a project with an existing specification item. You need access to edit it.

## Steps

1. In **Specifications**, find the item you want to edit.
2. Open the item's side sheet from its row.
3. In **Specs**, update the details you need, such as the description.

## Expected result

Open the same item again and check that it shows the new value.

## Troubleshooting

If the item does not show the change, check for an error beside the field before making the edit again.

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

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
