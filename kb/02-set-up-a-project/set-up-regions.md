---
id: project-setup-set-up-regions
slug: set-up-regions
title: Set up regions
meta_description: Add, edit, reorder, and retire the corporate regions that locations, projects, and teams use in SpeCurate.
module: Projects & Properties
stage: 02-set-up-a-project
order: 1
plans: ["[NEEDS VERIFICATION: plan tiers that include Regions & locations]"]
roles: [Workspace Owner, Workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [project-setup-add-a-location, project-setup-give-a-team-project-access]
prev: onboarding-find-your-studios-project
next: project-setup-add-a-location
tags: [regions, corporate-regions, workspace-settings, project-setup]
faq:
  - q: Can I delete a region?
    a: No. You retire a region instead. A retired region keeps its place in the list until you restore it.
  - q: What does Manual assignment only mean?
    a: The region has no countries or states, so SpeCurate never suggests it from an address. You choose it on a location yourself.
  - q: What is special about the Global region?
    a: Collections and vendors in Global appear in every region. Projects and teams in Global stay there.
  - q: Why can't I see the Regions tab?
    a: Only workspace Owners and Admins manage regions. Other members open Regions & locations on the Locations tab.
---

# Set up regions

## Summary

Regions group your company's locations, projects, and teams. Set up regions before you add locations so you can use the address to suggest a region or choose one yourself.

### When to use a region

Use a region for a group of sites and a location for a specific site. For example, use **East coast** as the region and *New York office* and *Boston office* as two locations. That gives you a way to describe work across the region without losing track of the individual office or site.

Decide how you want to assign each region:

- **By country:** Use this when the same region covers all your work in one or more countries.
- **By state:** Pick a single country first, then choose states when you need a more specific boundary.
- **By hand:** Leave countries and states empty when the region represents an internal business grouping rather than an address. For example, you might use *Pilot sites* for a group of sites in different markets and choose it when adding each location.

## Before you start

- You need the Owner or Admin role in the workspace.
- Decide which countries or states belong to each region. You can leave both empty and assign the region by hand.

## Steps

1. Select **Settings** in the sidebar.
2. Open **Regions & locations**.
3. Select the **Regions** tab.

   ![Regions & locations page on the Regions tab, listing Global, North America, East coast, West coast, Europe, Middle East, Latin america, and APAC](../../assets/project-setup/regions-list.png)

4. Select **Add region**.
5. Enter a **Name**.
6. Optional: In **Countries**, select one or more countries.
7. Optional: In **States**, select states. To pick states, choose exactly one country first.

   ![Add region form with Name, Countries, and States fields](../../assets/project-setup/region-add-form.png)

8. Select **Add region**.

To change a region, select its pencil icon, update the fields, and select **Save region**. To change the order, drag the handle at the start of the row. To retire a region, select its archive icon. [NEEDS VERIFICATION: retire, restore, and Undo were traced in code but not run in production, to avoid changing the shared region list.]

You can also open the same list from **Projects**: select **Project fields**, then **Corporate regions**.

## Expected result

The region appears in the list with its countries and states. A region without countries shows **Manual assignment only**. New locations whose address matches the region's countries or states suggest that region. [NEEDS VERIFICATION: region suggestion from an address was not observed in production.]

### Before you add locations

Review the region names with whoever sets up project sites or team access. A name people recognize, such as *US Northeast*, makes it easier to pick the right region than an internal abbreviation. Add one location first and check its **Region** before entering the rest.

## Troubleshooting

- **The States field is unavailable.** You see **Choose one country to pick its states.** Select exactly one country in **Countries**.
- **A change disappears and a message offers to send it again.** SpeCurate refused the save. Select the retry action in the message, or check your connection and try again.
- **You only see the Locations tab.** Your role is not Owner or Admin. Ask a workspace Owner or Admin to manage regions.

## FAQ

### Can I delete a region?

No. You retire a region instead. A retired region keeps its place in the list until you restore it.

### What does Manual assignment only mean?

The region has no countries or states, so SpeCurate never suggests it from an address. You choose it on a location yourself.

### What is special about the Global region?

Collections and vendors in Global appear in every region. Projects and teams in Global stay there.

### Why can't I see the Regions tab?

Only workspace Owners and Admins manage regions. Other members open Regions & locations on the Locations tab.

## Related articles

- [Add and manage locations](add-a-location.md)
- [Give a team access to projects by region or location](give-a-team-project-access.md)

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Regions & locations** page, **Regions** tab, columns, existing regions, and **Manual assignment only** | Production [Regions & locations](https://app.specurate.com/settings/regions-locations) and [screenshot](../../assets/project-setup/regions-list.png). Deployed [regions-locations page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/settings/(people-licenses)/regions-locations/page.tsx) and [RegionManagement](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionManagement.tsx). |
| Only governors (Owner or Admin) see the Regions tab; others default to Locations | Deployed [regions-locations page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/settings/(people-licenses)/regions-locations/page.tsx#L42-L45). Not checked with a member account. |
| **Add region** and **Edit region** form fields, **Choose one country to pick its states.**, **Add region**, **Save region** | Production [Add region form](../../assets/project-setup/region-add-form.png) and Edit region form on North America (opened, not saved). Deployed [RegionFormModal](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionFormModal.tsx) and [English copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L780-L840). |
| Regions are retired, not deleted; retire and restore offer Undo; refused writes offer a retry | Deployed [RegionManagement](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionManagement.tsx#L118-L128) and [retire handler](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionManagement.tsx#L222-L250). Code-traced only. |
| **Project fields** > **Corporate regions** opens the same list with the Global note | Production Project fields menu ([screenshot](../../assets/project-setup/project-fields-menu.png)) and Corporate regions drawer. Deployed [ProjectsToolbar](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsToolbar.tsx#L445-L480) and [RegionManagementDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionManagementDrawer.tsx). |
| Country, state, and manual assignment choices; example region groupings | Existing production Add region form and region list above; deployed [region coverage helper](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/model/region-coverage.ts). Examples are illustrative, not production data. |

Last verified in prod: 2026-12-15 by Devin (list, add form, and edit form only).

Self-check: opened Regions & locations, the Add region form, and the Edit region form for North America in production, then cancelled each form. No region was added, edited, reordered, or retired.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]
