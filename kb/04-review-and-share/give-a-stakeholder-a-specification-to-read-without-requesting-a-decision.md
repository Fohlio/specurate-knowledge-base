---
id: review-share-specification-without-a-decision
slug: give-a-stakeholder-a-specification-to-read-without-requesting-a-decision
title: "Give a stakeholder a specification to read without requesting a decision"
meta_description: Share a scoped PDF specification report by link, check when access ends, and replace the report if the specification changes.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 3
plans: ["[NEEDS VERIFICATION: plan tiers for PDF specification reports and report share links]"]
roles: [Project members with permission to edit the project and access specification reports]
status: In Review
last_verified: null
related: [review-and-sharing-options-overview, review-get-decisions-on-guest-room-selections, review-discuss-specification-items, review-share-a-report-link, review-send-client-review, review-manage-public-item-pages, budget-purchase-request-supplier-quotes]
prev: review-get-decisions-on-guest-room-selections
next: review-discuss-specification-items
tags: [Designers, Use-case guide, specification-reports, sharing]
faq:
  - q: Does the reader need an account to open the report?
    a: No. Anyone who has the active link can read the report in a browser without signing in, including someone the link was forwarded to.
  - q: Will the link show changes I make to the specification later?
    a: No. The link opens the report you shared. Generate a new report and share its link if the reader needs the updated specification.
  - q: Can I use the report link to collect the reader's approval?
    a: No. The report is for reading. Use a client review if you need an invited recipient to respond to specific items.
---

# Give a stakeholder a specification to read without requesting a decision

## Summary

Give a stakeholder the part of your FF&E specification they need to read without asking them to make a decision. Generate a PDF report for that scope and share its link; it opens the report you shared, not the live specification.

### Why share a report?

A reader who's checking a schedule for reference doesn't need approval controls. A scoped report lets you check which items and fields the reader will receive before you send the link.

### Good for

- Giving a contractor the guest-room lighting schedule for reference while they prepare pricing.
- Sending the project lead a reference copy of the finishes included in the current issue.
- Giving a site coordinator a set of fixtures to read together, instead of links to individual items.

### Example scenario

A designer on a fictional hotel refresh needs to give a contractor the guest-room lighting schedule, not the lobby schedule. They check the PDF preview, share its link, and generate a replacement report if the fixture list changes.

[NEEDS VERIFICATION: confirm report generation, link creation, and signed-out access in production.]

## Before you start

Choose the items and fields the reader needs, and check that the report can be shared with anyone who might receive a forwarded link. If access must be limited to a specific person, don't treat a report link as recipient-restricted.

- Article type: Use-case guide
- Persona: Designers
- Roles: Project members with project edit and specification report access. [NEEDS VERIFICATION: confirm sender permissions and logged-out reader access in production.]
- Plans: [NEEDS VERIFICATION: confirm plan tiers for report generation and sharing.]
- Time to complete: [NEEDS VERIFICATION: time generating, checking, and sharing a scoped PDF report in production.]

## Steps

Generate the PDF for the intended scope, check what it contains, then share the link with the intended reader.

1. Start the report: in **Specifications**, open **Report** and choose **Create PDF report**.
2. Limit the scope: choose the report format and scope for the guest-room fixtures.
3. Check the generated preview: confirm it shows the right items and fields and leaves out anything the reader doesn't need.
4. Publish the snapshot: select **Share** in the preview. SpeCurate opens **Share this report** with the link when it's ready.
5. Check when access ends: read **Available until** before offering access for a particular period.
6. Send the link: select **Copy** and tell the recipient which part of the specification the report covers. See [Share a specification report by link](share-a-report-link.md) for access management.

### Tips from the team

- Recommendation: name the report scope and issue in the message so the recipient can tell which schedule they're reading.
- Recommendation: check the link while signed out using a non-sensitive test report before relying on it for a handoff.
- Recommendation: if the recipient needs revised values or a changed selection, preview a freshly generated report. Revoke the old link if readers should no longer use that version.

### Things to know

- A report link doesn't ask for item decisions. Use [Client review](send-client-review.md) when invited recipients need to accept or refuse items.
- Use a report for a schedule or set of selections. Use [public item pages](manage-public-item-pages.md) for limited details about one item, such as from a QR label when public access is on.
- Manage report links in **Shared links**, separately from the project setting for **Public item pages**.

[NEEDS VERIFICATION: confirm the report controls, expiry display, revoke behavior, and signed-out public item access in production.]

## Expected result

The stakeholder can open the shared report in a browser without signing in while the link is active. They see a snapshot of the report you generated, with no approval or item review controls.

## Troubleshooting

Check whether the reader has the right report and whether its link is still active.

- “This report isn't available”: check the link in **Shared links**. If it expired or was revoked, create a new link if the existing report is still the right version.
- The report has outdated selections: generate a new report from the current specification. A new link to the old report doesn't update it.
- You can't copy or revoke the link: check your project edit access. If you need to stop access, confirm **Revoke link** succeeds before telling readers the link is closed.

## FAQ

A specification report link is for reading a particular report, not following changes or submitting decisions.

### Does the reader need an account to open the report?

No. Anyone who has the active link can read the report in a browser without signing in, including someone the link was forwarded to.

### Will the link show changes I make to the specification later?

No. The link opens the report you shared. Generate a new report and share its link if the reader needs the updated specification.

### Can I use the report link to collect the reader's approval?

No. The report is for reading. Use a client review if you need an invited recipient to respond to specific items.

## Related articles

Use [Share a specification report by link](share-a-report-link.md) for sharing and revocation. If a teammate needs to clarify a line before you share it, [discuss the item in Specifications](discuss-specification-items.md). If you need supplier pricing rather than a reference copy, [request supplier quotes](../05-budget-and-purchase/request-supplier-quotes.md).

- [Compare review and sharing options](review-and-sharing-options-what-they-are-and-when-to-use-them.md).
- [Manage public item pages](manage-public-item-pages.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: Code-traced against the pinned deployment. The preview **Share** action creates the browser-viewable report snapshot before the modal opens. [Report drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/ReportGenerationDrawer.tsx); [snapshot service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/report-shares/report-shares.service.ts).

| Claim | Source |
| --- | --- |
| PDF generation entry, share controls, expiry, revocation, and sender access | [Report link Evidence Log](share-a-report-link.md#evidence-log), including deployed [Specifications report actions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/specifications-toolbar-actions.tsx), report drawer, and share labels. Code-traced; there is no verified Stage 4 report screenshot to reuse. |
| Active link opens the published snapshot in a browser, not a PDF attachment; expiry or revocation makes it unavailable | The [report link Evidence Log](share-a-report-link.md#evidence-log) points to the deployed [public report page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/reporting/ui/PublicReportSharePage.tsx), which renders a public preview frame, and [report share service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/report-shares/report-shares.service.ts), which serves the stored document. Code-traced. |
| Public item pages show a limited set of item details and have a separate project setting | [Public item pages Evidence Log](manage-public-item-pages.md#evidence-log), including the deployed public view service and settings control. Code-traced. |
| Framing: giving someone a report to read is different from requesting item decisions | [Proposed value propositions](../value-props.md), “Ask clients to decide on specific items,” explicitly distinguishes client review from report links. See the [report link](share-a-report-link.md#evidence-log) and [client review recipient](respond-to-client-review.md#evidence-log) Evidence Logs for the workflow difference. |

Last verified in prod: Not independently walked end to end; evidence is deployed code.

Human-edited sections: None.

Gap classification: NEW in this repo.

[NEEDS VERIFICATION: compare against the previous Help Center; capture a safe scoped report, verify link creation and expiry display, check the signed-out viewer and revocation, and confirm plan, roles, and completion time.]
