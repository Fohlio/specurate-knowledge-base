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
---

# Add a Catalog item to a project specification

## Summary

Use **Add from catalog** to add an existing Catalog item to the project's specification.

## Before you start

[NEEDS VERIFICATION: These steps are drawn from deployed code. The production walkthrough and screenshots are pending.]

Open the project you want to specify. The workspace needs an existing Catalog item that the picker can offer.

## Steps

1. In **Specifications**, open **Add** and select **Add from catalog**.
2. Find and select the Catalog item to add.
3. For one selected item, select **Add 1 item**.

## Expected result

Look for the item in the project's **Specifications** sheet.

## Troubleshooting

If the picker says **All catalog items are already in this project**, check the current sheet before trying to add the item again.

## FAQ

**Where do I pick an existing Catalog item?**\
Open Add in the Specifications sheet and select Add from catalog.

**What does the confirmation button say for one item?**\
It says Add 1 item.

**Where do I look after adding it?**\
Look in the same project's Specifications sheet.

## Related articles

- [Edit a project specification item](edit-a-project-item.md)
- [Assign item quantities by area](assign-item-quantities-by-area.md)

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- NEW. Deployed [Add menu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx), [Catalog picker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/AddFromCatalogPicker.tsx), and [picker labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json).
- [NEEDS VERIFICATION: Verify with an eligible Catalog item and the shared project; capture the menu, picker selection, confirmation, and resulting sheet row. The KB workspace Catalog was empty and the test product could not be created without a taxonomy category.]

Last verified in production (UTC): Not yet verified.\
Human-edited sections: None.
