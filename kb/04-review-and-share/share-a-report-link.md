---
id: review-share-a-report-link
slug: share-a-report-link
title: Share a specification report by link
meta_description: Create a shareable link for a specification report and manage access from Shared links.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 7
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Project members with permission to edit the project and access specification reports]
status: In Review
last_verified: null
related: [review-respond-to-client-review, review-start-collaboration-draft]
prev: review-respond-to-client-review
next: review-start-collaboration-draft
tags: [reports, public link, revoke]
faq:
  - q: "Does the recipient need an account?"
    a: "No. Anyone who has an active link can open the report."
  - q: "How long does a link work?"
    a: "Check the Available until date for that link."
  - q: "Where can I revoke a link?"
    a: "Open Shared links, find the report, and select Revoke link."
---

# Share a specification report by link

## Summary

Create a report link from **Specifications** when you want someone to open a report without sending the file. Anyone with the link can open it while it’s available, so share it only with the intended audience.

## Before you start

You need a project and permission to create and share a PDF specification report. Check the report’s contents before copying the link.

### Decide what to include

Use a report link when someone needs to read a record of what you specified, not answer questions about it. For example, send a contractor a report for the areas they're pricing. Review the scope before you share: recipients can forward the link, and anyone who has it can open that report until the link expires or is revoked.

## Steps

1. In **Specifications**, open **Report** and choose **Create PDF report**.
2. Choose the report format and scope.
3. From the PDF report, open **Share this report**.
4. Select **Create link**.
5. Check **Available until** so you know how long the reader can use the link.
6. Select **Copy** and send the link to the intended readers.

### Stop sharing the report

Open **Shared links**, find the link you sent, and select **Revoke link**. Check the report and link before confirming, especially if you have shared more than one report from the project.

## Expected result

The link appears in **Shared links**. The recipient opens the published report in a browser without signing in. The link shows the report you shared, not a live view of the specification. If the specification changes and the recipient needs the updated report, generate and share a new one. Once you revoke the old link, it no longer opens the report.

## Troubleshooting

- **This report isn't available**: the link may have expired or been revoked. Ask the person who shared it for a new link.
- If you can see a link but not copy or revoke it, check your project edit access.

## FAQ

**Does the recipient need an account?**

No. Anyone who has an active link can open the report.

**How long does a link work?**

Check the Available until date for that link.

**Where can I revoke a link?**

Open Shared links, find the report, and select Revoke link.

## Related articles

- Previous: [Respond to a client review](respond-to-client-review.md).
- Next: [Start a collaboration draft](start-collaboration-draft.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| The link opens a published snapshot, and expiry or revocation makes it unavailable | [Public report page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/PublicReportSharePage.tsx) and [report share service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/report-shares/report-shares.service.ts). |
| Workflow, access gates, and labels | [Specifications report actions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx), [report drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportGenerationDrawer.tsx), [share dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportShareModal.tsx), and [public report viewer endpoint](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/report-shares/report-share-view.controller.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify exact PDF-generation and share entry labels, link creation, expiry display, logged-out view and revoke using a non-sensitive report; capture screenshots.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
