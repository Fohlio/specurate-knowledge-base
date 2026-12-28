---
id: project-setup-review-project-settings
slug: review-project-settings
title: Review project settings
meta_description: Find where to check a project's location, schedule, documents, areas, team access, and billing and tax details in SpeCurate.
module: Projects & Properties
stage: 02-set-up-a-project
order: 12
plans: ["[NEEDS VERIFICATION: plan tiers for each settings section]"]
roles: [Members with project access (view), Specifications Edit and a writable project (edit Project info)]
status: In Review
last_verified: '2026-12-28'
related: [project-setup-hotel-renovation-spaces, project-setup-add-a-location, project-setup-manage-project-fields, project-setup-give-a-team-project-access, specifications-project-specifications-overview]
prev: project-setup-start-a-project-prototype
next: specifications-project-specifications-overview
tags: [Owner (leaders), project-settings, areas, user-access, billing-and-tax, project-setup]
faq:
  - q: Where do I change a project's location?
    a: Look for Location under Location & schedule on the Project info tab.
  - q: Why can't I change anything in project settings?
    a: Your team's license or your access to this project may allow viewing only. Ask a workspace Owner or Admin to check which applies.
  - q: Where do I add the project's rooms and spaces?
    a: Open Add, then Add Areas on the Areas tab when you've set up a hierarchy and have edit access.
---

# Review project settings

## Summary

Check whether your project is ready for the specifications team. **Project settings** is where you look up the project's site, schedule, documents, areas, access, and billing and tax details.

### When to use this reference

Use this reference before handing off a project or when something changes. For a hotel lobby renovation, check that the project points to the right property, that the lobby and reception are listed in **Areas**, and that the team can access the project and find its drawings.

[NEEDS VERIFICATION: check the settings that need populated project data or different permissions, and verify saves.]

## Before you start

Open an existing project that you can access. If you don't have one yet, see [Create your first project](../01-getting-started/create-your-first-project.md).

- Article type: Reference
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: plan tiers for each settings tab.]
- Role: You need access to the project. Editing project information requires Specifications Edit and a project that isn't view-only or archived. [NEEDS VERIFICATION: exact access requirements for the other tabs and actions.]

## Steps

From the project's **Specs** page, open the project section menu and select **Project settings**. Use the table to look up the detail you need.

### Project settings tabs

| If you need to check… | Look in… | What you'll find |
| --- | --- | --- |
| The project name, property, schedule, or classification | **Project info** | Find **Location** under **Location & schedule**. This tab also covers client details, classification, and ownership. |
| Drawings or other project references | **Documents** | Find the project's document list. **Add document** requires edit access. |
| Rooms and other spaces | **Areas** | Find the project's area structure. **Add** → **Add Areas** requires edit access and a configured hierarchy. |
| Who can work on the project | **User access** | Find the people and teams with access to the project. |
| Project billing or tax details | **Billing & tax** | Find project billing and tax settings. Review these with the person responsible for them. |

### Reuse a project's setup

If you want to start future jobs with the same setup, look for **Convert to Project Prototype** in **Project info**. It creates a separate [project prototype](project-prototypes-what-they-are-and-when-to-use-them.md) and leaves the original project unchanged.

[NEEDS VERIFICATION: confirm the conversion result, what carries over, and the access required in production.]

## Expected result

The information in **Project settings** is for the project you opened. If the detail you need is shared across projects, manage it in the workspace instead—for example, [add a missing office or site](add-a-location.md) or [update the shared classification options](manage-project-fields.md).

[NEEDS VERIFICATION: save behavior and confirmation or error states in each settings tab.]

## Troubleshooting

A read-only message tells you why you can't change some settings on the project.

- **Your team's license allows viewing only.** Ask a workspace Owner or Admin to check your team's license. It doesn't allow editing.
- **You can view this project but not change it.** Ask a workspace Owner or Admin to check your access. You have view access to this project.
- **This project is archived. Change its status to Active to edit it.** Ask the project owner whether the project should be reactivated.
- If **Areas** shows **Areas could not be loaded** or asks you to reload the latest areas, select **Retry**.

## FAQ

### Where do I change a project's location?

Look for **Location** under **Location & schedule** on the **Project info** tab.

### Why can't I change anything in project settings?

Your team's license or your access to this project may allow viewing only. Ask a workspace Owner or Admin to check which applies.

### Where do I add the project's rooms and spaces?

Open **Add**, then **Add Areas** on the **Areas** tab when you've set up a hierarchy and have edit access.

## Related articles

- Use-case guide: [Set up the spaces for a hotel renovation](set-up-the-spaces-for-a-hotel-renovation.md).
- [Set up a project](README.md)
- [Give a team access to projects by region or location](give-a-team-project-access.md)
- [Project Specifications: what they are and when to use them](../03-build-specifications/project-specifications-what-they-are-and-when-to-use-them.md)

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Settings sections and their order | Deployed [ProjectDetailPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/[id]/settings/_components/ProjectDetailPage.tsx#L515-L550). Code-traced only. |
| Section labels, Project info groups, read-only messages | Deployed [English settings copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L308-L330) and [Documents copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L859-L865). Code-traced only. |
| Areas **Add Areas** and load errors | Deployed [English Areas copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json#L1-L20). Code-traced only. |
| Previously blocked project creation | Production, 2026-12-15: project creation returned HTTP 422 (`INVALID_SPEC_DISCIPLINE`) for `ffe` and `architectural`. The [spec disciplines fix](https://github.com/Fohlio/fohlio-spechub-backend/commit/8ce572aa0606fe658abb26ad7eb156d0c09ad883) adds the missing reference data; the 2026-12-28 production retry with **FF&E** succeeded. |
| Project section menu routes to settings; Project info contains the Location picker in Location & schedule | Deployed [ProjectSectionSwitcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectSectionSwitcher.tsx#L43-L94) and [ProjectInfoSection](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectInfoSection.tsx#L1173-L1196). Code-traced only; the hotel review is illustrative. |
| Team license and project view-only reasons; settings tab contents | Deployed [ProjectDetailPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/settings/_components/ProjectDetailPage.tsx#L420-L439) and [tab contents](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/settings/_components/ProjectDetailPage.tsx#L556-L647). Code-traced only. |

| **Project settings**, tab labels, and **Convert to Project Prototype** | Production, 2026-12-28 UTC: opened the project section menu on a newly created test project and checked the settings labels and conversion action without making changes. The [conversion change](https://github.com/Fohlio/fohlio-spechub/commit/2fb70fcf145b323795c53bbad2fd45effc489368) describes the separate prototype. |

Last verified in prod: 2026-12-28 UTC by Devin, for navigation and visible controls only. Blank project creation succeeded after the [spec disciplines fix](https://github.com/Fohlio/fohlio-spechub-backend/commit/8ce572aa0606fe658abb26ad7eb156d0c09ad883). Settings saves, area setup, and conversion were not exercised.

Human-edited sections: None.

Gap classification: CHANGED. [NEEDS VERIFICATION: walk and capture the settings beyond the opening page and confirm changes can be saved.]
