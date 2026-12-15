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
  - q: Can I select more than one region?
    a: Yes. You can select multiple available regions or leave Region blank.
  - q: What should I put in Description?
    a: Use the optional Description to explain what the standard covers.
---

# Create a draft collection

## Summary

Create a draft collection in **Catalog** when you're preparing a standard you expect to reuse, such as a set of guestroom finishes for a hotel brand. Creating the collection gives you a named place to start without releasing it.

## Before you start

You need edit access to **Collections** in the workspace where you want to create the draft.

### Draft vs. released

A collection groups a standard you intend to reuse across projects. **Draft** and **Not released** tell you that the collection exists but hasn't been released. They don't tell you whether the draft has everything it needs for review.

| Field | What to put there |
| --- | --- |
| **Name** | A title that identifies the standard, such as “Guestroom lighting.” This is required. |
| **Brand** | The hotel brand the standard is for, if it has one. The field offers suggestions as you type. |
| **Region** | The markets or geographic regions the team intends the standard to cover. You can select more than one available region or leave it blank. |
| **Description** | Optional context, such as which room types or lighting fixtures the standard is meant to cover. |

### When to use this

- Start a collection when the same guestroom lighting or finishes are meant to carry across multiple hotel renovations.
- Use a draft when you know the standard's purpose but haven't finalized what's in it.
- If you're only specifying a custom fixture for one hotel, [add a new project item](add-an-item-to-a-project.md) instead.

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

### Tips

- Name the standard for what it covers, not just the hotel where the idea started.
- Use **Brand** for the brand the standard serves, not the manufacturer of one of its products.
- Select regions only when your team has agreed on the scope. Don't guess to fill an optional field.
- Use **Description** to make boundaries clear. For example: “Guestroom bedside and desk fixtures; excludes corridor lighting.”

### What's next

If you also need to specify lighting for a current renovation, [look up the products in Catalog](find-products-and-materials-in-catalog.md) and [add the selections to that project](add-a-catalog-item-to-a-project.md). Creating the draft is a separate task from adding project items.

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

**Can I select more than one region?**\
Yes. You can select multiple available regions or leave **Region** blank.

**What should I put in Description?**\
Use the optional **Description** to explain what the standard covers.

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
- Metadata guidance: the deployed [metadata drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionMetadataDrawer.tsx#L834-L858) wires Brand suggestions and the region selector; the [region picker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionRegionPicker.tsx#L213-L243) supports optional, independently selected regions. The [Description field](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionMetadataDrawer.tsx#L960-L978) is optional. Suggested metadata uses are recommendations, not claims about how release or application works.

Last verified in production (UTC): 2026-12-15, by Devin — draft creation.\
Human-edited sections: None.
