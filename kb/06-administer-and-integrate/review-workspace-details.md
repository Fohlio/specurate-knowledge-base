---
id: admin-review-workspace-details
slug: review-workspace-details
title: Review your workspace details
meta_description: Check your studio's workspace name, legal name, default currency, and address, and know which corrections need the Account Owner.
module: Users & Permissions
stage: 06-administer-and-integrate
order: 2
plans: ["[NEEDS VERIFICATION: which plans expose Workspace settings]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [admin-invite-a-workspace-member, project-setup-add-a-location, onboarding-workspaces-overview, admin-workspace-and-project-access-overview]
prev: admin-workspace-and-project-access-overview
next: admin-invite-a-workspace-member
tags: [Owner (leaders), How-to, workspace-settings, address, currency]
faq:
  - q: "Who can edit the workspace name?"
    a: "Only the Account Owner can edit it from General."
  - q: "Where do I find the workspace currency?"
    a: "Open General and look under Workspace for Default currency."
  - q: "Do I need to select a Save button?"
    a: "No. General saves changes automatically."
  - q: "Is the workspace address the same as a project location?"
    a: "No. Review the workspace address in General and set up project locations separately in Regions & locations."
---

# Review your workspace details

## Summary

Confirm that your studio's name, default currency, and address are correct for the workspace your team uses. Check those details in **General**; only the Account Owner can change them.

### When to review workspace details

If your design studio moved before a hotel renovation kicked off, check **Address** for the studio's new office. If you need to record the hotel's address for the project instead, [add a project location](../02-set-up-a-project/add-a-location.md).

## Before you start

[Check the active workspace](../01-getting-started/find-your-workspace.md) before comparing its details with your studio's records.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: which plans expose Workspace settings.]
- Role: Account Owner or workspace Admin. Only the Account Owner can edit the fields.

## Steps

1. Find the settings menu: open **Settings** in the sidebar.
2. Open the workspace controls: select **Workspace settings**.
3. Find the workspace record: select **General**.
4. Confirm the name and currency: under **Workspace**, check **Workspace name**, **Legal name**, and **Default currency**.

   ![Workspace fields in General, with private values obscured](../../assets/06-administer-and-integrate/general.png)

5. Confirm the office address: review the fields under **Address**.

## Expected result

Reviewing **General** doesn't change any settings. If you're an Admin and spot a difference, tell the Account Owner which field needs to change and what it should show.

### If the Account Owner needs to correct a field

Edits save automatically. Leave a text field when you're done typing. Choosing a currency applies the change right away; a US country or state change waits until the address includes a state.

## Troubleshooting

- If you see **Only the Account Owner can edit these details.**, ask the Account Owner to make the change.
- If you see **Add the state for a United States address.**, enter a state for that address.
- If you see **Workspace details couldn't be loaded.**, select **Retry**.
- If you see **The workspace needs a name.**, enter a workspace name before leaving the field.
- If a text field shows **This value wasn’t saved. Check it and try again.**, check the value and use **Retry**.

## FAQ

**Who can edit the workspace name?**

Only the Account Owner can edit it from General.

**Where do I find the workspace currency?**

Open General and look under Workspace for Default currency.

**Do I need to select a Save button?**

No. General saves changes automatically.

**Is the workspace address the same as a project location?**

No. Review the workspace address in General and set up project locations separately in Regions & locations.

## Related articles

- [Invite someone to your workspace](invite-a-workspace-member.md)
- [Add and manage locations](../02-set-up-a-project/add-a-location.md) if you're setting up a site for projects.
- [Workspaces: what they are and when to use them](../01-getting-started/workspaces-what-they-are-and-when-to-use-them.md)
- [Workspace and project access: what they are and when to use them](workspace-and-project-access-what-they-are-and-when-to-use-them.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Entry point and labels, access, and expected workflow | Production [screen](https://app.specurate.com/settings/general). Observed the General tab with a workspace Admin, including disabled workspace fields. Input values in the screenshot are masked to protect private data. The deployed view implements field autosave, validation, and the owner-only edit control; the workspace controller requires owner governance for updates. Deployed [frontend](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/workspace-settings/ui/WorkspaceGeneralView.tsx) and [backend](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspaces.controller.ts). |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| Settings tabs, distinct project locations, and validation wording | Deployed [settings shell](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/PeopleLicensesShell.tsx), [location form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx), and [General labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceSettings.json). |
| Text-field autosave, picker changes, US country/state validation, and the field retry | Code-verified in deployed [General view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/workspace-settings/ui/WorkspaceGeneralView.tsx), [save feedback](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/ui/FieldSaveFeedback.tsx), [common labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/common.json), and [workspace service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspaces.service.ts#L808-L842). Owner edits weren't observed in production. |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Deployed-code review only for this rewrite. The prior Admin production walkthrough and redacted screenshot were retained; no fresh capture or Owner edit.

Human-edited sections: None.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify editing and recovery from a failed save with an authorized Account Owner; the production test login has Admin access.]
