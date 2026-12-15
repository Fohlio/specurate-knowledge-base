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

## Steps

1. In **Specifications**, open **Report** and choose **Create PDF report**. Choose the report format and scope.
2. From the PDF report, open **Share this report** and select **Create link**.
3. Check the **Available until** date and use **Copy** to copy the link.
4. To remove access later, open **Shared links**, find the link, and select **Revoke link**.

## Expected result

The report link appears in **Shared links**. If you revoke it, people who have that link can no longer open the report.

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
| Workflow, access gates, and labels | [Specifications report actions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx), [report drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportGenerationDrawer.tsx), [share dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportShareModal.tsx), and [public report viewer endpoint](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/report-shares/report-share-view.controller.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify exact PDF-generation and share entry labels, link creation, expiry display, logged-out view and revoke using a non-sensitive report; capture screenshots.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
