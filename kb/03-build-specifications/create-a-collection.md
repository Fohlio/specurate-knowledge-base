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

Create a draft collection in **Catalog** when you're preparing a standard you expect to reuse, such as a set of guestroom finishes for a hotel brand. Creating the collection gives you a named place to start without releasing it.

## Before you start

You need edit access to **Collections** in the workspace where you want to create the draft.

### Draft vs. released

A collection groups a standard you intend to reuse across projects. **Draft** and **Not released** are the labels to look for when you've created the collection but haven't released it. If you're only specifying a one-off item for a single project, [add it to that project's specification](add-an-item-to-a-project.md) instead.

## Steps

1. Open **Catalog**, then select **Collections**.
2. Select **New collection**.

   ![The Collections tab with the New collection button](../../assets/specifications/catalog-collections.png)

3. Enter a **Name**. **Brand** and **Region** are optional.

   ![The New collection form with an example name](../../assets/specifications/collection-form.png)

4. Select **Create collection**.

   ![A newly created collection marked Draft and Not released](../../assets/specifications/collection-draft.png)

## Expected result

SpeCurate opens the new collection. Check that the name is correct and that **Draft** and **Not released** appear beside it. That tells you you've created the draft, not released a standard.

### Example: Start a guestroom lighting standard

Your hotel design team wants to settle on lighting choices it can reuse in future renovations. Create a draft named “Guestroom lighting” so teammates can tell what it's for. If the standard isn't specific to a brand or region yet, leave **Brand** and **Region** blank. A name that describes the scope will be easier to recognize later than a name like “New collection.”

## Troubleshooting

- If you can't create the draft, check **Name** first. It's required; **Brand** and **Region** aren't.
- If you don't see **New collection**, check that you're in **Catalog** → **Collections** in the intended workspace and that you have edit access.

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
- Expanded draft guidance: the existing production capture shows a collection created with only a name and labeled Draft and Not released. The deployed Catalog Collections surface and metadata drawer linked above support the edit-access and required-name guidance. Guestroom lighting is an example of how to name a draft, not a release or sharing claim.

Last verified in production (UTC): 2026-12-15, by Devin — draft creation.\
Human-edited sections: None.
