---
id: project-setup-add-a-location
slug: add-a-location
title: Add and manage locations
meta_description: Add your offices and sites in Regions & locations so projects can use their address and region, then edit or delete them.
module: Projects & Properties
stage: 02-set-up-a-project
order: 7
plans: ["[NEEDS VERIFICATION: which plan tiers include the required Specifications access for Regions & locations]"]
roles: [Active workspace members (add), Account Owner or workspace Admin (edit and delete), Specifications access for the sidebar entry]
status: In Review
last_verified: '2026-12-28'
related: [project-setup-hotel-renovation-spaces, project-setup-set-up-regions, onboarding-create-your-first-project]
prev: project-setup-set-up-regions
next: project-setup-manage-project-fields
tags: [Owner (leaders), locations, regions, workspace-settings, project-setup]
faq:
  - q: Does every project need a location?
    a: A new project needs a location with an active region. A project prototype doesn't need a location.
  - q: Do I have to enter a full address?
    a: No. You can save a new location with just a name. To use it on a project, it needs an active region.
  - q: Can I choose a region instead of using the address suggestion?
    a: Yes. Choose the region directly in the Region field, even if you don't have a street address yet.
  - q: Can I undo deleting a location?
    a: No. A deleted location is removed from the workspace for everyone and can't be restored.
  - q: Why can't I edit or delete a location?
    a: Only the Account Owner and workspace Admins can edit or delete locations. Adding one doesn't require that role.
---

# Add and manage locations

## Summary

Give your project a site by adding it in **Regions & locations** or from the project form.
The project takes its region from the location, so check that the location has an active region
before you choose it.

### Why add or reuse a location?

Add one location per property, then reuse it for each project at that site. For example, use
*Harbor Hotel — Miami* for both the guest-room refresh and the lobby renovation, and add
a separate location for a different hotel in the same region.

## Before you start

You need active workspace membership to add a location. Opening **Regions & locations**
from **Workspace settings** requires Specifications access. Only the Account Owner or a workspace
Admin can edit or delete a shared location.
[Set up the region](set-up-regions.md) first if the location will be used on a project.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: which plan tiers include the required Specifications access for Regions & locations.]

## Steps

### Add a location

1. Open workspace controls: select **Settings** in the sidebar.
2. Open the geography settings: on **Workspace settings**, select **Regions & locations**.
3. Find saved sites: select **Locations**.
4. Start a new site record: select **Add location**, or **Add your first location** if the list is empty.
5. Identify the site: enter a **Name** that distinguishes it from other properties.
6. Find the street address (optional): start typing in **Address** and select a match.
7. Complete the address (optional): fill in any remaining details under **Apartment, suite**, **City**, **State**, **ZIP code**, or **Country**.
8. Assign the site to a grouping: choose an active **Region**, or leave **From the address** selected to use an address-based suggestion if available.

   ![Add location form with Name, Address, City, State, ZIP code, Country, and Region fields](../../assets/project-setup/location-add-form.png)

9. Save the site: select **Add location**.

## Expected result

The location appears in **Locations** with its **Name**, **Address**, and **Region**.
You can save a location before choosing a region, but it needs an active region before
teammates can use the site on a project.

![Locations tab listing KB Sample Location, New York, NY, East coast](../../assets/project-setup/locations-list.png)

### Tips and variations

You can choose a region manually without entering a street address. If you used
**From the address**, check **Region** in the list before using the site on a project.

If you add a site before you know the address, ask the Account Owner or an Admin to
update the saved location when the address is confirmed instead of adding a duplicate.

The [workspace's **General** address](../06-administer-and-integrate/review-workspace-details.md) is for company details, not a substitute for a project location.

### Edit or delete a location

To change a location, select its pencil icon. Update the fields and select **Save location**.

If the region change would move projects, review the projects and any changes to team
access. Select **Change region** only if those changes are intended.

![Edit location form for KB Sample Location with City New York, State NY, and Region East coast](../../assets/project-setup/location-edit-form.png)

To delete a location, select its delete icon, then select **Delete location**.

![Delete KB Sample Location? confirmation with Cancel and Delete location buttons](../../assets/project-setup/location-delete-confirm.png)

## Troubleshooting

- **The location wasn't saved and Name is outlined.** You see **Enter a name.** Enter a name and try again.
- **Several regions cover [country]; choose one.** Select the region your team uses for the site in **Region**.
- **The country and state do not belong together. Check the address.** Correct the address.
- **SpeCurate asks you to choose a region.** You see **Choose a region: projects at this location take theirs from it.** Projects use this location, so it needs a region. Choose one in **Region**.
- If the project form rejects a location with no active region, have the Account Owner or a workspace Admin assign an active region to the location.
- **You can't delete a location.** You see **A project or team uses this location. Move those projects or remove it from those teams first.** Move the projects to another location, or remove the location from those teams, then delete it.
- **There are no edit or delete icons.** Your role is not Owner or Admin. Ask a workspace Owner or Admin.

## FAQ

### Does every project need a location?

A new project needs a location with an active region. A [project prototype](project-prototypes-what-they-are-and-when-to-use-them.md) doesn't need a location.

### Do I have to enter a full address?

No. You can save a new location with just a name. To use it on a project, it needs an active region.

### Can I choose a region instead of using the address suggestion?

Yes. Choose the region directly in the **Region** field, even if you don't have a street address yet.

### Can I undo deleting a location?

No. A deleted location is removed from the workspace for everyone and can't be restored.

### Why can't I edit or delete a location?

Only the Account Owner and workspace Admins can edit or delete locations. Adding one doesn't require that role.

## Related articles

- Use-case guide: [Set up the spaces for a hotel renovation](set-up-the-spaces-for-a-hotel-renovation.md).
- [Set up regions](set-up-regions.md)
- [Create your first project](../01-getting-started/create-your-first-project.md) to use the location.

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
| Entry point and labels, access, and expected workflow | Production [screen](https://app.specurate.com/settings/regions-locations?tab=locations). See the [Stage 6 screenshot](../../assets/06-administer-and-integrate/location.png). Observed the Locations list and add form. The deployed form defines the optional address, region suggestion, and refusal messages; the deployed location controller allows an active member to create a location and restricts updates to Admin governance. Deployed [frontend](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx) and [backend](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/locations/locations.controller.ts). |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| A location can be named and assigned a region without a street address; projects take their region from the chosen location. The Oakland example uses hypothetical workspace data. | [Location form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx) and [project region validation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L405-L434). |
| The optional address can suggest a region, the form permits a manual selection, and project validation rejects a location without an active region. Location creation and updates have different governance requirements. | [Location form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx), [address and coverage messages](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/common.json#L1143-L1178), [project validation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L405-L433), and [location controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/locations/locations.controller.ts). |

Last verified in prod: 2026-12-28 UTC by Devin, for the **Settings** → **Workspace settings** → **Regions & locations** path and the **Locations** tab. No location was changed during this check.

Self-check: followed the steps in production to add **KB Sample Location**, opened its edit form and delete confirmation, and cancelled both. The location remains in the KB test workspace for other stages.

Earlier Stage 6 self-check (2026-12-15): opened the add form in production without saving a second location or creating a project. Its evidence is included in the table above.

[NEEDS VERIFICATION: exercise saving an edit and deleting an unused test location with authorization; verify address suggestions, ambiguous coverage, mismatched country and state, project rejection of an inactive or missing region, and the region-required and in-use messages with approved test data. Refresh screenshots during the production walkthrough.]

Independent review: [LocationManagement](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/location-management/ui/LocationManagement.tsx#L237-L280) previews moves and confirms their impact. The backend [LocationsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/locations/locations.controller.ts#L35-L97) separates the seat-free add endpoint from governed changes; the sidebar is separately gated. [NEEDS VERIFICATION: test a region change that moves a project and affects team access.]

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]
