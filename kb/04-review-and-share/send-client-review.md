---
id: review-send-client-review
slug: send-client-review
title: Prepare and send a client review
meta_description: Prepare a client proposal from selected specification items, add recipients, and send it through the Client portal.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 5
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Project members with permission to edit Collaboration]
status: In Review
last_verified: null
related: [review-find-client-review-templates, review-respond-to-client-review]
prev: review-find-client-review-templates
next: review-respond-to-client-review
tags: [client review, proposal, share]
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

Use **Client review** to turn selected specification items into a proposal recipients can review online. The proposal keeps its own sent versions and responses.

A design studio uses a client review when a client needs to make a decision on a defined set of items, prices, or terms. The **proposal** is the document and its review workflow; a **presentation board** shows design direction. A **version** is a particular send of the proposal, and a **response** records what the recipient decided on that version. Keep those distinctions in mind when the selection changes and you need to know which answer still applies.

| If the recipient needs to… | Use |
| --- | --- |
| Give you item decisions or sign a proposal online | **Client portal**. |
| Receive a PDF that your studio delivers itself | **Offline**. Send the PDF yourself and record the response in SpeCurate. |
| Read the report without responding | [Share a specification report by link](share-a-report-link.md). |
| Sign off as an internal project reviewer | [Request internal approval](request-internal-approval.md). |

## Before you start

You need a project with specification items, permission to edit Collaboration, and at least one recipient for an online proposal.

### Decide what you want back

Use a client review when you need a response, not just a way to show a document. For example, if the client needs to approve a shortlist of lamps, choose **Product review** and send just the items they need to decide on. If a contractor only needs to read the specification, [share a report link](share-a-report-link.md) instead.

## Steps

1. In the project's **Specifications**, select the items in **All Items**.
2. Choose **Client review**.
3. Enter a **Proposal name** that tells the client what they're reviewing.
4. Choose a **Template** that matches the decision you need.
5. Check **Content** against the **Live preview** before sending. Look for any items or sections the recipient doesn't need.
6. In **Recipients**, add the people who should receive the proposal. Double-check their email addresses.
7. In **Link settings**, review **Message in email** and **Link expires**. Use the message to tell the client what they need to do.
8. Choose **Client portal** for online delivery.
9. Select **Send proposal** when you're ready to email the recipients.

### Make the email and document work together

- **Proposal name** identifies what the client is deciding. Name the scope and phase rather than calling every send “Selections.”
- **Template** is the starting structure. Choose it by the action you need: an item decision, a signature, or both. Then check **Content** and the **Live preview** together. If offering alternatives, include only options you're prepared to specify.
- **Recipients** names the people you're asking to act. Verify each address, especially if the client uses different inboxes for project and personal email.
- **Message in email** tells recipients why you're sending this and what you'd like them to do. **Link expires** controls when the link stops working, not the wording of the request. Set an expiry if people should only have access for a fixed period; make sure they have time to respond. **No expiry** leaves it without a deadline set here.

### Deliver the PDF yourself

1. Check the document in **Live preview**, just as you would for online delivery.
2. Choose **Offline** and select **Publish offline version**.
3. Send the saved PDF to the client yourself. Publishing the offline version doesn't email them. When their response comes back, record it against the offline version so you know which issue the client saw.

### Follow up after sending

Return to **Client review** and open **Responses** to see what came back. If you send a new version, use **What changed?** to point recipients to the changes, such as a replacement lamp or revised pricing.

## Expected result

The app shows **Version 1 sent** after the first online send. Recipients get an email with a link to the proposal. What they can do there depends on the sections you included: an item review asks for item decisions, while a proposal with signing shows signing controls. Previously sent versions and their responses stay in history when you send a new version.

### Correct a sent proposal or stop access

If the choices changed, send a new version and describe the specific changes in **What changed?**. A new send starts a new review; use **Versions** to refer back to what was shared and **Responses** to check the decisions rather than carrying an earlier answer forward yourself. If the template itself needs to change, it is fixed once sent; use **Create follow-up**. If recipients should no longer be able to open the proposal at all, use **Revoke access**. The answers already received stay in its history.

### Example: Replace a refused lounge chair

Send only the lounge seating the client needs to decide on. In the email, explain that they should accept or refuse each item and leave a note if they need a change. If the client refuses a chair because of its fabric, check the response before selecting a replacement. On the next version, explain which chair changed and why. The client can see the change note, and your studio can still refer to the first response if the client asks what changed.

## Troubleshooting

- If you see **Add at least one item to send.** or **Add at least one recipient to send.**, add the missing information and try again.
- If the linked presentation is archived, choose another presentation or remove the link before sending.

- **Couldn't render the preview**: Don't send without checking the document. Retry the preview and make sure it matches the items and sections you intended to send.
- **Say what changed. Recipients see it on the new version.** Enter a client-facing summary of the revision, not an internal note.
- **What if the wrong people should no longer have access?** Use **Revoke access** to stop recipients opening that proposal. Check the recipient list before any future send.

## FAQ

**Do I need a recipient to send online?**

Yes. Add at least one recipient for Client portal delivery.

**Can I change what recipients receive after sending?**

Send a new version and explain what changed. Previous responses stay in history.

**Is there a way to deliver the proposal myself?**

Offline publishes a saved PDF for you to send yourself, without emailing recipients from SpeCurate.

Use this for a client who needs you to handle delivery. If the client should open the proposal and reply through SpeCurate, choose **Client portal** instead.

## Related articles

- Previous: [Find a client review template](find-client-review-templates.md).
- Next: [Respond to a client review](respond-to-client-review.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Composer fields, recipient entry, delivery options, history, fixed templates, and revocation | [Composer, list, and response copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json) and [delivery controls](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/client-presentations/ui/composer/ShareFooter.tsx). See also the send and revoke endpoints below. |
| Online delivery versus offline PDF, and the change note recipients see | [Delivery controls](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/client-presentations/ui/composer/ShareFooter.tsx) and [composer labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json). Recipient view: [guest review page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentation-review/ui/PresentationReviewPage.tsx). |
| Workflow, access gates, and labels | [Project Client review tab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectClientReview.tsx), [composer share controls](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/client-presentations/ui/composer/ShareFooter.tsx), [labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json), and [send, revoke, and responses endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentations.controller.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Confirm the item-selection entry, composer order, preview, personal links and version/response behavior with an owned test item and recipient; capture screenshots. Offline delivery is code-traced only.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
