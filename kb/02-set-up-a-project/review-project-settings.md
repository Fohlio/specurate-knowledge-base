---
id: project-setup-review-project-settings
slug: review-project-settings
title: Review project settings
meta_description: Find a project's settings for project info, documents, areas, user access, and billing and tax after you create the project.
module: Projects & Properties
stage: 02-set-up-a-project
order: 6
plans: ["[NEEDS VERIFICATION: plan tiers for each settings section]"]
roles: ["[NEEDS VERIFICATION: roles that can view and change project settings]"]
status: In Review
last_verified: null
related: [project-setup-add-a-location, project-setup-give-a-team-project-access]
prev: project-setup-start-a-project-prototype
next: specifications-find-products-and-materials-in-catalog
tags: [project-settings, areas, user-access, billing-and-tax, project-setup]
faq:
  - q: Where do I change a project's location?
    a: "[NEEDS VERIFICATION: expected in Project info, Location & schedule.]"
  - q: Why can't I change anything in project settings?
    a: You see Your team's license allows viewing only. or You can view this project but not change it. Ask a workspace Owner or Admin.
  - q: Where do I add the project's rooms and spaces?
    a: "[NEEDS VERIFICATION: expected in Areas.]"
---

# Review project settings

## Summary

Use **Project settings** to check the details your team needs before specifying: which site the project uses, how its spaces are organized, and who can work on it. Return to settings when the site, team, or billing details change.

[NEEDS VERIFICATION: this whole article is drafted from deployed code. No project could be created in the production test workspace, so none of these steps were walked.]

## Before you start

- Create the project first. See [Create your first project](../01-getting-started/create-your-first-project.md).
- Add its location first. See [Add and manage locations](add-a-location.md).
- Have the site name, the spaces your team will work on, and the names of people who need project access ready. If you're reviewing someone else's setup, you can use the checklist below without changing it.

## Steps

1. Open the project.
2. Open the project section menu and select **Project settings**. [NEEDS VERIFICATION: opening this menu from an existing project was traced in code but not walked in production.]
3. Select the tab for what you want to review:

   | Tab | What to check |
   | --- | --- |
   | **Project info** | Check the project name, site, and schedule first. **Location & schedule** contains the **Location** field. This tab also covers client and billing details, classification, and ownership. |
   | **Documents** | Check whether the project has the reference files your team needs. Select **Add document** to add one. |
   | **Areas** | Check whether the project's spaces reflect how your team will specify. Select **Add Areas** to build them. |
   | **User access** | Review the people and teams on the project. |
   | **Billing & tax** | Review the project's billing and tax details with the person responsible for them. |

4. Make any changes you have permission to make. [NEEDS VERIFICATION: save behavior for each section.]

### Example: Review a hotel renovation

Suppose you're setting up a lobby renovation. Start in **Project info** and confirm that it points to the right property. In **Areas**, check that the lobby and reception have a place in the structure. Review **User access** before handing the project to the specifications team, and use **Documents** to check for the drawings the team will refer to.

## Expected result

By the end of the review, you should know which details are ready for your team and which ones still need input. If a detail belongs to the workspace rather than this project, such as a location that hasn't been added yet, ask the person who maintains that workspace information to help.

[NEEDS VERIFICATION: what the user sees after saving each section.]

## Troubleshooting

- **The fields are read-only.** You see **Your team's license allows viewing only.** or **You can view this project but not change it.** Ask a workspace Owner or Admin for edit access.
- **Areas won't load.** You see **Areas couldn’t be loaded. Use Retry.** Select **Retry**.

## FAQ

### Where do I change a project's location?

[NEEDS VERIFICATION: expected in Project info, Location & schedule.]

### Why can't I change anything in project settings?

You see Your team's license allows viewing only. or You can view this project but not change it. Ask a workspace Owner or Admin.

### Where do I add the project's rooms and spaces?

[NEEDS VERIFICATION: expected in Areas.]

## Related articles

- [Add and manage locations](add-a-location.md)
- [Give a team access to projects by region or location](give-a-team-project-access.md)

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Settings sections and their order | Deployed [ProjectDetailPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/[id]/settings/_components/ProjectDetailPage.tsx#L515-L550). Code-traced only. |
| Section labels, Project info groups, read-only messages | Deployed [English settings copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L308-L330) and [Documents copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L859-L865). Code-traced only. |
| Areas **Add Areas** and load errors | Deployed [English Areas copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/areas.json#L1-L20). Code-traced only. |
| Project creation blocked in production | Production 2026-12-15: `POST /api/v1/workspaces/34/projects` returned 422 `INVALID_SPEC_DISCIPLINE` for `ffe` and `architectural`; the UI shows **Couldn't create project. Please try again.** ([screenshot](../../assets/project-setup/project-create-error.png)). Deployed [ProjectsService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L1665-L1675) rejects keys missing from the segments table ([SegmentRepository](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/segments/repositories/segment.repository.ts#L13-L16)), which [segment.seeder](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/database/seeders/segment.seeder.ts) fills. Inference, not confirmed: production is missing the segment rows. |
| Project section menu routes to settings; Project info contains the Location picker in Location & schedule | Deployed [ProjectSectionSwitcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectSectionSwitcher.tsx#L43-L94) and [ProjectInfoSection](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectInfoSection.tsx#L1173-L1196). Code-traced only; the hotel review is illustrative. |

Last verified in prod: not verified.

Self-check: not done. No project exists to walk.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: walk every step once project creation works in production, then add screenshots and set last_verified.]
