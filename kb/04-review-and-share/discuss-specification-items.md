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

## Steps

1. Open the item in **Specifications** and select **Comments**.
2. In **Discussions on this item**, enter your message in **Write a comment**. To mention a person or tag an item, use **Mention a person or tag an item**.
3. Select **Send**. Use **Reply** to continue an existing discussion rather than starting a new one.

## Expected result

The comment appears in the item’s discussion. You can use **Following** to find discussions you started, replied to, or were mentioned in.

## Troubleshooting

- If you see **That person can't see this project, so they can't be mentioned here.**, check that the teammate has project access.
- If a discussion was resolved while you were writing, reopen the discussion if you have permission or start a new one.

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
