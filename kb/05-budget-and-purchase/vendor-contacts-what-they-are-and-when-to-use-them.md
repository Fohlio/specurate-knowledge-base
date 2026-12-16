---
id: budget-purchase-vendor-contacts-overview
slug: vendor-contacts-what-they-are-and-when-to-use-them
title: "Vendor contacts: what they are and when to use them"
meta_description: "Keep supplier companies and their reps together so you can find the right person when preparing an FF&E quote request."
module: Vendor & Contacts
stage: 05-budget-and-purchase
order: 15
plans: ["The contact book does not require a feature seat. [NEEDS VERIFICATION: confirm production access and plan coverage.]"]
roles: ["Active workspace members with Contact Book access; edits require edit access and may have additional administrative restrictions. [NEEDS VERIFICATION: confirm effective production roles.]"]
status: In Review
last_verified: null
related: [budget-purchase-prepare-supplier-contacts-for-quote-request, budget-purchase-request-supplier-quotes, budget-purchase-project-purchasing-overview]
prev: budget-purchase-turn-approved-selections-into-supplier-orders
next: budget-purchase-prepare-supplier-contacts-for-quote-request
tags: [Procurement agents, Feature overview, vendors, contacts]
faq:
  - q: "What's the difference between a vendor and a contact?"
    a: "A vendor is the supplier company. A contact is a person associated with the company, such as the rep who handles quotes."
  - q: "Can I keep a contact without an email address?"
    a: "Yes. The contact form accepts a name without an email, but you can't select that person in the quote request picker until they have an email."
  - q: "Does adding a contact send a request for quote?"
    a: "No. Add the person to the quote request separately after you review their company and email."
---

# Vendor contacts: what they are and when to use them

## Summary

Find the right supplier rep when you need pricing for an FF&E selection. In **Contacts** → **Partner / vendor**, the company record identifies the supplier; its contacts identify the people who work with it.

## Before you start

Check the workspace before looking up a supplier. Use the contact book to maintain the company and its reps; use a project **RFQ** to choose who should price specific items.

- Article type: Feature overview
- Persona: Procurement agents
- Plans: The contact book does not require a feature seat. [NEEDS VERIFICATION: confirm production access and plan coverage.]
- Roles: You need active workspace membership and Contact Book access. Viewing is separate from editing; some company actions have additional restrictions. [NEEDS VERIFICATION: confirm who can create and edit companies and contacts in production.]

## Steps

Start with the company record to decide whether to use an existing rep or add one.

| Your situation | Where to start |
| --- | --- |
| A lighting supplier is already on file, but a different rep handles the hotel project. | Open the company and check its **Contacts** before you [prepare your quote recipients](prepare-the-supplier-contacts-for-a-quote-request.md). |
| You have a new casegoods supplier and need to record its rep. | In **Manufacturers & vendors**, use **Add manufacturer or vendor** if the company isn't on file. Then check which contact is listed for the company. |
| You already have a current rep and want pricing for specific carpet selections. | Go to the project and [request quotes from suppliers](request-supplier-quotes.md) instead of creating another contact record. |

[NEEDS VERIFICATION: walk company creation, contact creation and editing, and contact-to-RFQ lookup in a populated production workspace.]

## Expected result

You know which company and which person to choose for the quote. Saving or checking a contact record is not the same as adding them to an **RFQ** or sending the request.

## Troubleshooting

If a rep is on file but unavailable in the quote picker, check whether their record has an email. If they are listed under a company, check that it is **Preferred** or **Approved** rather than creating a duplicate record.

## FAQ

### What's the difference between a vendor and a contact?

A vendor is the supplier company. A contact is a person associated with the company, such as the rep who handles quotes.

### Can I keep a contact without an email address?

Yes. The contact form accepts a name without an email, but you can't select that person in the quote request picker until they have an email.

### Does adding a contact send a request for quote?

No. Add the person to the quote request separately after you review their company and email.

## Related articles

Start by [preparing the supplier contacts for a quote request](prepare-the-supplier-contacts-for-a-quote-request.md). For the work that follows quotes, see [Project Purchasing](project-purchasing-what-it-is-and-when-to-use-it.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Sidebar entry, company list, and company record contact actions | [Navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts), [sidebar labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json), [company list](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/contacts/ui/partner-vendor/PartnerVendorView.tsx), [Contacts tab](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/contacts/ui/company-sheet/ContactsTab.tsx), and [contact labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/contacts.json). |
| Contact access and create APIs | [Workspace page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/contacts/partner-vendor/page.tsx), [Companies controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/contacts/companies/companies.controller.ts), and [Persons controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/contacts/persons/persons.controller.ts). |
| Name-only contact is possible; RFQ picker restricts company statuses and disables records without email | [Contact form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/contacts/ui/company-sheet/PersonCreateSheet.tsx), [RFQ contact search](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/rfq/api/useVendorContactSearch.ts), [open company statuses](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/contact-company/model/open-company-statuses.ts), [vendor picker](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/rfq/ui/VendorPicker.tsx), and [contact lookup filter](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/contacts/repositories/contact-person.repository.ts). |

Last verified in production: Not yet verified. No production contact capture or walkthrough for this article.

Reviewer: Stage 5 capability reviewer (pending).

Human-edited sections: None.
