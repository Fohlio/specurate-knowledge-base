---
id: review-request-internal-approval
slug: request-internal-approval
title: Request internal approval for specification items
meta_description: Send selected specification items for internal approval and track the request under Reviews in Specifications.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 5
plans: ["[NEEDS VERIFICATION: which plan tiers include Collaboration Edit]"]
roles: [Workspace members with Collaboration Edit on a writable project]
status: In Review
last_verified: '2026-12-28'
related: [review-get-decisions-on-guest-room-selections, review-discuss-specification-items, review-create-presentation-board]
prev: review-discuss-specification-items
next: review-create-presentation-board
tags: [approvals, internal review, specifications]
faq:
  - q: "Where can I see a request I sent?"
    a: "In Specifications, open Reviews, select Approvals, then select Approval cards."
  - q: "Can I look up an individual item?"
    a: "Yes. In the project’s Approvals view, select All items."
  - q: "Is internal approval the same as client review?"
    a: "No. Approvals route sign-off to the project team. Client review sends a proposal to recipients."
---

# Request internal approval for specification items

## Summary

Get a recorded sign-off from your project team on the FF&E items you’re ready to move forward. Send the selected items for internal approval in review order, then track the request or an individual item in **Approvals**.

### Why request internal approval?

Use internal approval when one person needs to finish a check before the next reviewer acts. On a hotel refresh, have the designer check guest-room casegoods dimensions against the floor plan before the project lead signs off. Use [item comments](discuss-specification-items.md) for open questions or [client review](send-client-review.md) for decisions from a client.

## Before you start

You need **Collaboration** Edit access, a writable project rather than a prototype, and items in **Specifications**. Each approver also needs **Collaboration** Edit and permission to edit that project.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: which plan tiers include Collaboration Edit.]

[NEEDS VERIFICATION: Confirm the selection menu, request and tracking labels, and reviewer actions in production; screenshots are pending.]

## Steps

1. Define what needs sign-off: select the items in **Specifications**.
2. Open the request menu: select **Request**.
3. Start the internal review: select **Request for approvals**.
4. Name the work to review: in **Request approval**, enter an **Approval name**, such as “Guest-room casegoods — design sign-off.”
5. Set the review order: under **Approvers**, select **Add step** for each check that should wait for the one before it.
6. Assign the review: pick at least one approver for each step.
7. Start the review: select **Send request**.

## Expected result

Find the request under **Specifications** → **Reviews** → **Approvals**. Use **Client review** under **Reviews** for proposals sent outside your project team. Approvers on the current step can decide each item and then sign off. If several people share a step, it waits for all of them to sign off before advancing. Later approvers see **Waiting for the previous step** until it's their turn.

### Tips and variations

- Use **Message** to tell reviewers what to check. If they need a floor plan or another document, add it under **Attachments**.
- Use **Save as draft** if the context or review order isn’t ready. It doesn’t send the request.
- In **Approvals**, use **Approval cards** to track a request by name or **All items** to look up a particular item.

## Troubleshooting

- **Enter an approval name.** Fill in **Approval name** before sending.
- **Add an approver to every step** → Assign someone to each empty step or remove the step.
- **An approver must be able to edit this project** → Check that person’s project and **Collaboration** Edit access, or choose another eligible approver.
- **Saved as a draft but not sent:** Read the reason shown, open the saved draft, and fix the issue before sending. You don’t need to create another request.
- If **Approvals** is missing, confirm you’re in a project, not a prototype, and check your **Collaboration** access.

## FAQ

### Where can I see a request I sent?

In **Specifications**, open **Reviews**, select **Approvals**, then select **Approval cards**.

### Can I look up an individual item?

Yes. In the project’s **Approvals** view, select **All items**.

### Is internal approval the same as client review?

No. **Approvals** route sign-off to the project team. **Client review** sends a proposal to recipients.

## Related articles

- The [guest-room decisions guide](get-decisions-on-your-guest-room-selections.md) shows where internal approval fits between item comments and client decisions.
- [Start a presentation board](create-presentation-board.md) to show how selections work together.
- [Prepare and send a client review](send-client-review.md) if you need an external decision.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: The deployed project sheet groups **Approvals** and **Client review** under **Reviews**. See the [Specifications navigation change](https://github.com/Fohlio/fohlio-spechub/commit/3853bec0a029e01e6280690d7d79372c8b5ba462).

| Claim | Source |
| --- | --- |
| Optional request fields, draft/send actions, and recovery after send failure | [Approval request fields](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/approvals/ui/ApprovalRequestFields.tsx) and [request sheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/approvals/ui/ApprovalRequestSheet.tsx). |
| Current-step decisions and sign-off order | [Approval review service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/approvals/approval-review.service.ts) and the approval labels below. |
| Workflow, access gates, and labels | [Approvals project tab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/ProjectApprovals.tsx), [approval labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/approvals.json), and [licensed approval endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/approvals/approvals.controller.ts). |
| The selection toolbar's Request menu opens Request approval; Add step builds the review sequence; approvers need project write access and Collaboration Edit | [Selection request action](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/_components/specifications/useSpecificationsRequestAction.tsx), [selection labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/project-items.json), [approval chain editor](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/approval-chain/ui/ApprovalChainEditor.tsx), and [approver eligibility](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/approvals/approvals.service.ts). |

Last verified in prod: 2026-12-28 UTC by Devin. Opened **Reviews** and its **Approvals** and **Client review** views on an authorized blank test project. No review was sent.

[NEEDS VERIFICATION: Confirm exact selection menu and request fields, sending and reviewer decisions, plan/role variants, and capture screenshots.]

[NEEDS VERIFICATION: confirm the send/sign-off workflow live with authorized test data before publishing.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
