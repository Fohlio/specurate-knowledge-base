---
id: project-setup-overview
slug: project-setup-what-it-is-and-when-to-use-it
title: "Project setup: what it is and when to use it"
meta_description: Learn how project leads set up a SpeCurate job, choose its site, organize its spaces, and check team access before specifying.
module: Projects & Properties
stage: 02-set-up-a-project
order: 1
plans: ["[NEEDS VERIFICATION: plan tiers for project creation, areas, and team access]"]
roles: [Workspace Owners and Admins, Workspace members with the required Specifications and project access]
status: In Review
last_verified: null
related: [onboarding-create-your-first-project, project-setup-hotel-renovation-spaces, project-setup-team-site-access, project-setup-prototypes-overview, project-setup-review-project-settings]
prev: onboarding-find-your-studios-project
next: project-setup-hotel-renovation-spaces
tags: [Owner (leaders), project-setup, feature-overview]
faq:
  - q: What's the difference between a location and an area?
    a: A location is the property or site for the project. An area is a space inside the project, such as a floor or room.
  - q: Do I start a new project if my team already has a spec for the job?
    a: No. Open the existing job and review its project settings instead.
  - q: Does creating a project give my whole team access?
    a: No. Check which projects your teammates can open before handing over the job.
---

# Project setup: what it is and when to use it

## Summary

Set up a job so your team knows which property and spaces its FF&E specification covers. Project setup brings together the job's details, site, area structure, and access decisions before people start specifying.

### What project setup covers

A project is one job. A location is the property it takes place at, and a region is a workspace-level grouping for sites. Areas are spaces inside the job, such as a floor, lobby, or guest room.

### Why set up the job first

- Use the project name and code so your team can find the same job.
- Reuse a saved location to identify the property rather than creating another site record.
- Organize areas so the spec team has named spaces to use when assigning item quantities.
- Check access separately so you know who can open the job before handing it off.

### When to set up a new job

Create a project when the work needs its own specification. If the job already exists, [review its project settings](review-project-settings.md). For repeatable jobs, [consider a project prototype](project-prototypes-what-they-are-and-when-to-use-them.md) instead of starting from a blank project each time.

### Example scenario

A small design studio wins an FF&E renovation at a hotel where it previously worked. The lead starts a separate job for the guest rooms, reuses the hotel's location, and plans the floors and rooms before the team specifies bedside lighting.

[NEEDS VERIFICATION: save a project in production and verify its location, region, area structure, and access settings. The saves in this scenario were traced in deployed code.]

## Before you start

Know which workspace should hold the job, which site it uses, and who will need to work on it.

- Article type: Feature overview
- Persona: Owner (leaders)
- Roles: Creating a project requires Specifications Edit and permission to create projects. Editing areas also requires a writable project. Changing a team's geographic scope is for workspace Owners and Admins. [NEEDS VERIFICATION: confirm role and license variants in production.]
- Plans: [NEEDS VERIFICATION: confirm plan tiers for project creation, areas, and team access.]

## Steps

Start by identifying the job and property, then use the setup guide that fits what you need next.

- Give a new job its own specification: [Create your first project](../01-getting-started/create-your-first-project.md).
- Record a property you don't have yet: [Add and manage locations](add-a-location.md).
- Check the setup for a job that already exists: [Review project settings](review-project-settings.md).
- Organize a job by floor or room: [Set up the spaces for a hotel renovation](set-up-the-spaces-for-a-hotel-renovation.md).
- Prepare to hand off jobs at selected properties: [Give a project team access to the sites it works on](give-a-project-team-access-to-the-sites-it-works-on.md).

## Expected result

The setup is ready to hand off when you can identify the right project and property, see its planned spaces, and confirm that the teammates who need it can open it. Check the member's view separately from your own.

## Troubleshooting

If you can't find an existing project, check the active workspace and your own access before creating another copy. See [What to do when a project won't open](../07-troubleshoot/open-an-unavailable-project.md).

## FAQ

Use the project for the job, the location for the property, and areas for the spaces you specify.

### What's the difference between a location and an area?

A location is the property or site for the project. An area is a space inside the project, such as a floor or room.

### Do I start a new project if my team already has a spec for the job?

No. Open the existing job and review its project settings instead.

### Does creating a project give my whole team access?

No. Check which projects your teammates can open before handing over the job.

## Related articles

Once the property is set, [organize the project's spaces](set-up-the-spaces-for-a-hotel-renovation.md) before you [find products and materials in Catalog](../03-build-specifications/find-products-and-materials-in-catalog.md).

- Stage index: [Set up a project](README.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| A blank project has a name, code, and location, and takes its region from the selected location | [Project creation Evidence Log](../01-getting-started/create-your-first-project.md#evidence-log) records the production form and deployed save path. [Location Evidence Log](add-a-location.md#evidence-log) records a successful production location save. |
| Project settings groups project info, areas, and user access | [Project settings Evidence Log](review-project-settings.md#evidence-log) traces the tabs and entry point at deployed frontend SHA `816565bb19d828c95dc378125af44f0e15656f2d`; not walked in production. |
| Areas name the spaces used for item quantities | [Areas setup Evidence Log](set-up-the-spaces-for-a-hotel-renovation.md#evidence-log) and [quantity matrix Evidence Log](../03-build-specifications/assign-item-quantities-by-area.md#evidence-log); code-traced only. |
| Project creation, area editing, and team scope have separate access rules | [Project creation Evidence Log](../01-getting-started/create-your-first-project.md#evidence-log), [area editing Evidence Log](set-up-the-spaces-for-a-hotel-renovation.md#evidence-log), and [team access Evidence Log](give-a-project-team-access-to-the-sites-it-works-on.md#evidence-log). |

Last verified in prod: not independently exercised for this draft.

Human-edited sections: None.

Gap classification: NEW in this repo.
