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

### Plan the order of review

An approval request groups the items you want checked. Its steps determine who reviews first and who reviews next. Put checks that depend on each other in separate steps. For example, ask the designer to check the selected guest-room fixtures before asking the project lead to sign off. If you're still trying to resolve a question about one item, use [Comments](discuss-specification-items.md) first.

## Steps

1. In **Specifications**, select the items that need approval.
2. Select **Request for approvals**.
3. In **Request approval**, enter an **Approval name** that identifies the scope, such as “Guest-room fixtures.”
4. Set up the steps in review order and add an approver to each one.
5. Check the selected items and approvers, then send the request.

### Follow the request

Open **Approvals** and choose **Approval cards** when you know the name of the request. Use **All items** when you're starting with a particular item and need to see where it stands.

## Expected result

The request appears on **Approvals**. Approvers on the current step can make decisions. If a step has more than one approver, it waits for the others to sign off before it advances. Approvers on later steps see **Waiting for the previous step** until their turn.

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
| Current-step decisions and sign-off order | [Approval review service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/approvals/approval-review.service.ts) and the approval labels below. |
| Workflow, access gates, and labels | [Approvals project tab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectApprovals.tsx), [approval labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/approvals.json), and [licensed approval endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/approvals/approvals.controller.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Confirm exact selection menu and request fields, sending and reviewer decisions, plan/role variants, and capture screenshots.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
