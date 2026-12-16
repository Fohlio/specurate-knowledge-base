---
id: admin-create-a-sandbox
slug: create-a-sandbox
title: Create a sandbox
meta_description: "Create a separate sandbox from a live workspace to try the API without making changes to the live workspace."
module: Users & Permissions
stage: 06-administer-and-integrate
order: 7
plans: ["[NEEDS VERIFICATION: sandbox availability and allowances by plan]"]
roles: [Account Owner or workspace Admin]
status: In Review
last_verified: '2026-12-15'
related: [admin-check-ai-credit-usage, admin-connect-autodesk]
prev: admin-check-ai-credit-usage
next: admin-autodesk-connection-overview
tags: [sandbox, workspace-settings, api]
faq:
  - q: "Can I create a sandbox inside another sandbox?"
    a: "No. Create it from the live workspace."
  - q: "Does the sandbox start with my live workspace’s projects?"
    a: "No. It starts empty."
  - q: "Do I need to invite the same people again?"
    a: "No. Everyone in the live workspace joins the sandbox with the same access."
  - q: "Where do I manage sandbox membership?"
    a: "Manage people in the live workspace. The sandbox gets its membership from there."
---

# Create a sandbox

## Summary

Create an empty sandbox from **Workspace settings → Sandboxes** to try the API in a separate workspace. People in the live workspace have the same access in the sandbox.

A sandbox gives your team a separate workspace for a test run. If you’re preparing an integration for hotel FF&E work, use a small fictional project to check the integration without making the live specification your test data.

## Before you start

You need to be the Account Owner or a workspace Admin. Start in the live workspace, not another sandbox.

### How a sandbox differs from the live workspace

- **Project data is separate.** A sandbox is set up as a new workspace. It doesn’t start with a copy of your live projects, so plan to prepare your own sample data.
- **People come from the live workspace.** The sandbox gets its members and workspace roles from the live workspace. If you need to manage its membership, do that in the live workspace. Separate project data does not mean a private workspace for the person who created it.
- **Access isn’t a copy of each live project’s restrictions.** The sandbox has its own projects. Don’t assume that limiting access on a live project makes a test copy of its data private in the sandbox. Use fictional data for your test.
- **Creation starts in the live workspace.** You can’t create a sandbox from inside another sandbox.

### When to use a sandbox

- **Before connecting an API workflow to live FF&E work.** Prepare sample data for one small case so your team can agree on the expected result before using it in the live workspace.
- **When a teammate needs to rehearse an integration handoff.** Use an identified test workspace and explain which sample data belongs there so no one mistakes it for project work.
- **When you need to repeat a test with different inputs.** Keep the trial data separate and change one input at a time, rather than changing a live project to see what happens.

## Steps

1. Open **Settings → Workspace settings → Sandboxes**.
2. Select **Create sandbox**.
3. Enter a **Name**.

   ![Sandbox name field, with the live workspace name replaced](../../assets/06-administer-and-integrate/sandbox.png)

4. Select **Create sandbox** to create it.

## Expected result

The new sandbox appears in the list. It starts empty; creating it doesn’t copy your live workspace’s project data.

### What happens next

Look for the sandbox name in **Sandboxes** after creation. Before running your test, confirm that the workspace you intend to use is the sandbox and that you have the sample data you planned. If your test needs teammates, coordinate with the people already in the live workspace instead of expecting to invite people directly into the sandbox.

### Tips and best practices

- Name the sandbox after its purpose so teammates can recognize it at a glance.
- Keep the first trial small: pick one workflow, one fictional project, and a clear expected result.
- Use fictional project and contact details. Your live workspace teammates may be able to see sandbox data.
- Check the workspace before any API write. Stop if you aren’t sure whether your test is pointed at the sandbox or the live workspace.

### Example: Rehearse an API handoff for a hotel rollout

A hotel operator’s integration lead, Sam, wants to rehearse a workflow before connecting it to an active guestroom specification. Sam plans one test case with a fictional property and no client data. From the live workspace, Sam opens **Sandboxes** and enters “Guestroom API rehearsal.” After submitting, Sam looks for that name in the list. Before any test write, Sam checks the workspace the integration will use and tells the team which project details are fictional. The live specification stays out of the rehearsal.

## Troubleshooting

- If you see **Enter a name.**, fill in **Name**.
- If you see **Use 200 characters or fewer.**, shorten the sandbox name.
- If you’re in a sandbox, switch back to the live workspace before creating one.
- If you need to add or remove someone from the sandbox, make the membership change in the live workspace. Do not treat the sandbox as a separate place to manage who belongs to the team.

## FAQ

**Can I create a sandbox inside another sandbox?**

No. Create it from the live workspace.

**Does the sandbox start with my live workspace’s projects?**

No. It starts empty.

**Do I need to invite the same people again?**

No. Everyone in the live workspace joins the sandbox with the same access.

**Where do I manage sandbox membership?**

Manage people in the live workspace. The sandbox gets its membership from there.

## Related articles

- [Check AI credit usage](check-ai-credit-usage.md)
- [Connect Autodesk to your workspace](connect-autodesk.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Entry point and labels, access, and expected workflow | Production [screen](https://app.specurate.com/settings/sandboxes). Observed the empty list and Create sandbox form with an Admin. The screenshot replaces only the private workspace name. Deployed SandboxesView and SandboxNameDialog define the controls and outcome; the backend requires Admin governance for creation. Deployed [frontend](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/workspace-sandboxes/ui/SandboxesView.tsx) and [backend](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-sandboxes/workspace-sandboxes.controller.ts). |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| The sandbox is for testing the API in a separate workspace with the same people and access. The example suggests a name and fictional data, not a verified API run or workspace switch. | Production [create form](../../assets/06-administer-and-integrate/sandbox.png); deployed [sandbox UI copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/workspaceUsers.json#L1865) and [workspace sandbox service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspace-sandboxes.service.ts). |
| A sandbox is created as a new workspace with defaults rather than copied projects; its members and governance come from the live workspace. Membership management in the sandbox is refused, and sandbox project access is not a clone of live project restrictions. | [Sandbox creation](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspace-sandboxes.service.ts) and [membership rules](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/sandbox-memberships.service.ts). The rehearsal is hypothetical; creation, switching, and API writes weren’t exercised in production. |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened Create sandbox and checked the name field. No sandbox was created.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify creation and workspace switching with authorization; verify the workspace's sandbox allowance and Account Owner limits screen.]
