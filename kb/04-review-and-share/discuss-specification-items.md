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
related: [review-request-internal-approval]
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

## Before you start

Open a project with an item in **Specifications**. The people you mention need access to that project.

### When a comment is enough

Use a comment to clarify a detail before asking for a decision. For example, on a pendant light, mention the teammate who checked the ceiling height and ask whether the drop works. If a second fixture is part of the comparison, tag it so your teammate knows which one you mean. If you need formal sign-off instead of an answer, [request internal approval](request-internal-approval.md).

## Steps

1. Open the item in **Specifications** and select **Comments**.
2. In **Discussions on this item**, enter your question in **Write a comment**.
3. To point a teammate to the question or reference another item, use **Mention a person or tag an item**.
4. Select **Send**.

### Keep the conversation together

Use **Reply** on an existing discussion when you're answering the same question. Start a new discussion when you have a separate issue to raise. Once the question is settled, the person who started the discussion or a workspace admin can select **Resolve**.

## Expected result

The comment appears in the item's discussion. From the project's **Comments**, you and your teammates can use **Following** to find discussions you started, replied to, or were mentioned in. This records the conversation, not an approval decision.

## Troubleshooting

- If you see **That person can't see this project, so they can't be mentioned here.**, check that the teammate has project access.
- **Someone resolved this discussion while you were writing.** Reopen the discussion if you have permission, or start a new one if you have a separate question.
- **That item belongs to another project.** Choose an item from the project you're discussing.

## FAQ

**Where do I find discussions I’m following?**

Open Comments and select Following.

**Can I mention someone outside the project?**

No. The person needs access to the project.

**Who can resolve a discussion?**

The person who started it or a workspace admin.

## Related articles

- Next: [Request internal approval for specification items](request-internal-approval.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Workflow, access gates, and labels | [Project comments rail](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/projects/%5Bid%5D/specifications/_components/comments/ProjectCommentsRail.tsx), [comment labels and refusal text](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/comments.json), and [thread endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/comments/comment-threads.controller.ts). |

Last verified in prod: Not yet verified end to end.

[NEEDS VERIFICATION: Verify the item’s actual Comments entry point, post/reply behavior with test data, roles and capture screenshots.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
