---
id: admin-invite-a-workspace-member
slug: invite-a-workspace-member
title: Invite someone to your workspace
meta_description: Use People to invite a teammate, choose their workspace role, and review their proposed access before sending.
module: Users & Permissions
stage: 06-administer-and-integrate
order: 2
plans: ["[NEEDS VERIFICATION: invitation options and seat behavior across plan variants]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [admin-review-workspace-details, admin-add-a-workspace-region]
prev: admin-review-workspace-details
next: admin-add-a-workspace-region
tags: [workspace-settings, invitations, roles]
faq:
  - q: "Who can send workspace invitations?"
    a: "The Account Owner and workspace Admins can send invitations."
  - q: "What can an Admin manage?"
    a: "An Admin can manage members, teams, and seats. Billing stays with the Account Owner."
  - q: "Does the first Send invitation button send the email?"
    a: "No. It opens a confirmation where you review the proposed access before sending."
---

# Invite someone to your workspace

## Summary

Open **People** in **Workspace settings** and select **Invite**. Choose the teammate’s role and review the access they’ll get before sending the invitation.

## Before you start

You need to be the Account Owner or a workspace Admin. Have your teammate’s email address and know whether they need member or admin access.

## Steps

1. Open **Settings → Workspace settings** and select **People**.
2. Select **Invite**.

   ![Invite to workspace drawer with the role controls](../../assets/06-administer-and-integrate/invite.png)

3. Enter the address in **Team member email**. Press Enter to add it.
4. Under **Role**, choose **Member** for someone who works in assigned projects and teams, or **Admin** for someone who manages members, teams, and seats. Billing stays with the Account Owner.
5. Review the teams, license seats, and access offered in the form. Select **Send invitation** to open the confirmation.
6. Check the proposed access, then select **Send invitation** in the confirmation to send the email.

   ![Invitation confirmation with proposed access and the final Send invitation button](../../assets/06-administer-and-integrate/invite-review.png)

## Expected result

The teammate receives an email to join the workspace. SpeCurate shows when the invitation link expires after it sends the invitation.

## Troubleshooting

- If you see **Enter a valid email address.**, check the address and try again.
- If SpeCurate says the person has already been invited, use resend rather than creating another invitation.
- If **Invite** isn’t available, check the active workspace and ask your Account Owner or Admin to check your access.

## FAQ

**Who can send workspace invitations?**

The Account Owner and workspace Admins can send invitations.

**What can an Admin manage?**

An Admin can manage members, teams, and seats. Billing stays with the Account Owner.

**Does the first Send invitation button send the email?**

No. It opens a confirmation where you review the proposed access before sending.

## Related articles

- [Review your workspace details](review-workspace-details.md)
- [Add a workspace region](add-a-workspace-region.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **People**, **Invite**, role choices, and the confirmation | Production [People](https://app.specurate.com/settings/users), [invitation form](../../assets/06-administer-and-integrate/invite.png), and [confirmation](../../assets/06-administer-and-integrate/invite-review.png). The confirmation was opened with a reserved example address; workspace seat counts are redacted. |
| Permission, send vs. review, and invitation messages | Deployed [InviteDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteDrawer.tsx), [InviteConfirmModal](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteConfirmModal.tsx), [English invitation labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L1357), and [InvitationsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/invitations/invitations.controller.ts#L73-L121). The controller separates the read-only quote from sending and requires Admin governance for both. |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened the invitation drawer, entered a reserved example address, and verified that the first Send invitation button opened a separate confirmation. Did not confirm or send an invitation.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify invitation delivery and acceptance with authorized test data, and compare the choices offered to Owners and Admins on different plans.]
