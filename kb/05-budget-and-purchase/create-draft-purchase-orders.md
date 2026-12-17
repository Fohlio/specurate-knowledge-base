---
id: budget-purchase-create-draft-purchase-orders
slug: create-draft-purchase-orders
title: "Create draft purchase orders"
meta_description: "Use remaining quantities on Spec approved to prepare draft purchase orders grouped by supplier, without issuing them."
module: "Procurement"
stage: 05-budget-and-purchase
order: 15
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with Edit access to Financial & Procurement"]
status: In Review
last_verified: '2026-12-15'
related: [budget-purchase-turn-approved-selections-into-supplier-orders, budget-purchase-request-supplier-quotes, budget-purchase-review-budget-analysis, budget-purchase-issue-purchase-order]
prev: budget-purchase-turn-approved-selections-into-supplier-orders
next: budget-purchase-issue-purchase-order
tags: [Procurement agents, How-to, procurement, create-draft-purchase-orders]
faq:
  - q: "Can I start from a single project?"
    a: "Yes. Open Purchasing in that project and select Spec approved."
  - q: "What happens if I select lines for different suppliers?"
    a: "SpeCurate creates a separate draft for each supplier."
  - q: "Does creating a draft send the PO to the supplier?"
    a: "No. Opening and issuing the draft is a separate step."
---

# Create draft purchase orders

## Summary

Turn the quantities you still need to buy into draft purchase orders grouped by supplier. Select the lines in **Spec approved** to prepare the drafts without issuing or sending them.

### When to create drafts

Use **Spec approved** when you know what to buy and want to prepare the orders, rather than [asking for quotes](request-supplier-quotes.md). For a lobby with chairs from one supplier and lighting from another, check that the preview shows the two supplier groups. Use **To purchase** rather than copying the full specification quantity if some goods are already on order.

## Before you start

You need specification lines with a quantity left to purchase. Check the suppliers, remaining quantities, and units before creating the drafts.

- Article type: How-to
- Persona: Procurement agents
- Plan: [NEEDS VERIFICATION: plan tiers with Financial & Procurement.]
- Role: Workspace member with Edit access to Financial & Procurement. [NEEDS VERIFICATION: effective access in production.]

## Steps

1. Find the remaining lines: open **Spec approved** under **Procurement** in the sidebar.

   ![Spec approved under Procurement, with the search and filters](../../assets/budget-purchase/spec-approved.png)

2. Narrow the list: use **Filter** or **Search spec approved…**.
3. Set the scope: select the rows you want to order after checking **To purchase** and the unit.
4. Open the draft preview: select **Create PO**.
5. Check the split: review which lines are grouped under each supplier.
6. Save the drafts: select **Create**.

## Expected result

The drafts appear under **Purchase orders** for you to review. Your suppliers receive nothing when you create drafts. [Issue each purchase order](issue-purchase-order.md) when it's ready.

## Troubleshooting

- If you see **Nothing to purchase**, check whether the active project has specified primary options or components.
- If you see **No matching lines**, clear a filter or change your search.
- If **Create PO** is unavailable, select a line with a quantity left to purchase.

## FAQ

**Can I start from a single project?**

Yes. Open Purchasing in that project and select Spec approved.

**What happens if I select lines for different suppliers?**

SpeCurate creates a separate draft for each supplier.

**Does creating a draft send the PO to the supplier?**

No. Opening and issuing the draft is a separate step.

## Related articles

- [Turn approved selections into supplier orders](turn-approved-selections-into-supplier-orders.md).
- [Request quotes from suppliers](request-supplier-quotes.md).
- [Compare planned and specified costs](review-budget-analysis.md).
- [Issue a purchase order](issue-purchase-order.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Workspace entry, filters, and empty state | [Production Spec approved](https://app.specurate.com/procurement/need-to-purchase) and [capture](../../assets/budget-purchase/spec-approved.png); deployed [workspace board](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/NeedToPurchasePage.tsx) and [project board](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/ReadyToOrderPage.tsx). |
| Selection, preview, and draft creation | Deployed [CreatePurchaseOrdersDialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/CreatePurchaseOrdersDialog.tsx) and [PurchaseOrdersController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/controllers/purchase-orders.controller.ts). |
| Remaining quantities and supplier grouping in the preview | Deployed [NeedToPurchasePage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/NeedToPurchasePage.tsx), [draft creation dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/procurement/ui/CreatePurchaseOrdersDialog.tsx), and [draft preview service code](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/purchase-order-drafts-preview.util.ts). |
| Procurement sidebar, exact labels, supplier grouping on creation, and Edit access | Deployed [workspace navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts), [procurement labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/procurement.json), [draft creation in PurchaseOrdersService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/procurement/services/purchase-orders.service.ts), and [licensed-feature guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/guards/licensed-feature.guard.ts). |

Last verified in prod: 2026-12-15 by Devin (workspace list only).

Self-check: Workspace list and empty state observed. [NEEDS VERIFICATION: verify the project board, a populated selection and preview, and successful draft creation on KB sample data; capture the preview.] No production records created. Screenshots are cropped to the page content, excluding the workspace and account controls.

Human-edited sections: None.

Reviewer: Stage 5 deployed-code review; human review pending.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
