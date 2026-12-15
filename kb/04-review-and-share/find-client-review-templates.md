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

## Expected result

You can identify a template that fits the decision you need from the client. The library is for comparing starting points; opening it does not create or send a proposal. When you [prepare the proposal](send-client-review.md), choose the template there and check the **Live preview** for the content the client should see.

## Troubleshooting

- If you see only report formats, check that the **Client review** tab is selected, not **PDF** or **Excel**.
- If you can't open **Templates**, confirm that you're in the intended workspace and check your access with your workspace administrator.

## FAQ

**Where are client review templates?**

Open **Standards**, select **Templates**, and open the **Client review** tab.

**Which template is for reviewing individual products?**

**Product review** includes an **Items to review** section for the client to accept or refuse items.

**Which template is for reviewing changed prices?**

**Client proposal price review** is designed to show previous and new prices for a new sign-off.

## Related articles

- Previous: [Start a presentation board](create-presentation-board.md).
- Next: [Prepare and send a client review](send-client-review.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Standards** → **Templates** → **Client review** | Production [Report templates](https://app.specurate.com/standards/report-templates) and [Client review library](https://app.specurate.com/standards/client-review-templates); deployed [report templates tabs](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/standards/report-templates/page.tsx). |
| Template names, descriptions, and sections | Production [library screenshot](../../assets/review-and-share/client-review-templates.png), cropped to the working area to omit account navigation; deployed [system template definitions](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/client-review-templates/system-client-review-templates.ts). |

Last verified in prod: 2026-12-15 by Devin.

Self-check: opened **Standards** from the sidebar, verified the **Templates** entry, opened **Report templates**, selected **Client review**, and compared the card descriptions and section labels. No templates were edited.

Human-edited sections: None.

Gap classification: NEW in this repository. [NEEDS VERIFICATION: compare with the previous Help Center when available; plan and role variants not checked.]
