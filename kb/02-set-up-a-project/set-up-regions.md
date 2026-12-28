---
id: project-setup-set-up-regions
slug: set-up-regions
title: Set up regions
meta_description: Add, edit, reorder, and retire the corporate regions that locations, projects, and teams use in SpeCurate.
module: Projects & Properties
stage: 02-set-up-a-project
order: 6
plans: ["[NEEDS VERIFICATION: which plan tiers include the required Specifications access for Regions & locations]"]
roles: [Account Owner or workspace Admin with Specifications access]
status: In Review
last_verified: '2026-12-28'
related: [project-setup-team-site-access, project-setup-add-a-location, project-setup-give-a-team-project-access]
prev: project-setup-repeat-hotel-room-prototype
next: project-setup-add-a-location
tags: [Owner (leaders), regions, corporate-regions, workspace-settings, project-setup]
faq:
  - q: Can I delete a region?
    a: No. You retire a region instead. A retired region keeps its place in the list until you restore it.
  - q: What does Manual assignment only mean?
    a: The region has no countries or states, so SpeCurate never suggests it from an address. You choose it on a location yourself.
  - q: What is special about the Global region?
    a: Collections and vendors in Global appear in every region. Projects and teams in Global stay there.
  - q: Why can't I see the Regions tab?
    a: Only workspace Owners and Admins manage regions. Other members open Regions & locations on the Locations tab.
  - q: Does changing coverage move existing locations or projects?
    a: No. Coverage is separate from the region name and only affects suggestions for new locations.
---

# Set up regions

## Summary

Group the sites your team works on under a region. Open **Settings**, then choose **Regions & locations** on **Workspace settings**.
Set country or state coverage to suggest a region for new locations, or leave coverage blank
to assign it yourself.

### Why set up a region?

Use a region for a group of sites and a location for a specific property or office.
For example, group hotel sites in Oregon and California under *US West* without including
every US property.

## Before you start

You need to be the Account Owner or a workspace Admin with Specifications access.
Decide which countries or states the region should cover, if any.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: which plan tiers include the required Specifications access for Regions & locations.]

## Steps

1. Open workspace controls: select **Settings** in the sidebar.
2. Open the geography settings: on **Workspace settings**, select **Regions & locations**.
3. Find the region list: select **Regions**.

   ![Regions & locations page on the Regions tab, listing Global, North America, East coast, West coast, Europe, Middle East, Latin america, and APAC](../../assets/project-setup/regions-list.png)

4. Start a new grouping: select **Add region**.
5. Identify the grouping: enter a **Name** the team will recognize.
6. Set country coverage (optional): choose one or more entries in **Countries**.
7. Narrow coverage to part of a country (optional): choose entries in **States**. This requires exactly one country.

   ![Add region form with Name, Countries, and States fields](../../assets/project-setup/region-add-form.png)

8. Save the grouping: select **Add region**.

## Expected result

The region appears in **Regions** with its coverage, or with **Manual assignment only** if
you left coverage blank. Teammates setting up a location can select the region in **Region**.
Coverage suggests a region for new locations; it does not move existing locations or projects.

### Tips and variations

- Leave coverage blank for a grouping like *Pilot sites* that your team assigns by hand across markets.
- To cover an entire country, select it in **Countries** and leave **States** blank.
- SpeCurate considers matching state-specific regions before country-wide regions. If several regions could cover an address, check **Region** on the new location and choose the one your team expects.
- Include a check for an active region on the location in your project setup checklist.
- To edit a region, select its pencil icon, update the fields, and select **Save region**. Drag its row handle to reorder it, or use its archive icon to retire it.
- To open the region list from **Projects**, select **Project fields**, then **Corporate regions**.

## Troubleshooting

- **The States field is unavailable.** You see **Choose one country to pick its states.** Select exactly one country in **Countries**.
- **Enter a name for the region.** Fill in **Name**.
- **Could not load the list of countries and states.** Select **Retry**.
- **A change disappears and a message offers to send it again.** SpeCurate refused the save. Select the retry action in the message, or check your connection and try again.
- If no region is suggested when you add a location, check whether the region covers that country and state, or choose the region manually.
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

### Does changing coverage move existing locations or projects?

No. Coverage is separate from the region name and only affects suggestions for new locations.

## Related articles

- Use-case guide: [Give a project team access to the sites it works on](give-a-project-team-access-to-the-sites-it-works-on.md).
- [Add and manage locations](add-a-location.md) to assign the region to a property.
- [Give a team access to projects by region or location](give-a-team-project-access.md) to set which projects the team can reach.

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
| Entry point and labels, access, and expected workflow | Production [screen](https://app.specurate.com/settings/regions-locations). See the [Stage 6 screenshot](../../assets/06-administer-and-integrate/region.png). Observed the Regions list and Add region form. The deployed form defines its coverage controls and validation; the project classifications controller restricts creation to Admin governance. The deployed projects locale supplies the coverage and validation copy. Deployed [frontend](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionFormModal.tsx) and [backend](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-classifications/project-classifications.controller.ts). |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| Optional region coverage supplies location suggestions. The US West example illustrates choosing states within one country and checking the suggested region. | [Region form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionFormModal.tsx) and [location coverage matching](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/model/region-coverage.ts). |
| Region names and geographic coverage are separate; coverage only suggests, and matching active state-specific regions take priority over country-wide regions. The project gets the assigned location’s active region. | [Region form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionFormModal.tsx), [coverage matcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/model/region-coverage.ts), and [project validation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L405-L433). |

Last verified in prod: 2026-12-28 UTC by Devin. **Settings** opened **Workspace settings**, where **Regions & locations** opened the **Regions** and **Locations** tabs. The direct sidebar entry is no longer offered; see the deployed [navigation change](https://github.com/Fohlio/fohlio-spechub/commit/aba22aaa6d0c35fb9c7e782d361b10f6a34d8d21). No region was changed.

Self-check: opened Regions & locations, the Add region form, and the Edit region form for North America in production, then cancelled each form. No region was added, edited, reordered, or retired.

Earlier Stage 6 self-check (2026-12-15): opened the **Add region** dialog in production without saving any changes. Its evidence is included in the table above.

[NEEDS VERIFICATION: confirm create, edit, reorder, retire, restore, and Undo with approved production test changes; confirm address-based suggestions with test data and check the Regions tab as a non-governor. Refresh screenshots during the production walkthrough.]

Independent review: the sidebar gates the route on Specifications and the page gates **Regions** on workspace governance. The backend [ProjectClassificationsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-classifications/project-classifications.controller.ts#L38-L87) separately enforces governance for region changes.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]
