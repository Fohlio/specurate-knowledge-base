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
  - q: "Does connecting Autodesk grant access to another hub?"
    a: "No. SpeCurate browses hubs using the connected Autodesk account’s existing access."
---

# Connect Autodesk to your workspace

## Summary

Open **Data & API → Autodesk** and select **Connect Autodesk** to start Autodesk sign-in. Connecting the account lets the workspace browse hubs that the account can access.

Connect Autodesk when the team preparing an FF&E specification needs to refer to models stored in Autodesk. The connection gives SpeCurate a way to browse what the chosen Autodesk account can read. Choosing the account and the SpeCurate workspace first helps you avoid connecting the wrong project environment.

## Before you start

You need to be the Account Owner or a workspace Admin and have **Specifications** access. Use an Autodesk account that can access the hubs you want this workspace to browse.

### How the connection works

- **Workspace connection:** You start the connection from a SpeCurate workspace. It belongs to that workspace rather than to each person who opens the Autodesk page.
- **Autodesk account:** The account you authorize determines which Autodesk hubs the connection can browse. SpeCurate does not grant that account new permissions in Autodesk.
- **Hub:** A top-level grouping you start from when browsing Autodesk projects. Check both the hub and the project you expect to use.
- **Read permissions:** The Autodesk consent request asks for permission to read data and view models. These permissions are for the connection; authorizing the account is not an instruction to import a model or make changes to a specification.

### When to connect Autodesk

- **A BIM coordinator and a spec writer need to refer to the same hotel model.** Confirm the hub and project with the coordinator before choosing an account.
- **A studio starts working in a different Autodesk hub.** Check whether the account you intend to connect can open it. If it cannot, resolve access in Autodesk rather than assuming SpeCurate will add it.
- **You manage multiple SpeCurate workspaces.** Check the active workspace against the intended project team before you open **Connect Autodesk**.

## Steps

1. Open **Data & API** in the sidebar.
2. Select **Autodesk**.
3. Select **Connect Autodesk**.

   ![Autodesk page with the Connect Autodesk button](../../assets/06-administer-and-integrate/autodesk.png)

4. Sign in on Autodesk and approve the connection.

## Expected result

SpeCurate returns to **Autodesk**, shows **Autodesk connected.**, and displays the email address of the connected account.

### What happens next

On a successful return, check the email displayed in SpeCurate against the Autodesk account you meant to connect. Connection status and hub access answer different questions. If the connection is reported as successful, look for the expected hub. If it isn’t available, check the connected account’s access in Autodesk before trying the connection again.

### Tips and best practices

- Ask the project team for the exact hub and project names before starting Autodesk sign-in.
- Verify the Account Owner or workspace Admin has **Specifications** access in the workspace where the connection is needed.
- Read the Autodesk permission request before approving and use the intended account if you have more than one.
- Check the connected account and the expected hub separately. Don’t assume that connecting imports a model or updates your specification.

### Example: Prepare Autodesk access for a hotel renovation

Ava is the SpeCurate Admin on a hotel renovation. The BIM coordinator tells her which Autodesk hub and project the team uses for the guestroom model. Ava checks that her intended Autodesk account can open that hub and project directly in Autodesk. She confirms she is in the right SpeCurate workspace, opens **Data & API → Autodesk**, and starts **Connect Autodesk**. After a successful return, Ava checks the account shown before looking for the hub. If the hub is missing, she asks the BIM coordinator to confirm access for that account rather than asking the spec team to import files again.

## Troubleshooting

- If you see **Autodesk sign-in could not be started. Please try again.**, retry **Connect Autodesk**.
- If you see **Autodesk could not be connected. Please try again.**, retry and approve the connection when Autodesk asks.
- If you don't see **Connect Autodesk**, check that you’re in the right workspace and have admin access, and whether an account is already connected.
- If SpeCurate shows a connected account but you can’t find a hub, check whether that email can access the hub in Autodesk. A successful connection doesn’t add permissions there.

## FAQ

**Who can connect Autodesk?**

The Account Owner or an Admin with Specifications access can connect it.

**Does each workspace member need to connect a separate Autodesk account?**

No. The connection is for the workspace.

**How do I know the connection succeeded?**

The Autodesk page shows Autodesk connected. and displays the connected account’s email address.

**Does connecting Autodesk grant access to another hub?**

No. SpeCurate browses hubs using the connected Autodesk account’s existing access.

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
| Autodesk consent requests data-read and viewables-read scopes. The workspace connection supplies the token used for hub and project listings; starting the connection does not run model import. | [Autodesk permission request](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/providers/auth-service.ts#L23-L27), [hub and project lookup](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/aps/aps-hubs.service.ts), and [Autodesk page](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/autodesk-integration/ui/AutodeskIntegrationPage.tsx). The example’s authorization and hub checks are conditional; neither was completed in the production walkthrough. |

Last verified in prod: 2026-12-15 by Devin (read-only checks).

Self-check: Opened **Data & API → Autodesk**, selected **Connect Autodesk**, and verified the redirect to `signin.autodesk.com`. No Autodesk credentials or consent were submitted.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center when available.]

[NEEDS VERIFICATION: verify external authorization consent, return message, and connected hub list using an approved Autodesk test account.]
