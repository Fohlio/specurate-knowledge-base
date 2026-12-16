---
id: review-find-client-review-templates
slug: find-client-review-templates
title: Find a client review template
meta_description: Find SpeCurate’s built-in client review templates and compare which sections each one includes.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 4
plans: ["[NEEDS VERIFICATION: client review template plan coverage]"]
roles: [Workspace members with access to report templates]
status: In Review
last_verified: '2026-12-15'
related: [review-send-client-review]
prev: review-create-presentation-board
next: review-send-client-review
tags: [client review, templates, proposals]
faq:
  - q: Where are client review templates?
    a: Open Standards, select Templates, and open the Client review tab.
  - q: Which template is for reviewing individual products?
    a: Product review includes an Items to review section for the client to accept or refuse items.
  - q: Which template is for reviewing changed prices?
    a: Client proposal price review is designed to show previous and new prices for a new sign-off.
---

# Find a client review template

## Summary

Open **Standards** → **Templates** → **Client review** to compare templates before preparing a proposal. Each card shows what the template is for and lists its main sections.

A template gives the studio a starting structure for a proposal. The **proposal** is the document you prepare with the project's items and recipients. The **template** supplies sections such as an item list, agreement, price summary, or signature. A **section** is a part of the document, not a separate invitation.

| If you need… | Use |
| --- | --- |
| A starting point for a document the client will respond to | **Client review** templates. |
| A layout for visually presenting a design | [Presentations](create-presentation-board.md). |
| A format for a specification report or item QR labels | The **PDF** tab in **Templates**, not **Client review**. |

## Before you start

Check that you're in the right workspace and can open **Templates** under **Standards**. Decide what the recipient needs to do: choose items, sign off on finishes, agree to pricing, or do more than one of those in the same proposal.

## Steps

1. In the sidebar, select **Standards**.
2. Select **Templates**.
3. On **Report templates**, select **Client review**.

   ![Client review tab with the built-in proposal templates and their sections](../../assets/review-and-share/client-review-templates.png)

4. Read the card descriptions and section labels. Use them to compare what the client will see.

### Match the template to the decision

| If you need the client to… | Start with |
| --- | --- |
| Accept or refuse specific products | **Product review**. Use it to collect item decisions, for example on a shortlist of desk lamps. |
| Review finishes or samples and sign off | **Finish and sample approval**. It uses large images to make finish details easier to compare and includes a signature section. |
| Agree to the proposed items and prices | **Client proposal**. It includes a contract, pricing summary, and signature. |
| Review revised prices and sign again | **Client proposal price review**. It compares the previous and new prices, so it's suited to a follow-up rather than a first proposal. |
| Make item decisions and review the agreement and prices in one document | **Review and proposal**. Use it when both parts belong in the same review. |

### Read the sections before you choose

- An **item review** section is for decisions on individual selections. Use it when a yes or no on the whole document won't tell you which item to replace.
- A **contract** section is for agreement terms. A **summary** section presents items and pricing; that isn't the same as asking the client to accept each row.
- A **signature** section is for signing the proposal. Don't assume that a template asking for item decisions includes one, or that signing is a substitute for item decisions.
- A **price review** is intended for changes after an earlier proposal. Look for the previous and new price together before asking the client to sign off on the change.

### Example: Pick a template for the right milestone

1. For guest-room fabric and finish decisions, compare **Product review** with **Finish and sample approval**. Choose the latter if you need large finish imagery and a signature, not just an item-by-item answer.
2. Later, for an agreed selection that needs new pricing, look at **Client proposal price review**. If you're preparing the first agreement rather than revisiting prices, compare **Client proposal** and **Review and proposal** instead.
3. In the composer, check the **Live preview** against the outcome you need. Verify that the document explains what the client is expected to do before you add recipients and send.

## Expected result

You can identify a template that fits the decision you need from the client. The library is for comparing starting points; opening it does not create or send a proposal. When you [prepare the proposal](send-client-review.md), choose the template there and check the **Live preview** for the content the client should see.

### What happens on the client's side

The recipient sees the proposal you send, not the **Templates** library. Their available actions depend on the sections included in the proposal. Check that your note to the recipient matches those actions: don't ask them to sign if the preview doesn't show a signature section. If you need to change a template after sending, the composer marks that template as fixed and points you to **Create follow-up**.

## Troubleshooting

- If you see only report formats, check that the **Client review** tab is selected, not **PDF** or **Excel**.
- If you can't open **Templates**, confirm that you're in the intended workspace and check your access with your workspace administrator.

- **The preview doesn't ask for the action I expected.** Recheck the template and sections in the composer before sending.
- **Can I use a PDF report template for accept/refuse decisions?** Use a client review template with an item review section when you need decisions tracked; sharing a PDF report is for reading.

## FAQ

**Where are client review templates?**

Open **Standards**, select **Templates**, and open the **Client review** tab.

**Which template is for reviewing individual products?**

**Product review** includes an **Items to review** section for the client to accept or refuse items.

**Which template is for reviewing changed prices?**

**Client proposal price review** is designed to show previous and new prices for a new sign-off.

If there isn't an earlier published proposal with prices to compare, review the choices for an initial agreement instead of sending the client a price-change document.

## Related articles

- Previous: [Start a presentation board](create-presentation-board.md).
- Next: [Prepare and send a client review](send-client-review.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Recipient document and actions; template fixed after sending | [Recipient review page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentation-review/ui/PresentationReviewPage.tsx) and [composer template labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json). |
| **Standards** → **Templates** → **Client review** | Production [Report templates](https://app.specurate.com/standards/report-templates) and [Client review library](https://app.specurate.com/standards/client-review-templates); deployed [report templates tabs](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/standards/report-templates/page.tsx). |
| Template names, descriptions, and sections | Production [library screenshot](../../assets/review-and-share/client-review-templates.png), cropped to the working area to omit account navigation; deployed [system template definitions](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-review-templates/system-client-review-templates.ts). |

Last verified in prod: 2026-12-15 by Devin.

Self-check: opened **Standards** from the sidebar, verified the **Templates** entry, opened **Report templates**, selected **Client review**, and compared the card descriptions and section labels. No templates were edited.

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available; plan and role variants not checked.]
