---
id: review-start-collaboration-draft
slug: start-collaboration-draft
title: Start a collaboration draft
meta_description: Prepare for a project handoff by naming a collaboration draft without adding projects or sending invitations.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 11
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Workspace members with a licensed seat that includes Collaboration]
status: In Review
last_verified: null
related: [review-and-sharing-options-overview, review-share-specification-without-a-decision, review-share-a-report-link, review-send-client-review, review-manage-public-item-pages]
prev: review-share-a-report-link
next: review-manage-public-item-pages
tags: [Designers, collaboration, invite, sharing]
faq:
  - q: "Does creating a draft add recipients?"
    a: "No. Creating the draft doesn't add recipients or send invitations."
  - q: "Does naming the collaboration share any project data?"
    a: "No. A new draft created here has no projects attached."
  - q: "Is this the same as a public report link?"
    a: "No. Creating a draft doesn't make a report available. Anyone with an active report link can open that report."
---

# Start a collaboration draft

## Summary

Prepare for a project handoff without giving anyone access yet. Name and save a draft in **Collaborations**;
it has no projects or recipients attached, and no invitations go out.

### Why/when

Start a draft for courtyard furniture coordination while the purchasing lead is confirming which suppliers need to be involved.
If a supplier only needs a schedule to read now, [share a specification report](share-a-report-link.md) instead.

## Before you start

Check that you're in the workspace where you want to keep the draft.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: which plans include Collaboration.]
- Role: You need a workspace seat with Collaboration enabled. [NEEDS VERIFICATION: effective access combinations in production.]

[NEEDS VERIFICATION: The empty list and creation dialog were observed in production.
Navigation through the workspace and saving the draft still need a production check.]

## Steps

1. Open the workspace's [**Collaborations**](https://app.specurate.com/collaborations) list.
2. Start a new draft: select **Create collaboration**.
3. Name the handoff: enter a **Name** such as “Courtyard furniture coordination.”

   ![Create collaboration dialog with the Name field](../../assets/review-and-share/collaboration-form.png)

4. Save the draft: select **Create**.

## Expected result

The collaboration starts in **Draft** with no projects attached and no entries under **Invitees**.
No one receives an invitation or has a draft to open as a result of this step.

### Tips

- Name the draft after the area and task so it's easy to find later.
- Adding a project or supplier name to the title doesn't attach that project or add that supplier.

## Troubleshooting

- **Enter a name.** Fill in **Name** before selecting **Create**.
- **Could not create the collaboration.** Check that you're in the intended workspace and can create collaborations. Look for the draft in the list before trying again.
- **No invitees yet.** This is expected for a new draft. Saving it doesn't add recipients.

## FAQ

### Does creating a draft add recipients?

No. Creating the draft doesn't add recipients or send invitations.

### Does naming the collaboration share any project data?

No. A new draft created here has no projects attached.

### Is this the same as a public report link?

No. Creating a draft doesn't make a report available. Anyone with an active report link can open that report.

## Related articles

- Feature overview: [Review and sharing options](review-and-sharing-options-what-they-are-and-when-to-use-them.md) to compare drafts with other ways to share.
- Use-case guide: [Give a stakeholder a specification to read without requesting a decision](give-a-stakeholder-a-specification-to-read-without-requesting-a-decision.md) if you already know what they need to read.
- [Share a specification report by link](share-a-report-link.md) when a supplier needs a report to read.
- [Prepare and send a client review](send-client-review.md) when a client needs to respond to selections.
- Next: [Manage public item pages](manage-public-item-pages.md) if people on site need individual item details.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: Save and send are distinct routes. The creation form doesn't submit projects or invitees. [Create dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collaborations/ui/CreateCollaborationModal.tsx); [collaboration routes](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/collaborations/collaborations.controller.ts).

| Claim | Source |
| --- | --- |
| Name-only creation, empty invitee state, and draft errors | [Create collaboration modal](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collaborations/ui/CreateCollaborationModal.tsx), [details page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collaborations/ui/CollaborationDetailPage.tsx), and [collaboration labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/collaborations.json). |
| Workflow, access gates, and labels | Production [Collaborations](https://app.specurate.com/collaborations) and [creation dialog](../../assets/review-and-share/collaboration-form.png); deployed [create payload](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collaborations/ui/CreateCollaborationModal.tsx), [collaboration details](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collaborations/ui/CollaborationDetailPage.tsx), and [collaboration endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/collaborations/collaborations.controller.ts). |
| Starting a name-only draft uses the Collaboration licensed feature; the form sends no project IDs or invitees. | Deployed [create endpoint and license gate](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/collaborations/collaborations.controller.ts#L72-L89) and [create form payload](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/collaborations/ui/CreateCollaborationModal.tsx#L29-L46). |

Last verified in prod: 2026-12-15: Opened Collaborations by direct route and opened Create collaboration. The list was empty. Did not create a collaboration or send an invitation.

[NEEDS VERIFICATION: Confirm normal navigation and draft creation. The deployed dialog sends an empty project list and the details screen has no project even though the list advertises sharing project data; do not document project sharing or email timing without verifying both in production.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
