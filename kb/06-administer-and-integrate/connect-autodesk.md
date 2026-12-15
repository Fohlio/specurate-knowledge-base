---
id: admin-connect-autodesk
slug: connect-autodesk
title: Connect Autodesk to your workspace
meta_description: "Connect Autodesk to a SpeCurate workspace so members can browse hubs from the connected Autodesk account."
module: Integrations
stage: 06-administer-and-integrate
order: 8
plans: ["[NEEDS VERIFICATION: which plan tiers include the required Specifications access]"]
roles: [Account Owner or workspace Admin with Specifications access]
status: In Review
last_verified: '2026-12-15'
related: [admin-create-a-sandbox]
prev: admin-create-a-sandbox
next: troubleshoot-get-a-new-sign-in-link
tags: [autodesk, integrations, bim]
faq:
  - q: "Who can connect Autodesk?"
    a: "The Account Owner or an Admin with Specifications access can connect it."
  - q: "Does each workspace member need to connect a separate Autodesk account?"
    a: "No. The connection is for the workspace."
  - q: "How do I know the connection succeeded?"
    a: "The Autodesk page shows Autodesk connected. and displays the connected account’s email address."
---

# Connect Autodesk to your workspace

## Summary

Open **Data & API → Autodesk** and select **Connect Autodesk** to start Autodesk sign-in. Connecting the account lets the workspace browse hubs that the account can access.

## Before you start

You need to be the Account Owner or a workspace Admin and have **Specifications** access. Use an Autodesk account that can access the hubs you want this workspace to browse.

### Choose which account to connect

Connect Autodesk when your team needs to browse Autodesk hubs from SpeCurate. The connection is for the workspace, not just for the person who signs in. Check access in Autodesk before connecting: linking an account in SpeCurate doesn’t grant it access to a hub it couldn’t already open.

For example, if your design team needs a hub for a hotel project, sign in to Autodesk first and check that the account you intend to connect can open that hub. Then check that you’re in the SpeCurate workspace you want to connect.

## Steps

1. Open **Data & API** in the sidebar.
2. Select **Autodesk**.
3. Select **Connect Autodesk**.

   ![Autodesk page with the Connect Autodesk button](../../assets/06-administer-and-integrate/autodesk.png)

4. Sign in on Autodesk and approve the connection.

## Expected result

SpeCurate returns to **Autodesk**, shows **Autodesk connected.**, and displays the email address of the connected account.

## Troubleshooting

- If you see **Autodesk sign-in could not be started. Please try again.**, retry **Connect Autodesk**.
- If you see **Autodesk could not be connected. Please try again.**, retry and approve the connection when Autodesk asks.
- If you don't see **Connect Autodesk**, check that you’re in the right workspace and have admin access, and whether an account is already connected.

## FAQ

**Who can connect Autodesk?**

The Account Owner or an Admin with Specifications access can connect it.

**Does each workspace member need to connect a separate Autodesk account?**

No. The connection is for the workspace.

**How do I know the connection succeeded?**

The Autodesk page shows Autodesk connected. and displays the connected account’s email address.

## Related articles

- [Create a sandbox](create-a-sandbox.md)
- Next stage: [Troubleshoot](../07-troubleshoot/).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Connection entry, permission, and Autodesk return | Opened [Autodesk](https://app.specurate.com/integrations/autodesk) from **Data & API** in production. Selecting **Connect Autodesk** reached the Autodesk sign-in page. Deployed [ConnectionControl](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/ui/ConnectionControl.tsx), [Autodesk screen](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/ui/AutodeskIntegrationPage.tsx#L51-L69), [APS controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps.controller.ts#L87-L131), and [authorization callback](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-auth-callback.controller.ts#L34-L61). The controller requires Specifications access and Admin governance for the connection. |
| Sidebar path and access | Deployed [sidebar configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json). |
| The account choice matters because the hub browser requests hubs using the workspace connection’s token. The example is a preparation check in Autodesk, not a verified connected-hub walkthrough. | Deployed [APS connection controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps.controller.ts#L87-L131) and [hub lookup](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-hubs.service.ts). |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened **Data & API → Autodesk**, selected **Connect Autodesk**, and verified the redirect to `signin.autodesk.com`. No Autodesk credentials or consent were submitted.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify external authorization consent, return message, and connected hub list using an approved Autodesk test account.]
