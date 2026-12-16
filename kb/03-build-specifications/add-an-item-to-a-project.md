---
id: specifications-add-an-item-to-a-project
slug: add-an-item-to-a-project
title: Add a new item to a project specification
meta_description: Create a specification item for a custom piece or another selection that isn't in your workspace's Catalog.
module: Specifications & Catalog
stage: 03-build-specifications
order: 30
plans: ["[NEEDS VERIFICATION: availability by plan tier was not assessed]"]
roles: [Workspace members with Specifications Edit on a writable project]
status: In Review
last_verified: null
related: [specifications-project-specifications-overview, specifications-reuse-a-finish-in-a-new-room, specifications-edit-a-project-item, specifications-assign-item-quantities-by-area]
prev: specifications-add-a-catalog-item-to-a-project
next: specifications-edit-a-project-item
tags: [specifications, project items, create, designers]
faq:
  - q: Where do I start a new project item?
    a: Open Specifications and select Add, then Add new item.
  - q: Is this the same as selecting an existing product?
    a: No. To pick an existing product, use Add from catalog instead.
  - q: Where do I look for the new item?
    a: Look in the Specifications sheet for the same project.
  - q: Why do the visible fields change after I choose a category?
    a: The item sheet loads the fields for the classification you selected.
  - q: Do I need to finish the description before I create the item?
    a: No. You can create the item with the required details and update its description later.
---

# Add a new item to a project specification

## Summary

Create an item from scratch when you need to specify something that isn't in your workspace's Catalog. Save it to the project's **Specifications** sheet so you can return to its details and quantities.

### Why/when

Start a new item for a custom piece, such as a reception desk made for a hotel lobby. If the selection already exists in Catalog, [add it from there](add-a-catalog-item-to-a-project.md) instead.

## Before you start

Open the project you want to specify. Have an item name and a category in mind.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: which plan tiers include Specifications edit access.]
- Role: You need **Specifications** Edit on a writable project. [NEEDS VERIFICATION: production role and access combinations.]

[NEEDS VERIFICATION: The steps are traced to deployed code. A production save and screenshots are pending.]

## Steps

1. Open the project sheet: select **Specifications**.
2. Find the item actions: open **Add**.
3. Start a blank item: select **Add new item**.
4. Identify the item: enter a **Product name**, such as “Lobby reception desk – custom.”
5. Classify the item: choose its **Category** or select a **Product type** that sets the category. The classification determines which fields are shown.
6. Save the item: select **Create item**.

## Expected result

The new item appears in the same project's **Specifications** sheet.

### Tips

- Use a name that distinguishes the item from similar selections elsewhere in the project.
- If **Description** or **Link** is shown, use the description for written requirements and the link for a reference, such as a manufacturer's page.

## Troubleshooting

- If you see **Name is required**, enter a **Product name**.
- If you see **Category is required**, choose a **Category** before trying again.
- If **Add** is missing, check that you're in the intended project and have permission to edit its specifications.

## FAQ

### Where do I start a new project item?

Open **Specifications** and select **Add**, then **Add new item**.

### Is this the same as selecting an existing product?

No. To pick an existing product, use **Add from catalog** instead.

### Where do I look for the new item?

Look in the **Specifications** sheet for the same project.

### Why do the visible fields change after I choose a category?

The item sheet loads the fields for the classification you selected.

### Do I need to finish the description before I create the item?

No. You can create the item with the required details and update its description later.

## Related articles

- Feature overview: [Project Specifications: what they are and when to use them](project-specifications-what-they-are-and-when-to-use-them.md).
- Use-case guide: [Reuse a finish in a new room specification](reuse-a-finish-in-a-new-room-specification.md) if you're deciding whether to reuse an existing selection.
- [Edit the item](edit-a-project-item.md) to fill in details, or to revise an item already on the sheet.
- [Assign quantities by area](assign-item-quantities-by-area.md) once you know where the item goes.

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- NEW. Deployed [project route](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/specifications/page.tsx), [Add menu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx), [item sheet adapter](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/useNewProjectItemSidePanelAdapter.tsx), [item sheet labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json), and [project item creation controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-create.controller.ts).
- [NEEDS VERIFICATION: Confirm the project entry and rendered Add menu, the actual blank-item form and required category/type, save a new sample item, and take screenshots of the menu, form, and resulting row.]
- Expanded workflow: the deployed Add menu linked above uses the [English label for Add new item](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/collections.json#L23-L29) and gates the action on availability. The existing item-sheet and creation evidence supports the creation steps, and [item draft validation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/api/useItemMagicFillDraft.ts#L434-L444) uses the existing project-item labels for missing name and category. The reception desk is an illustrative project item.
- Field guidance: the deployed [new-item Specs adapter](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/useNewProjectItemSidePanelAdapter.tsx#L557-L605) resolves classification-specific fields and controls Description and Link visibility. [English field labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json#L459-L466) identify the controls; draft validation linked above requires name and classification rather than completed description text.

- Rewrite capability check: the deployed [project toolbar](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsSheet.tsx#L5836-L5849) hides add actions on read-only sheets. The deployed creation controller above requires Specifications access. The [blank-item button](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/useNewProjectItemSidePanelAdapter.tsx#L755-L764) invokes the draft save; the [field copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json#L458-L466) supplies Product name, Category, and Product type.

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
