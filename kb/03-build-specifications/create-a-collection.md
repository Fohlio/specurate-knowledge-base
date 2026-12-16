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
related: [specifications-find-products-and-materials-in-catalog, specifications-add-an-item-to-a-project]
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

Give a reusable FF&E standard a name without releasing it. Create a collection in **Catalog** to start an unreleased draft.

### Why start a draft collection?

Start a draft when you're defining lighting choices for guestrooms across several hotel renovations, but the standard isn't ready to release. If you're specifying a custom fixture for only one project, [add a project item](add-an-item-to-a-project.md) instead.

## Before you start

You need **Collections** edit access in the workspace where you want to create the draft.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: which plan tiers include Collections edit access.]

## Steps

1. Open the workspace's product library: select **Catalog**.
2. Find reusable standards: select **Collections**.
3. Start the draft: select **New collection**.

   ![The Collections tab with the New collection button](../../assets/specifications/catalog-collections.png)

4. Identify the standard: enter a **Name**, such as “Guestroom lighting.”

   ![The New collection form with an example name](../../assets/specifications/collection-form.png)

5. Save the draft: select **Create collection**.

   ![A newly created collection marked Draft and Not released](../../assets/specifications/collection-draft.png)

## Expected result

SpeCurate opens the new collection. Check its name and look for **Draft** and **Not released**. Creating the draft does not make it a released standard.

### Tips and variations

- Name the standard for what it covers, not just the hotel where the idea started.
- Leave **Brand** and **Region** blank if the scope is undecided. Use **Brand** for the hotel brand, not a fixture manufacturer. Use **Region** to choose one or more markets the standard covers.
- Use **Description** to make boundaries clear. For example: “Guestroom bedside and desk fixtures; excludes corridor lighting.”

## Troubleshooting

- If you see **This field is required** under **Name**, enter a name and select **Create collection** again.
- If you don't see **New collection**, check that you're in **Catalog** → **Collections** in the intended workspace and that you have edit access.

## FAQ

### Where do I create a collection?

In **Catalog**, open **Collections** and select **New collection**.

### Do I need to select a brand or region to create a collection?

No. **Brand** and **Region** are optional when you create the draft.

### Does creating a collection release it?

No. A new collection opens as **Draft** and shows **Not released**.

### Can I select more than one region?

Yes. You can select multiple available regions or leave **Region** blank.

### What should I put in Description?

Use the optional **Description** to explain what the standard covers.

## Related articles

- [Find products and materials in Catalog](find-products-and-materials-in-catalog.md) to look up fixtures for a current project.
- [Add a new item to a project specification](add-an-item-to-a-project.md) if you're specifying a new, project-specific fixture.

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

- NEW. Created KB Sample Lighting in [Catalog → Collections](https://app.specurate.com/catalog?tab=collections) on production using only its name. The form and resulting unreleased draft are shown above. No collection was released.
- Create access and drawer: deployed [CatalogCollectionsSurface](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogCollectionsSurface.tsx), [CollectionMetadataDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionMetadataDrawer.tsx), and [English Collections labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/collections.json). Backend: [deployed Collections module](https://github.com/Fohlio/fohlio-spechub-backend/tree/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/catalog/collections).
- [NEEDS VERIFICATION: Collections availability by plan tier was not tested; the production check covered only the KB test account.]
- [NEEDS VERIFICATION: Selecting a brand/region, adding items, release, and applying collections to a project were not exercised and are outside this draft.]
- Expanded draft guidance: the existing production capture shows a collection created with only a name and labeled Draft and Not released. The deployed Catalog Collections surface and metadata drawer linked above support the edit-access and required-name guidance. Guestroom lighting is an example of how to name a draft, not a release or sharing claim.
- Metadata guidance: the deployed [metadata drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionMetadataDrawer.tsx#L834-L858) wires Brand suggestions and the region selector; the [region picker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionRegionPicker.tsx#L213-L243) supports optional, independently selected regions. The [Description field](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionMetadataDrawer.tsx#L960-L978) is optional. Suggested metadata uses are recommendations, not claims about how release or application works.

| Claim | Source |
| --- | --- |
| Collections edit access is required to start a draft | Deployed [create action](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogCollectionsSurface.tsx#L423-L428) and [Collections create endpoint](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/catalog/collections/collections.controller.ts#L246-L263). |
| Missing Name displays “This field is required” | Deployed [field-error mapping](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionMetadataDrawer.tsx#L366-L375), [Name field](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionMetadataDrawer.tsx#L733-L752), and [English validation copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/collections.json#L121-L129). Code-traced only. |

Last verified in production (UTC): 2026-12-15, by Devin — draft creation.

Self-check: used the existing production walkthrough and three captures for the draft path; cross-checked the create gate, fields, and required-name message in deployed code. No new production session or lifecycle testing.

[NEEDS VERIFICATION: exercise the required-name message and the create-action restriction with authorized production test accounts.]

[NEEDS VERIFICATION: link the Stage 3 parent overview, “Collections: what they are and when to use them,” after consolidation. The only Stage 3 use-case guide in the article map covers reusing a finish in a project, not creating a collection.]

Human-edited sections: None.
