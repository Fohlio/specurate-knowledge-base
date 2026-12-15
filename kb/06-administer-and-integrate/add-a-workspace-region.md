---
id: admin-add-a-workspace-region
slug: add-a-workspace-region
title: Add a workspace region
meta_description: Create a region in Regions & locations and optionally choose countries or states to suggest it for new locations.
module: Users & Permissions
stage: 06-administer-and-integrate
order: 3
plans: ["[NEEDS VERIFICATION: which plan tiers include the required Specifications access]"]
roles: [Account Owner or workspace Admin with Specifications access]
status: In Review
last_verified: '2026-12-15'
related: [admin-invite-a-workspace-member, admin-add-a-workspace-location]
prev: admin-invite-a-workspace-member
next: admin-add-a-workspace-location
tags: [workspace-settings, regions, locations]
faq:
  - q: "Are Countries and States required?"
    a: "No. You can add a region without setting geographic coverage."
  - q: "Can I select states from more than one country in the same region?"
    a: "No. The States picker requires exactly one selected country."
  - q: "Does adding coverage move existing locations or projects?"
    a: "No. Coverage suggests a region for new locations. Existing locations and projects keep their regions."
---

# Add a workspace region

## Summary

Add a region in **Settings → Regions & locations**. If you want SpeCurate to suggest it for new locations, choose the countries or states it covers.

## Before you start

You need to be the Account Owner or a workspace Admin and have **Specifications** access.

### Decide what the region should cover

A region is a geographic grouping you can assign to locations. Its name tells your team what the grouping means; **Countries** and **States** tell SpeCurate where to suggest it when you add a location. Leave coverage blank if you prefer to choose the region manually.

For example, if your team uses “US West” for sites in California and Oregon, name the region “US West,” select the United States under **Countries**, and select California and Oregon under **States**. Review the suggested **Region** the next time you add a site there, especially if more than one region could apply.

## Steps

1. Open **Settings** in the sidebar.
2. Select **Regions & locations**.
3. On **Regions**, select **Add region**.

   ![Add region form with name and optional coverage fields](../../assets/06-administer-and-integrate/region.png)

4. Enter a **Name** for the region.
5. To set coverage, select **Countries**. If you select exactly one country, you can pick its **States**.
6. Select **Add region**.

## Expected result

The new region appears in **Regions**. Coverage suggests a region for new locations; it doesn’t move existing locations or projects.

If you’re setting up a new project site, [add the location](add-a-workspace-location.md) and check its region before using it on the project.

## Troubleshooting

- If you see **Enter a name for the region.**, fill in **Name**.
- If **States** is unavailable, choose exactly one country under **Countries**.
- If you see **Could not load the list of countries and states.**, select **Retry**.

## FAQ

**Are Countries and States required?**

No. You can add a region without setting geographic coverage.

**Can I select states from more than one country in the same region?**

No. The States picker requires exactly one selected country.

**Does adding coverage move existing locations or projects?**

No. Coverage suggests a region for new locations. Existing locations and projects keep their regions.

## Related articles

- [Invite someone to your workspace](invite-a-workspace-member.md)
- [Add a workspace location](add-a-workspace-location.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Entry point and labels, access, and expected workflow | Production [screen](https://app.specurate.com/settings/regions-locations). Observed the Regions list and Add region form. The deployed form defines its coverage controls and validation; the project classifications controller restricts creation to Admin governance. The deployed projects locale supplies the coverage and validation copy. Deployed [frontend](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionFormModal.tsx) and [backend](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-classifications/project-classifications.controller.ts). |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| Optional region coverage supplies location suggestions. The US West example illustrates choosing states within one country and checking the suggested region. | [Region form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionFormModal.tsx) and [location coverage matching](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/model/region-coverage.ts). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened **Settings → Regions & locations**, then checked the **Add region** dialog. Did not add a region or change any existing region.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify creation and coverage suggestions using approved test changes.]
