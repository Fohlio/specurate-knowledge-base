---
id: troubleshoot-get-back-to-your-project
slug: get-back-to-the-project-you-were-specifying
title: Get back to the project you were specifying
meta_description: Get back to an existing SpeCurate specification by recovering sign-in, checking your workspace, or confirming project access.
module: Troubleshooting & FAQ
stage: 07-troubleshoot
order: 1
plans: ["[NEEDS VERIFICATION: named plan tiers for Project list and project access]"]
roles: [SpeCurate account holders; signed-in workspace members with access to the project to open it]
status: In Review
last_verified: null
related: [troubleshoot-account-and-project-access-overview, troubleshoot-get-a-new-sign-in-link, troubleshoot-reset-your-password, troubleshoot-open-an-unavailable-project, onboarding-find-your-workspace, onboarding-find-your-studios-project, specifications-edit-a-project-item]
prev: admin-connect-autodesk
next: troubleshoot-account-and-project-access-overview
tags: [Designers, use-case-guide, project-access, account-recovery]
faq:
  - q: Do I need to reset my password if I'm already signed in but can't open the project?
    a: No. Check the active workspace and the message on the project page first.
  - q: Does Check your email mean SpeCurate delivered the link?
    a: No. The confirmation does not prove that an email arrived.
  - q: What should I tell the project lead if I still can't open the job?
    a: Share the workspace name, project name or code, and the message you see. Ask the lead to confirm your access.
---

# Get back to the project you were specifying

## Summary

Get back to your existing FF&E specification by starting where you're blocked. Recover your sign-in only if you can't get into SpeCurate, then check the active workspace and use the project page's message to decide whether to retry or ask for access.

### Why this matters

Changing your password won't help if you're already signed in and looking in the wrong workspace. Checking where you are first helps you find the existing job or tell the project lead what to check.

### Good for

- Your sign-in link no longer works and you need to finish a guest-room finish schedule.
- You're signed in, but the studio's lobby renovation isn't in the active workspace's project list.
- A link from a teammate opens a project error instead of the job.

### Example scenario

Suppose you're returning to a hotel lobby furniture spec. The project link shows **This project isn’t available**, so you check the active workspace before asking for access.

If the studio's workspace is already active, send the lead the job name and message instead of resetting your password.

## Before you start

This guide is for designers returning to an existing project. If you're signed out, use the email address you use for SpeCurate and have access to its inbox. To open the project, you need access to both its workspace and the project itself.

If your workspace enforces licensing, you need Specifications access to find **Project list** in the sidebar.

- Article type: Use-case guide
- Persona: Designers
- Plan: [NEEDS VERIFICATION: confirm named plan tiers for **Project list** and project access.]
- Estimated time: A few minutes for the checks, excluding time waiting for an email or an access change.

## Steps

Start at the first check that matches where you're blocked.

1. Get back into SpeCurate. If you can't sign in, [get a new sign-in link](get-a-new-sign-in-link.md) and select **Continue** after opening it. If you reach the password step and want a new password, use **Forgot password?** and [follow the reset guide](reset-your-password.md).
2. [Switch to the workspace](../01-getting-started/find-your-workspace.md) that holds the job if it isn't already active.
3. [Find the job in **Project list**](../01-getting-started/find-the-project-your-studio-asked-you-to-work-on.md). If it isn't listed, ask the lead to confirm the project name and check your access.
4. If the project page shows **Couldn’t load this project**, select **Retry**. If it says **This project isn’t available**, [check the workspace and project access](open-an-unavailable-project.md) instead.

### Tips from the team

- Confirm the project name or code with the lead if your studio has separate lobby and guest-room jobs at the same hotel.
- Share the exact project message with your lead rather than saying only that the link doesn't work. Don't forward sign-in or reset links.

## Expected result

If the project opens, you can return to the existing specification. If it still doesn't open, you know which check failed and can give the project lead the workspace name, project name or code, and the message you saw.

## Troubleshooting

If the intended workspace isn't listed, confirm that you're using the account your team expects and ask the workspace admin to check your membership. If the right workspace is active but the job is missing, ask the project lead to confirm the job and your access. Neither switching workspaces nor retrying a page grants access.

## FAQ

Start with what you can reach: the sign-in screen, the workspace, or the project page.

### Do I need to reset my password if I'm already signed in but can't open the project?

No. Check the active workspace and the message on the project page first.

### Does **Check your email** mean SpeCurate delivered the link?

No. The confirmation does not prove that an email arrived.

### What should I tell the project lead if I still can't open the job?

Share the workspace name, project name or code, and the message you see. Ask the lead to confirm your access.

## Related articles

- Next: [Account and project access](account-and-project-access-what-they-are-and-when-to-check-each.md) explains what each check tells you.
- Once the project opens, [return to editing an item in your specification](../03-build-specifications/edit-a-project-item.md) if you have edit access.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Forgot password?** appears on the password step; a sign-in link and a reset link serve different purposes. | Deployed frontend [step selection](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L116-L131), [controls](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L338-L398), and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L13-L34). Deployed backend [email branching](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.service.ts#L85-L113), [password reset](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L316-L346), and [sign-in link redemption](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L768-L792). |
| A confirmation screen is not proof of delivery. | Deployed [email continuations](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.service.ts#L85-L147) can return the same response without sending mail. See the [sign-in link](get-a-new-sign-in-link.md#evidence-log) and [password reset](reset-your-password.md#evidence-log) Evidence Logs for the explicit request screens and delivery caveats. |
| Choose a workspace the account belongs to, then find the job in that workspace. | Deployed [workspace switcher](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/ui/SidebarWorkspaceSwitcher.tsx#L15-L64), [membership check](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspaces.service.ts#L705-L728), [Project list label](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json#L91), and [workspace-scoped list query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/api/useProjectsApi.ts#L40-L72). See prior production evidence in [Find your workspace](../01-getting-started/find-your-workspace.md#evidence-log). |
| **Retry** repeats the failed load check; **This project isn’t available** calls for a workspace or access check instead. | Deployed [recovery conditions and retry actions](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L75-L128), [English error labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L549-L554), and [backend access check](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L527-L546). The [project recovery Evidence Log](open-an-unavailable-project.md#evidence-log) records the prior production **Retry** observation, not a successful recovery after retry. |

Last verified in prod: not independently exercised for this draft. The example is fictional.

Code review: The [access overview](account-and-project-access-what-they-are-and-when-to-check-each.md#evidence-log) records the sidebar licensing check. The sign-in and reset task articles record the public recovery screens rechecked on 2026-12-16.

Human-edited sections: None.

Gap classification: NEW.

[NEEDS VERIFICATION: Walk this guide end to end in production using a dedicated account with inbox access, two workspaces, and projects with different access. Confirm sign-in link and reset email delivery and redemption, switching and finding the intended project, the unavailable path, recovery after a successful retry, and named production plan tiers.]
