---
id: admin-autodesk-connection-overview
slug: autodesk-connection-what-it-is-and-when-to-use-it
title: "Autodesk connection: what it is and when to use it"
meta_description: "Decide when to connect Autodesk so your SpeCurate workspace can browse the hubs and projects an Autodesk account can access."
module: Integrations
stage: 06-administer-and-integrate
order: 9
plans: ["[NEEDS VERIFICATION: named production plan tiers for Specifications access]"]
roles: [Workspace members with Specifications view access to browse; Account Owner or workspace Admin with Specifications edit access to manage the connection]
status: In Review
last_verified: null
related: [admin-check-autodesk-hub, admin-connect-autodesk]
prev: admin-create-a-sandbox
next: admin-check-autodesk-hub
tags: [Owner (leaders), Feature overview, autodesk, integrations]
faq:
  - q: "Do we each need to connect an Autodesk account?"
    a: "No. SpeCurate uses one connected Autodesk account per workspace to browse hubs."
  - q: "Does connecting Autodesk give us access to a new hub?"
    a: "No. SpeCurate browses the hubs the connected Autodesk account can already access."
  - q: "Does connecting Autodesk change my specification?"
    a: "No. Connecting is not a model import and does not update specification items."
---

# Autodesk connection: what it is and when to use it

## Summary

Give your specification team a way to find the Autodesk project they need from the right SpeCurate workspace. The Autodesk connection lets members with access browse hubs and projects through one Autodesk account for that workspace.

### What it is

An Autodesk hub groups projects in Autodesk. SpeCurate uses the account you connect to look up hubs and projects that account can already access. It doesn't grant permissions in Autodesk.

## Before you start

This overview is for **Owner (leaders)**. Members need **Specifications** view access to browse hubs. An Account Owner or workspace Admin with **Specifications** edit access can manage the connection.

[NEEDS VERIFICATION: confirm the named production plan tiers and effective role and seat combinations.]

## Steps

### When to use it

Use the connection when the team needs to find a project stored in Autodesk. If you're working from a model uploaded to SpeCurate instead, look under **Uploads**, not **Autodesk hubs**.

- **Start a hotel renovation:** Get the Autodesk hub and project names from the BIM coordinator, then [connect the intended Autodesk account](connect-autodesk.md).
- **Work across two SpeCurate workspaces:** [Check the active workspace and the connected email](check-whether-your-workspace-is-connected-to-the-right-autodesk-hub.md) before sending the design team to look for the model.
- **Start work with a different Autodesk hub:** [Check whether the connected account can find the new project](check-whether-your-workspace-is-connected-to-the-right-autodesk-hub.md#steps) before assuming the team needs a new connection.

## Expected result

Workspace members with access can use **Autodesk hubs** to browse projects the connected account can see. Connecting an account doesn't import a model or update your specification.

## Troubleshooting

If you see the connected email but can't find the project, [check the workspace, account, and project separately](check-whether-your-workspace-is-connected-to-the-right-autodesk-hub.md). A connected email isn't proof of access to a specific project.

## FAQ

**Do we each need to connect an Autodesk account?**

No. SpeCurate uses one connected Autodesk account per workspace to browse hubs.

**Does connecting Autodesk give us access to a new hub?**

No. SpeCurate browses the hubs the connected Autodesk account can already access.

**Does connecting Autodesk change my specification?**

No. Connecting is not a model import and does not update specification items.

## Related articles

- [Check whether your workspace is connected to the right Autodesk hub](check-whether-your-workspace-is-connected-to-the-right-autodesk-hub.md).
- [Connect Autodesk to your workspace](connect-autodesk.md) if it isn't connected yet.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| One connected account per workspace; authorization saves the account without importing models or changing a specification | Production-branch [connection service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-connection.service.ts#L69-L142). |
| The connected account's existing Autodesk permissions determine which hubs and projects SpeCurate can browse | Production-branch [hub service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-hubs.service.ts#L22-L39) and [workspace connection lookup](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-hubs.service.ts#L95-L101). |
| **Uploads** is separate from **Autodesk hubs** | Production-branch [model tree](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/ui/ModelTree.tsx#L181-L212) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/autodesk.json#L41-L61). |
| Specifications view access to browse; admin governance and Specifications edit access to connect or disconnect | Production-branch [hub controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-hubs.controller.ts#L20-L34), [connection controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps.controller.ts#L76-L123), [licensed-feature guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/guards/licensed-feature.guard.ts#L99-L109), and [workspace authority](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/workspace-license/model/useWorkspaceAuthority.ts#L26-L38). |

Last verified in prod: Not yet verified. The [connection how-to](connect-autodesk.md#evidence-log) records a prior production walkthrough up to Autodesk sign-in; it does not verify a connected workspace.

Human-edited sections: None.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: complete authorization in an approved test workspace and verify the connected account, hubs, and projects before publishing.]
