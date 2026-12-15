---
id: review-create-presentation-board
slug: create-presentation-board
title: Start a presentation board
meta_description: Choose a blank board or a Fohlio template and start a presentation for your project.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 3
plans: ["[NEEDS VERIFICATION: availability by plan]"]
roles: [Workspace members who can create presentations in the selected project]
status: In Review
last_verified: null
related: [review-request-internal-approval, review-find-client-review-templates]
prev: review-request-internal-approval
next: review-find-client-review-templates
tags: [presentation, board, design]
faq:
  - q: "Can I start with an empty slide?"
    a: "Yes. Choose Blank board."
  - q: "Can a board exist without a project?"
    a: "No. Every presentation belongs to a project."
  - q: "Does starting a board send it to the client?"
    a: "No. Preparing and sending a client review is a separate action."
---

# Start a presentation board

## Summary

Start a presentation board from a blank slide or a Fohlio template. Every board belongs to a project.

## Before you start

Have a project available for the board. If you open the workspace **Presentations** page, you’ll choose the project as part of starting the board.

### Decide how to start

Use a board when you want to show how design choices work together. For example, you might build a board around the lighting and finishes for a hotel lobby. Choose **Blank board** when you already know how you want to lay it out. Browse **Fohlio templates** when you'd rather start from an existing layout. If the client needs to accept or refuse specification items, plan a [client review](send-client-review.md) separately.

## Steps

1. Open [Presentations](https://app.specurate.com/presentations) and select **New board**.
2. Under **Pick a starting point**, choose **Blank board** or a template under **Fohlio templates**.

   ![Start a new presentation dialog with Blank board and Fohlio templates](../../assets/review-and-share/board-start.png)

3. In **Which project?**, choose the **Project** the board is for.
4. Select **Create board**.

   ![Which project dialog with the Project selector and Create board button](../../assets/review-and-share/board-project.png)

## Expected result

The new board opens for the selected project. At this point you're preparing the presentation, not sending it to a recipient. For a proposal with client decisions, [choose a client review template](find-client-review-templates.md) before you send.

## Troubleshooting

- If the project picker is empty, confirm you have the right workspace and a project you can use.
- If you don't see **Which project?** when you start from a project's **Presentations** tab, that's expected: the board uses that project.

## FAQ

**Can I start with an empty slide?**

Yes. Choose Blank board.

**Can a board exist without a project?**

No. Every presentation belongs to a project.

**Does starting a board send it to the client?**

No. Preparing and sending a client review is a separate action.

## Related articles

- Previous: [Request internal approval for specification items](request-internal-approval.md).
- Next: [Find a client review template](find-client-review-templates.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Workflow, access gates, and labels | Production [Presentations](https://app.specurate.com/presentations), [starting point](../../assets/review-and-share/board-start.png), and [project picker](../../assets/review-and-share/board-project.png); deployed [new presentation dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentations/ui/gallery/NewPresentationModal.tsx) and [presentation service endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/presentations/presentations.controller.ts). |

Last verified in prod: 2026-12-15: Opened New board, chose Blank board, and reached Which project? The Project list was empty, so board creation was not exercised.

[NEEDS VERIFICATION: Verify the project-level Presentations entry, board creation and version controls on KB Sample Hotel, plan/role variants, and capture the resulting editor.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
