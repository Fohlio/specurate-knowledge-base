---
id: admin-connect-autodesk
slug: connect-autodesk
title: Connect Autodesk to your workspace
meta_description: "Connect Autodesk to a SpeCurate workspace so members can browse hubs from the connected Autodesk account."
module: Integrations
stage: 06-administer-and-integrate
order: 11
plans: ["[NEEDS VERIFICATION: named production plan tiers for Specifications access]"]
roles: [Account Owner or workspace Admin with Specifications edit access]
status: In Review
last_verified: '2026-12-15'
related: [admin-autodesk-connection-overview, admin-check-autodesk-hub, troubleshoot-get-back-to-your-project]
prev: admin-check-autodesk-hub
next: troubleshoot-get-back-to-your-project
tags: [Owner (leaders), How-to, autodesk, integrations, bim]
faq:
  - q: "Who can connect Autodesk?"
    a: "The Account Owner or a workspace Admin with Specifications edit access can connect it."
  - q: "Does each workspace member need to connect a separate Autodesk account?"
    a: "No. The connection is for the workspace."
  - q: "How do I know the connection succeeded?"
    a: "SpeCurate shows Autodesk connected. on return and displays the connected account's email next to Autodesk:."
  - q: "Does connecting Autodesk grant access to another hub?"
    a: "No. SpeCurate browses hubs using the connected Autodesk account’s existing access."
---

# Connect Autodesk to your workspace

## Summary

Connect the Autodesk account your specification team needs so members with access can browse its hubs from the right SpeCurate workspace.

### Why and when to connect

Connect Autodesk when the team needs to find a project stored there. For a hotel renovation, ask the BIM coordinator which Autodesk account can open the hub and project for the guest-room model before you authorize the connection.

## Before you start

This how-to is for **Owner (leaders)**. You must be the Account Owner or a workspace Admin with **Specifications** edit access. Use an Autodesk account that can open the hub and project you want your workspace to browse.

[NEEDS VERIFICATION: confirm named production plan tiers and effective role and seat combinations for connecting.]

## Steps

1. Confirm where to connect: [check that the intended SpeCurate workspace is active](../01-getting-started/find-your-workspace.md).
2. Find the integration: open **Data & API** in the sidebar.
3. Open the workspace connection page: select **Autodesk**.
4. Start Autodesk sign-in: select **Connect Autodesk**.
5. Choose the account: sign in to Autodesk with the account that can open the expected hub and project.
6. Authorize the connection: approve access if the Autodesk request matches the permissions you intend to grant.

## Expected result

On successful authorization, SpeCurate returns to **Autodesk**, shows **Autodesk connected.**, and displays the connected email next to **Autodesk:**.

Members with **Specifications** view access can browse **Autodesk hubs** in that workspace. Connecting doesn't import a model or update specification items.

[NEEDS VERIFICATION: confirm Autodesk consent, the return message, and the connected display in an approved production walkthrough.]

## Troubleshooting

- **Autodesk sign-in could not be started. Please try again.** SpeCurate couldn't start sign-in. Retry **Connect Autodesk**.
- **Autodesk could not be connected. Please try again.** Authorization didn't complete. Start again and approve the permission request in Autodesk.
- **Connect Autodesk** is missing. Check whether an Autodesk email is already displayed. If not, confirm the active workspace, your Account Owner or workspace Admin role, and your **Specifications** edit access.
- If the account is connected but the project is missing, [check the Autodesk account and hub](check-whether-your-workspace-is-connected-to-the-right-autodesk-hub.md).

## FAQ

**Who can connect Autodesk?**

The Account Owner or a workspace Admin with **Specifications** edit access can connect it.

**Does each workspace member need to connect a separate Autodesk account?**

No. The connection is for the workspace.

**How do I know the connection succeeded?**

SpeCurate shows **Autodesk connected.** on return and displays the connected account's email next to **Autodesk:**.

**Does connecting Autodesk grant access to another hub?**

No. SpeCurate browses hubs using the connected Autodesk account’s existing access.

## Related articles

- [Autodesk connection: what it is and when to use it](autodesk-connection-what-it-is-and-when-to-use-it.md).
- [Check whether your workspace is connected to the right Autodesk hub](check-whether-your-workspace-is-connected-to-the-right-autodesk-hub.md) to confirm project access.
- Next: [Get back to the project you were specifying](../07-troubleshoot/get-back-to-the-project-you-were-specifying.md) if sign-in, workspace, or project access is blocking you in SpeCurate.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| SpeCurate requests data-read and model-view permissions. Autodesk's consent wording was not observed. | Production-branch [authorization provider](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/providers/auth-service.ts#L23-L27). |
| Active workspace and exact entry labels | [Find your workspace evidence](../01-getting-started/find-your-workspace.md#evidence-log); production-branch [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts#L305-L320), [sidebar labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json), and [Autodesk labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/autodesk.json#L41-L61). |
| Owner or Admin control, Specifications edit gate, and sign-in redirect | Production-branch [workspace authority](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_entities/workspace-license/model/useWorkspaceAuthority.ts#L26-L38), [connection control](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/ui/ConnectionControl.tsx#L14-L75), [APS controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps.controller.ts#L76-L123), and [licensed-feature guard](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/guards/licensed-feature.guard.ts#L99-L109). |
| Read permissions, success/failure messages, and displayed email | Production-branch [authorization scopes](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/providers/auth-service.ts#L23-L28), [callback](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-auth-callback.controller.ts#L34-L61), [return message](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/ui/AutodeskIntegrationPage.tsx#L51-L69), and [connection status](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-connection.service.ts#L133-L142). The callback can fail for reasons besides declined consent. |
| One workspace account, no import or specification update, and hub browsing with Specifications view | Production-branch [authorization service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-connection.service.ts#L69-L142), [hub controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-hubs.controller.ts#L20-L34), and [connected model tree](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/ui/ModelTree.tsx#L194-L212). |

Last verified in prod: 2026-12-15 by Devin (disconnected entry and sign-in only).

Prior production walkthrough: Opened [Autodesk](https://app.specurate.com/integrations/autodesk) via **Data & API**, selected **Connect Autodesk**, and reached `signin.autodesk.com`. No Autodesk credentials or consent were submitted. The [prior screenshot](../../assets/06-administer-and-integrate/autodesk.png) shows the disconnected page; it was not rechecked for this rewrite.

Human-edited sections: None.

Reviewer: Independent Stage 6 capability review against production-branch code complete; fresh production walkthrough and human approval pending.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: capture fresh screenshots of navigation, the connection button, consent, and the connected result in an approved production walkthrough.]
