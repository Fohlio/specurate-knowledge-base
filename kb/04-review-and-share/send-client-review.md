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

### Follow up after sending

Return to **Client review** and open **Responses** to see what came back. If you send a new version, use **What changed?** to point recipients to the changes, such as a replacement lamp or revised pricing.

## Expected result

The app shows **Version 1 sent** after the first online send. Recipients get an email with a link to the proposal. What they can do there depends on the sections you included: an item review asks for item decisions, while a proposal with signing shows signing controls. Previously sent versions and their responses stay in history when you send a new version.

## Troubleshooting

- If you see **Add at least one item to send.** or **Add at least one recipient to send.**, add the missing information and try again.
- If the linked presentation is archived, choose another presentation or remove the link before sending.

## FAQ

**Do I need a recipient to send online?**

Yes. Add at least one recipient for Client portal delivery.

**Can I change what recipients receive after sending?**

Send a new version and explain what changed. Previous responses stay in history.

**Is there a way to deliver the proposal myself?**

Offline publishes a saved PDF for you to send yourself, without emailing recipients from SpeCurate.

## Related articles

- Previous: [Find a client review template](find-client-review-templates.md).
- Next: [Respond to a client review](respond-to-client-review.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Online delivery versus offline PDF, and the change note recipients see | [Delivery controls](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/client-presentations/ui/composer/ShareFooter.tsx) and [composer labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json). Recipient view: [guest review page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentation-review/ui/PresentationReviewPage.tsx). |
| Workflow, access gates, and labels | [Project Client review tab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectClientReview.tsx), [composer share controls](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/client-presentations/ui/composer/ShareFooter.tsx), [labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json), and [send, revoke, and responses endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentations.controller.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Confirm the item-selection entry, composer order, preview, personal links and version/response behavior with an owned test item and recipient; capture screenshots. Offline delivery is code-traced only.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
