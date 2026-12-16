---
id: troubleshoot-open-an-unavailable-project
slug: open-an-unavailable-project
title: What to do when a project won't open
meta_description: Find out when to retry a project that won't load, when to check your workspace, and when to ask the project lead for access.
module: Troubleshooting & FAQ
stage: 07-troubleshoot
order: 3
plans: ["[NEEDS VERIFICATION: plan coverage was not assessed]"]
roles: [Signed-in workspace members]
status: In Review
last_verified: '2026-12-15'
related: [onboarding-find-your-workspace, onboarding-navigate-specurate]
prev: troubleshoot-reset-your-password
next: troubleshoot-account-and-project-access-overview
tags: [projects, access, permissions, project-errors]
faq:
  - q: Does “This project isn’t available” mean the project was deleted?
    a: Not necessarily. The same message can appear when you don't have access.
  - q: When should I select Retry?
    a: Select Retry when SpeCurate shows “Couldn’t load this project.” If the project is unavailable instead, check the workspace and ask the project lead for help.
  - q: Who should I ask if I still can't open the project?
    a: Ask the project lead to confirm the project is in your workspace and add you if you need access.
---

# What to do when a project won't open

## Summary

If SpeCurate says **Couldn’t load this project**, select **Retry**. If it says **This project isn’t available**, check your workspace and ask the project lead to confirm you have access.

## Before you start

Sign in with the account you use for the project. If you belong to more than one workspace, [check which workspace is active](../01-getting-started/find-your-workspace.md).

Signing in gets you into SpeCurate. Opening a project also depends on the workspace you're in and whether your account has access to that project. For example, if a teammate sends you a project link while you're working in another workspace, switch to the project's workspace before asking for access.

## Steps

### If the page says **Couldn’t load this project**

1. Select **Retry** to load the project again.

   ![Couldn’t load this project message with a Retry button](../../assets/troubleshoot/project-retry.png)

2. If the message comes back, note the exact wording and the page you tried to open.

### If the page says **This project isn’t available**

1. Select **Back to projects**.
2. Check that you're in the workspace where the project belongs.
3. Try opening the project from that workspace's project list if you can see it there. If you still can't open it, ask the project lead to confirm the project is still available and add you if you need access.

## Expected result

If retrying succeeds, the project opens. If SpeCurate says the project isn't available, **Back to projects** returns you to the project list; it does not change your access.

## Troubleshooting

### You can open other projects, but not this one

That doesn't tell you whether this project is still available or shared with you. **This project isn’t available** can mean the project is gone or that your account doesn't have access. Ask the project lead to confirm the workspace and project name and check your access. If the lead gives you a different link, use that one in place of the old bookmark.

### The project still won't load after you retry

If you're in the right workspace and the project lead confirms you have access, contact support. Include the project name, workspace, exact error, and whether you opened the project from the list or from a link. Mention what happened when you selected **Retry**, if you saw that button.

## FAQ

**Does “This project isn’t available” mean the project was deleted?**

Not necessarily. The same message can appear when you don't have access.

**When should I select Retry?**

Select **Retry** when SpeCurate shows **Couldn’t load this project**. If the project is unavailable instead, check the workspace and ask the project lead for help.

**Who should I ask if I still can't open the project?**

Ask the project lead to confirm the project is in your workspace and add you if you need access.

## Related articles

- [Find your workspace](../01-getting-started/find-your-workspace.md)
- [Navigate SpeCurate](../01-getting-started/navigate-specurate.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Couldn’t load this project** and **Retry** | Production project detail with a synthetic project identifier returned HTTP 400 after authentication. [Recovery screenshot](../../assets/troubleshoot/project-retry.png) is cropped to the error, excluding workspace data. Selecting **Retry** issued a second project detail request. Deployed [project layout](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L75-L109) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L547-L554). |
| Unavailable message, **Back to projects**, and project-lead guidance | Deployed [project layout](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L87-L105) renders this for 403/404 detail responses, and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L547-L554) give the recovery copy. The detail query uses the [active workspace](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L34-L45). |
| An unavailable project is not necessarily deleted | Deployed [project controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.controller.ts#L493-L507), [service dispatch](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L700-L720), [project lookup](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L527-L546), and [access rule](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-access-rule.ts#L49-L74) show that a missing project and missing project access both return not found. |
| Check the active workspace and access to the specific project before escalating | Deployed [project detail query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L34-L45) looks up the project in the active workspace; deployed [project lookup and access check](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L527-L546) apply to the requested project. See [Find your workspace](../01-getting-started/find-your-workspace.md) for evidence of the workspace switcher. |

Last verified in prod: 2026-12-15 by Devin (signed-in project load error and **Retry**).

Self-check: Opened the project route with a synthetic identifier, saw **Couldn’t load this project**, and selected **Retry**. The detail request returned HTTP 400 both times. No project or permissions were changed.

Human-edited sections: None.

Gap classification: NEW to this repository; the prior Help Center was not available for a gap check.

[NEEDS VERIFICATION: Repeat with a dedicated account that lacks access to a known test project to capture the 403/404 unavailable state and follow Back to projects. Retry issuance was observed, but recovery from a transient failure was not exercised. Plan coverage was not assessed.]
