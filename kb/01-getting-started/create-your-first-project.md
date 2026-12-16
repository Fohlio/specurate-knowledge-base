---
id: onboarding-create-your-first-project
slug: create-your-first-project
title: Create your first project
meta_description: Set up a blank project for a new job in SpeCurate so you have a place to build its specification.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 5
plans: ["[NEEDS VERIFICATION: exact plan tiers that include Specifications Edit]"]
roles: [Workspace members with Specifications Edit and permission to create projects]
status: In Review
last_verified: '2026-12-15'
related: [onboarding-navigate-specurate, onboarding-take-the-workspace-tour, project-setup-give-a-team-project-access]
prev: onboarding-take-the-workspace-tour
next: onboarding-workspaces-overview
tags: [projects, blank-project, project-setup, location, How-to, Owner (leaders)]
faq:
  - q: Where do I start if the project list is empty?
    a: Select Create your first project if it appears on Project list. If you don't see a create button, ask your workspace admin to check your access.
  - q: Can I set my project's region directly?
    a: No. The project takes its region from the selected location.
  - q: Do I need to enter a planned start date?
    a: No. Planned start is optional, but Target completion is required.
  - q: Can I choose more than one spec discipline?
    a: Yes. Select at least one under Spec disciplines, and choose any others that apply to the job.
  - q: Does Add location also create the project?
    a: No. Add location saves the location to the workspace. To create the project, return to the project form and select Create project.
---

# Create your first project

## Summary

Give a new job its own place to build a specification. From **Projects**, open **New project**,
leave **Blank project** selected, and enter the job details. Select **Create project** to open
the new project's **Specifications** page.

### Why start a blank project?

Use **Blank project** for a new job, such as a hotel lobby renovation you will specify from scratch.

Open an existing job from **Project list** instead. To reuse a prototype, start from one you can access.

## Before you start

You need Edit access to Specifications and permission to create projects in
[the workspace that should hold the job](find-your-workspace.md).

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: confirm which plan tiers include Specifications Edit.]

Have a unique code and name, a sector, a spec discipline, a location with an active region, and
a target completion date. **Planned start** is optional.

## Steps

Start with a blank project, then identify the job, where it takes place, and when it should finish.

1. Find the project list: open **Projects** in the sidebar.
2. Open the project form: select **New project**, or **Create your first project** if the empty list offers it.

   ![Create your first project button on the empty project list](../../assets/onboarding/project-create-entry.png)

3. Start from scratch: leave **Blank project** selected under **Start from**.

   ![Blank project selected with required fields marked in the Create project form](../../assets/onboarding/project-create-form.png)

4. Identify the job by code: enter your team's **Project code**, for example `HH-LOBBY`.
5. Give the job a recognizable name: enter a **Project name**, for example `Harbor Hotel Lobby`.
6. Classify the job: choose its **Project sector**.
7. Define what you'll specify: select at least one option under **Spec disciplines**, such as **FF&E** for lobby furnishings.
8. Set the job's site: select a **Location** with an active region. The project takes its region from that location. If you can't find the site, see [Add a missing location](#add-a-missing-location).
9. Set the finish date: enter a date under **Target completion**.
10. Save the new job: select **Create project**.

### Add a missing location

Add the missing site to the workspace from the **Location** picker without creating the project yet.

1. Open the location form: select **Add location** without entering a search term.

   ![Add location form with Name and Region fields](../../assets/onboarding/project-add-location.png)

2. Identify the site: enter its **Name**.
3. Set the site's region: choose a **Region**.
4. Save the site: select **Add location** in the location form.
5. Confirm the site: check that the new **Location** and its **Region** appear before you continue.

## Expected result

When the save succeeds, the form closes and the new project's **Specifications** page opens.
Opening it as the creator doesn't mean everyone can open it. [Check project access](../02-set-up-a-project/give-a-team-project-access.md)
before handing it off.

[NEEDS VERIFICATION: confirm the save and destination in production with an authorized test project.]

## Troubleshooting

If you can't start or save the project, check the workspace, the project code and name, and the selected location.

| What you see | What to do |
| --- | --- |
| No create button | Confirm you're in the right workspace, then ask your workspace admin to check your access. |
| “That code is already taken in this workspace.”, “That name is already taken in this workspace.”, or “A project with this name already exists.” | Check if the existing project is the job you need. If you're setting up a different job, use a unique code or name. |
| “This location has no region. Choose another location, or ask an Admin to set its region.” | If you chose the wrong site, select the right one. Otherwise, ask an admin to set a region for the site. |

## FAQ

Creating a blank project requires a location with a region and a target completion date.

### Where do I start if the project list is empty?

Select **Create your first project** if it appears on **Project list**. If you don't see a create button, ask your workspace admin to check your access.

### Can I set my project's region directly?

No. The project takes its region from the selected location.

### Do I need to enter a planned start date?

No. **Planned start** is optional, but **Target completion** is required.

### Can I choose more than one spec discipline?

Yes. Select at least one under **Spec disciplines**, and choose any others that apply to the job.

### Does Add location also create the project?

No. **Add location** saves the location to the workspace. To create the project, return to the project form and select **Create project**.

## Related articles

[Learn when to use workspaces](workspaces-what-they-are-and-when-to-use-them.md) before switching
between teams' projects. [Set up regions](../02-set-up-a-project/set-up-regions.md) to organize the
locations your team uses.

- Use-case guide: [Find the project your studio asked you to work on](find-the-project-your-studio-asked-you-to-work-on.md) if the job already exists.
- Previous: [Take the workspace tour](take-the-workspace-tour.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| The location picker uses **Add location** without a search; the named action varies with the search text | Deployed [LocationPicker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationPicker.tsx) and [English location labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/common.json). The picker selects the returned workspace location on success. |
| A duplicate name can be flagged before submit or rejected on save | Deployed [ProjectDetailsForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/ProjectDetailsForm.tsx) renders the availability message; [error mapping](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/api/error-mapper.ts) maps the backend duplicate-name rejection to the submit error. |
| **New project**, **Create your first project**, and the default **Blank project** option | Production [Project list](https://app.specurate.com/projects), [empty-state entry](../../assets/onboarding/project-create-entry.png), and [blank form](../../assets/onboarding/project-create-form.png). Deployed [ProjectsListStates](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsListStates.tsx), [ProjectsToolbar](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsToolbar.tsx), and [CreateProjectDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/CreateProjectDrawer.tsx). |
| Required fields, uniqueness, region derivation, and validation messages | Production [blank form](../../assets/onboarding/project-create-form.png). Deployed [ProjectDetailsForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/ProjectDetailsForm.tsx), [projectDetailErrors](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/model/create-project-store.ts#L520-L547), and [English validation copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L195-L225). |
| **Add location** fields and workspace save | Production [Add location form](../../assets/onboarding/project-add-location.png). Deployed [LocationFormSheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx) and [LocationPicker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationPicker.tsx#L118-L141), which saves the location separately before project submission. |
| Access requirements, submit, and successful blank-project destination | Deployed [ProjectsController.create](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.controller.ts#L381-L390), [CreateProjectDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/CreateProjectDrawer.tsx#L195-L208), and [useCreateProjectApi](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/api/useCreateProjectApi.ts). The success path is code-traced, not observed. |
| A successful save opens the creator's specification but does not establish a teammate's access | Deployed [create success callback](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/api/useCreateProjectApi.ts#L34-L52) and [project access check](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L499-L540). Teammate visibility was not tested. |

Last verified in prod: 2026-12-15 by Devin (project entry and forms only).

Self-check: opened the blank project form from both **Create your first project** and **New project**. Entered draft values for the code and name, chose a sector and discipline, and checked the **Add location** form and **Target completion** calendar. Closed the location form without saving and discarded the project draft. No project or location was created.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

[NEEDS VERIFICATION: verify saving a location and submitting a blank project through the Specifications destination with authorized test data. The production test workspace did not list a selectable location, and checking the read-only entry and form did not require creating a location or project. Verify role and plan variants separately.]

Editorial expansion: the field guide uses the deployed form and validation evidence above. The naming advice comes from the deployed [first-project guide copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/guides.json#L47-L63), and **FF&E** is listed in the deployed [discipline labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L232-L237). The example is fictional. No production project or location was created for this expansion.

Stage 1 review: [NEEDS VERIFICATION: re-check the retained screenshots in production and capture the successful Specifications result. Verify what a teammate with project access sees. No new production walk was run for this revision.]

Walkthrough evidence: the deployed [ProjectDetailsForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/ui/ProjectDetailsForm.tsx) maintains a list of selected disciplines and shows the region derived from the location. The [LocationPicker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationPicker.tsx#L118-L141) and [creation API hook](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/create-project/api/useCreateProjectApi.ts) support the separate location and project outcomes. The expanded walkthrough does not change what was exercised in production.
