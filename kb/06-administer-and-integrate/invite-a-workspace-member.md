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
related: [admin-review-workspace-details, project-setup-set-up-regions]
prev: admin-review-workspace-details
next: admin-review-license-seats
tags: [workspace-settings, invitations, roles]
faq:
  - q: "Who can send workspace invitations?"
    a: "The Account Owner and workspace Admins can send invitations."
  - q: "What can an Admin manage?"
    a: "An Admin can manage members, teams, and seats. Billing stays with the Account Owner."
  - q: "Does the first Send invitation button send the email?"
    a: "No. It opens a confirmation where you review the proposed access before sending."
  - q: "Does the workspace role tell me which projects the person can access?"
    a: "No. Check the project access summary in the invitation confirmation separately from the role."
---

# Invite someone to your workspace

## Summary

Open **People** in **Workspace settings** and select **Invite**. Choose the teammate’s role and review the access they’ll get before sending the invitation.

Inviting someone to your workspace lets you decide what access to propose before they receive the email. That distinction matters on an FF&E project: a designer may need to edit a specification, while the person who manages your workspace needs a different role.

## Before you start

You need to be the Account Owner or a workspace Admin. Have your teammate’s email address and know whether they need member or admin access.

### How roles, teams, and seats fit together

| Decision | What to check |
| --- | --- |
| **Workspace role** | Choose **Member** for day-to-day work on assigned projects. Use **Admin** only when the person needs to administer the workspace. Billing stays with the Account Owner. |
| **Team** | Check which teams, if any, you propose to add the person to. A team can be a source of license access; check the result rather than assuming a role grants it. |
| **License seat** | Check which licenses appear in the proposed access. A seat is tied to a license; it is not the person’s workspace role. |
| **Project access** | Read the project access summary in the confirmation. If the review lists view-only projects, check those separately from projects the person needs to work on. |

### When to invite someone

- **A specification writer joins a hotel project.** Start with **Member** and review the access to the project where they will write specifications.
- **A reviewer needs to see a project but not edit it.** If view-only project access is offered, check that the project appears in the review with the intended access.
- **You’re handing off workspace administration.** If managing members, teams, or seats is part of the new hire’s job, consider **Admin** rather than trying to meet that need with project access alone.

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

### What happens next

The first **Send invitation** opens the review. Only the final confirmation sends the invitation. Use the review to catch a misspelled email or access that’s broader than planned. After sending, note the invitation expiry shown by SpeCurate if you need to follow up. Don’t use the confirmation itself as evidence that someone has joined.

### Tips and best practices

- Verify the active workspace and use the email address the person expects to use.
- Begin with **Member** unless workspace administration is an explicit part of the job.
- Review the role, license access, teams, and project scope separately. If a choice differs from what you planned, return to the form before sending.
- If the invitation already exists, use the resend option rather than creating a second one.

### Example: Onboard a guestroom specification writer

Leah manages a hospitality studio’s workspace. A new designer, Omar, will work on the guestroom FF&E specification, but another team already handles workspace administration. Leah enters Omar’s work email, chooses **Member**, and reviews the team and license options presented for the workspace. At confirmation, she checks the project summary against Omar’s assignment. If his project is listed as view-only and he needs to edit it, she goes back rather than sending. Once the proposed access matches the work, she uses the final **Send invitation**.

## Troubleshooting

- If you see **Enter a valid email address.**, check the address and try again.
- If SpeCurate says the person has already been invited, use resend rather than creating another invitation.
- If **Invite** isn’t available, check the active workspace and ask your Account Owner or Admin to check your access.
- If the review doesn’t match the access you meant to offer, close the confirmation and revise the invitation. Don’t send it to test what the recipient might receive.

## FAQ

**Who can send workspace invitations?**

The Account Owner and workspace Admins can send invitations.

**What can an Admin manage?**

An Admin can manage members, teams, and seats. Billing stays with the Account Owner.

**Does the first Send invitation button send the email?**

No. It opens a confirmation where you review the proposed access before sending.

**Does the workspace role tell me which projects the person can access?**

No. Check the project access summary in the invitation confirmation separately from the role.

## Related articles

- [Review your workspace details](review-workspace-details.md)
- [Set up regions](../02-set-up-a-project/set-up-regions.md)
- [Review license seats](review-license-seats.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **People**, **Invite**, role choices, and the confirmation | Production [People](https://app.specurate.com/settings/users), [invitation form](../../assets/06-administer-and-integrate/invite.png), and [confirmation](../../assets/06-administer-and-integrate/invite-review.png). The confirmation was opened with a reserved example address; workspace seat counts are redacted. |
| Permission, send vs. review, and invitation messages | Deployed [InviteDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteDrawer.tsx), [InviteConfirmModal](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteConfirmModal.tsx), [English invitation labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L1357), and [InvitationsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/invitations/invitations.controller.ts#L73-L121). The controller separates the read-only quote from sending and requires Admin governance for both. |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| Role guidance and the example refer to choices and proposed access shown before sending, not to delivery or acceptance. | Production [invite form](../../assets/06-administer-and-integrate/invite.png) and [review screen](../../assets/06-administer-and-integrate/invite-review.png); deployed [invite drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteDrawer.tsx) and [confirmation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteConfirmModal.tsx). |
| Roles, license seats, team-derived access, and project access are separate invitation decisions; the review summarizes project and view-only access when present, and the first action is not a send. | Production [form](../../assets/06-administer-and-integrate/invite.png) and [confirmation](../../assets/06-administer-and-integrate/invite-review.png), deployed [review UI](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteConfirmModal.tsx#L55-L122), [seat sources](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/model/seat-provenance.ts), and [invitation routes](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/invitations/invitations.controller.ts#L73-L121). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened the invitation drawer, entered a reserved example address, and verified that the first Send invitation button opened a separate confirmation. Did not confirm or send an invitation.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify invitation delivery and acceptance with authorized test data, and compare the choices offered to Owners and Admins on different plans.]
