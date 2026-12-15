---
id: specifications-create-a-collection
slug: create-a-collection
title: Create a draft collection
meta_description: Create a draft collection in SpeCurate Catalog to organize reusable brand or regional standards without releasing the collection.
module: Specifications & Catalog
stage: 03-build-specifications
order: 20
plans: ["[NEEDS VERIFICATION: Collections availability across all plan tiers was not assessed]"]
roles: [Workspace members with Collections edit access]
status: In Review
last_verified: '2026-12-15'
related: [specifications-find-products-and-materials-in-catalog]
prev: specifications-find-products-and-materials-in-catalog
next: specifications-add-an-item-to-a-project
tags: [catalog, collections, brand standards, drafts]
faq:
  - q: Where do I create a collection?
    a: In Catalog, open Collections and select New collection.
  - q: Do I need to select a brand or region to create a collection?
    a: No. Brand and Region are optional when you create the draft.
  - q: Does creating a collection release it?
    a: No. A new collection opens as Draft and shows Not released.
---

# Create a draft collection

## Summary

Create a collection in **Catalog** to organize reusable brand or regional standards. Creating it starts a draft without releasing it.

## Before you start

You need edit access to **Collections** in the workspace where you want to create the draft.

## Steps

1. Open **Catalog**, then select **Collections**.
2. Select **New collection**.

   ![The Collections tab with the New collection button](../../assets/specifications/catalog-collections.png)

3. Enter a **Name**. **Brand** and **Region** are optional.

   ![The New collection form with an example name](../../assets/specifications/collection-form.png)

4. Select **Create collection**.

   ![A newly created collection marked Draft and Not released](../../assets/specifications/collection-draft.png)

## Expected result

SpeCurate opens the new collection. Its name appears beside **Draft** and **Not released**.

## Troubleshooting

If you opened the form but have not entered a **Name**, add one before creating the collection. The form marks it as required.

## FAQ

**Where do I create a collection?**\
In **Catalog**, open **Collections** and select **New collection**.

**Do I need to select a brand or region to create a collection?**\
No. **Brand** and **Region** are optional when you create the draft.

**Does creating a collection release it?**\
No. A new collection opens as **Draft** and shows **Not released**.

## Related articles

- [Find products and materials in Catalog](find-products-and-materials-in-catalog.md)
- [Add a new item to a project specification](add-an-item-to-a-project.md)

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- NEW. Created KB Sample Lighting in [Catalog → Collections](https://app.specurate.com/catalog?tab=collections) on production using only its name. The form and resulting unreleased draft are shown above. No collection was released.
- Create access and drawer: deployed [CatalogCollectionsSurface](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogCollectionsSurface.tsx), [CollectionMetadataDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionMetadataDrawer.tsx), and [English Collections labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/collections.json). Backend: [deployed Collections module](https://github.com/Fohlio/fohlio-spechub-backend/tree/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/catalog/collections).
- [NEEDS VERIFICATION: Collections availability by plan tier was not tested; the production check covered only the KB test account.]
- [NEEDS VERIFICATION: Selecting a brand/region, adding items, release, and applying collections to a project were not exercised and are outside this draft.]

Last verified in production (UTC): 2026-12-15, by Devin — draft creation.\
Human-edited sections: None.
