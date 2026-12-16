---
id: admin-create-a-sandbox
slug: create-a-sandbox
title: Create a sandbox
meta_description: "Create a separate sandbox to rehearse a workflow with test data without changing your live projects."
module: Users & Permissions
stage: 06-administer-and-integrate
order: 8
plans: ["[NEEDS VERIFICATION: sandbox availability and allowances by plan]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [onboarding-find-your-workspace, onboarding-workspaces-overview, admin-invite-a-workspace-member, admin-autodesk-connection-overview]
prev: admin-check-ai-credit-usage
next: admin-autodesk-connection-overview
tags: [Owner (leaders), How-to, sandbox, workspace-settings]
faq:
  - q: "Can I create a sandbox inside another sandbox?"
    a: "No. Create it from the live workspace."
  - q: "Does the sandbox start with my live workspace’s projects?"
    a: "No. The sandbox starts without a copy of your live projects."
  - q: "Do I need to invite the same people again?"
    a: "No. Sandbox membership and workspace roles come from the live workspace, but individual live project restrictions aren't copied."
  - q: "Where do I manage sandbox membership?"
    a: "Manage people in the live workspace. The sandbox gets its membership from there."
---

# Create a sandbox

## Summary

Create a sandbox to try a workflow without changing your live projects. The sandbox is a separate workspace that doesn't start with a copy of those projects.

### When to create a sandbox

If you're preparing for a hotel rollout, rehearse the setup with a fictional guest-room spec instead of the project's live specification. Use fictional records even if a live project has restricted access: the sandbox isn't private to its creator.

## Before you start

Start in the live workspace, not in another sandbox. Pick a name that tells teammates what you're testing, such as “Guest-room spec rehearsal.”

- Article type: How-to
- Persona: Owner (leaders)
- Plan: [NEEDS VERIFICATION: sandbox availability and allowances by plan.]
- Role: Account Owner or workspace Admin.

## Steps

1. Open the settings menu: select **Settings** in the sidebar.
2. Open the workspace controls: select **Workspace settings**.
3. Find the live workspace's test spaces: select **Sandboxes**.
4. Start a new test space: select **Create sandbox**.
5. Identify the rehearsal: enter a **Name**.

   ![Sandbox name field, with the live workspace name replaced](../../assets/06-administer-and-integrate/sandbox.png)

6. Create the test space: select **Create sandbox** in the dialog.

## Expected result

The new sandbox appears in **Sandboxes**. Your teammates don't need a separate invitation: membership and workspace roles come from the live workspace. Individual live project restrictions aren't copied.

Before entering test data, confirm the sandbox is the active workspace.

## Troubleshooting

- If you see **Enter a name.**, fill in **Name**.
- If you see **Use 200 characters or fewer.**, shorten the sandbox name.
- If you’re in a sandbox, switch back to the live workspace before creating one.
- If you see **Sandboxes didn't load.**, select **Retry**.
- If SpeCurate says your workspace has reached its sandbox limit, ask your account team whether it can raise the limit.

## FAQ

**Can I create a sandbox inside another sandbox?**

No. Create it from the live workspace.

**Does the sandbox start with my live workspace’s projects?**

No. The sandbox starts without a copy of your live projects.

**Do I need to invite the same people again?**

No. Sandbox membership and workspace roles come from the live workspace, but individual live project restrictions aren't copied.

**Where do I manage sandbox membership?**

Manage people in the live workspace. The sandbox gets its membership from there.

## Related articles

- [Find and switch workspaces](../01-getting-started/find-your-workspace.md) before entering test data.
- [Workspaces: what they are and when to use them](../01-getting-started/workspaces-what-they-are-and-when-to-use-them.md)
- [Invite someone to your live workspace](invite-a-workspace-member.md) if they need to join your team.
- [Autodesk connection: what it is and when to use it](autodesk-connection-what-it-is-and-when-to-use-it.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Entry point and labels, access, and expected workflow | Production [screen](https://app.specurate.com/settings/sandboxes). Observed the empty list and Create sandbox form with an Admin. The screenshot replaces only the private workspace name. Deployed SandboxesView and SandboxNameDialog define the controls and outcome; the backend requires Admin governance for creation. Deployed [frontend](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/workspace-sandboxes/ui/SandboxesView.tsx) and [backend](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-sandboxes/workspace-sandboxes.controller.ts). |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| The name field and create controls were observed; validation, retry, quota feedback, and list refresh are code-verified. | Production [create form](../../assets/06-administer-and-integrate/sandbox.png); deployed [dialog](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/workspace-sandboxes/ui/SandboxNameDialog.tsx), [English UI copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L1865), [list update](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/sandbox/api/useSandboxes.ts), and [quota service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/sandbox-quotas/sandbox-quota.service.ts). |
| Creation starts in the live workspace and uses defaults, not copied projects. Membership and governance are mirrored, but individual live project restrictions are not. | Code-verified in deployed [sandbox creation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspace-sandboxes.service.ts) and [membership rules](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/sandbox-memberships.service.ts). The rehearsal is hypothetical. |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Deployed-code review only for this rewrite. Retained the prior production screenshot of the form. No fresh capture, sandbox creation, workspace switch, or API write.

Human-edited sections: None.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Gap classification: CHANGED in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify creation, workspace switching, sandbox allowances, and the Account Owner limits screen. Confirm API availability and sandbox targeting separately before documenting an API workflow.]
