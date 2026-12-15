---
id: specifications-add-an-item-to-a-project
slug: add-an-item-to-a-project
title: Add a new item to a project specification
meta_description: Start a new specification item from the Add menu in your SpeCurate project.
module: Specifications & Catalog
stage: 03-build-specifications
order: 30
plans: ["[NEEDS VERIFICATION: availability by plan tier was not assessed]"]
roles: ["[NEEDS VERIFICATION: project and workspace access requirements have not been exercised in production]"]
status: In Review
last_verified: null
related: [specifications-create-a-collection, specifications-edit-a-project-item]
prev: specifications-create-a-collection
next: specifications-edit-a-project-item
tags: [specifications, project items, create]
faq:
  - q: Where do I start a new project item?
    a: Open Specifications and select Add, then Add new item.
  - q: Is this the same as selecting an existing product?
    a: No. To pick an existing product, use Add from catalog instead.
  - q: Where do I look for the new item?
    a: Look in the Specifications sheet for the same project.
---

# Add a new item to a project specification

## Summary

Use **Add new item** in the project's **Specifications** sheet to start a new item for that project.

## Before you start

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

Open the project you want to specify. You need access to edit its specifications.

## Steps

1. Open **Specifications** in the project.
2. Open **Add**, then select **Add new item**.
3. Enter the item name and choose its category or product type in the item sheet. Select **Create item**.

## Expected result

Look for the new item in the project's specification list.

## Troubleshooting

If you cannot complete the draft, check the fields the item sheet marks as required.

## FAQ

**Where do I start a new project item?**\
Open Specifications and select Add, then Add new item.

**Is this the same as selecting an existing product?**\
No. To pick an existing product, use Add from catalog instead.

**Where do I look for the new item?**\
Look in the Specifications sheet for the same project.

## Related articles

- [Create a draft collection](create-a-collection.md)
- [Edit a project specification item](edit-a-project-item.md)

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- NEW. Deployed [project route](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/specifications/page.tsx), [Add menu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx), [item sheet adapter](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/useNewProjectItemSidePanelAdapter.tsx), [item sheet labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json), and [project item creation controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-create.controller.ts).
- [NEEDS VERIFICATION: Confirm the project entry and rendered Add menu, the actual blank-item form and required category/type, save a new sample item, and take screenshots of the menu, form, and resulting row.]

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
