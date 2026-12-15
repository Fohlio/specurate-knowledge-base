---
id: review-start-collaboration-draft
slug: start-collaboration-draft
title: Start a collaboration draft
meta_description: Open Collaborations and start a draft without adding recipients or sending invitations.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 8
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Workspace members with permission to manage the collaboration]
status: In Review
last_verified: null
related: [review-share-a-report-link, review-manage-public-item-pages]
prev: review-share-a-report-link
next: review-manage-public-item-pages
tags: [collaboration, invite, sharing]
faq:
  - q: "Does creating a draft add recipients?"
    a: "No. Create only starts the draft."
  - q: "Does naming the collaboration share any project data?"
    a: "No. A new draft created here has no projects attached."
  - q: "Is this the same as a public report link?"
    a: "No. A collaboration has invitees; a person with an active public report link can open that report."
---

# Start a collaboration draft

## Summary

Use **Collaborations** to start a draft. Creating the draft here does not attach project data or add recipients.

Use this draft when you're preparing a collaboration but aren't ready to involve anyone outside the studio. A **draft** is the named collaboration record you start in the workspace. An **invitee** is a person added separately, not someone inferred from the draft's name. Creating the record and deciding what people should receive are separate tasks.

| What you need right now | Use |
| --- | --- |
| Start organizing a future collaboration without sharing yet | **Create collaboration**. |
| Give a vendor a specification report to read now | [Share a report link](share-a-report-link.md). |
| Get a decision on a selection from the client | [Client review](send-client-review.md). |

## Before you start

Check that you're in the intended workspace. You need permission to create collaborations.

### When to start with a draft

Use a draft when you know the purpose of a collaboration but aren't ready to invite anyone. For example, you could name a draft “Lobby lighting coordination” while you're still deciding who needs to be involved. If you already know you want a client to accept or refuse items, go straight to [client review](send-client-review.md).

## Steps

1. Open [Collaborations](https://app.specurate.com/collaborations) and select **Create collaboration**.
2. Enter a **Name** that describes the purpose of the draft.

   ![Create collaboration dialog with the Name field](../../assets/review-and-share/collaboration-form.png)

3. Select **Create**.

### Choose a name your team can recognize

Use **Name** to describe the purpose, not to identify recipients or grant access. A project area plus the task usually works, such as “Courtyard furniture coordination.” Check the workspace and name before selecting **Create**. If you're not yet sure which people or information belong in the collaboration, it's fine to stop at the draft.

## Expected result

The new collaboration starts in **Draft** status. It has no projects or invitees attached. There's nothing for a recipient to open as a result of creating the draft.

### What to check when you come back

Reopen the record in **Collaborations** and check its status and **Invitees**. A newly created draft has no invitees, so there is no invitation to track and no recipient view to inspect. Keep this separate from a draft client proposal: naming a collaboration doesn't put selected specification items into a proposal or make a report available.

### Example: Plan a procurement coordination handoff

You're preparing a furniture coordination handoff for a hotel courtyard, but the purchasing lead hasn't confirmed which suppliers should be involved. Create a draft named “Courtyard furniture coordination” and verify that **Invitees** is empty. When you need to deliver something specific, choose the workflow by the job: share a scoped report for pricing or use client review for an item decision. Don't assume the name of your draft gives either person access.

## Troubleshooting

- If the dialog says **Enter a name.**, give the draft a name before selecting **Create**.
- If you meant to give someone a specification report to read now, [share a report link](share-a-report-link.md) instead. Starting a collaboration draft doesn't create a report link.

- **Could not create the collaboration.** Check you are in the intended workspace and can create collaborations. Look for the record in the list before trying again.
- **No invitees yet.** That is expected for a draft you just created. Creating it did not choose or contact recipients.
- **What if the draft name contains a project name?** It's still a name. This form doesn't attach that project.

## FAQ

**Does creating a draft add recipients?**

No. **Create** only starts the draft.

**Does naming the collaboration share any project data?**

No. A new draft created here has no projects attached.

A descriptive name helps you find the draft later. It is not a project selection or an invitation.

**Is this the same as a public report link?**

No. A collaboration has invitees; a person with an active public report link can open that report.

## Related articles

- Previous: [Share a specification report by link](share-a-report-link.md).
- Next: [Manage public item pages](manage-public-item-pages.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Name-only creation, empty invitee state, and draft errors | [Create collaboration modal](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collaborations/ui/CreateCollaborationModal.tsx), [details page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collaborations/ui/CollaborationDetailPage.tsx), and [collaboration labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/collaborations.json). |
| Workflow, access gates, and labels | Production [Collaborations](https://app.specurate.com/collaborations) and [creation dialog](../../assets/review-and-share/collaboration-form.png); deployed [create payload](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collaborations/ui/CreateCollaborationModal.tsx), [collaboration details](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collaborations/ui/CollaborationDetailPage.tsx), and [collaboration endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/collaborations/collaborations.controller.ts). |

Last verified in prod: 2026-12-15: Opened Collaborations by direct route and opened Create collaboration. The list was empty. Did not create a collaboration or send an invitation.

[NEEDS VERIFICATION: Confirm normal navigation and draft creation. The deployed dialog sends an empty project list and the details screen has no project even though the list advertises sharing project data; do not document project sharing or email timing without verifying both in production.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
