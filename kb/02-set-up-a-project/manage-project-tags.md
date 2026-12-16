---
id: project-setup-manage-project-tags
slug: manage-project-tags
title: Manage project tags
meta_description: Create and maintain workspace tags so your team can label related projects without changing how it classifies them.
module: Projects & Properties
stage: 02-set-up-a-project
order: 9
plans: ["[NEEDS VERIFICATION: plan tiers that include project tag management]"]
roles: [Workspace Owner, Workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [project-setup-hotel-renovation-spaces, project-setup-manage-project-fields, project-setup-review-project-settings]
prev: project-setup-manage-project-fields
next: project-setup-give-a-team-project-access
tags: [Owner (leaders), project-tags, project-setup]
faq:
  - q: What happens when I merge two project tags?
    a: Projects using the source tag use the tag you chose to keep instead.
  - q: Does deleting a tag delete any projects?
    a: No. It removes the tag from projects that use it.
  - q: Does adding a workspace tag apply it to a project?
    a: No. Creating the tag makes it available to select on a project.
---

# Manage project tags

## Summary

Give related projects a shared label without changing how your team classifies them. Use **Manage tags** to create a workspace tag, update its name or color, or clean up tags your team no longer needs.

### When to use a tag

Use a tag for something that cuts across project types. For example, label a hotel lobby renovation and a new hotel fit-out *Flagship* to show they belong to the same program. Keep **Work type** for the kind of work each project involves.

## Before you start

Check for an existing tag with the same meaning. If you're combining duplicates, agree on which name to keep before merging them.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: plan tiers that include project tag management.]
- Role: Workspace Owner or Admin for the **Manage tags** drawer. The drawer was observed in production as a workspace Owner; the Admin role is supported by deployed code.

## Steps

### Open the workspace tag list

1. Open **Projects** in the sidebar.
2. On **Project list**, open **Project fields**, the gear next to **New project**.

   ![Project fields menu with Tags among its choices](../../assets/project-setup/project-fields-menu.png)

3. Select **Tags**.

### Create a tag

1. Enter a **Name**.
2. Choose a **Color**.
3. Select **Add**.

   ![Manage tags drawer with Name, Color, and Add, and the No tags yet. empty state](../../assets/project-setup/project-tags.png)

### Combine duplicate tags

1. Select the merge action on the tag you want to replace.
2. Under **Merge into**, choose the tag you want to keep.
3. Select **Merge**.

To rename or recolor a tag, use its edit action. To remove a tag instead of replacing it, use its delete action and review the number of affected projects before confirming.

## Expected result

A new tag becomes available for your team to select on projects. After a merge, projects using the source tag use the target tag instead. Deleting a tag removes the label from affected projects.

[NEEDS VERIFICATION: save a tag, rename and recolor it, merge and delete tags, and verify the effects on project assignments in production. The prior session closed the drawer without saving.]

## Troubleshooting

- If you don't see **Tags** under **Project fields**, check that you're in the right workspace. If you aren't a workspace Owner or Admin, ask one to make the change in **Manage tags**.
- If you see **Could not merge the tags.** or **Could not delete the tag.**, the app couldn't confirm the change. Check the tag list before retrying.

## FAQ

### What happens when I merge two project tags?

Projects using the source tag use the tag you chose to keep instead.

### Does deleting a tag delete any projects?

No. It removes the tag from projects that use it.

### Does adding a workspace tag apply it to a project?

No. Creating the tag makes it available to select on a project.

## Related articles

- Use-case guide: [Set up the spaces for a hotel renovation](set-up-the-spaces-for-a-hotel-renovation.md).
- [Set up a project](README.md)
- [Manage project fields](manage-project-fields.md)
- [Review project settings](review-project-settings.md)

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Tags** in the **Project fields** menu | Production [Project list](https://app.specurate.com/projects) ([screenshot](../../assets/project-setup/project-fields-menu.png)) and deployed [ProjectsToolbar](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsToolbar.tsx#L445-L480). |
| **Manage tags** fields, description, merge and delete messages | Production [Manage tags](../../assets/project-setup/project-tags.png). Deployed [English tag copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L699-L740) and [tag drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectTagsManagementDrawer.tsx). |
| Classification fields versus tags | Existing production field and tag drawers; deployed [Project info settings copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L308-L350). The hotel example and proposed naming choices are illustrative. |
| Owner or Admin access to **Manage tags**; merge and delete effects | Deployed [ProjectsPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/_components/ProjectsPage.tsx#L364-L365), [workspace authority](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/workspace-license/model/useWorkspaceAuthority.ts#L26-L40), [tag endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-tags/project-tags.controller.ts#L61-L139), and [tag service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-tags/project-tags.service.ts). |

Last verified in prod: 2026-12-15 by Devin (menu and empty drawer only, as a workspace Owner).

Self-check: opened **Project fields** and **Manage tags**, then closed the drawer without saving.

Human-edited sections: None.

Gap classification: Split from Manage project fields and tags, originally NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided; verify Admin and plan variants.]
