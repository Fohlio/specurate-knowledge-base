---
id: specifications-reuse-a-finish-in-a-new-room
slug: reuse-a-finish-in-a-new-room-specification
title: Reuse a finish in a new room specification
meta_description: Find an existing finish in SpeCurate Catalog, add it to a new room's Specifications sheet, and assign its quantities by area.
module: Specifications & Catalog
stage: 03-build-specifications
order: 4
plans: ["[NEEDS VERIFICATION: plan tiers with Catalog and project Specifications Edit]"]
roles: [Workspace members with Catalog View or Edit and Specifications Edit on a writable project]
status: In Review
last_verified: null
related: [specifications-project-specifications-overview, specifications-catalog-overview, specifications-find-products-and-materials-in-catalog, specifications-add-a-catalog-item-to-a-project, specifications-edit-a-project-item, specifications-assign-item-quantities-by-area, specifications-collections-overview, review-discuss-specification-items]
prev: specifications-collections-overview
next: specifications-find-products-and-materials-in-catalog
tags: [catalog, materials, specifications, areas, Use-case guide, Designers]
faq:
  - q: Does finding a finish in Catalog add it to my project automatically?
    a: No. Searching Catalog only helps you confirm the finish exists. To add it to a project, open that project's Specifications sheet and use Add → Add from catalog.
  - q: Should I look for a carpet or upholstery finish under Products or Materials?
    a: Look under Materials. Products and Materials are separate lists in both Catalog and the Add from catalog picker, and searching Products does not search Materials.
  - q: If I edit the finish on my project's Specifications sheet, does it update Catalog?
    a: Not automatically. Editing Description on the project row changes that project's specification, not the Catalog entry.
  - q: Why is my Project total larger than the number I entered for a guest room?
    a: A repeated area or parent area can multiply the entered quantity in Quantity matrix. Check the area's multiplier before changing your entry.
---

# Reuse a finish in a new room specification

## Summary

Reuse an existing finish from your workspace's **Catalog** in a new room's specification instead of entering its details from scratch. Find the material in **Materials**, select its finish with **Add from catalog**, and assign its quantities by area in **Quantity matrix**.

### Why reuse a Catalog finish?

Re-typing the same carpet, wallcovering, or upholstery details across renovations wastes studio time and invites naming inconsistencies. Starting from an existing **Catalog** material gives your project's **Specifications** sheet a known record so you can move straight to room-level quantities.

### Good for

- Starting a new hotel guest-room specification with finishes already approved on a previous property.
- Carrying a corridor wallcovering or upholstery fabric into a lounge or reception refresh.
- Reusing a stone, tile, or carpet finish across phased floors of the same renovation.
- Checking whether your studio already has a finish on file before writing a new specification row.

### Example scenario

A 6-person hospitality studio is specifying a 40-key hotel renovation and wants to reuse a guest-room carpet finish from an earlier project. Before opening the new project's sheet, the designer checks **Catalog** → **Materials** to confirm the finish's exact name. They then add it to the renovation's **Specifications** sheet via **Add from catalog** and enter the room quantities in **Quantity matrix** so the schedule reflects every king guest room.

[NEEDS VERIFICATION: walk adding an eligible Material from Catalog to a populated project and assigning its area quantities in production. Catalog navigation and empty states were observed; the picker save and matrix entry are code-traced.]

## Before you start

Make sure the finish exists in your workspace's **Catalog** under **Materials**, and open the project whose room specification you are building. If you plan to assign quantities by room right away, confirm the project already has its spaces set up in **Areas**.

- Article type: Use-case guide
- Persona: Designers
- Role: Workspace members with **Catalog** View or Edit and **Specifications** Edit on a writable project. [NEEDS VERIFICATION: confirm role and license variants in production.]
- Plans: [NEEDS VERIFICATION: confirm plan tiers with Catalog and project Specifications Edit.]
- Time to complete: [NEEDS VERIFICATION: time the workflow once walked in a populated production workspace.]

## Steps

Confirm the finish in **Catalog**, bring it into the project's **Specifications** sheet, and then allocate its room quantities in **Quantity matrix**.

1. Confirm the finish is in your workspace: open **Catalog** → **Materials** and search in **Search materials...** (or narrow by **Material name**, **Category**, **Product type**, or **Source**). Note the exact name so you recognize it in the picker. See [Find products and materials in Catalog](find-products-and-materials-in-catalog.md).

   ![The Materials tab and its Search materials box](../../assets/specifications/catalog-materials.png)

2. Open the Catalog picker from your project: in the target project's **Specifications** sheet, select **Add**, then choose **Add from catalog**. See [Add a Catalog item to a project specification](add-a-catalog-item-to-a-project.md).
3. Choose the finish: in the picker's **Materials** tab, expand the material row and select the specific finish. Selecting only the material uses its base entry.
4. Add the finish: confirm with **Add 1 item** (or the button showing your selected count).
5. Review the project row: locate the added finish on the **Specifications** sheet and [edit its **Specs**](edit-a-project-item.md) if the new room needs project-specific details.
6. Assign quantities by room: open **Quantity matrix**, select the editable cell where the finish meets each room area (not a **Total** or **Project total** cell), enter the quantity, and press Enter. See [Assign item quantities by area](assign-item-quantities-by-area.md).

### Tips from the team

- Recommendation: search **Materials**—not **Products**—when sourcing finishes such as carpet, wallcovering, stone, or upholstery.
- Recommendation: preview similarly named finishes in the picker before selecting one so you match the studio's agreed selection.
- Recommendation: check whether a guest-room area repeats before entering counts in **Quantity matrix** so you do not multiply the room count twice.
- Recommendation: if the same group of finishes will repeat across multiple properties as a brand standard, consider organizing them in **Catalog** → **Collections** instead of adding them one by one.

### Things to know

- Finding an item in **Catalog** does not add it to a project; you must add it from the project's **Specifications** sheet.
- Adding a finish from **Catalog** does not mean later edits on the project sheet sync back to **Catalog**.
- You need at least one saved area in the project before you can assign quantities in **Quantity matrix**.

## Expected result

The reused finish appears as a row on the project's **Specifications** sheet, and **Quantity matrix** shows your entered room quantities alongside the calculated **Project total**.

[NEEDS VERIFICATION: confirm the saved project row and persisted **Quantity matrix** totals in a populated production workspace.]

## Troubleshooting

Use the symptom below to recover if the finish does not appear or a quantity will not save.

- **No materials yet** or no matching finish: confirm you are in the intended workspace and on the **Materials** tab rather than **Products**, then clear filters. If the finish is not in **Catalog**, [add a new item to the project specification](add-an-item-to-a-project.md) instead.
- If the finish is already on the project's **Specifications** sheet, enter the new room's count against that row unless you need a separate spec line. Adding the same selection again creates a separate line.
- **No items yet** or missing room columns in **Quantity matrix**: switch to **Standard view** to add the finish first, or [set up the project's spaces](../02-set-up-a-project/set-up-the-spaces-for-a-hotel-renovation.md) before allocating quantities.
- **Enter 0 or more.**: enter a nonnegative number in an editable item-and-area cell rather than a **Total** or **Project total** cell.

## FAQ

Reusing a finish takes two separate steps: bringing it into the project from **Catalog**, then allocating its quantities by area.

### Does finding a finish in Catalog add it to my project automatically?

No. Searching **Catalog** only helps you confirm the finish exists. To add it to a project, open that project's **Specifications** sheet and use **Add** → **Add from catalog**.

### Should I look for a carpet or upholstery finish under Products or Materials?

Look under **Materials**. **Products** and **Materials** are separate lists in both **Catalog** and the **Add from catalog** picker, and searching **Products** does not search **Materials**.

### If I edit the finish on my project's Specifications sheet, does it update Catalog?

Not automatically. Editing **Description** on the project row changes that project's specification, not the Catalog entry.

### Why is my Project total larger than the number I entered for a guest room?

A repeated area or parent area can multiply the entered quantity in **Quantity matrix**. Check the area's multiplier before changing your entry.

## Related articles

Once your room finishes and totals match the room schedule, [discuss a specification item](../04-review-and-share/discuss-specification-items.md) if you need feedback from a teammate.

- Step-by-step how-tos: [Find products and materials in Catalog](find-products-and-materials-in-catalog.md) · [Add a Catalog item to a project specification](add-a-catalog-item-to-a-project.md) · [Assign item quantities by area](assign-item-quantities-by-area.md).
- Parent guides: [Project Specifications](project-specifications-what-they-are-and-when-to-use-them.md) · [Catalog](catalog-what-it-is-and-when-to-use-it.md).
- Reusable multi-item standards: [Collections: what they are and when to use them](collections-what-they-are-and-when-to-use-them.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Independent capability check: see the [Catalog add Evidence Log](add-a-catalog-item-to-a-project.md#evidence-log) for explicit finish selection, base-material fallback, and repeat adds creating separate project lines. A project-field [patch](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/items/project-items.controller.ts#L306-L365) is separate from the explicit [push to Catalog](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/items/project-items.controller.ts#L466-L499).

| Claim | Source |
| --- | --- |
| **Catalog** → **Materials** tab, **Search materials...** input, **No materials yet** empty state, and separate **Products** / **Materials** lists and filters | Observed in [production](https://app.specurate.com/catalog) on 2026-12-15 (see [find-products-and-materials-in-catalog Evidence Log](find-products-and-materials-in-catalog.md#evidence-log)). Screenshot: [Materials tab](../../assets/specifications/catalog-materials.png). Deployed [CatalogPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogPage.tsx#L439-L509) and [English Catalog labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/catalog.json#L201-L211). |
| **Specifications** → **Add** → **Add from catalog** picker with **Products** and **Materials** tabs, material finish selection, and **Add 1 item** | Deployed [Specifications toolbar](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx#L266-L275), [picker label wiring](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/add-from-catalog-picker/AddFromCatalogPicker.tsx#L252-L260), and [picker confirmation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/catalog-picker/ui/CatalogPickerSheet.tsx#L675-L710). Code-traced; not yet walked in production. |
| **Quantity matrix** editable cells, Enter to commit, **Total**, **Project total**, repeated-area multipliers, **No items yet**, **Standard view**, and **Enter 0 or more.** | See [assign-item-quantities-by-area Evidence Log](assign-item-quantities-by-area.md#evidence-log). Deployed [SpecificationsQuantityMatrix](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/SpecificationsQuantityMatrix.tsx), [allocation-quantity-cell-editor](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/project-area-allocation-matrix/ui/allocation-quantity-cell-editor.tsx), and [English areas labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json#L51-L76). Code-traced; not yet walked in production. |
| Value framing ("Start with products and materials you already have", without claiming edits sync back to Catalog) | Grounded in [kb/value-props.md](../value-props.md). |

Last verified in prod: not independently exercised end to end (Catalog Materials tab and empty state observed 2026-12-15; picker save and Quantity matrix entry pending in a populated workspace).

Human-edited sections: None.

Gap classification: NEW in this repo.

[NEEDS VERIFICATION: walk adding an eligible Material from Catalog to a populated project, editing its Specs if needed, assigning quantities by area in Quantity matrix, confirming persistence after reload, and verifying plan/role requirements and completion time.]
