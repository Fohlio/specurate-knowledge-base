---
id: troubleshoot-open-an-unavailable-project
slug: open-an-unavailable-project
title: My project won't open in SpeCurate
meta_description: Get back to your FF&E spec by using the project error to decide whether to retry, switch workspaces, or ask for access.
module: Troubleshooting & FAQ
stage: 07-troubleshoot
order: 5
plans: ["[NEEDS VERIFICATION: plan coverage was not assessed]"]
roles: [Signed-in workspace members; project access required to open the project]
status: In Review
last_verified: '2026-12-15'
related: [troubleshoot-get-back-to-your-project, onboarding-find-your-studios-project, onboarding-find-your-workspace, specifications-project-specifications-overview]
prev: troubleshoot-reset-your-password
next: null
tags: [Designers, Troubleshooting, projects, access, permissions, project-errors]
faq:
  - q: Does “This project isn’t available” mean the project was deleted?
    a: Not necessarily. The same message can appear when you don't have access.
  - q: When should I select Retry?
    a: Select Retry when SpeCurate shows “Couldn’t load this project.” If the project is unavailable instead, check the workspace and ask the project lead for help.
  - q: Who should I ask if I still can't open the project?
    a: Ask the project lead to confirm the project is in your workspace and help you get access if you need it.
---

# My project won't open in SpeCurate

## Summary

Get back to the FF&E specification in the project you were assigned. If SpeCurate says
**Couldn’t load this project**, select **Retry**. If it says **This project isn’t available**,
check your workspace and ask the project lead to confirm you have access.

### When to check the workspace before asking for access

If a teammate sends you a link to a hotel project while you're working in a different
workspace, check which workspace is active before asking for access to the lobby spec.
Signing in alone doesn't give you project access.

## Before you start

Sign in with the account you use for the project. You'll need access to the project in
the right workspace. If you belong to more than one, [find your workspace](../01-getting-started/find-your-workspace.md).

- Persona: Designers
- Plan: If your workspace enforces licensing, you need Specifications access to see **Project list** in the sidebar. [NEEDS VERIFICATION: named plan tiers.]

## Steps

### Try loading the project again

Use these steps if the page says **Couldn’t load this project**.

Why this happens: SpeCurate couldn't load the project details or finish checking access.

1. Select **Retry** to load the project again.

   ![Couldn’t load this project message with a Retry button](../../assets/troubleshoot/project-retry.png)

2. If the message comes back, note the exact wording and the page you tried to open.

### Check the workspace and project access

Use these steps if the page says **This project isn’t available**.

Why this happens: The project may not be in the active workspace, may be gone, or may not have been shared with your account.

1. Select **Back to projects**.
2. Check that you're in the workspace where the project belongs.
3. Open the project from that workspace's **Project list** if you can see it.
4. If you still can't open it, ask the project lead to confirm it's available and help you get access if needed.

## Expected result

If retrying succeeds, the project opens. If SpeCurate says the project isn't available, **Back to projects** returns you to the project list; it does not change your access.

## Troubleshooting

### You can open other projects, but not this one

Ask the project lead to confirm the workspace and project name and check your access.
If the lead gives you a different link, replace your old bookmark.

Why this happens: SpeCurate checks access to each project separately.

### The project still won't load after you retry

If you're in the right workspace and the lead confirms your access, contact support.
Include the project name, workspace, exact error, and whether you opened the project
from the list or a link. Say what happened when you selected **Retry**.

Why this happens: **Retry** repeats the failed request; it doesn't fix the cause by itself.

## FAQ

### Does “This project isn’t available” mean the project was deleted?

Not necessarily. The same message can appear when you don't have access.

### When should I select **Retry**?

Select **Retry** when SpeCurate shows **Couldn’t load this project**. If the project is unavailable instead, check the workspace and ask the project lead for help.

### Who should I ask if I still can't open the project?

Ask the project lead to confirm the project is in your workspace and help you get access if you need it.

## Related articles

- [Get back to the project you were specifying](get-back-to-the-project-you-were-specifying.md) for the full recovery guide.
- [Find the project your studio asked you to work on](../01-getting-started/find-the-project-your-studio-asked-you-to-work-on.md).
- Next: [Return to the project's specification](../03-build-specifications/project-specifications-what-they-are-and-when-to-use-them.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Couldn’t load this project** and **Retry** | Production project detail with a synthetic project identifier returned HTTP 400 after authentication. [Recovery screenshot](../../assets/troubleshoot/project-retry.png) is cropped to the error, excluding workspace data. Selecting **Retry** issued a second project detail request. Deployed [project layout](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L75-L109) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L547-L554). |
| Unavailable message, **Back to projects**, and project-lead guidance | Deployed [project layout](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L87-L105) renders this for 403/404 detail responses, and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L547-L554) give the recovery copy. The detail query uses the [active workspace](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L34-L45). |
| Retry also covers a failed access lookup; **Back to projects** returns to the project list | The [project layout](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L119-L129) retries the access query. The [back stack](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/ui/useProjectBack.ts#L19-L30) limits the return target to the [projects route](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/model/project-list.ts#L345-L350). |
| An unavailable project is not necessarily deleted | Deployed [project controller](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.controller.ts#L493-L507), [service dispatch](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L700-L720), [project lookup](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L527-L546), and [access rule](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-access-rule.ts#L49-L74) show that a missing project and missing project access both return not found. |
| Check the active workspace and access to the specific project before escalating | Deployed [project detail query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L34-L45) looks up the project in the active workspace; deployed [project lookup and access check](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L527-L546) apply to the requested project. See [Find your workspace](../01-getting-started/find-your-workspace.md) for evidence of the workspace switcher. |

Last verified in prod: 2026-12-15 by Devin (signed-in project load error and **Retry**).

The [access overview Evidence Log](account-and-project-access-what-they-are-and-when-to-check-each.md#evidence-log) documents the sidebar licensing check.

Code review: Rechecked project detail and access loading, retry, and return navigation
against frontend and backend `origin/main` at the SHAs above. The screenshot is from
the prior production check; this rewrite did not sign in or change project access in production.

Human-edited sections: None.

Gap classification: CHANGED — existing Troubleshooting article rewritten for Designers.

[NEEDS VERIFICATION: With a dedicated account, verify the unavailable screen and Back to
projects, recovery after switching to the correct workspace, and a successful Retry after
a transient failure. Confirm the current screenshot and plan coverage.]
