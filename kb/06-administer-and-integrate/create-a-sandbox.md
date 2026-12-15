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
next: admin-connect-autodesk
tags: [sandbox, workspace-settings, api]
faq:
  - q: "Can I create a sandbox inside another sandbox?"
    a: "No. Create it from the live workspace."
  - q: "Does the sandbox start with my live workspace’s projects?"
    a: "No. It starts empty."
  - q: "Do I need to invite the same people again?"
    a: "No. Everyone in the live workspace joins the sandbox with the same access."
---

# Create a sandbox

## Summary

Create an empty sandbox from **Workspace settings → Sandboxes** to try the API in a separate workspace. People in the live workspace have the same access in the sandbox.

## Before you start

You need to be the Account Owner or a workspace Admin. Start in the live workspace, not another sandbox.

### When to use a sandbox

Use a sandbox when you want to try the SpeCurate API with sample data instead of working on a live project. Plan to set up the sample data you need rather than relying on copies of your existing projects. A sandbox separates your test data from live work, but it isn’t private to the person who creates it: your workspace teammates keep the same access.

For example, name the sandbox “API practice” if you’re setting it up to test a workflow with a fictional project. A clear name helps teammates tell the test workspace from the live one.

## Steps

1. Open **Settings → Workspace settings → Sandboxes**.
2. Select **Create sandbox**.
3. Enter a **Name**.

   ![Sandbox name field, with the live workspace name replaced](../../assets/06-administer-and-integrate/sandbox.png)

4. Select **Create sandbox** to create it.

## Expected result

The new sandbox appears in the list. It starts empty; creating it doesn’t copy your live workspace’s project data.

## Troubleshooting

- If you see **Enter a name.**, fill in **Name**.
- If you see **Use 200 characters or fewer.**, shorten the sandbox name.
- If you’re in a sandbox, switch back to the live workspace before creating one.

## FAQ

**Can I create a sandbox inside another sandbox?**

No. Create it from the live workspace.

**Does the sandbox start with my live workspace’s projects?**

No. It starts empty.

**Do I need to invite the same people again?**

No. Everyone in the live workspace joins the sandbox with the same access.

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

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened Create sandbox and checked the name field. No sandbox was created.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify creation and workspace switching with authorization; verify the workspace's sandbox allowance and Account Owner limits screen.]
