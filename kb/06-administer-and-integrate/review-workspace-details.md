---
id: admin-review-workspace-details
slug: review-workspace-details
title: Review your workspace details
meta_description: Find your workspace name, legal name, default currency, and address in General, and see who can edit those fields.
module: Users & Permissions
stage: 06-administer-and-integrate
order: 1
plans: ["[NEEDS VERIFICATION: which plans expose Workspace settings]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [admin-invite-a-workspace-member]
prev: budget-purchase-match-supplier-invoice
next: admin-invite-a-workspace-member
tags: [workspace-settings, address, currency]
faq:
  - q: "Who can edit the workspace name?"
    a: "Only the Account Owner can edit it from General."
  - q: "Where do I find the workspace currency?"
    a: "Open General and look under Workspace for Default currency."
  - q: "Do I need to select a Save button?"
    a: "No. General saves changes automatically."
---

# Review your workspace details

## Summary

Open **Settings → Workspace settings → General** to find your workspace details. Both the Account Owner and workspace Admins can read these fields; only the Account Owner can edit them.

## Before you start

[Check the active workspace](../01-getting-started/find-your-workspace.md). You need to be the Account Owner or a workspace Admin.

### What to check

Use **General** to confirm which company details are recorded for the active workspace. Check **Workspace name** and **Legal name** separately: the name your team uses for the workspace may differ from your company’s legal name. You can also look up **Default currency** without changing it.

For example, if your company has moved, compare the address in **General** with the new address. If you’re an Admin, send the Account Owner the field name and the corrected value so they know exactly what to update.

## Steps

1. Open **Settings** in the sidebar.
2. Select **Workspace settings**, then **General**.
3. Under **Workspace**, review **Workspace name**, **Legal name**, and **Default currency**.

   ![Workspace fields in General, with private values obscured](../../assets/06-administer-and-integrate/general.png)

4. Under **Address**, review the workspace address.
5. If you’re the Account Owner and need to correct a detail, edit the field and move out of it. SpeCurate saves changes automatically.

## Expected result

The **General** tab shows your workspace and address details. If you’re an Admin, the workspace and address fields are read-only.

## Troubleshooting

- If you see **Only the Account Owner can edit these details.**, ask the Account Owner to make the change.
- If you see **Add the state for a United States address.**, enter a state for that address.
- If you see **Workspace details couldn't be loaded.**, select **Retry**.

## FAQ

**Who can edit the workspace name?**

Only the Account Owner can edit it from General.

**Where do I find the workspace currency?**

Open General and look under Workspace for Default currency.

**Do I need to select a Save button?**

No. General saves changes automatically.

## Related articles

- [Invite someone to your workspace](invite-a-workspace-member.md)
- [Add a workspace location](add-a-workspace-location.md) if you’re setting up a site to use on projects rather than checking the workspace address.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Entry point and labels, access, and expected workflow | Production [screen](https://app.specurate.com/settings/general). Observed the General tab with a workspace Admin, including disabled workspace fields. Input values in the screenshot are masked to protect private data. The deployed view implements field autosave, validation, and the owner-only edit control; the workspace controller requires owner governance for updates. Deployed [frontend](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/workspace-settings/ui/WorkspaceGeneralView.tsx) and [backend](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspaces.controller.ts). |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| General shows separate workspace name, legal name, default currency, and address fields; the address example uses the Admin read-only view. Project locations use a separate form. | [General view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/workspace-settings/ui/WorkspaceGeneralView.tsx) and [location form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened **Settings → Workspace settings → General** and checked the workspace and address fields as an Admin. Did not edit or upload anything.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify editing and recovery from a failed save with an authorized Account Owner; the production test login has Admin access.]
