---
id: review-manage-public-item-pages
slug: manage-public-item-pages
title: Manage public item pages
meta_description: Check whether public item pages are enabled for a project and understand the effect of changing the setting.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 9
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Project members with access to manage project settings]
status: In Review
last_verified: null
related: [review-start-collaboration-draft]
prev: review-start-collaboration-draft
next: budget-purchase-build-project-budget
tags: [public item pages, project settings, qr labels]
faq:
  - q: "Is this setting workspace-wide?"
    a: "No. It applies to the selected project."
  - q: "Does this revoke public report links?"
    a: "No. Manage report links from Shared links."
  - q: "Where can I find item QR label templates?"
    a: "Open Standards, select Templates, and look for Item QR labels under PDF."
---

# Manage public item pages

## Summary

Use **Public item pages** in the project’s settings to control public access to that project’s item pages. This setting is separate from report links and client review invitations.

A public item page is a way for someone to look up one specification item without project access. It can be useful for a site team working from printed QR labels. A **QR label** gives a reader a way to open the item link; **Public item pages** controls whether links like that work for signed-out readers in the selected project. The setting doesn't give readers a project membership.

| If readers need… | Use |
| --- | --- |
| Look up one item at a time from its QR label | **Public item pages**. |
| Read a prepared specification covering several items | [Share a specification report by link](share-a-report-link.md). |
| Make decisions on a proposal | [Client review](send-client-review.md). |

## Before you start

You need access to manage settings for the specific project. Check who needs the public item pages before changing the setting.

### Decide whether item pages should be public

Use public item pages when someone without project access needs to look up an individual item. For example, a site team could scan the QR label for a fixture to check its specification. The item page shows item details and images when available. Since the setting applies to the whole project rather than one label, check what a signed-out reader can see before distributing labels.

## Steps

1. Open the project settings and select **User access**.
2. Find **Public item pages** and turn it on or off for this project. The change saves when you toggle it.
3. If you use item QR labels, check what an intended reader can open when signed out.

### Pick the access setting for the audience

| Setting | What to expect |
| --- | --- |
| On | A signed-out reader with a valid link can see the item's public specification page. Use this only if those details can be shared beyond the project team. |
| Off | The public route no longer opens for a signed-out reader. A project member can still sign in and open the item if they have access. |

The public page shows a limited selection of item details, such as dimensions, finish, and material when present, plus available images. It isn't the full specifications table and doesn't include private cost or markup fields. Check a sample while signed out before distributing any labels, rather than using your own signed-in view as evidence of what others see.

## Expected result

With the setting on, a signed-out reader can open a valid public item link. Turning it off stops signed-out access to those pages. It does not manage **Shared links** for PDF reports or send invitations for client review.

### After distributing labels

If the pages should no longer be public, turn off **Public item pages** for that project. Check one existing link again while signed out. Changing the setting applies to the project, not just the label you're testing. If you also shared a PDF report, manage that report separately in **Shared links**.

### Example: Check an installed lobby fixture

A site team needs to look up the specified finish for a lobby pendant. Before handing out QR labels, check the intended project's **Public item pages** setting and open a test label while signed out. Confirm the page identifies the right item and shows the detail the site team needs. If the whole project shouldn't have public item pages, don't turn the setting on just for one label; choose a different sharing workflow for the approved information.

## Troubleshooting

- If the setting is unavailable, check that you can manage the project’s settings.
- If a public item page does not open, confirm the project setting and check that the link refers to an item in the intended project.
- If the toggle goes back to its previous setting after you change it, the change didn't save. Use **Retry** if offered.

- **Specification unavailable**: Check whether the link belongs to the intended project and whether that project allows public item pages. If you're a project member, sign in and check your access.
- **What if a field I can see in Specifications isn't on the page?** The public page shows a limited set of item details. Don't assume it will show every field from the project.

## FAQ

**Is this setting workspace-wide?**

No. It applies to the selected project.

**Does this revoke public report links?**

No. Manage report links from Shared links.

If you're ending both kinds of access, check the project setting and each report link independently. Changing one doesn't close the other.

**Where can I find item QR label templates?**

Open Standards, select Templates, and look for Item QR labels under PDF.

## Related articles

- Previous: [Start a collaboration draft](start-collaboration-draft.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Limited public fields and separate signed-in project access | [Public item field list](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.constants.ts), [public item view service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.service.ts), and [public page copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/reporting.json). |
| **User access** control, save on toggle, and retry | [Public item pages control](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectPublicItemsControl.tsx) and [project labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json). |
| Signed-out access, item images, and filtered details | [Public item view service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.service.ts) and [public item page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/public-item/ui/PublicItemPage.tsx). |
| Workflow, access gates, and labels | [Project user access settings](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectUserAccessSection.tsx), [project public item view API](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.controller.ts), and the **Item QR labels** card observed on production [Report templates](https://app.specurate.com/standards/report-templates). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify exact settings path and save behavior, which fields and instructions a signed-out viewer can see, and the QR-to-item path. Do not toggle settings for a real project.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
