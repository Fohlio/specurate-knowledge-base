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
---

# Sign in to SpeCurate with your email

## Summary

Enter your email address on the SpeCurate sign-in page and select **Continue**. If SpeCurate asks for your password, enter it; if you see **Check your email**, look for a sign-in link in your inbox.

## Before you start

Have the email address you use for SpeCurate and either your password or access to the inbox for that address.

If you have both a personal and a work email address, start with the one your team used to invite you. Using the right address here also makes it easier to find the workspace you expect after signing in.

### Why the next screen can differ

You don't have to choose between a password and an email link up front. SpeCurate asks for your email first, then shows the next step. **Welcome back** asks for a password on the page. **Check your email** directs you back to your inbox; it does not confirm that you have an account or that an email reached you.

## Steps

1. Open the [SpeCurate sign-in page](https://app.specurate.com/login).
2. Enter your address in **Email**.

   ![SpeCurate sign-in page with an empty Email field and a Continue button](../../assets/onboarding/sign-in-email.png)

3. Select **Continue**.
4. Follow the screen you see:

   - **Welcome back**: Enter your **Password**, then select **Sign in**.

     ![Welcome back screen with the Password field and the email address redacted](../../assets/onboarding/sign-in-password.png)

   - **Check your email**: Look for the sign-in link in your inbox and open it if it arrives.

     ![Check your email screen with the entered email address redacted](../../assets/onboarding/sign-in-check-email.png)

## Expected result

After a successful password sign-in, SpeCurate opens the app. Once you're in, [check which workspace is active](find-your-workspace.md) before looking for your team's projects. If you're still on **Check your email**, you haven't signed in yet.

## Troubleshooting

- **The address on screen isn't yours.** Select **Use a different email** to go back to the **Email** field.
- **You're still waiting for an email.** Check the address and its spam or junk folder. You can select **Resend link** once its countdown ends. See [Get a new SpeCurate sign-in link](../07-troubleshoot/get-a-new-sign-in-link.md) for more help.
- **You reached the password screen but don't remember the password.** See [Reset your SpeCurate password](../07-troubleshoot/reset-your-password.md).
- **You're new to SpeCurate.** If the screen says SpeCurate is invite-only, contact your team for an invitation.

## FAQ

**Which email address should I enter?**

Enter the email address you use for SpeCurate.

**Does Check your email confirm I have an account?**

No. The screen says the app sent a sign-in link if the address has a SpeCurate account.

**Can I change the address I entered?**

Yes. On **Welcome back** or **Check your email**, select **Use a different email**.

## Related articles

- Next: [Find your workspace](find-your-workspace.md).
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
