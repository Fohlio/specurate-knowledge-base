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
  - q: "Can I use a location on a project before it has a region?"
    a: "No. The location needs an active region because the project takes its region from that location."
---

# Add a workspace location

## Summary

Open **Locations** in **Regions & locations** to add an office or site. Choose a **Region** if you’ll use the location for a project.

A workspace location records the specific site or office you can select when setting up a project. For an FF&E team that handles several properties in the same market, the location tells teammates which property the project is for, while its region keeps that property in the workspace’s geographic grouping.

## Before you start

You need to be an active workspace member with **Specifications** access. Know the location name and, if applicable, the region it belongs to.

### How the site, address, and region fit together

Think of the **Name** as the way your team identifies the property, the address as optional geographic information, and **Region** as the grouping SpeCurate uses for projects at that location. An address can lead to a suggestion; it does not replace your choice of region. A new project that uses the location needs its region to be active.

You can save a location without an address. You can also add a location before choosing a region, but don’t leave the region unset if the location is ready to use on a project. If you can add a location but cannot edit an existing one, ask the Account Owner or an Admin to make the correction.

### When to add a workspace location

- **A client starts a specification at a new property.** Create a location with a recognizable property name and the intended region before you set up the project.
- **You know the site but not its final street address.** Enter the name and assign the region manually so you don’t have to guess a street address.
- **Two workstreams use the same site.** Check the **Locations** list before adding a second record; use the existing location if both workstreams refer to the same property.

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

### What happens next

After you select **Add location**, check the list for the site. When you set up a project at that location, select the location rather than trying to enter a project region independently. If the location has no active region, have the Account Owner or an Admin correct the location before trying again.

### Tips and best practices

- Use a name that distinguishes the site from other locations your team manages. A property name and city are more useful than a generic label like “New Hotel.”
- Treat an address-based suggestion as a starting point. Review **Region** against your team’s intended grouping.
- If two regions could cover the address, choose the one your project team expects instead of changing the address to get a different suggestion.
- Use the workspace’s **General** address for company details, not as a substitute for adding a project location.

### Example: Create the site before the specification

Maya is setting up the FF&E specification for a hotel conversion in Oakland. Her team already uses “US West” and knows the property name, but the final street address isn’t available. Maya checks that the hotel isn’t already listed, enters “Oakland Hotel” in **Name**, and selects “US West” under **Region**. When the project lead creates the hotel project, they choose that location so the project takes its region from the saved record. Once the address is confirmed, Maya can ask the Account Owner or a workspace Admin to update the existing location rather than create a replacement.

## Troubleshooting

- If you see **Enter a name.**, fill in **Name**.
- If SpeCurate says several regions cover the country, select the right one in **Region**.
- If you see **The country and state do not belong together. Check the address.**, correct the address.
- If a project can’t use the location because its region isn’t set or is no longer in use, have the Account Owner or a workspace Admin assign an active region to that location.

## FAQ

**Do I need an address?**

No. The address is optional.

**Can I choose a region instead of using the address suggestion?**

Yes. Select a region directly in the Region field.

**Who can edit an existing location?**

The Account Owner and workspace Admins can edit existing workspace locations.

**Can I use a location on a project before it has a region?**

No. The location needs an active region because the project takes its region from that location.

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
| The optional address can suggest a region, the form permits a manual selection, and project validation rejects a location without an active region. Location creation and updates have different governance requirements. | [Location form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx), [project validation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L405-L433), and [location controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/locations/locations.controller.ts). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened the add form without saving. Did not create a separate location or project.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify address suggestions with approved test data; this walkthrough did not save a new location.]
