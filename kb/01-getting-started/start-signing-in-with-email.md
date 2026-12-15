---
id: onboarding-start-signing-in-with-email
slug: start-signing-in-with-email
title: Sign in to SpeCurate with your email
meta_description: Sign in to SpeCurate with your email and password, or learn what to do if you see Check your email instead.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 1
plans: ["[NEEDS VERIFICATION: sign-in across plan tiers was not assessed]"]
roles: ["[NEEDS VERIFICATION: invited-user and vendor paths were not tested]"]
status: In Review
last_verified: '2026-12-15'
related: [onboarding-find-your-workspace]
prev: null
next: onboarding-find-your-workspace
tags: [sign-in, email, password, account-access]
faq:
  - q: Which email address should I enter?
    a: Enter the email address you use for SpeCurate.
  - q: Does Check your email confirm I have an account?
    a: No. The screen says the app sent a sign-in link if the address has a SpeCurate account.
  - q: Can I change the address I entered?
    a: Yes. On Welcome back or Check your email, select Use a different email.
  - q: Why don't I see a Password field?
    a: If you see Check your email, look for a sign-in link in your inbox instead. The Password field appears on Welcome back.
  - q: Is a sign-in link the same as a password reset link?
    a: No. A sign-in link gets you into SpeCurate without entering a password. A reset link lets you choose a new password.
---

# Sign in to SpeCurate with your email

## Summary

Enter your email address on the SpeCurate sign-in page and select **Continue**. If SpeCurate asks for your password, enter it; if you see **Check your email**, look for a sign-in link in your inbox.

### How email sign-in works

You don't have to choose between a password and an email link ahead of time. SpeCurate starts with your email address and shows you what to do next. **Welcome back** keeps you on the page to enter a password. **Check your email** sends you to your inbox to look for a link. That second screen doesn't confirm that an account exists or that a message arrived.

## Before you start

Have the email address you use for SpeCurate and either your password or access to the inbox for that address.

### When to use this

Start here when you want to sign in with your email but don't know which path you'll get. If you've just received an invitation, start with the instructions your team sent you. If you're already signed in and just need to work with another team, go straight to [Find your workspace](find-your-workspace.md).

For example, you might be opening SpeCurate on a new browser that fills in your personal address. If your team invited your work address, replace the autofilled address before continuing. Check the full address, including the part after `@`.

## Steps

### Enter your email address

1. Open the [SpeCurate sign-in page](https://app.specurate.com/login).
2. Enter your address in **Email**. You won't need a password for this first step.

   ![SpeCurate sign-in page with an empty Email field and a Continue button](../../assets/onboarding/sign-in-email.png)

3. Select **Continue**. Read the heading on the next screen before deciding what to do.

### If you see Welcome back

1. Check the address below the heading. If it's not the one you meant to use, select **Use a different email** rather than trying a password against the wrong address.
2. Enter your **Password**. This is your SpeCurate password, not the password for your email inbox.

   ![Welcome back screen with the Password field and the email address redacted](../../assets/onboarding/sign-in-password.png)

3. Select **Sign in**. If you don't remember your password, use the [password reset guide](../07-troubleshoot/reset-your-password.md) rather than starting over with a different address.

### If you see Check your email

1. Read the address on the screen. It tells you which inbox to open. There's no password field at this step.

   ![Check your email screen with the entered email address redacted](../../assets/onboarding/sign-in-check-email.png)

2. Look for a sign-in link in that inbox. If it arrives, open it from the email.
3. If you haven't received the email, check the address and look in your junk folder before asking SpeCurate to resend it.

## Expected result

After a successful password sign-in, SpeCurate opens the app. If you're still on **Check your email**, you haven't signed in yet. If you open a link and get an error rather than the app, follow [Get a new SpeCurate sign-in link](../07-troubleshoot/get-a-new-sign-in-link.md). You don't need to change your password just to replace a sign-in link.

## Troubleshooting

- **The address on screen isn't yours.** Select **Use a different email** to go back to the **Email** field.
- **You're still waiting for an email.** Check the address and its spam or junk folder. You can select **Resend link** once its countdown ends. See [Get a new SpeCurate sign-in link](../07-troubleshoot/get-a-new-sign-in-link.md) for more help.
- **You see “Invalid email or password. Please try again.”** Check that the address shown is the one you use for SpeCurate before re-entering the password. If your browser filled a password automatically, make sure it didn't choose one for a different account.
- **You reached the password screen but don't remember the password.** See [Reset your SpeCurate password](../07-troubleshoot/reset-your-password.md).
- **You're new to SpeCurate.** If the screen says SpeCurate is invite-only, contact your team for an invitation.

### Tips before you try again

- **Correct the address before resending.** Sending a second message to the wrong inbox won't help. Use **Use a different email** first.
- **Check where you started.** Use the [SpeCurate sign-in page](https://app.specurate.com/login) when you start from your browser. Don't enter your password in an email reply.
- **Match the remedy to the problem.** A missing or unusable sign-in link calls for a new link. A forgotten password calls for a password reset. If you're not sure whether you were invited, ask your team which address they used.

## FAQ

### Which email address should I enter?

Enter the email address you use for SpeCurate.

### Does Check your email confirm I have an account?

No. The screen says the app sent a sign-in link if the address has a SpeCurate account.

### Can I change the address I entered?

Yes. On **Welcome back** or **Check your email**, select **Use a different email**.

### Why don't I see a Password field?

If you see **Check your email**, look for a sign-in link in your inbox instead. The **Password** field appears on **Welcome back**.

### Is a sign-in link the same as a password reset link?

No. A sign-in link gets you into SpeCurate without entering a password. A reset link lets you choose a new password.

## Related articles

### What's next

Once the app opens, continue to [Find your workspace](find-your-workspace.md). You'll confirm which workspace is active before opening your team's projects.

- Also see: [Get a new SpeCurate sign-in link](../07-troubleshoot/get-a-new-sign-in-link.md) or [Reset your SpeCurate password](../07-troubleshoot/reset-your-password.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Sign-in URL, **Email**, and **Continue** | Production [/login](https://app.specurate.com/login), [email entry screenshot](../../assets/onboarding/sign-in-email.png). Deployed [auth labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json) and [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx). |
| **Check your email**, conditional delivery wording, and invite-only copy | Production [/login](https://app.specurate.com/login), [confirmation screenshot with account address redacted](../../assets/onboarding/sign-in-check-email.png). Deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx) uses the signup status for the invite-only copy, backed by [SignupService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.service.ts) and `ONBOARDING_SELF_SERVE_ENABLED` in [OnboardingService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/onboarding/onboarding.service.ts). |
| **Use a different email** returns to **Email**; countdown precedes **Resend link** | Observed returning to the email form and the countdown in production; enabled button text and resend behavior traced to deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx) and [auth labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json). |
| **Welcome back**, **Password**, **Sign in**, and access to the app | Production [/login](https://app.specurate.com/login) and [password screenshot](../../assets/onboarding/sign-in-password.png), with the account address redacted before capture. Password submission reached the authenticated [app root](https://app.specurate.com/). Deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L116-L156) and [AuthController.signIn](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.controller.ts#L105-L109). |

Last verified in prod: 2026-12-15 by Devin (email entry through both branch screens and successful password sign-in).

Self-check: reopened production, entered the test address, dismissed the browser's autofill popup, and submitted from the email field. `POST /api/v1/auth/continue` returned HTTP 200 with `{"next":"email_sent","retryAfterSeconds":60}`. **Check your email** appeared, with no **Password** field, and **Use a different email** returned to the form. An earlier click that did not advance had no matching request in browser resource timings; the autofill popup was observed covering **Continue** on the retry, but whether it intercepted the earlier click is unverified.

Human-edited sections: None.

Password-path self-check: entered the active production test account's email, observed HTTP 200 with `next: "password"`, entered the password once, and selected **Sign in**. The authenticated workspace and navigation loaded. Did not repeat sign-in after drafting.

Gap classification: CHANGED in this repo (added the verified password path). [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

[NEEDS VERIFICATION: email delivery and successful sign-in through a valid production link were not tested. The email response is not proof of account status or delivery.]

Routing evidence: [SignupController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.controller.ts#L38-L43) dispatches email submission to [SignupService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.service.ts#L83-L144), which returns the password step only for active accounts with a stored password hash. Several other account states return the indistinguishable email response. [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L116-L156) shows that step only for `next: "password"`; [AuthController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.controller.ts#L310-L326) verifies the single-use token from a sign-in link, not a typed one-time code.

Environment check: the [feature-video recipe](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/.agents/skills/gtm-demo-producer/references/feature-video.md#L11-L16) names test01, a [separate QA host](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/docs/test-cases/catalog-project-sync/qa-gtm-demo-guide.md#L43-L46), and provides no special sign-in steps. QA is not evidence of production access.

Editorial expansion: the two-screen explanation is supported by the routing evidence above. The recovery pointers link to the existing [email-link](../07-troubleshoot/get-a-new-sign-in-link.md) and [password-reset](../07-troubleshoot/reset-your-password.md) articles; checking junk mail is general inbox advice, not a delivery guarantee. No additional production flow was exercised.

Walkthrough evidence: the password heading and displayed address, email-screen controls, and branch handling are in the deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx). The incorrect-credentials message is traced to the form's sign-in error handler and deployed [English auth copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L24). The recovery articles above distinguish the purpose of each link. The autofill example is hypothetical; no new sign-in path or email delivery was tested.
