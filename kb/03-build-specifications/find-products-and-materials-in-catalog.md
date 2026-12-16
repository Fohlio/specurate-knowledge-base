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
prev: project-setup-repeat-hotel-room-prototype
next: specifications-create-a-collection
tags: [catalog, products, materials, search]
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

Search **Catalog** to see what your workspace already has before specifying a new item. Use **Products** for a product such as a bedside lamp and **Materials** for a material such as upholstery fabric.

## Before you start

Sign in to the workspace whose catalog you want to browse.

### Choose where to look

**Products** and **Materials** are separate lists. Think of the banquette you're specifying as the product and its upholstery as the material. A search in **Products** doesn't also look through **Materials**.

The search box at the top searches the selected list. If you know the item's name, you can use the separate **Product name** or **Material name** filter. If you're exploring instead, narrow the list by **Category** or **Product type**. **Source** is another filter to check if you know where the item is sourced.

### When to use this

- Before writing a spec for a banquet chair, check whether your team already has one you can use.
- When you're sourcing upholstery independently of the furniture, look in **Materials** rather than searching for a fabric in **Products**.
- When you already know what you'll use and need it on a project's sheet, [add it from Catalog](add-a-catalog-item-to-a-project.md) instead of stopping at the search result.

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

### Tips

- Start with the most distinctive word in the name. If the full name returns nothing, try a shorter search.
- When browsing a category, start without a search term so you don't accidentally narrow an already short list.
- Clear filters before deciding an item is missing. Then check that you're in the right workspace and on the right tab.
- Note the exact name of an item you plan to use so you can recognize it in the project's Catalog picker.

### What's next

Once you've identified the item, [add it to the project](add-a-catalog-item-to-a-project.md). If the search was for a standard your team plans to reuse across projects, [create a draft collection](create-a-collection.md) to start organizing it.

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

**Is the search box the same as the name filter?**\
No. The search box searches the selected list. **Product name** and **Material name** are separate filters.

**Can I narrow the list by category or product type?**\
Yes. Use the category or product type filters to narrow the list.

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
- Search and filters: deployed [tab scope and filter definitions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPage.tsx#L439-L509) distinguish product and material queries, the name filters, classification, and Source from the list search. The [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/catalog.json#L201-L211) supply Product name and Material name. The article doesn't assume which fields the general search matches.

Last verified in production (UTC): 2026-12-15, by Devin — Catalog navigation, search controls, and product/material empty states.\
Human-edited sections: None.
