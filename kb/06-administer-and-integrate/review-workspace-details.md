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
prev: budget-purchase-prepare-supplier-contacts-for-quote-request
next: admin-invite-a-workspace-member
tags: [workspace-settings, address, currency]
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

Open **Settings → Workspace settings → General** to find your workspace details. Both the Account Owner and workspace Admins can read these fields; only the Account Owner can edit them.

When several teams share a workspace for hospitality specifications, a quick check of **General** helps you settle a basic question: are you working in the workspace you intended, and are its company details current? Use it to verify the workspace record before coordinating with the person who can update it.

## Before you start

[Check the active workspace](../01-getting-started/find-your-workspace.md). You need to be the Account Owner or a workspace Admin.

### How workspace details are organized

- **Workspace name** identifies the workspace in SpeCurate. **Legal name** is a separate field; review the two independently rather than treating one as an abbreviation of the other.
- **Default currency** is the currency recorded on the workspace. This article is about checking that setting, not changing the currency of an individual specification or converting prices.
- **Address** is the address recorded for the workspace. If your new hotel or showroom needs a location to use on projects, that is a separate setup task under **Regions & locations**.

### When to review General

- **Before kicking off a hotel refurbishment:** Check the active workspace and its default currency so everyone discussing the setup is looking at the same record.
- **After a company move or rebrand:** Compare the workspace name, legal name, and address with the information your company wants recorded. Flag only the fields that differ.
- **When someone reports that the fields are locked:** Use the read-only view to verify the values, then direct any correction to the Account Owner rather than troubleshooting disabled fields as an error.

## Steps

1. Open **Settings** in the sidebar.
2. Select **Workspace settings**, then **General**.
3. Under **Workspace**, review **Workspace name**, **Legal name**, and **Default currency**.

   ![Workspace fields in General, with private values obscured](../../assets/06-administer-and-integrate/general.png)

4. Under **Address**, review the workspace address.
5. If you’re the Account Owner and need to correct a detail, edit the field and move out of it. SpeCurate saves changes automatically.

## Expected result

The **General** tab shows your workspace and address details. If you’re an Admin, the workspace and address fields are read-only.

### What happens next

If you only reviewed the details, nothing changes. If the Account Owner makes a correction, **General** saves individual edits automatically. Check the field after leaving it, especially if SpeCurate reports a save failure. For a United States address, have the state ready before changing the country.

### Tips and best practices

- Check the workspace name in the switcher before comparing settings. A value can be correct for one workspace and unexpected in another.
- Keep the public-facing or internal name your team recognizes separate from the legal name you intend to store.
- In an Admin handoff, list the field, what it shows now, and what it should show. That gives the Account Owner a specific correction to make.
- Use a project location for a hotel site, even if its address happens to match the workspace address.

### Example: Check the details for a studio that moved

Nina, a workspace Admin at a hospitality design studio, is setting up a guestroom FF&E specification. A colleague asks whether SpeCurate still lists the studio’s old address. Nina checks the active workspace, opens **General**, and compares **Address** with the studio’s new address. The **Legal name** is still correct, so she leaves it out of her handoff. She sends the Account Owner the exact address fields to correct. The hotel’s street address is a separate task: the project team will use a project location rather than changing the studio’s **Address** again.

## Troubleshooting

- If you see **Only the Account Owner can edit these details.**, ask the Account Owner to make the change.
- If you see **Add the state for a United States address.**, enter a state for that address.
- If you see **Workspace details couldn't be loaded.**, select **Retry**.
- If the page loads but a correction doesn’t save, read the feedback for that field. The Owner can use the retry action shown for a failed save. For a United States country or state change, supply the state instead of retrying the same incomplete address.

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
| Workspace details are independent fields; the Owner’s save flow handles fields separately, supplies retry after failure, and holds a United States country/state edit until valid. Project locations have a separate setup. | [General view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/workspace-settings/ui/WorkspaceGeneralView.tsx#L75-L174) and [location form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/location/ui/LocationFormSheet.tsx). The studio example illustrates a read-only Admin review, not an observed Owner edit. |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened **Settings → Workspace settings → General** and checked the workspace and address fields as an Admin. Did not edit or upload anything.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify editing and recovery from a failed save with an authorized Account Owner; the production test login has Admin access.]
