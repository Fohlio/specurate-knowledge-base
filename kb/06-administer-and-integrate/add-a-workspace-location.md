---
id: admin-add-a-workspace-location
slug: add-a-workspace-location
title: Add a workspace location
meta_description: Add an office or site in Regions & locations and choose which region projects at that location will use.
module: Users & Permissions
stage: 06-administer-and-integrate
order: 4
plans: ["[NEEDS VERIFICATION: which plan tiers include the required Specifications access]"]
roles: [Active workspace member with Specifications access]
status: In Review
last_verified: '2026-12-15'
related: [admin-add-a-workspace-region, admin-review-license-seats]
prev: admin-add-a-workspace-region
next: admin-review-license-seats
tags: [workspace-settings, locations, regions]
faq:
  - q: "Do I need an address?"
    a: "No. The address is optional."
  - q: "Can I choose a region instead of using the address suggestion?"
    a: "Yes. Select a region directly in the Region field."
  - q: "Who can edit an existing location?"
    a: "The Account Owner and workspace Admins can edit existing workspace locations."
---

# Add a workspace location

## Summary

Open **Locations** in **Regions & locations** to add an office or site. Choose a **Region** if you’ll use the location for a project.

## Before you start

You need to be an active workspace member with **Specifications** access. Know the location name and, if applicable, the region it belongs to.

### Choose a name and region

Use a name you and your teammates will recognize when picking a location for a project. A location identifies the site; its region identifies the geographic grouping the project will use. The address can help SpeCurate suggest a region, but check the **Region** field before you save.

For a hotel project in Oakland, you could name the location “Oakland Hotel” and choose “US West” if that’s the region your workspace uses. If you don’t have the street address yet, you can still enter the name and select the region yourself.

## Steps

1. Open **Settings → Regions & locations**.
2. Select **Locations**.
3. Select **Add location**.

   ![Add location form with name, address, and region controls](../../assets/06-administer-and-integrate/location.png)

4. Enter a **Name**.
5. Add the address if you have it. Check **Region**: you can accept the suggestion from the address or select a region yourself.
6. Select **Add location**.

## Expected result

The location appears in **Locations**. Projects take their region from the location you choose for them, so assign a region before using the location on a project.

## Troubleshooting

- If you see **Enter a name.**, fill in **Name**.
- If SpeCurate says several regions cover the country, select the right one in **Region**.
- If you see **The country and state do not belong together. Check the address.**, correct the address.

## FAQ

**Do I need an address?**

No. The address is optional.

**Can I choose a region instead of using the address suggestion?**

Yes. Select a region directly in the Region field.

**Who can edit an existing location?**

The Account Owner and workspace Admins can edit existing workspace locations.

## Related articles

- [Add a workspace region](add-a-workspace-region.md)
- [Add and manage locations](../02-set-up-a-project/add-a-location.md) for more on editing existing locations.
- [Review license seats](review-license-seats.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Entry point and labels, access, and expected workflow | Production [screen](https://app.specurate.com/settings/regions-locations?tab=locations). Observed the Locations list and add form. The deployed form defines the optional address, region suggestion, and refusal messages; the deployed location controller allows an active member to create a location and restricts updates to Admin governance. Deployed [frontend](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx) and [backend](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/locations/locations.controller.ts). |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| A location can be named and assigned a region without a street address; projects take their region from the chosen location. The Oakland example uses hypothetical workspace data. | [Location form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx) and [project region validation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L405-L434). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened the add form without saving. Did not create a separate location or project.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify address suggestions with approved test data; this walkthrough did not save a new location.]
