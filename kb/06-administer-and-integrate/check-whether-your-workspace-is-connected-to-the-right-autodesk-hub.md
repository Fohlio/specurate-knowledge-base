---
id: admin-check-autodesk-hub
slug: check-whether-your-workspace-is-connected-to-the-right-autodesk-hub
title: "Check whether your workspace is connected to the right Autodesk hub"
meta_description: "Check the connected Autodesk account and find the expected hub and project before your specification team looks for a model."
module: Integrations
stage: 06-administer-and-integrate
order: 10
plans: ["[NEEDS VERIFICATION: named production plan tiers for Specifications access]"]
roles: [Workspace members with Specifications view access; Account Owner or workspace Admin with Specifications edit access to change the connection]
status: In Review
last_verified: null
related: [admin-connect-autodesk, admin-autodesk-connection-overview]
prev: admin-autodesk-connection-overview
next: admin-connect-autodesk
tags: [Owner (leaders), Use-case guide, autodesk, integrations]
faq:
  - q: "Why do I see Autodesk projects but no hub name?"
    a: "If the account can access only one hub, SpeCurate lists that hub's projects directly under Autodesk hubs."
  - q: "Does seeing the account email mean the expected project is available?"
    a: "No. The email identifies the connected account. Check the project list separately."
  - q: "Do I need to reconnect if the right account is connected but the project is missing?"
    a: "Not as a first step. Confirm the hub and project names and check whether the account can open that project in Autodesk."
---

# Check whether your workspace is connected to the right Autodesk hub

## Summary

Make sure your specification team can find the Autodesk project they need before they start looking for a model. Confirm the active SpeCurate workspace, the connected Autodesk email, and the expected project under **Autodesk hubs**.

### Why this matters

The right workspace, the right Autodesk email, and access to the right project are separate checks. A connected email alone doesn't tell you whether that account can open the project the team needs.

### Good for

- Kicking off a hotel renovation where the BIM coordinator and spec writers need to refer to the same Autodesk project.
- Checking which Autodesk account is connected when your firm uses more than one SpeCurate workspace.
- Narrowing down why the team can't find a project after it moves to a different hub.

### Example scenario

A studio is getting ready to specify guest-room finishes. The project lead gets the hub and project names from the BIM coordinator, then checks the active workspace and connected email.

If the project still doesn't appear, the lead asks the coordinator to confirm access for that email in Autodesk before changing the workspace connection.

## Before you start

This guide is for **Owner (leaders)**. To check the account and browse hubs, you need **Specifications** view access in the workspace. Ask the BIM coordinator which Autodesk email, hub, and project to expect.

[NEEDS VERIFICATION: confirm named production plan tiers and which role and seat combinations can browse hubs.]

## Steps

1. Confirm the SpeCurate workspace: [check the active workspace](../01-getting-started/find-your-workspace.md) and switch if needed.
2. Check the connected account: open **Data & API** → **Autodesk** and compare the email beside **Autodesk:** with the intended account.
3. Find the expected project: expand **Autodesk hubs**. If hub names appear, expand the expected hub and look for the project. If the account can access only one hub, its projects appear directly under **Autodesk hubs**.

If the workspace isn't connected, ask the Account Owner or a workspace Admin with **Specifications** edit access to [connect Autodesk](connect-autodesk.md).

### Tips

- If the hub serves projects with similar names, confirm the intended one with the BIM coordinator.
- If the project list shows **Load more**, select it to check the next page before concluding the project is missing.
- Before asking someone to change the connection, tell them which workspace, Autodesk email, and project you checked.

## Expected result

You've confirmed which Autodesk account the workspace uses and whether it lists the project you expected. If SpeCurate doesn't show the hub name, confirm it in Autodesk rather than relying on the project name alone.

## Troubleshooting

- **The email is right but the project is missing:** Check the hub and project names and whether that email can open the project in Autodesk.
- **The email is wrong:** Confirm the active workspace before asking an Owner or Admin to change anything. The connection is shared, so coordinate with the team that uses it.
- **You see “This could not be loaded. Please try again.”:** Select that message to retry loading the list. A load error doesn't tell you whether the project is available to the connected account.

## FAQ

**Why do I see Autodesk projects but no hub name?**

If the account can access only one hub, SpeCurate lists that hub's projects directly under **Autodesk hubs**.

**Does seeing the account email mean the expected project is available?**

No. The email identifies the connected account. Check the project list separately.

**Do I need to reconnect if the right account is connected but the project is missing?**

Not as a first step. Confirm the hub and project names and check whether the account can open that project in Autodesk.

## Related articles

- [Connect Autodesk to your workspace](connect-autodesk.md) if no account is connected.
- [Autodesk connection: what it is and when to use it](autodesk-connection-what-it-is-and-when-to-use-it.md) explains what the connection does and what it doesn't change.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Check the active workspace; **Data & API** → **Autodesk** is the sidebar path | [Find your workspace evidence](../01-getting-started/find-your-workspace.md#evidence-log); production-branch [navigation config](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts#L305-L320) and [English navigation labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| The email identifies the stored workspace connection, not the outcome of a project lookup | Production-branch [connection control](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/ui/ConnectionControl.tsx#L23-L44), [workspace-scoped connection request](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/api/useApsConnection.ts#L9-L16), [connection status](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-connection.service.ts#L133-L142), and [hub lookup](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-hubs.service.ts#L22-L39). |
| **Autodesk hubs** appears when connected; one hub flattens into its projects; **Load more** fetches another page; selecting a load-error row retries | Production-branch [model tree](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/ui/ModelTree.tsx#L194-L228), [hub tree entries](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/model/hub-tree-entries.ts#L88-L142), [hub branch requests](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/api/load-hub-branch.ts#L12-L28), and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/autodesk.json#L41-L61). |
| Members need Specifications view access to browse; Owners or Admins with edit access manage the workspace connection | Production-branch [hub controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-hubs.controller.ts#L20-L34), [licensed-feature guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/guards/licensed-feature.guard.ts#L99-L109), [connection controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps.controller.ts#L103-L123), and [workspace authority](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/workspace-license/model/useWorkspaceAuthority.ts#L26-L38). |

Last verified in prod: Not yet verified. The scenario and steps are based on production-branch code, not a connected production walkthrough.

Human-edited sections: None.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: in an approved connected workspace, confirm the email, project visibility, single-hub and multiple-hub displays, pagination, and load-error retry.]
