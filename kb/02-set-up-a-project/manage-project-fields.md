---
id: project-setup-manage-project-fields
slug: manage-project-fields
title: Manage project fields
meta_description: Set shared Lifecycle, Sector, and Work type options so your team classifies projects consistently in SpeCurate.
module: Projects & Properties
stage: 02-set-up-a-project
order: 8
plans: ["[NEEDS VERIFICATION: plan tiers that include project field management]"]
roles: [Workspace Owner, Workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [project-setup-hotel-renovation-spaces, project-setup-manage-project-tags, project-setup-review-project-settings]
prev: project-setup-add-a-location
next: project-setup-manage-project-tags
tags: [Owner (leaders), project-fields, lifecycle, sector, work-type, project-setup]
faq:
  - q: Which project fields can I customize?
    a: You can manage the available options for Lifecycle, Sector, and Work type.
  - q: What happens to existing projects when I retire an option?
    a: Projects that already use the option keep it. You can't choose it for new projects.
  - q: When should I use a tag instead of a field option?
    a: Use a tag for a label that doesn't describe the project's stage, sector, or type of work, such as Flagship.
---

# Manage project fields

## Summary

Give your team the same choices when they classify projects. Manage the workspace's **Lifecycle**, **Sector**, and **Work type** options from **Project list**.

### When to change the choices

Use a field when you want your team to answer the same question about every project. For a hotel lobby renovation, for example, you might use *In progress* for **Lifecycle**, *Hospitality* for **Sector**, and *Renovation* for **Work type**. Use a [project tag](manage-project-tags.md) for a label such as *Flagship* instead.

## Before you start

Review the existing options with your team. Choose one label for each concept so people don't have to pick between *Renovation* and *Reno*.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: plan tiers that include project field management.]
- Role: Workspace Owner or Admin. The menu was observed in production as a workspace Owner; the Admin role is supported by deployed code.

## Steps

### Find the field you want to change

1. Open **Projects** in the sidebar.
2. On **Project list**, open **Project fields**, the gear next to **New project**.

   ![Project fields menu with Manage project fields, Corporate regions, Locations, and Tags](../../assets/project-setup/project-fields-menu.png)

3. Select **Manage project fields**.
4. Choose **Lifecycle**, **Sector**, or **Work type**.

   ![Manage project fields on the Lifecycle tab, listing Draft, In progress, On hold, Completed, and Cancelled](../../assets/project-setup/project-fields-manage.png)

### Add a shared option

1. Enter a label in **Add option**.
2. Select **Add**.

### Reorder or retire a choice

- Change the display order: Drag the handle at the start of the option's row.
- Stop offering an option on new projects: Select **Retire**, the archive icon on its row.

## Expected result

Your team can pick active options in the project form and in **Project settings**. Retiring an option leaves it on projects that already use it.

[NEEDS VERIFICATION: save an option, reorder and retire it, and walk the create and settings forms in production. The prior session closed the drawers without saving.]

## Troubleshooting

- If you don't see **Manage project fields**, confirm you're in the right workspace. If you aren't a workspace Owner or Admin, ask one to make the change.
- If you see **This label is already in use.**, check the existing options before adding another. The label is already in the field's list.

## FAQ

### Which project fields can I customize?

You can manage the available options for **Lifecycle**, **Sector**, and **Work type**.

### What happens to existing projects when I retire an option?

Projects that already use the option keep it. You can't choose it for new projects.

### When should I use a tag instead of a field option?

Use a [tag](manage-project-tags.md) for a label that doesn't describe the project's stage, sector, or type of work, such as *Flagship*.

## Related articles

- Use-case guide: [Set up the spaces for a hotel renovation](set-up-the-spaces-for-a-hotel-renovation.md).
- [Set up a project](README.md)
- [Manage project tags](manage-project-tags.md)
- [Review project settings](review-project-settings.md)

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Project fields** menu items | Production [Project list](https://app.specurate.com/projects) ([screenshot](../../assets/project-setup/project-fields-menu.png)). Deployed [ProjectsToolbar](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsToolbar.tsx#L445-L480); each item shows only when its handler is passed. |
| **Manage project fields** tabs, default Lifecycle options, **Retired options stay on existing projects.**, **Add option** | Production [Manage project fields](../../assets/project-setup/project-fields-manage.png). Deployed [ProjectClassificationManagementDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/ProjectClassificationManagementDrawer.tsx), [ProjectClassificationOptionRow](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/ProjectClassificationOptionRow.tsx), and [English copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L780-L800). |
| Retired options stay on existing projects | Production drawer copy only; behavior not exercised. |
| Classification fields versus tags | Existing production field and tag drawers; deployed [Project info settings copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L308-L350). The hotel example and proposed naming choices are illustrative. |
| Owner or Admin management access | Deployed [ProjectsPage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/_components/ProjectsPage.tsx#L364-L365), [workspace authority](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/workspace-license/model/useWorkspaceAuthority.ts#L26-L40), and [classification endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-classifications/project-classifications.controller.ts#L48-L93). |

Last verified in prod: 2026-12-15 by Devin (menu and drawer only, as a workspace Owner).

Self-check: opened **Project fields** and **Manage project fields** on each tab, then closed the drawer without saving.

Human-edited sections: None.

Gap classification: Split from Manage project fields and tags, originally NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided; verify Admin and plan variants.]
