---
id: onboarding-create-your-first-project
slug: create-your-first-project
title: Create your first project
meta_description: Start a blank project from Project list and enter its code, name, sector, spec disciplines, location, and target completion date.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 5
plans: ["[NEEDS VERIFICATION: exact plan tiers that include Specifications Edit]"]
roles: [Workspace members with Specifications Edit and permission to create projects]
status: In Review
last_verified: '2026-12-15'
related: [onboarding-navigate-specurate, onboarding-take-the-workspace-tour]
prev: onboarding-take-the-workspace-tour
next: project-setup-set-up-regions
tags: [projects, blank-project, project-setup, location]
faq:
  - q: Where do I start if the project list is empty?
    a: Select Create your first project on Project list.
  - q: Can I set my project's region directly?
    a: No. The project takes its region from the selected location.
  - q: Do I need to enter a planned start date?
    a: No. Planned start is optional, but Target completion is required.
---

# Create your first project

## Summary

From **Projects**, open **New project** and start with **Blank project**. Enter the project's required details, then select **Create project**.

## Before you start

[Check the active workspace](find-your-workspace.md). You need Specifications Edit access and permission to create projects in the workspace. Have a project code and name, a sector, at least one spec discipline, a location with a region, and a target completion date.

### When to start a blank project

Use **Blank project** when you're setting up a new job from scratch. If your team is already working on the job in SpeCurate, look for it in **Project list** before creating another one.

### What to have ready

- **Project code** and **Project name** identify the job. Use the code and name your team already uses so people can recognize it in **Project list**.
- **Project sector** and **Spec disciplines** describe the job. Choose the sector that fits the job and the disciplines your team plans to specify.
- **Location** sets the project's region. Use an existing location when it fits the job; if it has no region, resolve that before submitting the project.
- **Target completion** is the date you're working toward. You can leave **Planned start** blank if you don't have a start date yet.

For example, say your team is furnishing a hotel lobby. You might name the project `Harbor Hotel Lobby`, use `HH-LOBBY` as the project code, and select **FF&E** under **Spec disciplines**. Choose the hotel's location and enter the date your team is aiming to complete the project.

## Steps

1. Open **Projects** in the sidebar.
2. On **Project list**, select **New project**, or **Create your first project** if the empty list offers it.

   ![Create your first project button on the empty project list](../../assets/onboarding/project-create-entry.png)

3. In **Create project**, leave **Blank project** selected under **Start from**.

   ![Blank project selected with required fields marked in the Create project form](../../assets/onboarding/project-create-form.png)

4. Enter **Project code** and **Project name**. Use a code and name that are not already in use in the workspace.
5. Choose a **Project sector**, then select at least one option under **Spec disciplines**.
6. Search for and select a **Location** with a region. If you need to create a location and see **Add location**, open it, enter a **Name**, select a **Region**, and select **Add location** to save it to the workspace.

   ![Add location form with Name and Region fields](../../assets/onboarding/project-add-location.png)

   **Add location** saves the location separately, before you create the project.

7. Select a date under **Target completion**.
8. Select **Create project**.

## Expected result

SpeCurate closes the form and opens the new project's **Specifications** page.

That's where you can start building the specification. If you want to organize the project first, continue with [Set up a project](../02-set-up-a-project/).

## Troubleshooting

- If you don't see a way to create a project, confirm the active workspace and ask your workspace admin to check your access.
- If you see **That code is already taken in this workspace.** or **That name is already taken in this workspace.**, use a different code or name.
- If you see **This location has no region. Choose another location, or ask an Admin to set its region.**, select a different location or ask your admin to set the region on that location.

## FAQ

**Where do I start if the project list is empty?**

Select **Create your first project** on **Project list**.

**Can I set my project's region directly?**

No. The project takes its region from the selected location.

**Do I need to enter a planned start date?**

No. **Planned start** is optional, but **Target completion** is required.

## Related articles

- Previous: [Take the workspace tour](take-the-workspace-tour.md).
- Next stage: [Set up a project](../02-set-up-a-project/).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **New project**, **Create your first project**, and the default **Blank project** option | Production [Project list](https://app.specurate.com/projects), [empty-state entry](../../assets/onboarding/project-create-entry.png), and [blank form](../../assets/onboarding/project-create-form.png). Deployed [ProjectsListStates](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsListStates.tsx), [ProjectsToolbar](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsToolbar.tsx), and [CreateProjectDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/CreateProjectDrawer.tsx). |
| Required fields, uniqueness, region derivation, and validation messages | Production [blank form](../../assets/onboarding/project-create-form.png). Deployed [ProjectDetailsForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/ProjectDetailsForm.tsx), [projectDetailErrors](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/model/create-project-store.ts#L520-L547), and [English validation copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L195-L225). |
| **Add location** fields and workspace save | Production [Add location form](../../assets/onboarding/project-add-location.png). Deployed [LocationFormSheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx) and [LocationPicker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationPicker.tsx#L118-L141), which saves the location separately before project submission. |
| Access requirements, submit, and successful blank-project destination | Deployed [ProjectsController.create](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.controller.ts#L381-L390), [CreateProjectDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/CreateProjectDrawer.tsx#L195-L208), and [useCreateProjectApi](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/api/useCreateProjectApi.ts). The success path is code-traced, not observed. |

Last verified in prod: 2026-12-15 by Devin (project entry and forms only).

Self-check: opened the blank project form from both **Create your first project** and **New project**. Entered draft values for the code and name, chose a sector and discipline, and checked the **Add location** form and **Target completion** calendar. Closed the location form without saving and discarded the project draft. No project or location was created.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

[NEEDS VERIFICATION: verify saving a location and submitting a blank project through the Specifications destination with authorized test data. The production test workspace did not list a selectable location, and checking the read-only entry and form did not require creating a location or project. Verify role and plan variants separately.]

Editorial expansion: the field guide uses the deployed form and validation evidence above. The naming advice comes from the deployed [first-project guide copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/guides.json#L47-L63), and **FF&E** is listed in the deployed [discipline labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L232-L237). The example is fictional. No production project or location was created for this expansion.
