---
id: review-create-presentation-board
slug: create-presentation-board
title: Start a presentation board
meta_description: Choose a blank board or a Fohlio template and start a presentation for your project.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 6
plans: ["[NEEDS VERIFICATION: which plan tiers include Specifications Edit for presentations]"]
roles: [Workspace members with Specifications Edit on a writable project]
status: In Review
last_verified: null
related: [review-and-sharing-options-overview, review-request-internal-approval, review-find-client-review-templates, review-share-a-report-link]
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

Show how the finishes, furniture, and lighting in your design work together. Start with a blank slide or choose a layout from **Fohlio templates**; the board opens for you to work on without sending it to a client.

### Why start a board?

Use a board when the combination matters, such as showing how the pendant lighting and stone finishes set the mood for a hotel lobby. If you need client decisions on individual items, [prepare a client review](send-client-review.md) instead.

## Before you start

You need **Specifications** Edit and permission to edit a writable project. Every board belongs to a project, even if you start from the workspace **Presentations** gallery.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: which plan tiers include Specifications Edit for presentations.]

[NEEDS VERIFICATION: Production screenshots show the starting point and project picker. Board creation, the project-level route, and the resulting editor still need a walkthrough.]

## Steps

1. Open the board gallery: go to [**Presentations**](https://app.specurate.com/presentations) in the workspace.
2. Start a board: select **New board**.
3. Choose a layout: under **Pick a starting point**, select **Blank board** for an empty slide or choose a layout under **Fohlio templates**.

   ![Start a new presentation dialog with Blank board and Fohlio templates](../../assets/review-and-share/board-start.png)

4. Put the board in its project: in **Which project?**, choose the **Project** the board is for.
5. Create the board: select **Create board**.

   ![Which project dialog with the Project selector and Create board button](../../assets/review-and-share/board-project.png)

## Expected result

The board opens in its project, ready for you to work on. Creating it doesn't send a proposal or ask the client to make a decision.

### Tips and variations

- Choose **Blank board** for a single concept slide. Choose a template if its starting layout helps you organize a series of selections.
- If you're already in the right project, start from that project's **Presentations** tab. Picking a starting point there uses the current project instead of asking you to choose one.
- Use **Search boards** to find a board you already started. Check **Archived boards…** if it was archived.

## Troubleshooting

- **Couldn't create the board.** Check that you chose a writable project, and look in **Presentations** before retrying so you don't start a second board.
- **No boards match “…”**. Clear or shorten the search. If you're in a project gallery, make sure it’s the project that owns the board.
- If the project picker has no options, check that you’re in the intended workspace and have a project you can edit.

## FAQ

### Can I start with an empty slide?

Yes. Choose **Blank board**.

### Can a board exist without a project?

No. Every presentation belongs to a project.

### Does starting a board send it to the client?

No. Preparing and sending a client review is a separate action.

## Related articles

- The [review and sharing overview](review-and-sharing-options-what-they-are-and-when-to-use-them.md) explains when to start a board instead of sending a client review or report link.
- [Find a client review template](find-client-review-templates.md) when you're ready to prepare a proposal that asks for decisions.
- [Share a specification report by link](share-a-report-link.md) if the recipient only needs to read the report.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: The project picker in the workspace gallery selects the board's owning project; saving requires Specifications access and project write access. [Board creation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentations/ui/gallery/useStartPresentation.ts); [presentations controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/presentations/presentations.controller.ts).

| Claim | Source |
| --- | --- |
| Board opens in its owning project; finding and restoring boards | [Board creation and navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentations/ui/gallery/useStartPresentation.ts), [board card](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentations/ui/gallery/BoardCard.tsx), and [gallery labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/presentations.json). |
| Workflow, access gates, and labels | Production [Presentations](https://app.specurate.com/presentations), [starting point](../../assets/review-and-share/board-start.png), and [project picker](../../assets/review-and-share/board-project.png); deployed [new presentation dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentations/ui/gallery/NewPresentationModal.tsx) and [presentation service endpoints](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/presentations/presentations.controller.ts). |
| Board creation requires Specifications Edit and a writable project; the project gallery uses the current project | [Gallery edit gate](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentations/ui/gallery/PresentationsGallery.tsx), [project start state](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentations/ui/gallery/PresentationStartState.tsx), and [presentation service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/presentations/presentations.service.ts). |

Last verified in prod: 2026-12-15: Opened New board, chose Blank board, and reached Which project? The Project list was empty, so board creation was not exercised.

[NEEDS VERIFICATION: Verify the project-level Presentations entry, board creation and version controls on KB Sample Hotel, plan/role variants, and capture the resulting editor.]

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available.]
