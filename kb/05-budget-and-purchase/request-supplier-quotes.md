---
id: budget-purchase-request-supplier-quotes
slug: request-supplier-quotes
title: "Request quotes from suppliers"
meta_description: "Start a request for quote from selected specification items and find it on the RFQ board."
module: "Procurement"
stage: 05-budget-and-purchase
order: 8
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with permission to create requests for quote"]
status: In Review
last_verified: null
related: [budget-purchase-record-project-funding, budget-purchase-create-draft-purchase-orders]
prev: budget-purchase-record-project-funding
next: budget-purchase-create-draft-purchase-orders
tags: [procurement, request-supplier-quotes]
faq:
  - q: "Where do I find a draft I haven't sent?"
    a: "Open RFQ in Purchasing and look in the Draft column."
  - q: "Do all vendors have to quote the same items?"
    a: "No. You can choose which items each vendor is asked to quote."
  - q: "Can vendors see each other's quotes?"
    a: "No. Vendors quote privately using the email link."
---

# Request quotes from suppliers

## Summary

Start a **Request for quote** from the items in your project’s **Specifications**. Choose who should quote and which items to include.

## Before you start

You need items in your project and access to requests for quote. Have the vendor addresses, quote deadline, and shipping destination ready.

### Ask for a quote before you place an order

Use a request for quote (RFQ) when you need pricing or other answers from vendors before deciding what to buy. An RFQ asks for information; to place an order, you'll [prepare a purchase order](create-draft-purchase-orders.md) separately.

Choose the same **Quote fields** for information you want to compare, and assign each vendor only the items they can quote. For example, if two vendors both sell chairs but only one supplies tables, ask both to quote the chairs and assign the tables to that vendor only.

Before sending, check **Quotes due** and **Ship to** so the vendors know when you need an answer and where the goods would go.

## Steps

1. Open **Specifications** in your project.
2. Select the items you want vendors to quote.
3. Select **Request**, then **Request for quote**.
4. Under **Vendors**, select **Add vendor** and choose the vendors to contact.
5. Set **Quotes due** and **Ship to**.
6. Review **Items** and the **Quote fields** the vendors should answer.
7. Select the **Send to** button that shows the vendor count.
8. Review the confirmation and select **Send now**.

## Expected result

The request appears under **RFQ** in the project’s **Purchasing** section. Vendors use the link in their email to submit a private quote.

## Troubleshooting

- If you see **Every vendor needs at least one item to quote.**, assign an item to that vendor or remove the vendor.
- If you see **A vendor has no email. Add one to their contact before sending.**, update the contact before trying again.

## FAQ

**Where do I find a draft I haven't sent?**

Open RFQ in Purchasing and look in the Draft column.

**Do all vendors have to quote the same items?**

No. You can choose which items each vendor is asked to quote.

**Can vendors see each other's quotes?**

No. Vendors quote privately using the email link.

## Related articles

- [Record project funding](record-project-funding.md).
- [Create draft purchase orders](create-draft-purchase-orders.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| RFQ board, request entry, draft fields, and send confirmation | Deployed [request labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/rfq.json), [RfqDraftEditor](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/rfq/ui/draft/RfqDraftEditor.tsx), [RfqSendModal](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/rfq/ui/draft/RfqSendModal.tsx), and [RfqController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/rfq/rfq.controller.ts). |
| Vendor-specific item assignments and using the same quote fields to ask for comparable information | Deployed [RFQ draft editor](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/rfq/ui/draft/RfqDraftEditor.tsx) and [RFQ send confirmation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/rfq/ui/draft/RfqSendModal.tsx). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Confirm the RFQ tab and draft path in production; capture the board and draft. Do not send to a real vendor; confirm delivery only with authorized test recipients.]

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
