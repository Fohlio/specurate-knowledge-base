---
id: review-send-client-review
slug: send-client-review
title: Prepare and send a client review
meta_description: Prepare a client proposal from selected specification items, add recipients, and send it through the Client portal.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 8
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Project members with permission to edit Collaboration]
status: In Review
last_verified: null
related: [review-get-decisions-on-guest-room-selections, review-find-client-review-templates, review-respond-to-client-review]
prev: review-find-client-review-templates
next: review-respond-to-client-review
tags: [client review, proposal, share, How-to, Designers]
faq:
  - q: "Do I need a recipient to send online?"
    a: "Yes. Add at least one recipient for Client portal delivery."
  - q: "Can I change what recipients receive after sending?"
    a: "Send a new version and explain what changed. Previous responses stay in history."
  - q: "Is there a way to deliver the proposal myself?"
    a: "Offline publishes a saved PDF for you to send yourself, without emailing recipients from SpeCurate."
---

# Prepare and send a client review

## Summary

Ask your client for decisions on selected specification items by sending a proposal through **Client review**. The client responds to the items in the version you send, and you can look up their responses on that proposal.

### When to send a client review

Send a client review when you need a decision, not just a way to show a document. For a guest-room lamp shortlist, use **Product review** to ask which items the client accepts or refuses. If a contractor only needs to read the specification, [share a report link](share-a-report-link.md) instead.

| If the recipient needs to… | Use |
| --- | --- |
| Give you item decisions or sign a proposal online | **Client portal**. |
| Receive a PDF that your studio delivers itself | **Offline**. Send the PDF yourself and record the response in SpeCurate. |
| Read the report without responding | [Share a specification report by link](share-a-report-link.md). |
| Sign off as an internal project reviewer | [Request internal approval](request-internal-approval.md). |

## Before you start

You need a project with specification items and at least one recipient for an online proposal.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: plan tiers with Client review.]
- Role: Project member with permission to edit Collaboration on a project that isn't closed. [NEEDS VERIFICATION: effective project access and license combinations in production.]

## Steps

1. Set the scope: select the items in **All items** in the project's **Specifications**.
2. Start the proposal: choose **Client review**.
3. Name the decision: enter a **Proposal name**, such as “Guest-room bedside lighting”.
4. Choose the review format: select a **Template** that matches the decision you need.
5. Check the proposal: compare **Content** with **Live preview**.
6. Address the proposal: add the intended people under **Recipients**, using their project email addresses.
7. Tell recipients what to decide: add a note in **Message in email** under **Link settings**.
8. Set an access deadline if needed: review **Link expires**. If you set a date, give recipients time to respond.
9. Choose online delivery: select **Client portal**.
10. Email the proposal to the recipients: select **Send proposal**.

## Expected result

The app shows **Version 1 sent** after the first online send, and each recipient gets an email with a link to the proposal. The sections you included determine whether they can make item decisions or sign. To find their submission, open **Specifications** → **Reviews** → **Client review**, then open **Responses** for the proposal.

### Tips and variations

- If selections change, send a new version and explain the change in **What changed?**. For example, name the lounge chair you replaced after the client commented on its fabric. Use **Versions** and **Responses** to refer back to earlier documents and decisions.
- If the template needs to change after sending, use **Create follow-up**. The sent template is fixed.
- If you need to stop recipients from opening the proposal, use **Revoke access**. Responses already received remain in its history.

#### Deliver the PDF yourself

Choose **Offline** if your studio will send the PDF itself. Check **Live preview**, then select **Publish offline version**. Publishing doesn't email recipients. Send the PDF yourself and record the client's response against that version when they reply.

## Troubleshooting

- **Add at least one item to send.** or **Add at least one recipient to send.**: The proposal is missing an item or an online recipient. Add the missing information and try again.
- **The linked presentation is archived. Choose another one or remove it to send.**: The proposal can't use an archived presentation. Choose another or remove the link.
- **Couldn't render the preview**: Don't send without checking the document. Retry the preview and make sure it matches the items and sections you intended to send.
- **Say what changed. Recipients see it on the new version.**: A new send needs a change note. Summarize the revision for the client, not for your internal team.

## FAQ

**Do I need a recipient to send online?**

Yes. Add at least one recipient for Client portal delivery.

**Can I change what recipients receive after sending?**

Send a new version and explain what changed. Previous responses stay in history.

**Is there a way to deliver the proposal myself?**

Offline publishes a saved PDF for you to send yourself, without emailing recipients from SpeCurate.

Use this for a client who needs you to handle delivery. If the client should open the proposal and reply through SpeCurate, choose **Client portal** instead.

## Related articles

- Follow the [guest-room decisions guide](get-decisions-on-your-guest-room-selections.md) to connect an internal sign-off with a client review.
- Previous: [Find a client review template](find-client-review-templates.md).
- Next: [What clients see when you send a review](respond-to-client-review.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: The online path sends a version; offline publishing is a separate action and doesn't send the client email. [Composer delivery labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json); [proposal routes](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentations.controller.ts).

| Claim | Source |
| --- | --- |
| Composer fields, recipient entry, delivery options, history, fixed templates, and revocation | [Composer, list, and response copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json) and [delivery controls](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/client-presentations/ui/composer/ShareFooter.tsx). See also the send and revoke endpoints below. |
| Online delivery versus offline PDF, and the change note recipients see | [Delivery controls](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/client-presentations/ui/composer/ShareFooter.tsx) and [composer labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json). Recipient view: [guest review page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentation-review/ui/PresentationReviewPage.tsx). |
| Workflow, access gates, and labels | [Project Client review tab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectClientReview.tsx), [composer share controls](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/client-presentations/ui/composer/ShareFooter.tsx), [labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json), and [send, revoke, and responses endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentations.controller.ts). |
| Item-selection entry and sender edit access | [Project selection actions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectApprovals.tsx) wire the action; [Project Client review](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectClientReview.tsx) checks Collaboration edit access and whether the project is closed. Code-traced only. |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Confirm the item-selection entry, composer order, preview, personal links and version/response behavior with an owned test item and recipient; capture screenshots. Offline delivery is code-traced only.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
