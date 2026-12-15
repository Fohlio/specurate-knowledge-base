---
id: review-request-internal-approval
slug: request-internal-approval
title: Request internal approval for specification items
meta_description: Send selected specification items for internal approval and track the request on the Approvals tab.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 2
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Project members with permission to edit Collaboration]
status: In Review
last_verified: null
related: [review-discuss-specification-items, review-create-presentation-board]
prev: review-discuss-specification-items
next: review-create-presentation-board
tags: [approvals, internal review, specifications]
faq:
  - q: "Where can I see a request I sent?"
    a: "Open Approvals and use Approval cards."
  - q: "Can I look up an individual item?"
    a: "Yes. In Approvals, select All items."
  - q: "Is internal approval the same as client review?"
    a: "No. Approvals route work to the project team; Client review sends a proposal to recipients."
---

# Request internal approval for specification items

## Summary

Use **Request for approvals** to ask your project team to sign off on selected specification items. Track the request on **Approvals**, separate from a proposal you send to a client.

## Before you start

Open a project with specification items. You need Collaboration access and permission to edit to send a request.

## Steps

1. In **Specifications**, select the items that need approval.
2. Select **Request for approvals**. In **Request approval**, enter the **Approval name** and set up the review steps and approvers.
3. Send the request when the items and approvers are correct.
4. Open **Approvals** to follow it. Use **Approval cards** for requests or **All items** to look up individual items under approval.

## Expected result

The request appears on **Approvals**. Reviewers complete the request in the order set by its approval steps.

## Troubleshooting

- If **Approvals** is missing, confirm you're in a project rather than a prototype and check your Collaboration access.
- If an item is already in review, open its existing request before trying to send it again.

## FAQ

**Where can I see a request I sent?**

Open Approvals and use Approval cards.

**Can I look up an individual item?**

Yes. In Approvals, select All items.

**Is internal approval the same as client review?**

No. Approvals route work to the project team; Client review sends a proposal to recipients.

## Related articles

- Previous: [Discuss an item in Specifications](discuss-specification-items.md).
- Next: [Start a presentation board](create-presentation-board.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Workflow, access gates, and labels | [Approvals project tab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectApprovals.tsx), [approval labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/approvals.json), and [licensed approval endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/approvals/approvals.controller.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Confirm exact selection menu and request fields, sending and reviewer decisions, plan/role variants, and capture screenshots.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
