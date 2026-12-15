---
id: review-respond-to-client-review
slug: respond-to-client-review
title: Respond to a client review
meta_description: Open a client review invitation, respond to proposed items, and submit your decisions.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 6
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Invited client review recipients]
status: In Review
last_verified: null
related: [review-send-client-review, review-share-a-report-link]
prev: review-send-client-review
next: review-share-a-report-link
tags: [client portal, proposal, feedback]
faq:
  - q: "Can I change my answers after submitting?"
    a: "No. Your answers are final for that version."
  - q: "Can I explain why I refused an item?"
    a: "Yes. Use Add a comment on the item."
  - q: "What if the link expired?"
    a: "Ask the person who shared the proposal to send it again."
---

# Respond to a client review

## Summary

Open the invitation the studio sent you and use **Your review** to respond to the items in the proposal. Submit when your decisions are ready; you can’t edit them after submitting that version.

## Before you start

Have the invitation for the current proposal and access to the email address the studio invited. The decisions available depend on the proposal.

### Know what you're being asked to decide

Read the studio's proposal before making decisions. For an item review, **Accept** and **Refuse** apply to individual items. Use **Add a comment** to explain what would make a refused item work for you. For example, if you like a chair but need a fabric that's easier to clean, say that in your comment so the studio knows what to look for.

## Steps

1. Open the proposal link and sign in with the email address the studio invited if prompted.
2. In **Your review**, choose **Accept** or **Refuse** for each item that needs a decision.
3. Use **Add a comment** on any item where you'd like to give the studio more context.
4. Select **Submit item review**.
5. Check the confirmation and select **Submit**.

If the proposal includes signing, follow the signing controls on the document. Submitting item decisions isn't the same as signing the proposal.

## Expected result

**Review submitted** confirms your item decisions were submitted. The studio can track your response from its proposal. Your answers are final for that version, so check them and any comments before you submit.

## Troubleshooting

- **This proposal has expired**: ask the sender to share it again.
- **Waiting for the next version**: ask the studio to share the next version, then check again.
- If there are unanswered items, finish those decisions before submitting.
- If you're signed in with a different email address and can't open the proposal, use **Sign in with another email** when offered and use the address the studio invited.

## FAQ

**Can I change my answers after submitting?**

No. Your answers are final for that version.

**Can I explain why I refused an item?**

Yes. Use Add a comment on the item.

**What if the link expired?**

Ask the person who shared the proposal to send it again.

## Related articles

- Previous: [Prepare and send a client review](send-client-review.md).
- Next: [Share a specification report by link](share-a-report-link.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| One decision per review item before submission; submitted answers are final | [Guest review service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentation-reviews.service.ts). For the studio's view, see [Project Client review](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectClientReview.tsx). |
| Workflow, access gates, and labels | [Guest review page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentation-review/ui/PresentationReviewPage.tsx), [review labels and notices](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/presentationReview.json), and [guest review controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentation-guest.controller.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify invite acceptance and sign-in, live guest review and signing variants, wrong-recipient errors and capture screenshots. Do not open links addressed to real customers.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
