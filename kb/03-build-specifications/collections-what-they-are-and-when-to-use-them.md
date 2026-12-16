---
id: specifications-collections-overview
slug: collections-what-they-are-and-when-to-use-them
title: "Collections: what they are and when to use them"
meta_description: Decide when to use a SpeCurate collection to organize reusable brand or regional FF&E standards and releases across projects.
module: Specifications & Catalog
stage: 03-build-specifications
order: 3
plans: ["[NEEDS VERIFICATION: plan tiers that include Collections]"]
roles: [Workspace members with Collections View or Edit]
status: In Review
last_verified: '2026-12-15'
related: [specifications-create-a-collection, specifications-reuse-a-finish-in-a-new-room, specifications-find-products-and-materials-in-catalog, project-setup-prototypes-overview]
prev: project-setup-review-project-settings
next: specifications-reuse-a-finish-in-a-new-room
tags: [catalog, collections, brand-standards, Feature overview, Designers]
faq:
  - q: How is a collection different from Products and Materials in Catalog?
    a: Products and Materials store individual catalog items. A collection groups items into a named standard—such as a brand or regional package—that you can draft, mark Ready to use, and release in numbered versions.
  - q: Does creating a collection make it available to projects right away?
    a: No. A new collection starts as Draft and Not released. Mark it Ready to use and release a version before teams add it to a project.
  - q: When should I use a collection instead of a project prototype?
    a: Use a collection to group reusable products and finishes as a brand or regional standard in Catalog. Use a project prototype in Standards when you want a reusable area layout—and optionally a starting specification—to launch a new project.
  - q: Who can create, edit, or delete a collection?
    a: Viewing collections requires Collections View, and creating, editing, archiving, locking, or releasing requires Collections Edit. Permanently deleting a collection also requires a workspace Owner or Admin.
---

# Collections: what they are and when to use them

## Summary

Keep reusable brand and regional FF&E standards in one place so designers do not rebuild the same product packages on every project. A collection in **Catalog** groups related products and finishes under a shared name, scope, and release history.

### Why use collections?

- Organize recurring finishes, lighting, or furniture into a named standard by **Brand**, **Region**, **Tier**, **Disciplines**, or **Area types**.
- Work on an in-progress standard in **Draft** and **Not released** state without exposing unfinished choices to active projects.
- Freeze a numbered version with **Release** so projects can add a known snapshot and your team can compare versions later. [NEEDS VERIFICATION: adding items, marking **Ready to use**, and releasing a version have not been exercised in production.]

### When to use a collection—and when not to

| Goal | What to use |
| --- | --- |
| Group a reusable brand or regional product package across projects | **Catalog** → **Collections** |
| Reuse a single product or finish in one project | **Catalog** → **Products** or **Materials**, then **Add from catalog** |
| Specify a one-off custom fixture for a single renovation | The project's **Specifications** sheet (**Add new**) |
| Reuse a full room-and-floor area layout to launch future jobs | **Standards** → **Project prototypes** |

## Before you start

Viewing collections requires **Collections** View, and creating or updating a collection requires **Collections** Edit. Adding a new product to a collection also requires **Catalog** Edit, while picking an existing item with **Add from catalog** does not create a new Catalog record. Permanently deleting a collection requires a workspace Owner or Admin.

- Article type: Feature overview
- Persona: Designers
- Plan: [NEEDS VERIFICATION: confirm which plan tiers include Collections.]

## Steps

Find your workspace's collections in **Catalog** under **Collections**. Choose the guide that matches what you need to do next:

![The Collections tab with the New collection button](../../assets/specifications/catalog-collections.png)

- Start a new reusable standard (such as guestroom lighting or corridor finishes) without releasing it yet: [create a draft collection](create-a-collection.md).
- Check which individual items your workspace already has before grouping them: [find products and materials in Catalog](find-products-and-materials-in-catalog.md).
- Reuse a single existing finish in a room without creating a collection: [reuse a finish in a new room specification](reuse-a-finish-in-a-new-room-specification.md).
- Standardize a repeat room layout instead of a catalog package: [project prototypes overview](../02-set-up-a-project/project-prototypes-what-they-are-and-when-to-use-them.md).

## Expected result

A new collection opens with **Draft** and **Not released** beside its name, confirming that the standard is saved as a draft and not yet released for projects.

![A newly created collection marked Draft and Not released](../../assets/specifications/collection-draft.png)

Once a collection is filled with items, marked **Ready to use**, and released as a version, teams with access can add it from a project's **Specifications** sheet via **Add** → **Add a collection**. [NEEDS VERIFICATION: adding items, marking **Ready to use**, releasing a version, and applying a collection to a project have not been exercised in production.]

## Troubleshooting

Check your workspace, permissions, and collection state if an action is unavailable.

- If you don't see **New collection** or editing controls, confirm you are in the intended workspace and ask an Owner or Admin to check your **Collections** Edit access.
- If **Add new item** is disabled inside a collection, you need **Catalog** Edit in addition to **Collections** Edit. Use **Add from catalog** to pick an existing item, or ask an Owner or Admin for **Catalog** Edit.
- If a collection is marked **Locked**, it is read-only until unlocked. Unlock it before editing, marking **Ready to use**, or releasing a version.
- If a draft collection cannot be added to a project, mark it **Ready to use** and release a version first. [NEEDS VERIFICATION: confirm locked and draft-application states in production.]

## FAQ

Collections group reusable FF&E standards in **Catalog** with separate draft, ready, and release states.

### How is a collection different from Products and Materials in Catalog?

**Products** and **Materials** store individual catalog items. A collection groups items into a named standard—such as a brand or regional package—that you can draft, mark **Ready to use**, and release in numbered versions.

### Does creating a collection make it available to projects right away?

No. A new collection starts as **Draft** and **Not released**. Mark it **Ready to use** and release a version before teams add it to a project.

### When should I use a collection instead of a project prototype?

Use a collection to group reusable products and finishes as a brand or regional standard in **Catalog**. Use a project prototype in **Standards** when you want a reusable area layout—and optionally a starting specification—to launch a new project.

### Who can create, edit, or delete a collection?

Viewing collections requires **Collections** View, and creating, editing, archiving, locking, or releasing requires **Collections** Edit. Permanently deleting a collection also requires a workspace Owner or Admin.

## Related articles

Start by [creating a draft collection](create-a-collection.md), or [reuse a single finish in a new room specification](reuse-a-finish-in-a-new-room-specification.md) if you do not need a multi-item standard.

- Browse individual items first: [Find products and materials in Catalog](find-products-and-materials-in-catalog.md).
- Compare with reusable project layouts: [Project prototypes: what they are and when to use them](../02-set-up-a-project/project-prototypes-what-they-are-and-when-to-use-them.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Catalog** → **Collections** location, **New collection** button, and new collections opening as **Draft** and **Not released** | Observed in [production](https://app.specurate.com/catalog?tab=collections) on 2026-12-15 (see [create-a-collection Evidence Log](create-a-collection.md#evidence-log)). Screenshots: [Collections tab](../../assets/specifications/catalog-collections.png) · [Draft collection](../../assets/specifications/collection-draft.png). |
| Metadata fields (**Name**, **Brand**, **Region**, **Tier**, **Disciplines**, **Area types**, **Description**, **Currency**, **Cover image**) and statuses (**Draft**, **Ready to use**, **Archived**, **Locked**) | Deployed [English Collections labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/collections.json#L42-L122) and [CollectionMetadataDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionMetadataDrawer.tsx). Code-traced beyond Name/Brand/Region/Description. |
| **Collections** View/Edit access, Owner/Admin requirement for permanent deletion, and **Catalog** Edit requirement for **Add new item** | Deployed [CatalogCollectionsSurface](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/catalog/_components/CatalogCollectionsSurface.tsx#L69-L77), [CollectionAddItemsButton](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionAddItemsButton.tsx#L30-L39), and backend [CollectionsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/catalog/collections/collections.controller.ts#L190-L315). Code-traced. |
| **Ready to use** lifecycle, **Release** versions, **Locked** read-only behavior, and **Add** → **Add a collection** from a project's **Specifications** sheet | Deployed [CollectionLifecycleActions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collections/ui/CollectionLifecycleActions.tsx), [releases labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/collections.json#L963-L1070), [assertCollectionWritable](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/catalog/collections/collection-write-access.ts), [specifications-toolbar-actions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx#L276-L289), and [project-items labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json#L3-L16). Code-traced; not exercised in production. |

Last verified in prod: 2026-12-15 UTC by Devin — Collections tab and draft creation only.

Human-edited sections: None.

Gap classification: NEW in this repo.

[NEEDS VERIFICATION: plan tiers that include Collections; adding items to a collection, marking Ready to use, releasing a version, locking/unlocking, and applying a released collection to a project in production.]
