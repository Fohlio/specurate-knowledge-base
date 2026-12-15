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

A board is a slide-based presentation for a project. It helps you show the relationship between design decisions instead of asking someone to piece together a specification item by item. A template is a starting layout; the board you create from it is the presentation you work on for that project.

| What you want to do | Where to start |
| --- | --- |
| Show a design direction across finishes, furnishings, and lighting | **Presentations**. |
| Ask a client to make item decisions and track their answers | [Client review](send-client-review.md). |
| Give a reader a PDF specification report | [Report sharing](share-a-report-link.md). |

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

### Choose the right project before creating

Start from the workspace **Presentations** page when you're picking among projects. In **Which project?**, choose the project the board is for, not another project with a similar name. Start in the project's **Presentations** tab when you already know where the board belongs. In that case, choosing your starting point uses the current project.

A blank board starts with an empty slide. A template gives you an existing slide structure to build on. Decide based on how much of that structure suits your story: for a single concept slide you may prefer blank; for a more developed presentation you may want a layout to organize what you show.

## Expected result

The new board opens for the selected project. At this point you're preparing the presentation, not sending it to a recipient. For a proposal with client decisions, [choose a client review template](find-client-review-templates.md) before you send.

### Return to the board

Use **Search boards** on **Presentations** to locate a board by name. Open the board from its card when you want to continue working rather than starting from the template again. If a board has been archived, check **Archived boards…**; archived boards stay there until restored.

### Example: Prepare a lobby concept presentation

For a boutique hotel lobby, decide whether you're presenting one overall mood or walking people through a series of decisions. A **Blank board** gives you a clean start for a single concept. For a walkthrough, compare the starting layouts under **Fohlio templates** and choose one that fits the order of your story. Once the board opens, you're still preparing the design presentation: the client hasn't received a proposal. When you need approval on the actual fixtures, prepare a separate client review for those items.

## Troubleshooting

- If the project picker is empty, confirm you have the right workspace and a project you can use.
- If you don't see **Which project?** when you start from a project's **Presentations** tab, that's expected: the board uses that project.

- **Couldn't create the board.** Check the project selection and retry if the app offers it. Look in **Presentations** before starting another board.
- **No boards match** your search: Clear or shorten the search. If you opened the gallery from a project, check that it's the project that owns the board.
## FAQ

**Can I start with an empty slide?**

Yes. Choose Blank board.

Use a blank slide when you've already decided how to arrange the presentation. A template is more useful when the starting layout matches the story you want to tell.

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
| Board opens in its owning project; finding and restoring boards | [Board creation and navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentations/ui/gallery/useStartPresentation.ts), [board card](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentations/ui/gallery/BoardCard.tsx), and [gallery labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/presentations.json). |
| Workflow, access gates, and labels | Production [Presentations](https://app.specurate.com/presentations), [starting point](../../assets/review-and-share/board-start.png), and [project picker](../../assets/review-and-share/board-project.png); deployed [new presentation dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentations/ui/gallery/NewPresentationModal.tsx) and [presentation service endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/presentations/presentations.controller.ts). |

Last verified in prod: 2026-12-15: Opened New board, chose Blank board, and reached Which project? The Project list was empty, so board creation was not exercised.

[NEEDS VERIFICATION: Verify the project-level Presentations entry, board creation and version controls on KB Sample Hotel, plan/role variants, and capture the resulting editor.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
