---
id: review-manage-public-item-pages
slug: manage-public-item-pages
title: Manage public item pages
meta_description: Let site teams look up individual specs from QR labels, or restrict item pages to people with project access.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 12
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Project members with access to manage project settings]
status: In Review
last_verified: null
related: [review-share-specification-without-a-decision, review-share-a-report-link, review-send-client-review, budget-purchase-project-financials-overview]
prev: review-start-collaboration-draft
next: budget-purchase-project-financials-overview
tags: ["Owner (leaders)", public item pages, project settings, qr labels]
faq:
  - q: "Is this setting workspace-wide?"
    a: "No. It applies to the selected project."
  - q: "Does this revoke public report links?"
    a: "No. Manage report links from Shared links."
  - q: "Where can I find item QR label templates?"
    a: "Open Standards, select Templates, and look for Item QR labels under PDF."
  - q: "Can someone see prices on a public item page?"
    a: "No. Public item pages don't show prices or markup."
---

# Manage public item pages

## Summary

Control whether people outside the project can look up individual FF&E specs from item links or QR labels.
Turn **Public item pages** on to let anyone with a valid link see the public item page, or turn it off to require project access.

### Why/when

Use public item pages when a site crew needs to scan a QR label to check the finish on a lobby pendant without signing in.
If the crew needs a schedule covering several items instead, [share a specification report](share-a-report-link.md).

## Before you start

Check that public access is appropriate for the whole project. This setting applies to the project, not to one fixture or label.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: which plans include public item pages.]
- Role: You need permission to manage the project's settings. [NEEDS VERIFICATION: effective access combinations in production.]

[NEEDS VERIFICATION: The toggle and access behavior are traced to deployed code.
The production settings path, signed-out view, QR-to-item path, and screenshots are pending.]

## Steps

1. Open the intended project's settings.
2. Find the project's access controls: select **User access**.
3. Set who can open item links: turn **Public item pages** on or off. The setting saves when you change it.
4. Check what a site reader sees: open a valid item link or scan a test QR label while signed out.

## Expected result

You see the saved setting under **User access**. When it's on, a signed-out reader with a valid link can see selected item details,
such as the finish or dimensions, and available images. They don't get access to the project or its pricing.

When it's off, the public page is unavailable. Project members can still sign in and open the item if they have access.

### Tips

- Test a label before distributing it. If you turn access off later, test an existing label again while signed out.
- Revoke any PDF report links separately in **Shared links** if those reports should no longer be available.

## Troubleshooting

- **Specification unavailable**: Check that the link is for the intended project and that **Public item pages** is on. If the page is meant to stay private, sign in with project access instead.
- If the toggle goes back to its previous value, the change didn't save. Select **Retry** if offered.
- If you can't change the setting, check your permission to manage the project's settings.

## FAQ

### Is this setting workspace-wide?

No. It applies to the selected project.

### Does this revoke public report links?

No. Manage report links from **Shared links**.

### Where can I find item QR label templates?

Open **Standards**, select **Templates**, and look for **Item QR labels** under **PDF**.

### Can someone see prices on a public item page?

No. Public item pages don't show prices or markup.

## Related articles

- Use-case guide: [Give a stakeholder a specification to read without requesting a decision](give-a-stakeholder-a-specification-to-read-without-requesting-a-decision.md) to compare reports with item pages.
- [Share a specification report by link](share-a-report-link.md) if the reader needs a report covering several items.
- [Prepare and send a client review](send-client-review.md) if the reader needs to respond to selections.
- Next in the journey: [Project Financials: what they are and when to use them](../05-budget-and-purchase/project-financials-what-they-are-and-when-to-use-them.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: The public lookup requires a valid link and, when the viewer is signed out, an enabled public-item setting. The output fields are allow-listed independently of report templates. [Lookup service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.service.ts); [public field allow-list](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.constants.ts).

| Claim | Source |
| --- | --- |
| Limited public fields and separate signed-in project access | [Public item field list](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.constants.ts), [public item view service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.service.ts), and [public page copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/reporting.json). |
| **User access** control, save on toggle, and retry | [Public item pages control](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectPublicItemsControl.tsx) and [project labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json). |
| Signed-out access, item images, and filtered details | [Public item view service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.service.ts) and [public item page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/public-item/ui/PublicItemPage.tsx). |
| Workflow, access gates, and labels | [Project user access settings](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/ProjectUserAccessSection.tsx), [project public item view API](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.controller.ts), and the **Item QR labels** card observed on production [Report templates](https://app.specurate.com/standards/report-templates). |
| The signed-out view requires a valid project item link and an enabled project setting. The signed-in path checks project access separately; the item view includes images but not commercial fields. | Deployed [public item view service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.service.ts#L20-L58) and [public field allow-list](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-items/slots/project-item-public-view.constants.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify exact settings path and save behavior, which fields and instructions a signed-out viewer can see, and the QR-to-item path. Do not toggle settings for a real project.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
