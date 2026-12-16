---
id: review-share-a-report-link
slug: share-a-report-link
title: Share a specification report by link
meta_description: Give a contractor or vendor a specification report to read without signing in, and revoke the link when access should end.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 10
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Project members with permission to edit the project and access specification reports]
status: In Review
last_verified: null
related: [review-share-specification-without-a-decision, review-send-client-review, review-manage-public-item-pages]
prev: review-respond-to-client-review
next: review-start-collaboration-draft
tags: [Designers, reports, public link, revoke]
faq:
  - q: "Does the recipient need an account?"
    a: "No. Anyone who has an active link can open the report."
  - q: "How long does a link work?"
    a: "Check the date in Share this report or the Available until column in Shared links."
  - q: "Where can I revoke a link?"
    a: "Open Shared links, find the report, and select Revoke link."
  - q: "Will the link show changes I make to the spec?"
    a: "No. Generate and share a new report if readers need the revised spec."
---

# Share a specification report by link

## Summary

Give someone a copy of your FF&E spec to read without giving them project access.
Share a PDF report from **Specifications**; anyone with the active link can open that version without signing in.

### Why/when

Use a report link when a contractor needs the guest-room lighting schedule for pricing, not to approve the fixtures.
If you need the client to record decisions on specific selections, [send a client review](send-client-review.md) instead.

## Before you start

Open the project with the items you want to report on. Decide what the recipient should see before sharing;
the link can be forwarded.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: which plan tiers support sharing PDF report links.]
- Role: You need access to specification reports and permission to edit the project. [NEEDS VERIFICATION: effective access combinations in production.]

[NEEDS VERIFICATION: The steps are traced to deployed code. Link creation, signed-out access,
revocation, and screenshots are pending in production.]

## Steps

1. Find the report actions: open **Report** in **Specifications**.
2. Open the PDF setup: select **Create PDF report**.
3. Set what the report covers: choose the items the reader needs.
4. Set the report layout: select a template.
5. Check what the reader will see: select **Preview** and confirm the report shows only the intended items and fields.
6. Publish the report by link: select **Share** in the preview.
7. Check when access ends: read **Available until** in **Share this report**.
8. Get the URL: select **Copy**.
9. Send the report: paste the link into a message to the intended readers.

## Expected result

You can find the link in **Shared links**. The recipient sees the report as it was when you shared it,
not a live project sheet or a form for submitting decisions.

### Tips

- Tell the reader what the report covers and when the link expires.
- To stop access early, find the right report in **Shared links**, select **Revoke link**, and confirm.
- If the fixture schedule changes, preview and share a new report. Revoke the old link if readers should no longer use that version.

## Troubleshooting

- **This report isn't available**: The link may have expired or been revoked. Ask the person who shared it for a new link.
- **You can only view this project, so you can’t share a link to it.** Ask a project editor to share the report or check your project access.
- **The link couldn't be revoked. Try again.** Check that you still have project edit access and retry.
- **Some selected items were removed from the project. Select the items again and create the report.** Check the new preview before sharing.

## FAQ

### Does the recipient need an account?

No. Anyone who has an active link can open the report.

### How long does a link work?

Check the date in **Share this report** or the **Available until** column in **Shared links**.

### Where can I revoke a link?

Open **Shared links**, find the report, and select **Revoke link**.

### Will the link show changes I make to the spec?

No. Generate and share a new report if readers need the revised spec.

## Related articles

- Use-case guide: [Give a stakeholder a specification to read without requesting a decision](give-a-stakeholder-a-specification-to-read-without-requesting-a-decision.md).
- [Manage public item pages](manage-public-item-pages.md) when a site crew needs to look up individual items by QR label.
- [Prepare and send a client review](send-client-review.md) when a client needs to record decisions.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: **Share** in the preview publishes the snapshot before opening the modal. **Create link** is the fallback when there is no live link in that modal. [Report drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportGenerationDrawer.tsx); [share modal](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportShareModal.tsx); [snapshot publishing and access](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/report-shares/report-shares.service.ts).

| Claim | Source |
| --- | --- |
| Reader access, link status, project edit controls, and regeneration guidance | [Report labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/reporting.json), [revoke confirmation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportShareRevokeDialog.tsx), and the public report and share service sources below. |
| The link opens a published snapshot, and expiry or revocation makes it unavailable | [Public report page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/PublicReportSharePage.tsx) and [report share service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/report-shares/report-shares.service.ts). |
| Workflow, access gates, and labels | [Specifications report actions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx), [report drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportGenerationDrawer.tsx), [share dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportShareModal.tsx), and [public report viewer endpoint](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/report-shares/report-share-view.controller.ts). |
| The **Share** action in the preview publishes the link before **Share this report** opens. **Create link** is the modal fallback when there is no live link, not a step after sharing from the preview. | Deployed [share handler](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportGenerationDrawer.tsx#L652-L661), [preview action](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportGenerationDrawer.tsx#L1205-L1216), and [modal branches](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportShareModal.tsx#L104-L140). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify exact PDF-generation and share entry labels, link creation, expiry display, logged-out view and revoke using a non-sensitive report; capture screenshots.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
