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
  - q: "Does a region’s name determine when it is suggested?"
    a: "No. Suggestions use the configured country and state coverage, not the region name."
---

# Add a workspace region

## Summary

Add a region in **Settings → Regions & locations**. If you want SpeCurate to suggest it for new locations, choose the countries or states it covers.

If your FF&E team works on hotels across several markets, a region gives those sites a consistent grouping. Define the grouping once, then use it when you create locations. You can add geographic coverage to help people choose the right region without having to memorize how your team divides its markets.

## Before you start

You need to be the Account Owner or a workspace Admin and have **Specifications** access.

### How regions, coverage, and locations fit together

- **Region:** The named grouping your workspace uses, such as “US West.” It is not an individual job site.
- **Coverage:** The optional countries or states that tell SpeCurate when to suggest that region for a new location. Naming a region does not set its coverage.
- **Location:** The record for a specific office or site. Check its assigned region before using it on a project: the project gets its region from the location, not directly from the coverage list.

A state-specific region applies only to its selected states. If an address matches a state-specific region and a broader country-wide region, SpeCurate looks to the state-specific matches first. If multiple matches leave the right choice unclear, choose the region that matches your workspace’s convention.

### When to add a region

- **You’re starting work in a new market.** Create a grouping before entering the first hotel site, so the location can use it.
- **Your team splits one country into different service areas.** Choose that country and add the states one region should cover rather than selecting the entire country for every region.
- **Your grouping should be selected by people, not by address.** Create the region by name and leave coverage blank. Teammates can still choose the region when setting up a location.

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

### What happens next

Once the region is listed, it’s ready to select on a location. Coverage only helps suggest a region; it doesn’t assign this region to existing locations or change existing projects. If your goal is to set up a new project, create or review its location next.

### Tips and best practices

- Choose a name your team will understand in a location picker. The name can be broader than the place where the first project starts.
- Add states only when the grouping should cover part of one country. If the whole country belongs in the region, leave **States** blank.
- If multiple regions can cover the same address, agree which one to use and check it on the location before saving.
- Include region selection in your project setup checklist, not just in your workspace setup checklist. Adding the region does not by itself put a project into it.

### Example: Set up a grouping for a rollout

Priya coordinates guestroom specifications for a hotel operator expanding into Oregon and California. The team calls those two markets “US West” and doesn’t want every US site grouped with them. Priya opens **Add region**, enters “US West,” then chooses the United States and selects Oregon and California. When a coordinator adds the first Portland property, they review **Region** on the location and choose “US West” if needed. Projects at locations that were already set up keep their existing region; Priya doesn’t use the coverage change to reclassify them.

## Troubleshooting

- If you see **Enter a name for the region.**, fill in **Name**.
- If **States** is unavailable, choose exactly one country under **Countries**.
- If you see **Could not load the list of countries and states.**, select **Retry**.
- If a location gets no region suggestion, check whether the new region has coverage for the location’s country and, if applicable, its state. You can choose a region manually instead.

## FAQ

**Are Countries and States required?**

No. You can add a region without setting geographic coverage.

**Can I select states from more than one country in the same region?**

No. The States picker requires exactly one selected country.

**Does adding coverage move existing locations or projects?**

No. Coverage suggests a region for new locations. Existing locations and projects keep their regions.

**Does a region’s name determine when it is suggested?**

No. Suggestions use the configured country and state coverage, not the region name.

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
| Region names and geographic coverage are separate; coverage only suggests, and matching active state-specific regions take priority over country-wide regions. The project gets the assigned location’s active region. | [Region form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/RegionFormModal.tsx), [coverage matcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/model/region-coverage.ts), and [project validation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L405-L433). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened **Settings → Regions & locations**, then checked the **Add region** dialog. Did not add a region or change any existing region.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify creation and coverage suggestions using approved test changes.]
