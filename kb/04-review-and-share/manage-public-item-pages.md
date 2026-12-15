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

## Before you start

You need access to manage settings for the specific project. Check who needs the public item pages before changing the setting.

### Decide whether item pages should be public

Use public item pages when someone without project access needs to look up an individual item. For example, a site team could scan the QR label for a fixture to check its specification. The item page shows item details and images when available. Since the setting applies to the whole project rather than one label, check what a signed-out reader can see before distributing labels.

## Steps

1. Open the project settings and select **User access**.
2. Find **Public item pages** and turn it on or off for this project. The change saves when you toggle it.
3. If you use item QR labels, check what an intended reader can open when signed out.

## Expected result

With the setting on, a signed-out reader can open a valid public item link. Turning it off stops signed-out access to those pages. It does not manage **Shared links** for PDF reports or send invitations for client review.

## Troubleshooting

- If the setting is unavailable, check that you can manage the project’s settings.
- If a public item page does not open, confirm the project setting and check that the link refers to an item in the intended project.
- If the toggle goes back to its previous setting after you change it, the change didn't save. Use **Retry** if offered.

## FAQ

**Is this setting workspace-wide?**

No. It applies to the selected project.

**Does this revoke public report links?**

No. Manage report links from Shared links.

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
| **User access** control, save on toggle, and retry | [Public item pages control](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectPublicItemsControl.tsx) and [project labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json). |
| Signed-out access, item images, and filtered details | [Public item view service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.service.ts) and [public item page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/public-item/ui/PublicItemPage.tsx). |
| Workflow, access gates, and labels | [Project user access settings](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectUserAccessSection.tsx), [project public item view API](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.controller.ts), and the **Item QR labels** card observed on production [Report templates](https://app.specurate.com/standards/report-templates). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify exact settings path and save behavior, which fields and instructions a signed-out viewer can see, and the QR-to-item path. Do not toggle settings for a real project.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
