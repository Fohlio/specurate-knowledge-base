---
id: troubleshoot-account-and-project-access-overview
slug: account-and-project-access-what-they-are-and-when-to-check-each
title: "Account and project access: what they are and when to check each"
meta_description: Identify whether sign-in, the active workspace, or project access is keeping you from your SpeCurate specification.
module: Troubleshooting & FAQ
stage: 07-troubleshoot
order: 2
plans: ["[NEEDS VERIFICATION: named plan tiers for Project list and project access]"]
roles: [SpeCurate account holders; signed-in workspace members with access to the project to open it]
status: In Review
last_verified: null
related: [troubleshoot-get-back-to-your-project, troubleshoot-get-a-new-sign-in-link, troubleshoot-reset-your-password, troubleshoot-open-an-unavailable-project, onboarding-find-your-workspace]
prev: troubleshoot-get-back-to-your-project
next: troubleshoot-get-a-new-sign-in-link
tags: [Designers, feature-overview, sign-in, workspace, project-access]
faq:
  - q: Does signing in mean I can open any project in my workspace?
    a: No. Signing in gets you into SpeCurate. You still need access to the specific project.
  - q: Can I reset my password to get access to a project?
    a: No. Resetting your password changes how you sign in. It does not grant project access.
  - q: Does “This project isn’t available” mean the project was deleted?
    a: Not necessarily. It can also mean you're in a different workspace or don't have access.
---

# Account and project access: what they are and when to check each

## Summary

Get back to your specification by checking whether the problem is signing in, finding the workspace, or opening the project. Account access gets you into SpeCurate; the active workspace is where you look, and project access determines whether you can open that job.

### Why check them separately

Use the screen you can reach to decide what to check next. If you can't get past sign-in, recover your account access. If you're already signed in and a hotel lobby job is missing, check the workspace before asking your project lead about access.

## Before you start

This overview is for designers with a SpeCurate account. To open the job, you need to be signed in, be a member of the workspace that holds it, and have access to the project.

If your workspace enforces licensing, you also need Specifications access to see **Project list** in the sidebar.

- Article type: Feature overview
- Persona: Designers
- Plan: [NEEDS VERIFICATION: confirm named plan tiers for **Project list** and project access.]

## Steps

Start with the first check that matches what you see.

| What you see | What to check |
| --- | --- |
| Your sign-in link is missing or no longer works. | Check account access: [get a new SpeCurate sign-in link](get-a-new-sign-in-link.md). |
| You reach the password step but don't remember your password. | Check account access: [reset your SpeCurate password](reset-your-password.md) to set a new one. |
| You can sign in, but the studio's job is missing from **Project list**. | [Check the active workspace](../01-getting-started/find-your-workspace.md). If it's correct, ask the project lead to confirm the job name and your access. |
| The project link opens an error page instead of the job. | Read the message before deciding whether to retry or check access. See [what to do when a project won't open](open-an-unavailable-project.md). |

## Expected result

You can tell which problem to address: signing in, looking in the right workspace, or opening the job. Recovering your sign-in or switching workspaces does not grant access to the project.

## Troubleshooting

If the project page says **Couldn’t load this project**, select **Retry** to repeat the failed request. If it says **This project isn’t available**, check the workspace and ask the project lead to confirm that the project is there and that you have access. Retrying doesn't change your access.

## FAQ

An account, a workspace, and a project are separate checks when you can't reach your specification.

### Does signing in mean I can open any project in my workspace?

No. Signing in gets you into SpeCurate. You still need access to the specific project.

### Can I reset my password to get access to a project?

No. Resetting your password changes how you sign in. It does not grant project access.

### Does “This project isn’t available” mean the project was deleted?

Not necessarily. It can also mean you're in a different workspace or don't have access.

## Related articles

- Use [Get back to the project you were specifying](get-back-to-the-project-you-were-specifying.md) to work through the checks in order.
- Next: [Get a new sign-in link](get-a-new-sign-in-link.md) if you can't get into SpeCurate.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Account recovery offers different outcomes: a sign-in link starts a session, while a password reset sets a new password. | Deployed frontend [sign-in choices and password-step control](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L338-L398); deployed backend [sign-in link redemption](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L768-L792) and [password reset](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L316-L346) validate different token types; neither grants project access. |
| The active workspace scopes the project list and details; switching requires membership and does not change project access. | Deployed frontend [Project list label](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/navigation.json#L91), [list query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/projects/api/useProjectsApi.ts#L40-L72), and [detail query](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L34-L45); deployed backend [workspace switch](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspaces/workspaces.service.ts#L705-L728) and [project lookup](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/projects.service.ts#L527-L546), which calls [the project access rule](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/projects/project-access-rule.ts#L49-L74). |
| The project page offers **Retry** on the load-error path, not on the unavailable path. | Deployed [project recovery branches](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/app/(dashboard)/projects/%5Bid%5D/layout.tsx#L75-L128) and [English copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/projects.json#L549-L554). Prior production evidence for the load-error path is in [What to do when a project won't open](open-an-unavailable-project.md#evidence-log); a 403 or 404 detail response selects the unavailable branch in code. |

Last verified in prod: not independently exercised for this draft. See the linked task articles for production observations.

Code review: [The sidebar lists Project list under Specifications](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts#L140-L151) and [applies that check when licensing is enforced](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts#L393-L401). This is separate from the backend's check for access to an individual project.

Human-edited sections: None.

Gap classification: NEW.

[NEEDS VERIFICATION: Confirm named production plan tiers and the project unavailable screen for a wrong-workspace link and a restricted project in the correct workspace.]
