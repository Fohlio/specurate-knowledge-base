---
id: admin-invite-a-workspace-member
slug: invite-a-workspace-member
title: Invite someone to your workspace
meta_description: Invite a teammate with the workspace role and project access they need. Review proposed access before sending the email.
module: Users & Permissions
stage: 06-administer-and-integrate
order: 3
plans: ["[NEEDS VERIFICATION: invitation options and seat behavior across plan variants]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [admin-review-workspace-details, project-setup-set-up-regions, project-setup-team-site-access, admin-review-license-seats, admin-workspace-and-project-access-overview, admin-licenses-seats-and-billing-overview]
prev: admin-review-workspace-details
next: admin-licenses-seats-and-billing-overview
tags: [Owner (leaders), How-to, workspace-settings, invitations, roles]
faq:
  - q: "Who can send workspace invitations?"
    a: "The Account Owner and workspace Admins can send invitations from the live workspace."
  - q: "What can an Admin manage?"
    a: "An Admin can manage members, teams, and seats and review AI credit usage. Only the Account Owner can open Plan in Billing and manage payments."
  - q: "Does the first Send invitation button send the email?"
    a: "No. It opens a confirmation where you review the proposed access before sending."
  - q: "Does the workspace role tell me which projects the person can access?"
    a: "Admin includes access to all projects. For a Member invitation, check the project access summary in the confirmation."
---

# Invite someone to your workspace

## Summary

Bring a teammate into the workspace with access that fits their assignment. In **People**, choose their role and review the proposed access before sending the invitation.

### When to invite someone

If a designer joins the team to write the guest-room FF&E specification, choose **Member** and check access to the hotel project. Choose **Admin** only when the teammate needs to manage the workspace, not just to edit a spec.

## Before you start

Have the teammate's email address and decide which projects they need. Start in the live workspace; you can't invite directly into a sandbox.

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: invitation options and seat behavior across plan variants.]
- Role: Account Owner or workspace Admin.

## Steps

1. Open the settings menu: select **Settings** in the sidebar.
2. Open the workspace controls: select **Workspace settings**.
3. Find the roster: select **People**.
4. Start the invitation: select **Invite**.

   ![Invite to workspace drawer with the role controls](../../assets/06-administer-and-integrate/invite.png)

5. Identify the teammate: enter their address in **Team member email**.
6. Set workspace authority: under **Role**, choose **Member** or **Admin**.
7. Check team membership: use **Team** if the teammate should join a team.
8. Check licensed access: review **License seats** if it's shown. A team can already include a seat, so check what's proposed.
9. Scope the assignment: set **Project access** for a **Member** invitation. **Admin** already includes all projects.
10. Open the review: select **Send invitation**. This first action doesn't send an email.

   ![Invitation confirmation with proposed access and the final Send invitation button](../../assets/06-administer-and-integrate/invite-review.png)

11. Check the project scope: under **Project access**, make sure it matches the teammate's assignment. If the review lists **View only** projects, check whether the teammate needs to edit any of them.
12. Send the invitation: select **Send invitation** in the confirmation.

## Expected result

Find the invitation under **People → Invitations** and check **Expires** if you need to follow up. The email contains a link the teammate can use to join. A record in **Invitations** isn't proof that the email arrived or that the teammate accepted.

## Troubleshooting

- If you see **Enter a valid email address.**, check the address and try again.
- If an invitation says **Not delivered**, confirm the teammate's email address before trying to send again. [NEEDS VERIFICATION: confirm this status and recovery with an authorized production test invitation.]
- If you see “[email] has already been invited. Use resend instead.”, open the existing invitation under **Invitations** and select **Resend invitation**.
- If **Invite** isn't available, check that you're in the live workspace and on **Members** or **Invitations**, not **Teams**. If you're not an Account Owner or workspace Admin, ask one of them to send it.
- If the review doesn’t match the access you meant to offer, close the confirmation and revise the invitation. Don’t send it to test what the recipient might receive.

## FAQ

**Who can send workspace invitations?**

The Account Owner and workspace Admins can send invitations from the live workspace.

**What can an Admin manage?**

An Admin can manage members, teams, and seats and review AI credit usage. Only the Account Owner can open **Plan** in **Billing** and manage payments.

**Does the first Send invitation button send the email?**

No. It opens a confirmation where you review the proposed access before sending.

**Does the workspace role tell me which projects the person can access?**

Admin includes access to all projects. For a Member invitation, check the project access summary in the confirmation.

## Related articles

- [Review your workspace details](review-workspace-details.md)
- [Set up regions](../02-set-up-a-project/set-up-regions.md)
- Use-case guide: [Give a project team access to the sites it works on](../02-set-up-a-project/give-a-project-team-access-to-the-sites-it-works-on.md).
- [Review license seats](review-license-seats.md)
- [Workspace and project access: what they are and when to use them](workspace-and-project-access-what-they-are-and-when-to-use-them.md)
- [Licenses, seats, and billing: what they are and when to use them](licenses-seats-and-billing-what-they-are-and-when-to-use-them.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Admins can view AI credit usage; the Account Owner alone sees **Plan** and can start checkout or open the payment portal. | Deployed [BillingView](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/%28dashboard%29/settings/%28people-licenses%29/billing/_components/BillingView.tsx#L54-L67), [AI usage controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/assistant-usage/assistant-usage.controller.ts#L54-L83), and [billing controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/billing/billing.controller.ts#L55-L110). |
| **People**, **Invite**, role choices, and the confirmation | Production [People](https://app.specurate.com/settings/users), [invitation form](../../assets/06-administer-and-integrate/invite.png), and [confirmation](../../assets/06-administer-and-integrate/invite-review.png). The confirmation was opened with a reserved example address; workspace seat counts are redacted. |
| Permission, send vs. review, and invitation messages | Deployed [InviteDrawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteDrawer.tsx), [InviteConfirmModal](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteConfirmModal.tsx), [English invitation labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L1357), and [InvitationsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/invitations/invitations.controller.ts#L73-L121). The controller separates the read-only quote from sending and requires Admin governance for both. |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| Role, team-derived and direct seats, and project scope are separate; the confirmation names view-only projects where present. | Production form and confirmation above; deployed [review UI](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteConfirmModal.tsx#L55-L122), [seat sources](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/model/seat-provenance.ts), and [proposal validation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/invitations/invitation-proposal.service.ts). |
| Admin already has all projects; existing pending invitations can be resent. | Code-verified in deployed [project scope in the invitation review](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InviteDrawer.tsx#L856-L878) and [invitation details drawer](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InvitationDrawer.tsx). |
| Live workspace only; Invite visibility, expiration, and best-effort email after record creation | Code-verified in deployed [People view](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/PeopleAccessView.tsx#L466-L487), [invitation list](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/people-licenses/ui/invitations/InvitationsTable.tsx), and [invitation service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/invitations/invitations.service.ts). Send, expiry display, delivery, and acceptance weren't exercised in production. |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: The prior production walkthrough used a reserved address and stopped at confirmation; its screenshots were retained. The **Not delivered** status was traced to the deployed [invitation change](https://github.com/Fohlio/fohlio-spechub/commit/a2c848bf91). No invitation was sent for this audit.

Human-edited sections: None.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify invitation delivery and acceptance with authorized test data, and compare the choices offered to Owners and Admins on different plans.]
