---
id: budget-purchase-request-supplier-quotes
slug: request-supplier-quotes
title: "Request quotes from suppliers"
meta_description: "Ask suppliers to quote selected specification items so you can compare their answers before placing an order."
module: "Procurement"
stage: 05-budget-and-purchase
order: 13
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Project members with project Edit access and Edit access to Collaboration and Specifications"]
status: In Review
last_verified: null
related: [budget-purchase-prepare-supplier-contacts-for-quote-request, budget-purchase-record-project-funding, budget-purchase-create-draft-purchase-orders]
prev: budget-purchase-prepare-supplier-contacts-for-quote-request
next: budget-purchase-turn-approved-selections-into-supplier-orders
tags: [Procurement agents, How-to, procurement, request-supplier-quotes]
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

Ask suppliers for prices and other details on the items you're considering before you place an order. Start a request for quote (RFQ) from your project's **Specifications** and choose which items each supplier should quote.

### When to request a quote

If two vendors supply lobby chairs but only one supplies side tables, ask both to quote the chairs and assign the tables only to the vendor that carries them. Use the same **Quote fields** for answers you want to compare. When you're ready to order, [prepare a purchase order](create-draft-purchase-orders.md) separately.

## Before you start

Have the specification items, vendor email addresses, quote deadline, and shipping destination ready.

- Article type: How-to
- Persona: Procurement agents
- Plan: [NEEDS VERIFICATION: plan tiers with Collaboration and Specifications.]
- Role: Project member with Edit access to the project, Collaboration, and Specifications. [NEEDS VERIFICATION: effective access in production.]

## Steps

1. Set the scope: select the lines you want quoted in your project's **Specifications**.
2. Start the draft: open **Request** and choose **Request for quote**.
3. Choose who to ask: review **Vendors** and use **Add vendor** if someone is missing.
4. Assign the scope: open each vendor's options and select the items under **Quotes on**.
5. Check quantities: review **Qty** under **Items**.
6. Give vendors a deadline: set **Quotes due**.
7. Specify the destination: set **Ship to**.
8. Set what to compare: review **Quote fields** for the answers you need.
9. Review the invitation: select the **Send to** button showing your vendor count.
10. Send the request: select **Send now**.

## Expected result

Find your request under **RFQ** in the project's **Purchasing** section. The app sends each vendor an invitation link to submit their quote privately.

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

- [Prepare the supplier contacts for a quote request](prepare-the-supplier-contacts-for-a-quote-request.md).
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
| Specifications entry, draft creation before send, vendor scope, project and feature Edit access, and invitations | Deployed [Request menu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/_components/specifications/useSpecificationsRequestAction.tsx), [draft creation hook](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/rfq/api/useRequestQuote.ts), [vendor item menu](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/rfq/ui/draft/RfqVendorMenu.tsx), [project write guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/guards/project-write.guard.ts), [licensed-feature guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/guards/licensed-feature.guard.ts), and [RFQ draft service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/rfq/rfq-draft.service.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Confirm the RFQ tab and draft path in production; capture the board and draft. Do not send to a real vendor; confirm delivery only with authorized test recipients.]

Human-edited sections: None.

Reviewer: Stage 5 deployed-code review; human review pending.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
