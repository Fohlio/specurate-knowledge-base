---
id: specifications-find-products-and-materials-in-catalog
slug: find-products-and-materials-in-catalog
title: Find products and materials in Catalog
meta_description: Open the product or material catalog in SpeCurate and use the search box for the type of item you need.
module: Specifications & Catalog
stage: 03-build-specifications
order: 10
plans: ["[NEEDS VERIFICATION: Catalog availability across all plan tiers was not assessed]"]
roles: ["[NEEDS VERIFICATION: Catalog access across workspace roles was not assessed]"]
status: In Review
last_verified: '2026-12-15'
related: [specifications-create-a-collection]
prev: project-setup-review-project-settings
next: specifications-create-a-collection
tags: [catalog, products, materials, search]
faq:
  - q: Where do I look for products?
    a: Open Catalog and select Products.
  - q: Where do I look for materials?
    a: Select Materials in Catalog and use its search box.
  - q: What does No products yet mean?
    a: The product catalog is empty. Switch to Materials if you are looking for a material instead.
---

# Find products and materials in Catalog

## Summary

Search **Catalog** to see what your workspace already has before specifying a new item. Use **Products** for a product such as a bedside lamp and **Materials** for a material such as upholstery fabric.

## Before you start

Sign in to the workspace whose catalog you want to browse.

### Choose where to look

**Products** and **Materials** are separate lists, with a search box on each tab. Start with the tab that matches what you need rather than treating one search as a check of the whole catalog.

## Steps

### Find a product

1. Open **Catalog** in the sidebar.
2. Select **Product catalog**.
3. In **Products**, enter your search in **Search products...**.

   ![The Products tab and its Search products box](../../assets/specifications/catalog-products.png)

### Find a material

1. In **Catalog**, select **Materials**.
2. Enter your search in **Search materials...**.

   ![The Materials tab and its Search materials box](../../assets/specifications/catalog-materials.png)

## Expected result

Review the list on the selected tab. If you find a suitable item, browsing is only the first step: go to the project's **Specifications** sheet to [add it from Catalog](add-a-catalog-item-to-a-project.md).

### Example: Source a banquette and its upholstery

For a hotel breakfast room, look for the banquette in **Products**, then look for the upholstery fabric in **Materials**. Start with a short term such as “banquette” or “fabric” when you don't know exactly how your team named the entry.

## Troubleshooting

- If you see **No products yet** or **No materials yet**, check that you're in the intended workspace and on the right tab.
- If you searched but haven't found what you need, try a shorter term or clear the search and browse the selected tab before deciding to create a new item.

## FAQ

**Where do I look for products?**\
Open **Catalog** and select **Products**.

**Where do I look for materials?**\
Select **Materials** in **Catalog** and use its search box.

**What does No products yet mean?**\
The product catalog is empty. Switch to **Materials** if you are looking for a material instead.

## Related articles

- [Create a draft collection](create-a-collection.md)

## Video

Video needed

<!-- INTERNAL -->

## Evidence Log

- NEW. Opened [Catalog](https://app.specurate.com/catalog) in production and switched between Products and Materials. The screenshots show the search controls and the exact empty states in the KB test workspace.
- Sidebar labels and tab/search behavior: deployed [navigation configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts), [CatalogPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPage.tsx), [CatalogPageHeader](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPageHeader.tsx), and [English Catalog labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/catalog.json). Backend: [deployed catalog module](https://github.com/Fohlio/fohlio-spechub-backend/tree/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/catalog).
- [NEEDS VERIFICATION: Search against a populated product or material catalog was not exercised; both lists were empty in the test workspace.]
- [NEEDS VERIFICATION: Catalog availability by plan and role was not tested; the production check covered only the KB test account.]
- Expanded search guidance: the existing production screenshots show the separate tab controls and search placeholders. Deployed [tab and search wiring](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPage.tsx#L2595-L2618) sends the active tab's search from its own input; the linked Catalog-add article documents the separate project workflow. The banquette and fabric are illustrative, not verified Catalog results.

Last verified in production (UTC): 2026-12-15, by Devin — Catalog navigation, search controls, and product/material empty states.\
Human-edited sections: None.
