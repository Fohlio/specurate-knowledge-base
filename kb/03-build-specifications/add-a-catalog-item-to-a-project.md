---
id: specifications-add-a-catalog-item-to-a-project
slug: add-a-catalog-item-to-a-project
title: Add a Catalog item to a project specification
meta_description: Reuse an existing product or material by adding it from Catalog to your project's Specifications sheet.
module: Specifications & Catalog
stage: 03-build-specifications
order: 25
plans: ["[NEEDS VERIFICATION: availability by plan tier was not assessed]"]
roles: [Workspace members with Catalog View or Edit and Specifications Edit on a writable project]
status: In Review
last_verified: null
related: [specifications-catalog-overview, specifications-reuse-a-finish-in-a-new-room, specifications-edit-a-project-item, specifications-assign-item-quantities-by-area]
prev: specifications-create-a-collection
next: specifications-add-an-item-to-a-project
tags: [specifications, catalog, products, project items, designers]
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

Reuse a product or material already in your workspace's Catalog instead of entering it from scratch. Choose it with **Add from catalog** to bring the selection into the project's **Specifications** sheet.

### Why/when

Use an existing selection when you know what belongs in the new spec, such as a bedside lamp your team has already listed. If the selection doesn't exist in Catalog, [create a new project item](add-an-item-to-a-project.md) instead.

## Before you start

Open the project you want to specify and check that the item is available in your workspace's Catalog.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: which plan tiers include both Catalog and Specifications edit access.]
- Role: You need **Catalog** View or Edit and **Specifications** Edit on a writable project. [NEEDS VERIFICATION: production role and access combinations.]

[NEEDS VERIFICATION: The steps are traced to deployed code. A production add and screenshots are pending.]

## Steps

1. Open the project sheet: select **Specifications**.
2. Find the item actions: open **Add**.
3. Open the project picker: select **Add from catalog**.
4. Open the right list: select **Products** or **Materials**.
5. Choose what goes on the spec: select the item you want to add. If you need a specific material finish, expand the material row and select that finish.
6. Confirm the selection: select **Add 1 item** for one item, or the button showing the selected count for several items.

## Expected result

Look for the added item in the same project's **Specifications** sheet. Check the rows before adding more items, especially if you selected several at once.

### Tips

- Preview similar items to confirm their details. Opening a preview doesn't select or add an item.
- Compare the count on the confirmation button with the number of items you meant to add.
- Check the project sheet before confirming: adding the same Catalog selection again creates a separate line.

## Troubleshooting

- If the picker offers **Clear filters**, select it before checking whether the item is in **Products** or **Materials**.
- If the item still isn't there, [look it up in Catalog](find-products-and-materials-in-catalog.md) to confirm its name and workspace.

## FAQ

### Where do I pick an existing Catalog item?

Open **Add** in the **Specifications** sheet and select **Add from catalog**.

### What does the confirmation button say for one item?

It says **Add 1 item**.

### Where do I look after adding it?

Look in the same project's **Specifications** sheet.

### Can I add more than one item at a time?

Yes. Select the items you need and check that the **Add** button shows the expected count.

### Does previewing a Catalog item add it to the project?

No. Previewing only opens the details. Select the item and confirm to add it.

## Related articles

- Use-case guide: [Reuse a finish in a new room specification](reuse-a-finish-in-a-new-room-specification.md).
- [Edit a project specification item](edit-a-project-item.md) to check its details.
- [Assign item quantities by area](assign-item-quantities-by-area.md) to record where the item goes.

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- Independent capability check: the [project picker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/AddFromCatalogPicker.tsx#L40-L48) allows separate lines for the same source. The [picker confirmation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/catalog-picker/ui/CatalogPickerSheet.tsx#L675-L710) uses a specifically selected finish or falls back to the base material; the [bulk-add hook](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/model/useAddFromCatalogBulkAdd.ts#L129-L169) submits the selected Catalog item to the [project creation endpoint](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-create.controller.ts#L52-L76).

- NEW. Deployed [Add menu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx), [Catalog picker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/AddFromCatalogPicker.tsx), and [picker labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json).
- [NEEDS VERIFICATION: Verify with an eligible Catalog item and the shared project; capture the menu, picker selection, confirmation, and resulting sheet row. The KB workspace Catalog was empty and the test product could not be created without a taxonomy category.]
- Expanded picker workflow: the deployed [picker scope and confirmation wiring](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/AddFromCatalogPicker.tsx#L214-L261) supports Products and Materials and passes the selection count to the English confirmation label. The example assumes the lamp is already in Catalog and doesn't assert that edits sync between Catalog and the project.
- Picker details: deployed [name and category filters](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/useCatalogPickerFilters.tsx#L39-L68) narrow the item list. The picker [opens a preview on row click and computes the confirmation label from the selected items](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/catalog-picker/ui/CatalogPickerSheet.tsx#L850-L882). The separate [confirmation handler](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/catalog-picker/ui/CatalogPickerSheet.tsx#L723-L736) submits the selection.

- Rewrite capability check: the deployed [project toolbar](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsSheet.tsx#L5836-L5849) hides add actions on a read-only sheet. The [picker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/AddFromCatalogPicker.tsx#L245-L288) uses Catalog scope labels and the shared **Clear filters** copy, not the label for the shared picker's all-excluded variant as the default response to no matches.

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
