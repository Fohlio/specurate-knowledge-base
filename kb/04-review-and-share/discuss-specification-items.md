---
id: review-discuss-specification-items
slug: discuss-specification-items
title: Discuss an item in Specifications
meta_description: Start an item discussion in Specifications, mention a teammate, and find discussions you’re following.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 4
plans: ["[NEEDS VERIFICATION: which plan tiers include item discussions]"]
roles: [Workspace members who can open the project and its Specifications]
status: In Review
last_verified: null
related: [review-get-decisions-on-guest-room-selections, specifications-project-specifications-overview, review-request-internal-approval, specifications-assign-item-quantities-by-area]
prev: review-share-specification-without-a-decision
next: review-request-internal-approval
tags: [comments, specifications, discussion]
faq:
  - q: "Where do I find discussions I’m following?"
    a: "Open Comments and select Following."
  - q: "Can I mention someone outside the project?"
    a: "No. The person needs access to the project."
  - q: "Who can resolve a discussion?"
    a: "The person who started it, the workspace owner, or a workspace admin."
---

# Discuss an item in Specifications

## Summary

Keep a question about a finish, fixture, or dimension with the item it affects. Post it in the item's **Comments** so teammates can reply in the same discussion without starting an approval.

### Why discuss an item?

Use an item discussion when you need an answer, not a sign-off. For example, ask the teammate who checked the millwork whether the guest-room wall light clears the headboard. If the team needs to sign off on the selection, [request internal approval](request-internal-approval.md) instead.

## Before you start

You need an existing item in **Specifications** and access to that project. Anyone you mention also needs access to the project.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: which plan tiers include item discussions.]

[NEEDS VERIFICATION: The item comments entry, labels, and posting and replying still need a production walkthrough and screenshots.]

## Steps

1. Find the specification line: open the item in **Specifications**.
2. Open the item's discussion: select **Comments** in the item details header.
3. Ask your question: enter it in **Write a comment** under **Discussions on this item**.
4. Add context if needed: use **Mention a person or tag an item** to point to a teammate or a related item in the same project.
5. Post the question: select **Send**.

## Expected result

The question appears in the item's **Comments**, where teammates with project access can read it and reply. In the project's **Comments**, **Following** includes discussions you started, replied to, or were mentioned in.

### Tips and variations

- Use **Reply** to answer the same question and **All** to find project discussions you haven't joined.
- Leave a short conclusion before selecting **Resolve** so teammates can see what settled the question. Resolving a discussion doesn't record approval.

## Troubleshooting

- **That person can't see this project, so they can't be mentioned here.** Remove the mention or confirm the teammate has project access before trying again.
- **Someone resolved this discussion while you were writing.** Select **Reopen** if you started the discussion or are the workspace owner or an admin. If you have a separate question, start a new discussion.
- **That item belongs to another project.** Choose an item from the project you're discussing.
- **We couldn't load these discussions.** Select **Retry**. If you've lost access to the project, confirm access before trying again.
- **That comment is too long.** Shorten the message to the question and the context needed to answer it.

## FAQ

### Where do I find discussions I’m following?

Open **Comments** and select **Following**.

### Can I mention someone outside the project?

No. The person needs access to the project.

### Who can resolve a discussion?

The person who started it, the workspace owner, or a workspace admin.

## Related articles

- [Project Specifications overview](../03-build-specifications/project-specifications-what-they-are-and-when-to-use-them.md) introduces the sheet and item details.
- The [guest-room decisions guide](get-decisions-on-your-guest-room-selections.md) shows when to ask a question and when to request sign-off.
- [Request internal approval for specification items](request-internal-approval.md) when your team needs a recorded sign-off.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: The item-scoped rail and thread endpoints distinguish project access from the right to resolve or reopen a thread. [Comment thread service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/comments/comment-threads.service.ts).

| Claim | Source |
| --- | --- |
| Project versus item scope, All and Following, reply and error recovery | [Project Comments rail](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/comments/ProjectCommentsRail.tsx) and [comment labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/comments.json). |
| Workflow, access gates, and labels | [Project comments rail](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/comments/ProjectCommentsRail.tsx), [comment labels and refusal text](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/comments.json), and [thread endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/comments/comment-threads.controller.ts). |
| The item header opens an item-scoped rail; the author or a workspace governor (owner or admin) can resolve or reopen | [Item Comments header action](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/_components/project-item-side-panel/comments/useItemCommentsAction.ts), [thread service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/comments/comment-threads.service.ts), and [workspace standing](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspaces.service.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify the item’s actual Comments entry point, post/reply behavior with test data, roles and capture screenshots.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
