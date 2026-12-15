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
  - q: Why do the visible fields change after I choose a category?
    a: The item sheet loads the fields for the classification you selected.
  - q: Do I need to finish the description before I create the item?
    a: No. You can create the item with the required details and update its description later.
---

# Add a new item to a project specification

## Summary

Use **Add new item** in **Specifications** when you need to specify something new for a project, such as a custom reception desk. If the item already exists in your workspace's Catalog, [add it from Catalog](add-a-catalog-item-to-a-project.md) instead of entering it again.

## Before you start

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

Open the project you want to specify. You need access to edit its specifications.

### What to have ready

In the item sheet, the name identifies the item on the project. **Category** and **Product type** classify it. When you choose a classification, the sheet loads the fields that apply to it, so the details you see can change. If **Description** and **Link** are shown, use the description for written requirements and the link for a relevant reference, such as a manufacturer's product page.

### When to use this

- Create a new item for a custom piece, such as a reception desk that will be made for this hotel.
- Start an item when you know what the project needs but are still working out the details, such as a guestroom mirror whose dimensions aren't final.
- If the exact selection is already in **Catalog**, [add it from Catalog](add-a-catalog-item-to-a-project.md). If it's already on this project's sheet, [edit the existing item](edit-a-project-item.md).

## Steps

1. Open **Specifications** in the project.
2. Open **Add**, then select **Add new item**.
3. Enter the item name in the item sheet.
4. Choose the item's category or product type.
5. Select **Create item**.

## Expected result

Look for the new item by name in the same project's **Specifications** sheet. From there, you can [update the item's details](edit-a-project-item.md) or [assign quantities by area](assign-item-quantities-by-area.md).

### Example: Specify a custom reception desk

For a hotel renovation, add “Lobby reception desk – custom” as a new item and choose the category or product type that fits the desk. Check that the row appears in the project's sheet before you move on to detailing the finish. Use enough detail in the name to distinguish it from desks elsewhere in the project; leave the full design requirements for the specification itself.

### Tips

- Search the project's sheet before creating an item to avoid creating a second row for the same selection.
- Pick the classification before filling out optional details so you can see which fields apply.
- Give similar items names that highlight their differences, such as “Reception desk – main lobby” and “Reception desk – spa.”
- Keep details that are still under discussion out of the final requirement wording. Record what the team has agreed to, then return to the item as decisions change.

### What's next

[Open the new item to fill out or revise its Specs](edit-a-project-item.md). When you know where it goes, [assign its quantities by area](assign-item-quantities-by-area.md).

## Troubleshooting

- If you see **Name is required**, enter the item's name. If you see **Category is required**, choose a category before trying again.
- If you don't see **Add** or can't select **Add new item**, check that you're in the right project and have access to edit its specifications.

## FAQ

**Where do I start a new project item?**\
Open Specifications and select Add, then Add new item.

**Is this the same as selecting an existing product?**\
No. To pick an existing product, use Add from catalog instead.

**Where do I look for the new item?**\
Look in the Specifications sheet for the same project.

**Why do the visible fields change after I choose a category?**\
The item sheet loads the fields for the classification you selected.

**Do I need to finish the description before I create the item?**\
No. You can create the item with the required details and update its description later.

## Related articles

- [Create a draft collection](create-a-collection.md)
- [Edit a project specification item](edit-a-project-item.md)

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- NEW. Deployed [project route](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/specifications/page.tsx), [Add menu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx), [item sheet adapter](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/useNewProjectItemSidePanelAdapter.tsx), [item sheet labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json), and [project item creation controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-create.controller.ts).
- [NEEDS VERIFICATION: Confirm the project entry and rendered Add menu, the actual blank-item form and required category/type, save a new sample item, and take screenshots of the menu, form, and resulting row.]
- Expanded workflow: the deployed Add menu linked above uses the [English label for Add new item](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/collections.json#L23-L29) and gates the action on availability. The existing item-sheet and creation evidence supports the creation steps, and [item draft validation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/api/useItemMagicFillDraft.ts#L434-L444) uses the existing project-item labels for missing name and category. The reception desk is an illustrative project item.
- Field guidance: the deployed [new-item Specs adapter](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/useNewProjectItemSidePanelAdapter.tsx#L557-L605) resolves classification-specific fields and controls Description and Link visibility. [English field labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json#L459-L466) identify the controls; draft validation linked above requires name and classification rather than completed description text.

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
