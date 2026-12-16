---
id: review-get-decisions-on-guest-room-selections
slug: get-decisions-on-your-guest-room-selections
title: "Get decisions on your guest-room selections"
meta_description: Resolve guest-room specification questions, get your team's sign-off, and ask the client to accept or refuse selected FF&E items.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 2
plans: ["[NEEDS VERIFICATION: plan tiers for specification comments, internal approvals, and client review]"]
roles: [Project members with Specifications access, Project members with Collaboration edit access for approval requests and client review, Invited client review recipients]
status: In Review
last_verified: null
related: [review-and-sharing-options-overview, review-discuss-specification-items, review-request-internal-approval, review-find-client-review-templates, review-send-client-review, review-respond-to-client-review, review-share-specification-without-a-decision]
prev: review-and-sharing-options-overview
next: review-share-specification-without-a-decision
tags: [Designers, Use-case guide, guest-room, approvals, client-review]
faq:
  - q: Does resolving a specification comment approve the item?
    a: No. A resolved comment closes a discussion. Use an internal approval request for formal project sign-off.
  - q: Which template should I choose for accept or refuse decisions on fixtures?
    a: Start with Product review. Check that Live preview includes the item review section before sending.
  - q: Where do I see what the client decided?
    a: Open Responses in the project's Client review and check the version the client answered.
  - q: Does submitting item decisions also sign a proposal?
    a: No. If the proposal includes signing, the recipient follows its signing controls separately.
---

# Get decisions on your guest-room selections

## Summary

Get clear decisions on the guest-room selections you want to move forward. Use item comments for questions, internal approval for team sign-off, and a client review when you need the client to accept or refuse specific items.

### Why separate the decisions?

A teammate's answer about mounting clearance isn't a project lead's sign-off. Keep technical questions with the item and ask the client to respond to the proposal version you sent, so you can tell which selection their answer applies to.

### Good for

- Confirming whether a bedside light clears the proposed headboard.
- Getting your project lead's sign-off on nightstands and desks.
- Asking the client to accept or refuse fixtures or explain why a finish needs to change.

### Example scenario

On a fictional hotel refresh, a designer asks the millwork teammate to confirm the bedside light's clearance. After the lead reviews the updated guest-room package, the designer sends the client just the fixtures that need decisions and checks which ones the client wants revised.

[NEEDS VERIFICATION: walk the item discussion, team sign-off, online send, and invited-client response with test items and a test recipient in production.]

## Before you start

Open the project with the guest-room items in **Specifications** and identify who answers each question or signs off. Have the client's intended email address before sending the proposal.

- Article type: Use-case guide
- Persona: Designers
- Roles: Project members with access to **Specifications** for comments and Collaboration edit access for sending approval requests and client reviews. Internal approvers need project edit access; client responses are for invited recipients. [NEEDS VERIFICATION: confirm role variants in production.]
- Plans: [NEEDS VERIFICATION: confirm plan tiers for comments, internal approval, and client review.]
- Time to complete: [NEEDS VERIFICATION: time setup and sending in production; reviewer turnaround varies.]

## Steps

Resolve open questions before asking for sign-off, then send the client only the items you need them to decide on.

1. Clarify the fixture detail: open its **Comments** in **Specifications**. Use **Write a comment** to ask about clearance. See [Discuss an item in Specifications](discuss-specification-items.md) for mentioning a teammate and closing the discussion.
2. Ask the lead to sign off: select the guest-room items and choose **Request** → **Request for approvals**. Set the **Approval name** and **Approvers** before using **Send request**. Track the current step in **Specifications** → **Approvals**. See [Request internal approval for specification items](request-internal-approval.md).
3. Match the template to the ask: in **Standards** → **Templates** → **Client review**, compare the sections. Start with **Product review** for item decisions, or compare **Finish and sample approval** if large finish images and a signature matter. See [Find a client review template](find-client-review-templates.md).

   ![Client review template cards and their sections in the library](../../assets/review-and-share/client-review-templates.png)

4. Prepare the client proposal: select the intended items in **Specifications** → **All items** and choose **Client review**. Name the proposal, choose the **Template**, and check the items and sections in **Live preview**.
5. Send to the people who should decide: check the addresses in **Recipients**. Explain the ask in **Message in email** and check **Link expires** before choosing **Client portal** and selecting **Send proposal**. See [Prepare and send a client review](send-client-review.md).
6. Follow the answers: use [What clients see when you send a review](respond-to-client-review.md) to tell the client what to expect. Open **Responses** in the project's **Client review** to see the submitted answers for that version.

### Tips from the team

- Recommendation: include the room and milestone in the approval and proposal names so reviewers can recognize the issue.
- Recommendation: ask the client to explain a refusal, such as a fabric's cleaning requirement, in the item comment.
- Recommendation: check that the preview shows the action you ask for in the email. Item decisions and signing are separate.

### Things to know

- Resolving a comment doesn't record a formal approval.
- The template library is for comparison; browsing it doesn't create or send a proposal.
- An invited client can't edit submitted item decisions for that version. If selections change, [send a new version](send-client-review.md#tips-and-variations) and check responses for that version.

## Expected result

Look in the item's discussion for the technical answer, **Approvals** for internal sign-off, and **Responses** for the client's decisions on the sent version.

[NEEDS VERIFICATION: confirm that the request, client email, and submitted decisions appear as expected in production.]

## Troubleshooting

Check the workflow where the decision is missing before you send again.

- The lead can't act: check whether their step is current and the approver has project edit access. An earlier step may still be waiting for sign-off.
- “Couldn't render the preview”: retry the preview and confirm the intended items and sections before sending.
- The client can't open the proposal: have them check the address you invited and sign in with it if prompted. If the proposal expired, review delivery settings before sharing it again.

## FAQ

Treat discussions, internal sign-off, and client item decisions as separate records.

### Does resolving a specification comment approve the item?

No. A resolved comment closes a discussion. Use an internal approval request for formal project sign-off.

### Which template should I choose for accept or refuse decisions on fixtures?

Start with Product review. Check that Live preview includes the item review section before sending.

### Where do I see what the client decided?

Open Responses in the project's Client review and check the version the client answered.

### Does submitting item decisions also sign a proposal?

No. If the proposal includes signing, the recipient follows its signing controls separately.

## Related articles

When a stakeholder only needs to read the resulting specification, [share a report instead of asking for a decision](give-a-stakeholder-a-specification-to-read-without-requesting-a-decision.md).

- [Compare review and sharing options](review-and-sharing-options-what-they-are-and-when-to-use-them.md).
- [Help the client respond to the review](respond-to-client-review.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: Code-traced against the pinned deployment. Specifications → Approvals tracks team sign-off; invited recipients' decisions are tied to the version shared. [Specifications tabs](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-items/ui/StatusTabs.tsx); [recipient review service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentation-reviews.service.ts).

| Claim | Source |
| --- | --- |
| Item-level discussion, replies, and resolution separate from approvals | [Item comments Evidence Log](discuss-specification-items.md#evidence-log); project rail and English labels at frontend SHA `816565bb19d828c95dc378125af44f0e15656f2d`. Code-traced. |
| Internal approval selection, request fields, approver access, and current-step sign-off | [Internal approval Evidence Log](request-internal-approval.md#evidence-log), including the deployed [approval review service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/approvals/approval-review.service.ts). Code-traced. |
| Template navigation and the contents of Product review and Finish and sample approval | The [template Evidence Log](find-client-review-templates.md#evidence-log) records the production [Client review library](https://app.specurate.com/standards/client-review-templates), card descriptions, and section labels observed on 2026-12-15. [Library screenshot](../../assets/review-and-share/client-review-templates.png). |
| Composer, preview, online delivery, version-specific decisions, separate signing, and response tracking | [Sender Evidence Log](send-client-review.md#evidence-log) and [recipient Evidence Log](respond-to-client-review.md#evidence-log). The deployed [recipient review service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-presentations/client-presentation-reviews.service.ts) covers item decisions and final submission. Code-traced. |
| Framing: request decisions on specific selections in the sent proposal version | [Proposed value propositions](../value-props.md), “Ask clients to decide on specific items”; the workflow evidence above backs the scope, not any marketing or time-savings claim. |

Last verified in prod: Not independently walked end to end; the template library and cards were observed on 2026-12-15 by Devin.

Human-edited sections: None.

Gap classification: NEW in this repo.

[NEEDS VERIFICATION: compare against the previous Help Center; test comment and approval actions, online delivery and sign-in, submitted item responses, and plan/role variants. Measure completion time after the test workflow.]
