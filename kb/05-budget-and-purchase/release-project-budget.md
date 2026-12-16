---
id: budget-purchase-release-project-budget
slug: release-project-budget
title: "Release a project budget"
meta_description: "Publish your working budget draft as an active baseline version for Financials, add a version note, and track past releases in Budget history."
module: Reports & Financials
stage: 05-budget-and-purchase
order: 6
plans: ["[NEEDS VERIFICATION: which plan tiers include Budget Analysis]"]
roles: ["Workspace members with Budget Analysis Edit access and Edit permission on budgets, supplier costs, and (where enabled) client prices"]
status: In Review
last_verified: null
related: [budget-purchase-check-specified-costs, budget-purchase-build-project-budget, budget-purchase-budget-for-soft-costs, budget-purchase-review-itemized-pricing, budget-purchase-review-budget-analysis]
prev: budget-purchase-allocate-goods-budget
next: budget-purchase-review-itemized-pricing
tags: [Financial people, How-to, financials, release-project-budget, budget-history]
faq:
  - q: "Is a version note required to release a budget?"
    a: "No. Version note is optional, and you can also edit a version's note later in Budget history."
  - q: "Can I keep editing the budget after releasing a version?"
    a: "Yes. Subsequent edits save to the live draft and do not modify the released version."
  - q: "Where do I compare the live draft against the active version?"
    a: "Select Release budget to review the side-by-side comparison and What changed list before confirming."
  - q: "Where can I view or archive older budget releases?"
    a: "Open Budget history and look under Version history to inspect any version read-only or archive it."
---

# Release a project budget

## Summary

Turn your working budget draft into an **Active** baseline version that **Financials** uses for cost comparisons. Select **Release budget** to review the draft's figures, warnings, and changes against the current active version, add an optional **Version note**, and publish the next numbered version.

### Why release a project budget?

Releasing creates an immutable snapshot of your planned budget and specification item values at a milestone—such as after client sign-off and before procurement starts—while letting you keep iterating in the live draft. For example, if you raise the lobby lighting allowance after v1, releasing v2 with a **Version note** ("Raised lobby rate after client walkthrough") records both the new baseline and why it changed.

## Before you start

Finish your draft edits in **Budget Planning** ([build a project budget](build-project-budget.md), [budget for soft costs](budget-for-soft-costs.md), and [allocate the goods budget by category](allocate-goods-budget.md)). You need **Budget Analysis** Edit access on a writable project plus Edit permission across all pricing groups your workspace uses (**budgets**, **supplier costs**, and—where your workspace sells to clients—**client prices**).

- Article type: How-to
- Persona: Financial people
- Plan: [NEEDS VERIFICATION: which plan tiers include Budget Analysis.]

[NEEDS VERIFICATION: Check empty and populated Budget history, the release preview and confirmation dialog, and the Active version after a sample release in production, and capture screenshots.]

### Review release warnings before confirming

Releasing does not block you for incomplete inputs or over-allocations; instead, the confirmation dialog surfaces warnings you should review:

- **The budget is not set** or **Some areas have no square feet or rate and count as 0** — Check **Budget build** or **Area rates** if missing inputs were unintended.
- **Allocations exceed the goods budget by [amount]** or **Soft costs and contingency exceed the cost budget** — Revisit **Category planning** or **Soft cost allocation** if you want a balanced baseline.

## Steps

1. Open budget planning: in your project's **Financials**, select **Budget Planning**.
2. Open the release confirmation: select **Release budget**.
3. Review the snapshot and changes: inspect the specification line count, any warnings, the comparison against the active version (when one exists), and **What changed**.
4. Document the milestone (optional): enter a **Version note** explaining what changed in this release so reviewers can trace it later.
5. Publish the version: select **Release v1** for the first release, or **Release v[number]** for subsequent versions.

## Expected result

SpeCurate creates a numbered version and marks it **Active** under **Version history** in **Budget history**. The active version is the default planning comparison in **Budget Analysis**. You can continue editing the live draft without altering the released snapshot.

### Tips and variations

- Open **Budget history** at any time to inspect any past version read-only, update its note with **Edit note**, or **Archive** a version. Archiving removes a version's **Active** status, keeps it dimmed in history, and cannot be undone.
- A released budget captures the planned baseline; it does not freeze live specification prices or purchasing figures. Use [Compare planned and specified costs](review-budget-analysis.md) to track live variance against the active release.

## Troubleshooting

- **Nothing to release** — Either no budget has been planned yet, or the live draft matches the active version. Enter a budget or area rates for v1, or change at least one figure in the draft before releasing a new version.
- **The budget or item values changed while you were reviewing. Review them again, then release.** — Another edit updated the draft or specification item values while the release dialog was open. Review the refreshed figures and select the release button again.
- **Couldn’t prepare the release. Try again.** — The release preview request failed. Select **Retry** in the dialog before confirming.
- **We couldn't confirm the release. The version history is up to date; release again if it isn't there.** — The confirmation response timed out or failed after submission. Check **Version history** in **Budget history** before releasing again so you don't create a duplicate version.
- **Releasing needs [Edit on budgets, supplier costs and client prices]** — Releasing snapshots every pricing group the workspace uses. Ask a workspace Owner or Admin for Edit permission on the listed pricing groups.

## FAQ

### Is a version note required to release a budget?

No. **Version note** is optional, and you can also edit a version's note later in **Budget history**.

### Can I keep editing the budget after releasing a version?

Yes. Subsequent edits save to the live draft and do not modify the released version.

### Where do I compare the live draft against the active version?

Select **Release budget** to review the side-by-side comparison and **What changed** list before confirming.

### Where can I view or archive older budget releases?

Open **Budget history** and look under **Version history** to inspect any version read-only or archive it.

## Related articles

- [Check your specified costs against the budget before buying](check-your-specified-costs-against-the-budget-before-buying.md).
- [Budget and purchase](README.md) maps how budget releases connect to pricing, analysis, and purchasing.
- [Review itemized pricing](review-itemized-pricing.md) to inspect item-level pricing next.
- [Compare planned and specified costs](review-budget-analysis.md) to measure live specifications against your active budget release.
- [Budget for soft costs](budget-for-soft-costs.md) if you need to adjust project-wide soft-cost allowances before releasing.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Default Budget Analysis baseline | Deployed [version selection](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/budget-analysis/api/useBudgetAnalysisVersions.ts) uses the most recent non-archived release, or the live draft if there isn't one. |
| Release confirmation dialog, active-vs-draft comparison, What changed diff, item values preview, warnings, and version note | Deployed [budget-release-modal](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/budget-release-modal.tsx), [planning labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/planning.json), and [ProjectBudgetVersionsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budget-versions.controller.ts). |
| Version history sheet, read-only version view, Edit note, and permanent Archive action | Deployed [BudgetHistorySheet](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/ui/BudgetHistorySheet.tsx) and [ProjectBudgetVersionsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budget-versions.controller.ts). |
| Full pricing-group Edit requirement for releasing and archiving | Deployed [budget-pricing-access](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/project-planning/model/budget-pricing-access.ts) and [ProjectBudgetVersionsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/project-budgets/project-budget-versions.controller.ts). |

Last verified in prod: Not yet verified.

Self-check: Deployed-code trace only. [NEEDS VERIFICATION: Check empty and populated Budget history, the preview and confirmation, and the active version after a sample release; capture those key states.]

Human-edited sections: None.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center and check role and plan variants.]
