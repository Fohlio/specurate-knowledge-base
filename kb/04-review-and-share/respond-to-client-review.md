---
id: review-respond-to-client-review
slug: respond-to-client-review
title: What clients see when you send a review
meta_description: See what clients can open, decide, and sign from a SpeCurate review invitation, and help them if they get stuck.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 9
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Designers who send client reviews, Invited client review recipients]
status: In Review
last_verified: null
related: [review-get-decisions-on-guest-room-selections, review-send-client-review, review-share-a-report-link]
prev: review-send-client-review
next: review-share-a-report-link
tags: [client portal, proposal, feedback, Reference, Designers]
faq:
  - q: Does my client need access to our workspace?
    a: No. They open the proposal from their invitation and use the invited email address if prompted to sign in.
  - q: Can my client change their answers after submitting?
    a: No. Submitted item decisions are final for that version.
  - q: Does submitting item decisions also sign the proposal?
    a: No. If the proposal asks for a signature, the client uses the separate signing controls in the document.
---

# What clients see when you send a review

## Summary

Tell your client what to expect before asking them for a decision. A **Client portal** invitation opens the proposal, not your workspace. Depending on the sections you send, the client can respond to items, sign the document, or do both.

### When to use this reference

Use this reference to write your invitation or answer a client's question about the proposal. For example, if a hotel client likes a lounge chair but needs wipe-clean upholstery, they can refuse the item and explain the fabric requirement with **Add a comment**.

## Before you start

### Who can open the proposal

An invited recipient opens their proposal link and, if prompted to sign in, uses the email address you invited. The invitation doesn't grant workspace membership or access to the project's **Specifications**.

- Article type: Reference
- Persona: Designers
- Plan: [NEEDS VERIFICATION: plan tiers that let the sending studio use Client review.]
- Role: Designers who send proposals and invited recipients who respond.

## Steps

### Find a review again

If the recipient's account offers **Portal**, they can open **Portal** from the workspace switcher and select **Client review** to find reviews shared with that account. If **Portal** isn't offered, they can still start from the proposal link in their invitation.

[NEEDS VERIFICATION: check the Portal inbox, its review states, and opening a review in production as an invited test recipient.]

### What the recipient sees

The document shows the version you sent. The proposal's sections determine which actions the recipient can take.

| When you ask the client to… | What they see or do |
| --- | --- |
| Check the details of a selection | **Show in document** takes them from the item to its place in the proposal. |
| Decide on items | In **Your review**, they can choose **Accept** or **Refuse** on an item and use **Add a comment** to explain the decision. |
| Send their item decisions | **Submit item review** opens a confirmation. **Submit** sends the decisions, and **Review submitted** confirms the result. |
| Sign the proposal | Signing controls appear in the document when the proposal asks for a signature. Submitting item decisions doesn't sign it. |
| Review a revision | The version number identifies the proposal. A change note such as **What changed in version 2** describes the revision. |

If the client only needs to read a report, [share a specification report by link](share-a-report-link.md) instead. A report link doesn't provide item review controls.

## Expected result

Submitted item decisions are final for that version. Look in **Responses** in **Client review** to see what the client submitted. If they made a mistake, ask them to tell you which item and version they meant; they can't edit the submission themselves.

## Troubleshooting

| What the client sees | Why it happens and what to do |
| --- | --- |
| **This proposal has expired** | The link's access deadline passed. The client can ask you to share the proposal again. |
| **Waiting for the next version** | The client was added after the current version was shared. Ask them to check again after you share the next version. |
| **This proposal is no longer available** | Access was removed. Check who should have access rather than asking the client to borrow someone's link. |
| **Sign in with another email** | If the client used a different account, have them use the address you invited. |
| **Answer 1 more item before you submit.** | An item still needs a decision. Ask the client to look for **No answer**. The message shows the number of remaining items. |
| **Your answers changed while you were submitting. Check them, then submit again.** | The answers changed during submission. Have the client check their latest decisions and comments before retrying. |
| **Couldn't load the proposal** | The proposal didn't load. Ask the client to check their connection and try again. |

## FAQ

### Does my client need access to our workspace?

No. They open the proposal from their invitation and use the invited email address if prompted to sign in.

### Can my client change their answers after submitting?

No. Submitted item decisions are final for that version.

### Does submitting item decisions also sign the proposal?

No. If the proposal asks for a signature, the client uses the separate signing controls in the document.

## Related articles

- See how client responses fit into the [guest-room decisions guide](get-decisions-on-your-guest-room-selections.md).
- Previous: [Prepare and send a client review](send-client-review.md).
- Next: [Share a specification report by link](share-a-report-link.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: Guest proposal routes, review finalization and document signing are distinct; the guest is not made a workspace member by the invitation. [Guest routes](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentation-guest.controller.ts); [review service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentation-reviews.service.ts); [recipient labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/presentationReview.json).

| Claim | Source |
| --- | --- |
| Document navigation, decision labels, version and submission messages | [Recipient review page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentation-review/ui/PresentationReviewPage.tsx) and [recipient labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/presentationReview.json). |
| One decision per review item before submission; submitted answers are final | [Guest review service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentation-reviews.service.ts). For the studio's view, see [Project Client review](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectClientReview.tsx). |
| Workflow, access gates, and labels | [Guest review page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentation-review/ui/PresentationReviewPage.tsx), [review labels and notices](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/presentationReview.json), and [guest review controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentation-guest.controller.ts). |
| Invitation opens a standalone proposal rather than a workspace | Deployed [collaborator route](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28public%29/c/%5BcollabId%5D/_components/CollaboratorRoute.tsx) passes the personal link's sign-in hint to the standalone page and renders the proposal view. The [guest review controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentation-guest.controller.ts) gates the document and item responses separately. Code-traced only. |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify invite acceptance and sign-in, live guest review and signing variants, wrong-recipient errors and capture screenshots. Do not open links addressed to real customers.]

Portal inbox: traced to the deployed [Client review inbox change](https://github.com/Fohlio/fohlio-spechub/commit/5d6295e125ea2c943228e85ff44488c0d957589f). The workspace switcher did not offer **Portal** for the production audit account.

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
