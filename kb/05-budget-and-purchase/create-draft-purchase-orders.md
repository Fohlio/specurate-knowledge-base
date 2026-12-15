---
id: budget-purchase-create-draft-purchase-orders
slug: create-draft-purchase-orders
title: "Create draft purchase orders"
meta_description: "Create a draft purchase order from lines that still need to be purchased on Spec approved."
module: "Procurement"
stage: 05-budget-and-purchase
order: 9
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with access to Financial & Procurement and permission to create purchase orders"]
status: In Review
last_verified: '2026-12-15'
related: [budget-purchase-review-budget-analysis, budget-purchase-issue-purchase-order]
prev: budget-purchase-request-supplier-quotes
next: budget-purchase-issue-purchase-order
tags: [procurement, create-draft-purchase-orders]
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

Open **Spec approved** to find products and components that still need to be purchased. Select the lines you want and create a separate draft for each supplier.

## Before you start

You need purchasing access and specification lines with a quantity left to purchase. Check that the supplier and quantities are correct before you create a draft.

### Review what still needs to be ordered

Start in **Spec approved** when you know what the project needs and you're ready to prepare orders. Use **To purchase** to check the remaining quantity rather than copying the full quantity from the specification. Review the unit alongside the quantity: both tell you what you're about to order.

**Example:** If the rows you select include chairs from one supplier and lighting from another, review two supplier groups in the preview. After you create the drafts, open each one under **Purchase orders** to check its details before you [issue it](issue-purchase-order.md). That separation lets you prepare the orders without sending them to either supplier.

## Steps

1. In the sidebar, open **Procurement** and select **Spec approved**.

   ![Spec approved under Procurement, with the search and filters](../../assets/budget-purchase/spec-approved.png)

2. Use **Filter** or **Search spec approved…** to narrow the list.
3. Select the rows you want to order. Check **To purchase** and the unit for each row.
4. Select **Create PO**.
5. Review how the drafts are split by supplier, then select **Create**.

## Expected result

The drafts appear under **Purchase orders**. Creating a draft does not issue it.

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

Last verified in prod: 2026-12-15 by Devin (workspace list only).

Self-check: Workspace list and empty state observed. [NEEDS VERIFICATION: verify the project board, a populated selection and preview, and successful draft creation on KB sample data; capture the preview.] No production records created. Screenshots are cropped to the page content, excluding the workspace and account controls.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
