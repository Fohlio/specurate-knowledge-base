---
id: project-setup-manage-project-fields-and-tags
slug: manage-project-fields-and-tags
title: Manage project fields and tags
meta_description: Set the Lifecycle, Sector, and Work type options and the workspace tags that every project in SpeCurate can use.
module: Projects & Properties
stage: 02-set-up-a-project
order: 3
plans: ["[NEEDS VERIFICATION: plan tiers that include project field management]"]
roles: ["[NEEDS VERIFICATION: roles that see Project fields; verified with a workspace Owner]"]
status: In Review
last_verified: '2026-12-15'
related: [project-setup-set-up-regions, project-setup-add-a-location]
prev: project-setup-add-a-location
next: project-setup-give-a-team-project-access
tags: [project-fields, lifecycle, sector, work-type, tags, project-setup]
faq:
  - q: What happens to projects when I retire an option?
    a: Retired options stay on existing projects. New projects can't choose them.
  - q: Which fields can I customize?
    a: Lifecycle, Sector, and Work type. You manage tags, regions, and locations from the same Project fields menu.
  - q: Can I combine two tags?
    a: Yes. Manage tags lets you create, rename, recolor, merge, or delete workspace tags.
---

# Manage project fields and tags

## Summary

Project fields are the lists your team picks from on every project: **Lifecycle**, **Sector**, and **Work type**. Tags are workspace labels you add to projects. Set them up once from **Project list** so every new project uses the same choices.

### Choose a field or a tag

Use a field when you want your team to answer the same question about each project. Use a tag for a label that doesn't belong in one of those fields.

| Use | What it tells your team | Example |
| --- | --- | --- |
| **Lifecycle** | Where the work stands | *In progress* |
| **Sector** | What kind of space or business the project serves | *Hospitality* |
| **Work type** | What kind of work you're doing | *Renovation* |
| A tag | What else people should know about this project | *Flagship* |

For a flagship hotel renovation, use the same sector and work type as other hotel renovations. Add a tag for the flagship program rather than creating a separate work type just for that project.

## Before you start

- Open **Projects** in the sidebar.
- Agree with your team on the options and tags you want to share.
- Review the existing choices before adding one. Pick one spelling for each concept, so your team doesn't have to choose between labels such as *Renovation* and *Reno*.

## Steps

### Manage Lifecycle, Sector, and Work type

1. On **Project list**, select **Project fields** (the gear icon next to **New project**).

   ![Project fields menu with Manage project fields, Corporate regions, Locations, and Tags](../../assets/project-setup/project-fields-menu.png)

2. Select **Manage project fields**.
3. Select the **Lifecycle**, **Sector**, or **Work type** tab.

   ![Manage project fields on the Lifecycle tab, listing Draft, In progress, On hold, Completed, and Cancelled](../../assets/project-setup/project-fields-manage.png)

4. To add an option, enter it in **Add option** and select **Add**.
5. To reorder options, drag the handle at the start of a row.
6. To retire an option, select its archive icon.

### Manage tags

1. On **Project list**, select **Project fields**.
2. Select **Tags**.
3. Enter a tag **Name**.
4. Choose a **Color**.
5. Select **Add**.

   ![Manage tags drawer with Name, Color, and Add, and the No tags yet. empty state](../../assets/project-setup/project-tags.png)

[NEEDS VERIFICATION: adding, reordering, and retiring field options, and adding, renaming, merging, and deleting tags, were traced in code but not saved in production, to keep the shared workspace's lists unchanged.]

## Expected result

New options and tags appear in the project form and in project settings. Retired options stay on the projects that already use them.

### Keep the lists easy to use

- **Retire options you no longer offer.** For example, if your team replaces an old lifecycle label, retire it when you're ready to stop using it on new projects. That preserves the label on existing projects.
- **Agree on the tag name to keep before merging duplicates.** This matters most when two teams use different names for the same program.

## Troubleshooting

- **The Project fields icon is missing.** Your role can't manage project fields. Ask a workspace Owner or Admin. [NEEDS VERIFICATION: exact roles that see each menu item.]
- **A tag didn't merge or delete.** You see **Could not merge the tags.** or **Could not delete the tag.** Check your connection and try again.

## FAQ

### What happens to projects when I retire an option?

Retired options stay on existing projects. New projects can't choose them.

### Which fields can I customize?

Lifecycle, Sector, and Work type. You manage tags, regions, and locations from the same Project fields menu.

### Can I combine two tags?

Yes. Manage tags lets you create, rename, recolor, merge, or delete workspace tags.

## Related articles

- [Set up regions](set-up-regions.md)
- [Add and manage locations](add-a-location.md)

## Video

Video needed.

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Project fields** menu items | Production [Project list](https://app.specurate.com/projects) ([screenshot](../../assets/project-setup/project-fields-menu.png)). Deployed [ProjectsToolbar](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/project-list/ProjectsToolbar.tsx#L445-L480); each item shows only when its handler is passed. |
| **Manage project fields** tabs, default Lifecycle options, **Retired options stay on existing projects.**, **Add option** | Production [Manage project fields](../../assets/project-setup/project-fields-manage.png). Deployed [ProjectClassificationManagementDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/ProjectClassificationManagementDrawer.tsx), [ProjectClassificationOptionRow](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-classification/ui/ProjectClassificationOptionRow.tsx), and [English copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L780-L800). |
| **Manage tags** fields, description, merge and delete messages | Production [Manage tags](../../assets/project-setup/project-tags.png). Deployed [English tag copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L699-L740). |
| Retired options stay on existing projects | Production drawer copy only; behavior not exercised. |
| Classification fields versus tags | Existing production field and tag drawers above; deployed [Project info settings copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L308-L350). The hotel example and proposed naming choices are illustrative. |

Last verified in prod: 2026-12-15 by Devin (menus and empty drawers only, as a workspace Owner).

Self-check: opened **Project fields**, **Manage project fields** on each tab, and **Manage tags** in production, then closed them without saving.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]
