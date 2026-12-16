---
id: review-and-sharing-options-overview
slug: review-and-sharing-options-what-they-are-and-when-to-use-them
title: "Review and sharing options: what they are and when to use them"
meta_description: Choose how to discuss, present, approve, or share FF&E selections based on who needs access and whether they need to respond.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 1
plans: ["[NEEDS VERIFICATION: availability by plan for each review and sharing option]"]
roles: ["[NEEDS VERIFICATION: project and workspace permissions for each option]"]
status: In Review
last_verified: null
related: [review-get-decisions-on-guest-room-selections, review-share-specification-without-a-decision, review-request-internal-approval, review-create-presentation-board, review-send-client-review, review-share-a-report-link, review-start-collaboration-draft, review-manage-public-item-pages]
prev: specifications-assign-item-quantities-by-area
next: review-get-decisions-on-guest-room-selections
tags: [Designers, Feature overview, review, sharing]
faq:
  - q: Does starting a presentation board send anything to the client?
    a: No. Starting a board prepares a presentation in its project. Send a separate client review when you need item decisions.
  - q: Can a stakeholder approve items through a report link?
    a: No. A report link opens a snapshot of the report. Use an internal approval for team sign-off or a client review for decisions from invited recipients.
  - q: Does a collaboration draft give someone access to my specification?
    a: No. Creating the draft adds no projects or invitees and sends no invitations.
---

# Review and sharing options: what they are and when to use them

## Summary

Choose the right way to show your selections, get a decision, or give someone a reference copy. Start with what the other person needs to do: discuss an item, see the design together, sign off, or read what you specified.

| What you need | Where to start | Who gets access and what they do |
| --- | --- | --- |
| Clarify a bedside light's clearance | [Discuss the item](discuss-specification-items.md) | Teammates with project access read and reply in the item discussion. Resolving a discussion isn't approval. |
| Get a project lead's sign-off on casegoods | [Request internal approval](request-internal-approval.md) | Assigned project approvers act on the selected items in the current step in **Specifications** → **Approvals**. |
| Show how lobby finishes and furnishings work together | [Start a presentation board](create-presentation-board.md) | You prepare slides within a project. Starting the board doesn't give an outside recipient access or request a decision. |
| Ask the client to accept or refuse guest-room fixtures | [Send a client review](send-client-review.md) | Invited recipients get a proposal link, not a public report link. Item decisions and signing depend on the proposal sections. |
| Give a contractor a lighting schedule to read | [Share a report link](share-a-report-link.md) | Anyone with the active link can read the published report in a browser without signing in. There are no item decision controls. |

[NEEDS VERIFICATION: confirm project comment access, internal approval decisions, board creation, online client delivery and responses, and signed-out report access in production. The linked tasks distinguish observed screens from code-traced behavior.]

## Before you start

Identify the intended recipient and whether you need a response before choosing what to share. For an item decision or a scoped report, identify the specification items you want the other person to see.

- Article type: Feature overview
- Persona: Designers
- Roles: Internal approvers need project edit access; report senders need project edit and report access; online client reviews go to invited recipients. [NEEDS VERIFICATION: confirm sender, recipient, and workspace permission variants in production.]
- Plans: [NEEDS VERIFICATION: confirm availability by plan for each option.]

## Steps

Choose the workflow based on the action you need, not just the fact that all options start with a design or specification.

1. For decisions, [work through the guest-room example](get-decisions-on-your-guest-room-selections.md) to separate team sign-off from the client's item decisions.
2. To show a design direction, [start a presentation board](create-presentation-board.md) from a **Blank board** or one of the **Fohlio templates**.

   ![Presentation starting point with Blank board and Fohlio templates](../../assets/review-and-share/board-start.png)

3. For reading only, [prepare a scoped specification report](give-a-stakeholder-a-specification-to-read-without-requesting-a-decision.md). Use [public item pages](manage-public-item-pages.md) instead when the reader needs one item's limited details, such as from a QR label.
4. If you aren't ready to invite anyone to a planned collaboration, [start a collaboration draft](start-collaboration-draft.md). A new draft doesn't attach projects or send invitations.

[NEEDS VERIFICATION: confirm collaboration draft creation and the signed-out QR-to-item path in production.]

## Expected result

You have a workflow that matches the person's job. The lead gets an internal approval request, the client gets a proposal when you send it online, and the contractor gets a report only when you share its link.

## Troubleshooting

Check what you created or shared if someone can't take the action you expected.

- The client sees a report but no way to decide: a report link is for reading. Send a [client review](send-client-review.md) with an item review section if you need item responses.
- Your project lead can't act yet: check the current step in **Approvals**. A later approver waits for the current step to finish.
- The outside reader only has an item page: share a report if they need a schedule covering several selections, not just that item's public details.

## FAQ

Creating a board, sharing a report, and drafting a collaboration are separate from asking someone to decide.

### Does starting a presentation board send anything to the client?

No. Starting a board prepares a presentation in its project. Send a separate client review when you need item decisions.

### Can a stakeholder approve items through a report link?

No. A report link opens a snapshot of the report. Use an internal approval for team sign-off or a client review for decisions from invited recipients.

### Does a collaboration draft give someone access to my specification?

No. Creating the draft adds no projects or invitees and sends no invitations.

## Related articles

Continue with [Get decisions on your guest-room selections](get-decisions-on-your-guest-room-selections.md) if you need an answer, or [Give a stakeholder a specification to read without requesting a decision](give-a-stakeholder-a-specification-to-read-without-requesting-a-decision.md) if you don't.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: Code-traced against the pinned deployment. Internal approvals and client reviews are distinct tabs in Specifications; publishing a report is a separate action. [Specifications tabs](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/StatusTabs.tsx); [report-share service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/report-shares/report-shares.service.ts).

| Claim | Source |
| --- | --- |
| Project discussion access and internal approval by assigned approvers and current step | [Item comments Evidence Log](discuss-specification-items.md#evidence-log) and [internal approval Evidence Log](request-internal-approval.md#evidence-log), including the deployed [approval review service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/approvals/approval-review.service.ts). Code-traced; not walked end to end. |
| Board starting layout, project ownership, and creation not being a send | [Presentation board Evidence Log](create-presentation-board.md#evidence-log); on 2026-12-15 production reached **Which project?** after **Blank board**, but the project list was empty. The [starting-point screenshot](../../assets/review-and-share/board-start.png) shows the two starting options. |
| Invited recipients, proposal sections, and decisions versus signatures | [Sender Evidence Log](send-client-review.md#evidence-log), [recipient Evidence Log](respond-to-client-review.md#evidence-log), and [template Evidence Log](find-client-review-templates.md#evidence-log); deployed frontend SHA `816565bb19d828c95dc378125af44f0e15656f2d`. Template library observed; send and submission code-traced. |
| Published report snapshot in a browser versus signed-out access to limited details for a single item | [Report link Evidence Log](share-a-report-link.md#evidence-log) and [public item pages Evidence Log](manage-public-item-pages.md#evidence-log); deployed backend SHA `f450f4d6761e7377b2edd92c9c3f2b890f7e1cda`. Both code-traced. |
| Name-only draft adds no projects or invitees | [Collaboration draft Evidence Log](start-collaboration-draft.md#evidence-log); production list and creation dialog opened 2026-12-15. No draft created; payload and empty invitee behavior code-traced. |
| Framing: distinguish a request for item decisions from sharing a report | [Proposed value propositions](../value-props.md), “Ask clients to decide on specific items”; workflow distinction backed by the sender, recipient, and report link Evidence Logs above, not a marketing claim. |

Last verified in prod: Not independently walked end to end. Prior production observations were limited to the presentation starting flow, client review template library, and collaboration draft dialog.

Human-edited sections: None.

Gap classification: NEW in this repo.

[NEEDS VERIFICATION: compare against the previous Help Center; verify each workflow with owned test data and confirm production plan and permission variants.]
