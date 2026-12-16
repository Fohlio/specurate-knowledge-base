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

Use a request when the project's design team needs a clear review order and a recorded result. An **item decision** is what an approver decides about an individual specification item. **Sign-off** closes that approver's work on the current step; it isn't the same as deciding one item.

| What you need | Where to do it |
| --- | --- |
| Clarify a detail with a teammate | [Comments](discuss-specification-items.md). |
| Get the design team to check and sign off on selected items | **Approvals**. |
| Send a proposal to a client and track their decisions | [Client review](send-client-review.md). |

## Before you start

Open a project with specification items. You need Collaboration access and permission to edit to send a request.

### Plan the order of review

An approval request groups the items you want checked. Its steps determine who reviews first and who reviews next. Put checks that depend on each other in separate steps. For example, ask the designer to check the selected guest-room fixtures before asking the project lead to sign off. If you're still trying to resolve a question about one item, use [Comments](discuss-specification-items.md) first.

## Steps

1. In **Specifications**, select the items that need approval.
2. Select **Request for approvals**.
3. In **Request approval**, enter an **Approval name** that identifies the scope, such as “Guest-room fixtures.”
4. Set up the steps in review order and add an approver to each one.

### Fill in the request

| Field | How to use it |
| --- | --- |
| **Approval name** | Name the set of items and the milestone so the request is easy to recognize later. |
| **Approval due date** | Set a date if there's a handoff the review needs to meet. Leave it empty if there isn't one. |
| **Approval type** | Add context about the kind of approval. Use **No type** if a type isn't useful. |
| **Revision name** | Identify the issue under review, such as “90% Construction Documents.” |
| **Message** and **Attachments** | Explain what reviewers should check and attach any supporting files they need to make the decision. |
| **Approvers** | Put the people who need to decide in the right step. Use separate steps when the second reviewer should wait for the first. |

If you're still preparing the request, select **Save as draft**. When the selection, context, and approvers are ready, select **Send request**.

### What reviewers do

Approvers decide the items in the current step before signing off. If a step has several approvers, one person's sign-off doesn't advance it by itself. On the final step, a fully approved request can be completed; if items are refused, the review can return them to the owner. Use the request card to check who is waiting before asking the next reviewer to act.

### Example: Check casegoods before project-lead sign-off

For a hotel refresh, select the guest-room nightstands and desks and name the request “Guest-room casegoods — design sign-off.” In **Message**, ask the designer to check dimensions against the floor plan; attach the relevant plan if the approver needs it. Put the designer on the first step and the project lead on the next. After sending, use **Approval cards** to check the whole request or **All items** to track a particular desk.

### Follow the request

Open **Approvals** and choose **Approval cards** when you know the name of the request. Use **All items** when you're starting with a particular item and need to see where it stands.

## Expected result

The request appears on **Approvals**. Approvers on the current step can make decisions. If a step has more than one approver, it waits for the others to sign off before it advances. Approvers on later steps see **Waiting for the previous step** until their turn.

## Troubleshooting

- If **Approvals** is missing, confirm you're in a project rather than a prototype and check your Collaboration access.
- If an item is already in review, open its existing request before trying to send it again.
- **Add an approver to every step**: Assign someone to any empty step or remove the step before sending.
- **An approver must be able to edit this project**: Confirm their access or select another approver who already has edit access.
- **Saved as a draft but not sent**: Check the reason shown, open the draft, and fix it before sending. Don't create another request just because the first didn't send.

## FAQ

**Where can I see a request I sent?**

Open Approvals and use Approval cards.

**Can I look up an individual item?**

Yes. In Approvals, select All items.

Start there when you know the item but not the request name. Use **Approval cards** when you want the broader review and its approvers.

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
| Optional request fields, draft/send actions, and recovery after send failure | [Approval request fields](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/approvals/ui/ApprovalRequestFields.tsx) and [request sheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/approvals/ui/ApprovalRequestSheet.tsx). |
| Current-step decisions and sign-off order | [Approval review service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/approvals/approval-review.service.ts) and the approval labels below. |
| Workflow, access gates, and labels | [Approvals project tab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectApprovals.tsx), [approval labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/approvals.json), and [licensed approval endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/approvals/approvals.controller.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Confirm exact selection menu and request fields, sending and reviewer decisions, plan/role variants, and capture screenshots.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
