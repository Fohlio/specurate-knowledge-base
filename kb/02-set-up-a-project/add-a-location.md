---
id: project-setup-add-a-location
slug: add-a-location
title: Add and manage locations
meta_description: Add your offices and sites in Regions & locations so projects can use their address and region, then edit or delete them.
module: Projects & Properties
stage: 02-set-up-a-project
order: 2
plans: ["[NEEDS VERIFICATION: plan tiers that include Regions & locations]"]
roles: [Workspace members (add), Workspace Owner and Admin (edit and delete)]
status: In Review
last_verified: '2026-12-15'
related: [project-setup-set-up-regions, onboarding-create-your-first-project]
prev: project-setup-set-up-regions
next: project-setup-manage-project-fields-and-tags
tags: [locations, regions, workspace-settings, project-setup]
faq:
  - q: Does every project need a location?
    a: Yes. Location is a required field when you create a project, and the project takes its region from it.
  - q: Do I have to enter a full address?
    a: No. Only Name is required. Address, city, state, ZIP code, country, and region are optional.
  - q: Can I undo deleting a location?
    a: No. A deleted location is removed from the workspace for everyone and can't be restored.
  - q: Why can't I edit or delete a location?
    a: Only workspace Owners and Admins edit and delete locations. Any member can add one.
---

# Add and manage locations

## Summary

Locations are your offices and project sites. Every project uses a location for its address and region. Add your locations in **Regions & locations** before you create projects, or add one from the project form.

### When to reuse a location

Use the existing location when two projects are at the same site. For example, use *Harbor Hotel — Miami* for both the guest-room refresh and the lobby renovation if they're at the same address. Add a separate location for a different property, even if it belongs to the same region. This keeps the site name useful when people choose a location on a project or set up team access.

## Before you start

- Any workspace member can add a location. You need the Owner or Admin role to edit or delete one.
- Set up your regions first. See [Set up regions](set-up-regions.md).
- Use a name that identifies the site on its own. If your company has several locations called *Main Office*, add the city or property name so people can tell them apart.

## Steps

### Add a location

1. Select **Settings** in the sidebar.
2. Open **Regions & locations**.
3. Select the **Locations** tab.
4. Select **Add location**. If the workspace has no locations yet, select **Add your first location**.
5. Enter a **Name**.
6. Optional: Start typing in **Address** and choose a suggested address.
7. Optional: Fill in **Apartment, suite**, **City**, **State**, **ZIP code**, and **Country**.
8. Optional: In **Region**, choose a region. Leave **From the address** to let SpeCurate pick it.

   ![Add location form with Name, Address, City, State, ZIP code, Country, and Region fields](../../assets/project-setup/location-add-form.png)

9. Select **Add location**.

### Edit or delete a location

To change a location, select its pencil icon. Update the fields and select **Save location**.

![Edit location form for KB Sample Location with City New York, State NY, and Region East coast](../../assets/project-setup/location-edit-form.png)

To delete a location, select its delete icon, then select **Delete location**.

![Delete KB Sample Location? confirmation with Cancel and Delete location buttons](../../assets/project-setup/location-delete-confirm.png)

## Expected result

The location appears in the list with its **Name**, **Address**, and **Region**. You can choose it in **Location** when you create a project.

![Locations tab listing KB Sample Location, New York, NY, East coast](../../assets/project-setup/locations-list.png)

Check **Region** in the list before using the location on a project, especially if you left **From the address** selected. If a property's address didn't change and only its name is wrong, correct the existing location rather than creating a second one.

## Troubleshooting

- **The location wasn't saved and Name is outlined.** You see **Enter a name.** Enter a name and try again.
- **SpeCurate asks you to choose a region.** You see **Choose a region: projects at this location take theirs from it.** Projects use this location, so it needs a region. Choose one in **Region**.
- **You can't delete a location.** You see **A project or team uses this location. Move those projects or remove it from those teams first.** Move the projects to another location, or remove the location from those teams, then delete it.
- **There are no edit or delete icons.** Your role is not Owner or Admin. Ask a workspace Owner or Admin.

[NEEDS VERIFICATION: the region-required and in-use messages were traced in code. The test workspace has no projects or teams that use a location, so they were not seen in production.]

## FAQ

### Does every project need a location?

Yes. Location is a required field when you create a project, and the project takes its region from it.

### Do I have to enter a full address?

No. Only Name is required. Address, city, state, ZIP code, country, and region are optional.

### Can I undo deleting a location?

No. A deleted location is removed from the workspace for everyone and can't be restored.

### Why can't I edit or delete a location?

Only workspace Owners and Admins edit and delete locations. Any member can add one.

## Related articles

- [Set up regions](set-up-regions.md)
- [Create your first project](../01-getting-started/create-your-first-project.md)

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Locations empty state, **Add your first location**, **Add location** form fields and defaults | Production [Locations tab](https://app.specurate.com/settings/regions-locations?tab=locations) and [Add location form](../../assets/project-setup/location-add-form.png). Deployed [LocationManagement](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/location-management/ui/LocationManagement.tsx) and [English copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L1190-L1204). |
| Adding a location saves it and lists Name, Address, Region | Production: created **KB Sample Location** (New York, NY, East coast) on 2026-12-15 ([screenshot](../../assets/project-setup/locations-list.png)). Deployed backend [LocationsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/locations/locations.controller.ts#L69-L116). |
| Edit form, **Save location**, delete confirmation copy | Production [Edit location](../../assets/project-setup/location-edit-form.png) and [Delete confirmation](../../assets/project-setup/location-delete-confirm.png), both cancelled. |
| Anyone may list and add; Owners and Admins edit and delete | Deployed [LocationManagement](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/location-management/ui/LocationManagement.tsx#L153-L160) and [regions-locations page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/settings/(people-licenses)/regions-locations/page.tsx#L127). Not checked with a member account. |
| **Enter a name.**, **From the address**, and the region-required message | Deployed [English location form copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/common.json#L1149-L1169). |
| Region-required and in-use refusals | Deployed [LocationsService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/locations/locations.service.ts#L175-L215) (`LOCATION_REGION_REQUIRED`, `LOCATION_IN_USE`) and [English copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L1190-L1204). Code-traced only. |
| Reusing a saved location in the project form, and leaving region assignment to the address | [Create your first project](../01-getting-started/create-your-first-project.md) production evidence and deployed [LocationFormSheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx#L98-L113). The hotel example and naming guidance are recommendations. |

Last verified in prod: 2026-12-15 by Devin.

Self-check: followed the steps in production to add **KB Sample Location**, opened its edit form and delete confirmation, and cancelled both. The location remains in the KB test workspace for other stages.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]
