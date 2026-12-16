---
id: budget-purchase-prepare-supplier-contacts-for-quote-request
slug: prepare-the-supplier-contacts-for-a-quote-request
title: "Prepare the supplier contacts for a quote request"
meta_description: "Check your suppliers' reps and email addresses before choosing recipients for a project quote request."
module: Vendor & Contacts
stage: 05-budget-and-purchase
order: 12
plans: ["Contact Book access does not require a feature seat; RFQ draft edits use Collaboration and Specifications. [NEEDS VERIFICATION: confirm named production tiers.]"]
roles: ["Contact Book edit access to change contacts; project Edit and Specifications Edit to update the RFQ draft. [NEEDS VERIFICATION: confirm effective production roles.]"]
status: In Review
last_verified: null
related: [budget-purchase-vendor-contacts-overview, budget-purchase-request-supplier-quotes, budget-purchase-turn-approved-selections-into-supplier-orders]
prev: budget-purchase-vendor-contacts-overview
next: budget-purchase-request-supplier-quotes
tags: [Procurement agents, Use-case guide, vendors, rfq]
faq:
  - q: "Do I choose a company or a person in Add vendor?"
    a: "For a saved contact, choose the person with the correct email and check the company shown for that person."
  - q: "Why can't I select a contact without an email?"
    a: "The quote picker disables saved contacts without an email. Add a verified address to the contact or choose another rep."
  - q: "Does adding a saved contact to the draft send the quote request?"
    a: "No. Selecting a saved contact adds a recipient to the draft. Sending the request is a separate action."
---

# Prepare the supplier contacts for a quote request

## Summary

Prepare your quote request with the right supplier reps and email addresses. Check the company records first, then select the people you want to ask for pricing in the project's draft request.

### Why this matters

A supplier name on a specification tells you who can supply the item, not which rep should receive the request. Checking the person and address before sending gives you a chance to correct an outdated or missing contact.

### Good for

- Requesting lobby seating prices from several suppliers.
- Replacing an old contact with the rep who now handles your firm's account.
- Checking who should price guest-room fixtures before sending a request.

### Example scenario

A studio is pricing lounge chairs and occasional tables for a hotel lobby. Its procurement agent finds both suppliers in the contact book, checks which rep handles each product, and selects those people in the draft request before reviewing the item list.

## Before you start

Have the supplier names, the intended reps' work email addresses, and the project items that need quotes.

- Article type: Use-case guide
- Persona: Procurement agents
- Plans: The contact book does not require a feature seat. RFQ draft edits require Collaboration and Specifications access. [NEEDS VERIFICATION: confirm named production tiers.]
- Roles: You need Contact Book edit access to change the records, and project Edit and Specifications Edit access to update the quote draft. [NEEDS VERIFICATION: confirm effective project and workspace permissions in production.]
- Time to complete: [NEEDS VERIFICATION: time a populated walkthrough before estimating.]

## Steps

Review the supplier records first, then use those records to prepare the quote request.

1. Find the company. Open **Contacts** → **Partner / vendor**, select **Manufacturers & vendors**, and open the supplier record.
2. Verify the rep. In the company's **Contacts** tab, check the name and email. If the rep is missing and you can edit that record, use **Add contact** and enter the verified **Email**.
3. Prepare the items to price. Start a draft using [Request quotes from suppliers](request-supplier-quotes.md).
4. Choose who should receive the request. Under **Vendors**, select **Add vendor** and choose each saved contact after checking the company and email shown.

[NEEDS VERIFICATION: walk contact changes, search, selection, and draft persistence in production. No message delivery or supplier portal access was tested.]

### Tips from the team

- Search the company before adding a new person so you don't duplicate a rep already on file.
- Confirm who handles the category you need; don't assume the primary contact handles every quote.

## Expected result

The intended recipients appear on the draft. Confirm each person and the items they should quote before you continue to sending.

### Things to know

Selecting an existing contact on the draft is not the send action. This guide stops at reviewing the draft; it does not establish that a message was delivered or that a supplier can sign in anywhere.

## Troubleshooting

If the picker shows **No email**, update the record with a verified email or choose another rep. If it shows **Contacts could not be searched.**, select **Retry**. If you still can't find a rep, check that the record is in the active workspace. If they're listed under a company, check that it's **Preferred** or **Approved**.

## FAQ

### Do I choose a company or a person in Add vendor?

For a saved contact, choose the person with the correct email and check the company shown for that person.

### Why can't I select a contact without an email?

The quote picker disables saved contacts without an email. Add a verified address to the contact or choose another rep.

### Does adding a saved contact to the draft send the quote request?

No. Selecting a saved contact adds a recipient to the draft. Sending the request is a separate action.

## Related articles

See [Vendor contacts](vendor-contacts-what-they-are-and-when-to-use-them.md) for when to use company and person records. When the recipient list is ready, [review and send the quote request](request-supplier-quotes.md). When the selections are approved and you're ready to buy, [turn them into supplier orders](turn-approved-selections-into-supplier-orders.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Company contacts and email entry | [Contacts tab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/contacts/ui/company-sheet/ContactsTab.tsx), [contact form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/contacts/ui/company-sheet/PersonCreateSheet.tsx), and [person create route](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/contacts/persons/persons.controller.ts); see the [vendor overview evidence](vendor-contacts-what-they-are-and-when-to-use-them.md#evidence-log) for navigation and access. |
| Contact lookup, no-email refusal, shown company/email, and retry | [Vendor picker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/rfq/ui/VendorPicker.tsx), [contact search](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/rfq/api/useVendorContactSearch.ts), and [RFQ labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/rfq.json). |
| Draft recipient updates and sending are separate; RFQ license and edit requirements | [Draft editor](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/rfq/ui/draft/RfqDraftEditor.tsx), [RFQ controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/rfq/rfq.controller.ts), and [draft service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/rfq/rfq-draft.service.ts). See the [RFQ how-to evidence](request-supplier-quotes.md#evidence-log) for the starting path. |

Last verified in production: Not yet verified. No new walkthrough, screenshots, or supplier messages.

Reviewer: Stage 5 deployed-code review; human review pending.

Human-edited sections: None.
