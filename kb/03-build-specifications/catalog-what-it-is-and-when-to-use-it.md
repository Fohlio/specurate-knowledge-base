---
id: specifications-catalog-overview
slug: catalog-what-it-is-and-when-to-use-it
title: "Catalog: what it is and when to use it"
meta_description: Find existing FF&E products and materials in your workspace Catalog, and decide when to bring a selection into a project specification.
module: Specifications & Catalog
stage: 03-build-specifications
order: 2
plans: ["[NEEDS VERIFICATION: plan tiers that include Catalog]"]
roles: [Workspace members with Catalog View or Edit]
status: In Review
last_verified: null
related: [specifications-project-specifications-overview, specifications-reuse-a-finish-in-a-new-room, specifications-find-products-and-materials-in-catalog, specifications-add-a-catalog-item-to-a-project, specifications-collections-overview]
prev: specifications-project-specifications-overview
next: specifications-collections-overview
tags: [Designers, catalog, feature-overview]
faq:
  - q: Where should I look for a chair or an upholstery fabric?
    a: Look in Products for a chair and Materials for an upholstery fabric.
  - q: Does finding an item in Catalog add it to my project?
    a: No. Browse in Catalog, then separately select and add the item from the project's Specifications sheet.
  - q: What if the product I need isn't in Catalog?
    a: If you need it for the job, start a new item in the project's Specifications sheet.
---

# Catalog: what it is and when to use it

## Summary

Find an existing product or finish before writing a new specification item from scratch. Catalog is your workspace's library of products and materials you can look up and, when a selection fits, add to a project specification.

### What Catalog is

**Catalog** has separate **Products** and **Materials** views. Think of it as the studio's sample library: look for a lounge chair under **Products** and an upholstery fabric under **Materials**.

![Catalog open to Products with the Search products box](../../assets/specifications/catalog-products.png)

### Why use Catalog

- Check what the workspace already has before you start a new spec line.
- Search in the product or material list that fits the selection you're making.
- Start a project item from an eligible library selection rather than entering it from scratch.

### When to use Catalog

Use **Catalog** to look up an individual product or material you might reuse. To record a selection or its quantities for a specific job, use that project's [Specifications sheet](project-specifications-what-they-are-and-when-to-use-them.md). If you're preparing a group of choices as a reusable standard, see [Collections](collections-what-they-are-and-when-to-use-them.md).

[NEEDS VERIFICATION: search a populated production Catalog for a product and a material, then add an eligible selection to a project and confirm the resulting specification line.]

## Before you start

Choose the workspace you want to search. If you intend to reuse an item, also make sure you can edit the specification for the destination project.

- Article type: Feature overview
- Persona: Designers
- Roles: Browsing requires **Catalog** View or Edit. Adding an item to a job also requires **Specifications** Edit and a writable project. [NEEDS VERIFICATION: confirm effective role and license variants in production.]
- Plans: [NEEDS VERIFICATION: confirm which plan tiers include Catalog.]

## Steps

Start by deciding whether you're looking up a product or a material, or already know what you want to reuse.

- Check for a lounge chair your studio has used before: [Find products and materials in Catalog](find-products-and-materials-in-catalog.md).
- Bring a known bedside lamp into a hotel job: [Add a Catalog item to a project specification](add-a-catalog-item-to-a-project.md).
- Use an existing upholstery finish in a new room: [Reuse a finish in a new room specification](reuse-a-finish-in-a-new-room-specification.md).

## Expected result

Browsing **Catalog** helps you decide whether you already have a selection to start from. When you want to use it on a job, add it separately in **Specifications** and check that it appears on the project sheet.

## Troubleshooting

If you don't see an item, check the active workspace and whether you're looking in **Products** or **Materials**. If the item isn't in the workspace and you need to specify it for this job, [add a new project item](add-an-item-to-a-project.md).

## FAQ

Finding a selection in the library and specifying it for a project are separate tasks.

### Where should I look for a chair or an upholstery fabric?

Look in Products for a chair and Materials for an upholstery fabric.

### Does finding an item in Catalog add it to my project?

No. Browse in Catalog, then separately select and add the item from the project's Specifications sheet.

### What if the product I need isn't in Catalog?

If you need it for the job, start a new item in the project's Specifications sheet.

## Related articles

Once you've found the right selection, [add it to the project specification](add-a-catalog-item-to-a-project.md) and [assign its quantities by area](assign-item-quantities-by-area.md).

- Stage index: [Build specifications](README.md).
- Use-case guide: [Reuse a finish in a new room specification](reuse-a-finish-in-a-new-room-specification.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Catalog has separate product and material lists and search controls | The [Catalog search Evidence Log](find-products-and-materials-in-catalog.md#evidence-log) records previously observed production tabs and empty states and traces deployed [navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts), [search wiring](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPage.tsx#L2595-L2618), and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/catalog.json). The Products screenshot is reused unchanged. |
| Adding to a project is a separate selection and confirmation workflow | The deployed [project picker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/AddFromCatalogPicker.tsx#L214-L261) passes chosen products or materials to the add operation. See the [Catalog-add Evidence Log](add-a-catalog-item-to-a-project.md#evidence-log). The proposed [Catalog reuse value prop](../value-props.md) is not approved messaging; this draft describes only the traced workflow and makes no sync claim. |
| Collections are the alternative for a reusable group | The [draft-collection Evidence Log](create-a-collection.md#evidence-log) records production draft creation. It does not verify release or applying a collection to a project. |
| Catalog browsing and project edits use separate feature access | Deployed backend [Catalog reads](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/catalog/families/catalog-families.controller.ts#L96-L136), [licensed feature guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/guards/licensed-feature.guard.ts), and [project write guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/guards/project-write.guard.ts). Plan and member variants were not exercised. |

Last verified in prod: not independently exercised for this draft. Reused production evidence from 2026-12-15 (UTC), by Devin, covers Catalog navigation and empty states only.

Human-edited sections: None.

Gap classification: NEW in this repo.
