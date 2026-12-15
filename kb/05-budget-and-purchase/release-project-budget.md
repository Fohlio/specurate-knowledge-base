---
id: budget-purchase-release-project-budget
slug: release-project-budget
title: "Release a project budget"
meta_description: "Review changes in the live draft, release a budget version, and find it in Budget history."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 4
plans: ["[NEEDS VERIFICATION: exact plan tiers]"]
roles: ["Workspace members with permission to use this financial view"]
status: In Review
last_verified: null
related: [budget-purchase-budget-for-soft-costs, budget-purchase-review-itemized-pricing]
prev: budget-purchase-budget-for-soft-costs
next: budget-purchase-review-itemized-pricing
tags: [financials, release-project-budget]
faq:
  - q: "Is a version note required?"
    a: "No. Use Version note to explain what the release changes."
  - q: "Can I keep editing after a release?"
    a: "Yes. Edits go into the live draft, not the released version."
  - q: "Where can I find older releases?"
    a: "Open Budget history and look under Version history."
---

# Release a project budget

## Summary

Use **Release budget** when the working budget is ready to become an active version. Open **Budget history** to view the release or compare the working budget with the active version.

## Before you start

Finish your edits in **Budget Planning**. You need permission to release a budget.

### Decide what you're ready to use as a baseline

Use the live draft to try changes while you're working. Release a version when you want a fixed record of the budget you reviewed, such as the budget you agreed to use before you start purchasing. Future changes stay in the live draft until you release another version.

For example, if you increase the lighting allowance after the first release, you can compare the updated draft with the active version in **Budget history**. When you're ready to release the change, add a **Version note** such as “Increased lighting allowance for the lobby.” That gives anyone reviewing the history a reason for the change, not just a new number.

Read the release warnings before you confirm. A warning can flag something worth revisiting, such as allocations that exceed the goods budget, even if it doesn't stop the release.

## Steps

1. Open **Budget Planning**.
2. If there is an active version, open **Budget history** to compare it with the live draft, then close the history.
3. Select **Release budget**.
4. Review the figures, warnings, and item values in the confirmation.
5. Add a **Version note** if it will help explain this release.
6. Select **Release v1** for the first release, or select the button labeled with the next version number.

## Expected result

The new version appears in **Budget history** as **Active**. You can continue editing the live draft without changing the released version.

## Troubleshooting

- If you see **Nothing to release** on the first budget, enter a budget or area rates first. If there is already an active version, check whether the draft differs from it.
- If you see **The budget or item values changed while you were reviewing. Review them again, then release.**, review the updated figures before trying again.

## FAQ

**Is a version note required?**

No. Use Version note to explain what the release changes.

**Can I keep editing after a release?**

Yes. Edits go into the live draft, not the released version.

**Where can I find older releases?**

Open Budget history and look under Version history.

## Related articles

- [Budget for soft costs](budget-for-soft-costs.md).
- [Review itemized pricing](review-itemized-pricing.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Draft comparison, preview, confirmation, and version history | Deployed [BudgetHistorySheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/BudgetHistorySheet.tsx), [release dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/budget-release-modal.tsx), and [ProjectBudgetVersionsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budget-versions.controller.ts). |
| When to release, nonblocking warnings, and notes for tracking changes | Deployed [BudgetHistorySheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/BudgetHistorySheet.tsx), [release dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/budget-release-modal.tsx), and [CategoryPlanningTable](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/CategoryPlanningTable.tsx). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Check empty and populated Budget history, the preview and confirmation, and the active version after a sample release; capture those key states.]

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
