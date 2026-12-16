---
id: review-find-client-review-templates
slug: find-client-review-templates
title: Find a client review template
meta_description: Find SpeCurate’s built-in client review templates and compare which sections each one includes.
module: Presentations, Sharing & Collaboration
stage: 04-review-and-share
order: 7
plans: ["[NEEDS VERIFICATION: client review template plan coverage]"]
roles: [Workspace members with Specifications and Report Templates access]
status: In Review
last_verified: '2026-12-15'
related: [review-get-decisions-on-guest-room-selections, review-send-client-review, review-respond-to-client-review]
prev: review-create-presentation-board
next: review-send-client-review
tags: [client review, templates, proposals, How-to, Designers]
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

Find a template that matches the decision you need from your client. In **Standards** → **Templates** → **Client review**, compare what each template asks the client to review or sign before you prepare the proposal.

### When to compare templates

Compare templates when the same selections could call for different decisions. For a hotel guest room, use **Product review** to ask the client to accept or refuse bedside lamps; compare **Finish and sample approval** if you need large images of upholstery samples and a signature.

| If you need… | Use |
| --- | --- |
| A starting point for a document the client will respond to | **Client review** templates. |
| A layout for visually presenting a design | [Presentations](create-presentation-board.md). |
| A format for a specification report or item QR labels | The **PDF** tab in **Templates**, not **Client review**. |

## Before you start

Check that you're in the right workspace and can open **Templates** under **Standards**.

- Article type: How-to
- Persona: Designers
- Plan: [NEEDS VERIFICATION: client review template plan coverage.]
- Role: Workspace member with **Specifications** and **Report Templates** access. The proposal composer also lists usable templates for eligible project members who don't manage the library.

## Steps

1. Open workspace standards: select **Standards** in the sidebar.
2. Find the template library: select **Templates**.
3. Show the templates for proposals: select **Client review** on **Report templates**.

   ![Client review tab with the built-in proposal templates and their sections](../../assets/review-and-share/client-review-templates.png)

4. Match the template to the decision: compare the descriptions and section labels on the cards.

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

## Expected result

You have a template in mind, but you haven't created or sent a proposal. When you [prepare the proposal](send-client-review.md), choose the template there and confirm in **Live preview** that the document asks for the decision you need.

### What happens on the client's side

The recipient sees the proposal you send, not the **Templates** library. Don't ask them to sign if the preview doesn't show a signature section. If you need to change a template after sending, the composer marks it as fixed and points you to **Create follow-up**.

## Troubleshooting

If you see only report formats, switch to **Client review**. The **PDF** and **Excel** tabs list report templates, not templates for client decisions.

If you can't open **Templates**, confirm that you're in the intended workspace and ask your workspace administrator to check your access.

## FAQ

**Where are client review templates?**

Open **Standards**, select **Templates**, and open the **Client review** tab.

**Which template is for reviewing individual products?**

**Product review** includes an **Items for your review** section for the client to accept or refuse items.

**Which template is for reviewing changed prices?**

**Client proposal price review** is designed to show previous and new prices for a new sign-off.

If there isn't an earlier published proposal with prices to compare, review the choices for an initial agreement instead of sending the client a price-change document.

## Related articles

- See how to choose a template for a real task in the [guest-room decisions guide](get-decisions-on-your-guest-room-selections.md).
- Next: [Prepare and send a client review](send-client-review.md).
- [What clients see when you send a review](respond-to-client-review.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

Capability review: The library requires both Specifications and Report Templates; the usable-template endpoint for the composer does not require Report Templates. [Template controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-review-templates/client-review-templates.controller.ts); [built-in templates](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-review-templates/system-client-review-templates.ts).

| Claim | Source |
| --- | --- |
| Recipient document and actions; template fixed after sending | [Recipient review page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/presentation-review/ui/PresentationReviewPage.tsx) and [composer template labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/clientPresentations.json). |
| **Standards** → **Templates** → **Client review** | Production [Report templates](https://app.specurate.com/standards/report-templates) and [Client review library](https://app.specurate.com/standards/client-review-templates); deployed [report templates tabs](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/standards/report-templates/page.tsx). |
| Template names, descriptions, and sections | Production [library screenshot](../../assets/review-and-share/client-review-templates.png), cropped to the working area to omit account navigation; deployed [system template definitions](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-review-templates/system-client-review-templates.ts). |
| Library access is gated; the named plan tiers are not verified | Deployed [client review templates controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-review-templates/client-review-templates.controller.ts) requires Specifications and Report Templates features. |

Last verified in prod: 2026-12-15 by Devin.

Self-check: opened **Standards** from the sidebar, verified the **Templates** entry, opened **Report templates**, selected **Client review**, and compared the card descriptions and section labels. No templates were edited.

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available; plan and role variants not checked.]
