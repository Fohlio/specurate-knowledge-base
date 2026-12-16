---
id: review-discuss-specification-items
slug: discuss-specification-items
title: Discuss an item in Specifications
meta_description: Start an item discussion in Specifications, mention a teammate, and find discussions you’re following.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 1
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Project members with access to Specifications]
status: In Review
last_verified: null
related: [review-request-internal-approval, specifications-assign-item-quantities-by-area]
prev: specifications-assign-item-quantities-by-area
next: review-request-internal-approval
tags: [comments, specifications, discussion]
faq:
  - q: "Where do I find discussions I’m following?"
    a: "Open Comments and select Following."
  - q: "Can I mention someone outside the project?"
    a: "No. The person needs access to the project."
  - q: "Who can resolve a discussion?"
    a: "The person who started it or a workspace admin."
---

# Discuss an item in Specifications

## Summary

Use **Comments** to ask a question about a specification item without starting an approval. Mention a teammate or tag an item to give the discussion context.

Think of an item discussion as the place for the team to work out *what to do next*. The person specifying the item can ask about a finish, the teammate who sourced it can reply, and both can come back to the conversation rather than reconstructing it from separate messages.

| You need to… | Use |
| --- | --- |
| Check a detail or compare two items with someone on the project | **Comments**. |
| Route a decision through named reviewers | [Internal approval](request-internal-approval.md). |
| Ask a client to accept or refuse items | [Client review](send-client-review.md). |

## Before you start

Open a project with an item in **Specifications**. The people you mention need access to that project.

### When a comment is enough

Use a comment to clarify a detail before asking for a decision. For example, on a pendant light, mention the teammate who checked the ceiling height and ask whether the drop works. If a second fixture is part of the comparison, tag it so your teammate knows which one you mean. If you need formal sign-off instead of an answer, [request internal approval](request-internal-approval.md).

### Know what a mention does

A **discussion** is the original comment and its replies. A **person mention** points the question to a teammate who already has project access. An **item tag** points to another item in the same project; it doesn't ask anyone to approve it. Use both if a specific teammate needs to compare the item you're on with another specification item. If you're addressing the team generally, a comment without a mention is enough.

## Steps

1. Open the item in **Specifications** and select **Comments**.
2. In **Discussions on this item**, enter your question in **Write a comment**.
3. To point a teammate to the question or reference another item, use **Mention a person or tag an item**.
4. Select **Send**.

### Keep the conversation together

Use **Reply** on an existing discussion when you're answering the same question. Start a new discussion when you have a separate issue to raise. Once the question is settled, the person who started the discussion or a workspace admin can select **Resolve**.

## Expected result

The comment appears in the item's discussion. From the project's **Comments**, you and your teammates can use **Following** to find discussions you started, replied to, or were mentioned in. This records the conversation, not an approval decision.

### Find and close the loop

Use **All** in the project's **Comments** when you're looking for a project discussion you weren't part of. Use **Following** when you were part of it, such as when someone mentioned you and you want to see the replies. A teammate who can see the project can read the thread and reply there, keeping the question and answer together. Once the issue is settled, write a short conclusion before resolving it so someone revisiting the item can tell what was decided.

### Example: Confirm a guest-room fixture

You're specifying a wall light and want to know whether it clears the headboard. Open the light's **Comments**, mention the teammate who checked the millwork, and ask for the clearance. Tag the other fixture only if you want the same teammate to compare it. When they respond, reply in the same discussion with the choice you'll take forward. If that choice needs a project lead's formal sign-off, start an approval rather than treating a resolved discussion as a sign-off.

## Troubleshooting

- If you see **That person can't see this project, so they can't be mentioned here.**, check that the teammate has project access.
- **Someone resolved this discussion while you were writing.** Reopen the discussion if you have permission, or start a new one if you have a separate question.
- **That item belongs to another project.** Choose an item from the project you're discussing.

- **We couldn't load these discussions.** Select **Retry**. If you've lost access to the project, confirm access before trying again.
- **That comment is too long.** Shorten the message to the question and the context needed to answer it.
- **What if I can't find a discussion under Following?** Look in the item's discussion or the project's **All** view. **Following** isn't the full project list.

## FAQ

**Where do I find discussions I’m following?**

Open Comments and select Following.

If a teammate tells you about a discussion you haven't joined, look under **All** or open the item it belongs to rather than assuming it will appear in **Following**.

**Can I mention someone outside the project?**

No. The person needs access to the project.

**Who can resolve a discussion?**

The person who started it or a workspace admin.

## Related articles

- Previous: [Assign item quantities by area](../03-build-specifications/assign-item-quantities-by-area.md).
- Next: [Request internal approval for specification items](request-internal-approval.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Project versus item scope, All and Following, reply and error recovery | [Project Comments rail](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/comments/ProjectCommentsRail.tsx) and [comment labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/comments.json). |
| Workflow, access gates, and labels | [Project comments rail](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/comments/ProjectCommentsRail.tsx), [comment labels and refusal text](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/comments.json), and [thread endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/comments/comment-threads.controller.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify the item’s actual Comments entry point, post/reply behavior with test data, roles and capture screenshots.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
