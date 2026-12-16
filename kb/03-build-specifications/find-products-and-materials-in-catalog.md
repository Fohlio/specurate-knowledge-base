---
id: specifications-find-products-and-materials-in-catalog
slug: find-products-and-materials-in-catalog
title: Find products and materials in Catalog
meta_description: Find a product or finish your team already has in SpeCurate before writing a new specification.
module: Specifications & Catalog
stage: 03-build-specifications
order: 10
plans: ["[NEEDS VERIFICATION: Catalog availability across all plan tiers was not assessed]"]
roles: [Workspace members with Catalog View or Edit]
status: In Review
last_verified: '2026-12-15'
related: [specifications-catalog-overview, specifications-reuse-a-finish-in-a-new-room, specifications-add-a-catalog-item-to-a-project, specifications-add-an-item-to-a-project]
prev: specifications-reuse-a-finish-in-a-new-room
next: specifications-create-a-collection
tags: [catalog, products, materials, search, designers]
faq:
  - q: Where do I look for products?
    a: Open Catalog and select Products.
  - q: Where do I look for materials?
    a: Select Materials in Catalog and use its search box.
  - q: What does No products yet mean?
    a: The product catalog is empty. Switch to Materials if you are looking for a material instead.
  - q: Is the search box the same as the name filter?
    a: No. The search box searches the selected list. Product name and Material name are separate filters.
  - q: Can I narrow the list by category or product type?
    a: Yes. Use the category or product type filters to narrow the list.
---

# Find products and materials in Catalog

## Summary

Find a product or finish your workspace already has before writing a new spec. Search **Products** for furniture and fixtures, or **Materials** for finishes and fabrics.

### Why/when

Look in **Catalog** when you want to reuse a previous selection, such as a banquette for a hotel breakfast room. If you need to choose its upholstery separately, search **Materials** rather than **Products**.

## Before you start

Sign in to the workspace whose catalog you want to browse.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: which plan tiers include Catalog access.]
- Role: You need **Catalog** View or Edit. [NEEDS VERIFICATION: confirm access and empty states with a View-only member in production.]

## Steps

### Find a product

1. Find the workspace library: open **Catalog** in the sidebar.
2. Open the product list: select **Product catalog** in the sidebar or the **Products** tab in **Catalog**.
3. Look up the product: enter a term in **Search products...**.

   ![The Products tab and its Search products box](../../assets/specifications/catalog-products.png)

### Find a material

1. Open the material list: select **Material catalog** in the sidebar or the **Materials** tab in **Catalog**.
2. Look up the finish: enter a term in **Search materials...**.

   ![The Materials tab and its Search materials box](../../assets/specifications/catalog-materials.png)

## Expected result

The selected tab shows its own search results. Browsing doesn't add anything to a project's **Specifications** sheet.

### Tips

- Try a distinctive word, such as “banquette,” if you're not sure how the entry is named.
- To narrow the list by name, use **Product name** or **Material name**. To browse by classification, use **Category** or **Product type**.

## Troubleshooting

- If the catalog is empty, check the workspace and tab. With edit access, the message is **No products yet** or **No materials yet**. With View-only access, it's **No products in the catalog** or **No materials in the catalog**.
- If the search doesn't find the item, clear the search and filters, then check the other tab before deciding to create a new item.

## FAQ

### Where do I look for products?

Open **Catalog** and select **Products**.

### Where do I look for materials?

Select **Materials** in **Catalog** and use its search box.

### What does No products yet mean?

The product catalog is empty. Switch to **Materials** if you are looking for a material instead.

### Is the search box the same as the name filter?

No. The search box searches the selected list. **Product name** and **Material name** are separate filters.

### Can I narrow the list by category or product type?

Yes. Use the **Category** or **Product type** filters to narrow the list.

## Related articles

- Use-case guide: [Reuse a finish in a new room specification](reuse-a-finish-in-a-new-room-specification.md).
- [Add a Catalog item to a project specification](add-a-catalog-item-to-a-project.md) when you find the right item.
- [Add a new item to a project specification](add-an-item-to-a-project.md) if you don't find an existing match.

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- Independent capability check: the [catalog surface](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPage.tsx#L2184-L2218) renders different empty titles for editors and View-only members. The [catalog query endpoint](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/catalog/families/catalog-families.controller.ts#L96-L136) uses Catalog read access for both list and search.

- NEW. Opened [Catalog](https://app.specurate.com/catalog) in production and switched between Products and Materials. The screenshots show the search controls and the exact empty states in the KB test workspace.
- Sidebar labels and tab/search behavior: deployed [navigation configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts), [CatalogPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPage.tsx), [CatalogPageHeader](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPageHeader.tsx), and [English Catalog labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/catalog.json). Backend: [deployed catalog module](https://github.com/Fohlio/fohlio-spechub-backend/tree/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/catalog).
- [NEEDS VERIFICATION: Search against a populated product or material catalog was not exercised; both lists were empty in the test workspace.]
- [NEEDS VERIFICATION: Catalog availability by plan and role was not tested; the production check covered only the KB test account.]
- Expanded search guidance: the existing production screenshots show the separate tab controls and search placeholders. Deployed [tab and search wiring](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPage.tsx#L2595-L2618) sends the active tab's search from its own input; the linked Catalog-add article documents the separate project workflow. The banquette and fabric are illustrative, not verified Catalog results.
- Search and filters: deployed [tab scope and filter definitions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPage.tsx#L439-L509) distinguish product and material queries, the name filters, classification, and Source from the list search. The [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/catalog.json#L201-L211) supply Product name and Material name. The article doesn't assume which fields the general search matches.

- Rewrite capability check: the deployed [sidebar](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts#L177-L202) gates the Catalog group, and the [Catalog list endpoint](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/catalog/families/catalog-families.controller.ts#L97-L112) requires Catalog access. This confirms the access prerequisite, not named plans or a role matrix.
- [NEEDS VERIFICATION: Take fresh production screenshots of the product and material search steps and results.]

Last verified in production (UTC): 2026-12-15, by Devin — Catalog navigation, search controls, and product/material empty states.\
Human-edited sections: None.
