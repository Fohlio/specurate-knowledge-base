---
id: specifications-add-a-catalog-item-to-a-project
slug: add-a-catalog-item-to-a-project
title: Add a Catalog item to a project specification
meta_description: Pick an existing Catalog item and add it to the Specifications sheet for your SpeCurate project.
module: Specifications & Catalog
stage: 03-build-specifications
order: 50
plans: ["[NEEDS VERIFICATION: availability by plan tier was not assessed]"]
roles: ["[NEEDS VERIFICATION: project and workspace access requirements have not been exercised in production]"]
status: In Review
last_verified: null
related: [specifications-edit-a-project-item, specifications-assign-item-quantities-by-area]
prev: specifications-edit-a-project-item
next: specifications-assign-item-quantities-by-area
tags: [specifications, catalog, products, project items]
faq:
  - q: Where do I pick an existing Catalog item?
    a: Open Add in the Specifications sheet and select Add from catalog.
  - q: What does the confirmation button say for one item?
    a: It says Add 1 item.
  - q: Where do I look after adding it?
    a: Look in the same project's Specifications sheet.
  - q: Can I add more than one item at a time?
    a: Yes. Select the items you need and check that the Add button shows the expected count.
  - q: Does previewing a Catalog item add it to the project?
    a: No. Previewing only opens the details. Select the item and confirm to add it.
---

# Add a Catalog item to a project specification

## Summary

Use **Add from catalog** when the item you want is already in your workspace's Catalog. This brings the existing selection into the project's **Specifications** sheet instead of starting with a blank item.

## Before you start

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

Open the project you want to specify. The workspace needs an existing Catalog item that the picker can offer.

### Catalog item vs. project item

Use **Catalog** to find an existing selection and **Specifications** to build the list for this project. Finding an item in **Catalog** doesn't add it to a project; you choose it in the project's picker.

The picker separates **Products** from **Materials**. You can narrow the list by name or category. Opening a row previews its details; selecting it is what makes it count toward the **Add** button. Select and confirm only the items you intend to bring into the project.

### When to use this

- Bring a lamp or chair from a previous project into a new hotel specification without starting with a blank item.
- Bring in several known selections for a space, such as the desk chair and bedside lamp for a guestroom.
- If you're still comparing options, [browse Catalog](find-products-and-materials-in-catalog.md) first. If the item doesn't exist there, [create a new project item](add-an-item-to-a-project.md).

## Steps

1. In **Specifications**, open **Add**.
2. Select **Add from catalog**.
3. Use **Products** or **Materials** in the picker to find the item.
4. Select the item you want to use.
5. Check the selection count. Select **Add 1 item** for one item or the **Add** button showing your selected count for several.

## Expected result

Look for the item in the same project's **Specifications** sheet. If you need to record where it goes, [assign its quantities by area](assign-item-quantities-by-area.md).

### Example: Reuse a guestroom lamp

Your team used a particular bedside lamp on an earlier hotel project, and it's already in **Catalog**. From the new project's **Specifications** sheet, open the picker and look for the lamp in **Products**. If you see similar options, compare their names with the selection your team agreed on before you add one. Then check for the lamp on the new project's sheet.

### Tips

- Check the project name first, especially if you have several hotels open in different tabs.
- Preview a similarly named item before selecting it. Match the details against the product your team agreed on, not just the first result.
- Check the number on the confirmation button against your list of intended selections.
- Return to the **Specifications** sheet and check what was added before opening the picker again.

### What's next

Check the added item in [**Specs**](edit-a-project-item.md), then [enter its quantities by area](assign-item-quantities-by-area.md). For the bedside lamp, use the guestroom schedule to decide how many are needed in each area.

## Troubleshooting

- If you don't see the item you're looking for, check whether you're browsing **Products** or **Materials**. If you're not sure how it was named, [look it up in Catalog](find-products-and-materials-in-catalog.md).
- If the picker says **All catalog items are already in this project**, check the current sheet before trying to add the item again.
- If there isn't an existing item to reuse, [add a new project item](add-an-item-to-a-project.md) instead.

## FAQ

**Where do I pick an existing Catalog item?**\
Open Add in the Specifications sheet and select Add from catalog.

**What does the confirmation button say for one item?**\
It says Add 1 item.

**Where do I look after adding it?**\
Look in the same project's Specifications sheet.

**Can I add more than one item at a time?**\
Yes. Select the items you need and check that the **Add** button shows the expected count.

**Does previewing a Catalog item add it to the project?**\
No. Previewing only opens the details. Select the item and confirm to add it.

## Related articles

- [Edit a project specification item](edit-a-project-item.md)
- [Assign item quantities by area](assign-item-quantities-by-area.md)

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- NEW. Deployed [Add menu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx), [Catalog picker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/AddFromCatalogPicker.tsx), and [picker labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json).
- [NEEDS VERIFICATION: Verify with an eligible Catalog item and the shared project; capture the menu, picker selection, confirmation, and resulting sheet row. The KB workspace Catalog was empty and the test product could not be created without a taxonomy category.]
- Expanded picker workflow: the deployed [picker scope and confirmation wiring](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/AddFromCatalogPicker.tsx#L214-L261) supports Products and Materials and passes the selection count to the English confirmation label. The example assumes the lamp is already in Catalog and doesn't assert that edits sync between Catalog and the project.
- Picker details: deployed [name and category filters](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/useCatalogPickerFilters.tsx#L39-L68) narrow the item list. The picker [opens a preview on row click and computes the confirmation label from the selected items](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/catalog-picker/ui/CatalogPickerSheet.tsx#L850-L882). The separate [confirmation handler](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/catalog-picker/ui/CatalogPickerSheet.tsx#L723-L736) submits the selection.

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
