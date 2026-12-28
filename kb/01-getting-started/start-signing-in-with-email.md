---
id: onboarding-start-signing-in-with-email
slug: start-signing-in-with-email
title: Sign in to SpeCurate with your email
meta_description: Sign in to SpeCurate with your email and password, or learn what to do if you see Check your email instead.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 1
plans: ["[NEEDS VERIFICATION: sign-in across plan tiers was not assessed]"]
roles: [People with an active SpeCurate account]
status: In Review
last_verified: '2026-12-28'
related: [onboarding-find-your-workspace]
prev: null
next: onboarding-find-your-workspace
tags: [sign-in, email, password, account-access, designers]
faq:
  - q: Which email address should I enter?
    a: Enter the email address you use for SpeCurate.
  - q: Does Check your email confirm I have an account?
    a: No. The screen does not confirm that you have an account or that an email was delivered.
  - q: Can I change the address I entered?
    a: Yes. On Welcome back or Check your email, select Use a different email.
  - q: Why don't I see a Password field?
    a: If you see Check your email, look for a sign-in link in your inbox instead. The Password field appears on Welcome back.
  - q: Is a sign-in link the same as a password reset link?
    a: No. A sign-in link gets you into SpeCurate without entering a password. A reset link lets you choose a new password.
---

# Sign in to SpeCurate with your email

## Summary

You can get back to your design work in SpeCurate with your account email.
Enter it in **Email** and select **Continue**. On **Welcome back**, enter your password and select
**Sign in**. If you see **Check your email**, open the sign-in link if it arrives, then select **Continue** to finish signing in.

### Why and when to sign in with email

Use your SpeCurate email when returning to a hotel lobby spec from a new browser.
Check what the browser autofilled so you don't start sign-in with a personal address instead.

## Before you start

Have the email address you use for SpeCurate and your password or access to that email inbox.

- Article type: How-to
- Persona: Designers
- Plan: Sign-in across plan tiers was not verified.
- Role: This guide covers sign-in with an active SpeCurate account. It does not cover setting up an invited account or signing in as a vendor.

## Steps

SpeCurate uses your email address to show the next sign-in step, so you don't have to choose a method up front.

### Start with your account email

1. Start your session: Open the [SpeCurate sign-in page](https://app.specurate.com/login).
2. Identify your account: Enter the address you use for SpeCurate in **Email**.

   ![SpeCurate sign-in page with an empty Email field and a Continue button](../../assets/onboarding/sign-in-email.png)

3. Get the next sign-in step: Select **Continue**.

### Sign in with your password

On **Welcome back**, check that the displayed address is the one you meant to use. If it isn't, select **Use a different email**.

1. Verify your account: Enter your SpeCurate password in **Password**.

   ![Welcome back screen with the Password field and the email address redacted](../../assets/onboarding/sign-in-password.png)

2. Open SpeCurate: Select **Sign in**.

### Find your sign-in link

On **Check your email**, there's no **Password** field. Use the displayed address to identify the inbox to check.

![Check your email screen with the entered email address redacted](../../assets/onboarding/sign-in-check-email.png)

1. Find your sign-in message: Look for the SpeCurate email in that inbox.
2. Open the sign-in link if it arrives.
3. Finish signing in: On **Sign in to SpeCurate**, select **Continue**.

## Expected result

You're signed in when SpeCurate opens the app. **Check your email** is still part of sign-in; it doesn't confirm an account exists or that a message arrived.

## Troubleshooting

Correct a wrong address first. If the address is right, use the fix that matches the sign-in screen or error.

- The address is wrong: Select **Use a different email** to return to **Email**. SpeCurate uses the address you entered, which may be one your browser filled in.
- You're still waiting for a link: Check the address and your spam or junk folder. **Resend link** becomes available when the countdown ends; **Check your email** doesn't confirm delivery.
- The link opens an error instead of the app: [Get a new SpeCurate sign-in link](../07-troubleshoot/get-a-new-sign-in-link.md). A sign-in link is single-use; replacing it doesn't require a password reset.
- “Invalid email or password. Please try again.”: Check the displayed address and re-enter your SpeCurate password. The email and password must match the same account, so check what your browser autofilled.
- You don't remember your password: [Reset your SpeCurate password](../07-troubleshoot/reset-your-password.md). A reset lets you choose a password; resending a sign-in link won't do that.

## FAQ

SpeCurate starts with your email address whether the next step is a password or a sign-in link.

### Which email address should I enter?

Enter the email address you use for SpeCurate.

### Does Check your email confirm I have an account?

No. **Check your email** does not confirm that you have an account or that an email was delivered.

### Can I change the address I entered?

Yes. On **Welcome back** or **Check your email**, select **Use a different email**.

### Why don't I see a Password field?

If you see **Check your email**, look for a sign-in link in your inbox instead. The **Password** field appears on **Welcome back**.

### Is a sign-in link the same as a password reset link?

No. A sign-in link gets you into SpeCurate without entering a password. A reset link lets you choose a new password.

## Related articles

After sign-in, [find your workspace](find-your-workspace.md) to confirm where to look for your team's projects.

- Use-case guide: [Find the project your studio asked you to work on](find-the-project-your-studio-asked-you-to-work-on.md).
- Stage index: [Get started](README.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Active accounts with a password see **Welcome back**; the email screen does not prove account status or delivery | Deployed [SignupController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.controller.ts) and [SignupService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.service.ts) return the same email result for different account states; the [English auth labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json) have different copy when sign-up is open or closed. |
| Sign-in URL, **Email**, and **Continue** | Production [/login](https://app.specurate.com/login), [email entry screenshot](../../assets/onboarding/sign-in-email.png). Deployed [auth labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json) and [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx). |
| **Check your email**, conditional delivery wording, and invite-only copy | Production [/login](https://app.specurate.com/login), [confirmation screenshot with account address redacted](../../assets/onboarding/sign-in-check-email.png). Deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx) uses the signup status for the invite-only copy, backed by [SignupService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.service.ts) and `ONBOARDING_SELF_SERVE_ENABLED` in [OnboardingService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/onboarding/onboarding.service.ts). |
| **Use a different email** returns to **Email**; countdown precedes **Resend link** | Observed returning to the email form and the countdown in production; enabled button text and resend behavior traced to deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx) and [auth labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json). |
| **Welcome back**, **Password**, **Sign in**, and access to the app | Production [/login](https://app.specurate.com/login) and [password screenshot](../../assets/onboarding/sign-in-password.png), with the account address redacted before capture. Password submission reached the authenticated [app root](https://app.specurate.com/). Deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L116-L156) and [AuthController.signIn](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.controller.ts#L105-L109). |

Last verified in prod: 2026-12-28 UTC by Devin (password sign-in only). Both email-entry branch screens were observed on 2026-12-15.

Self-check: reopened production, entered the test address, dismissed the browser's autofill popup, and submitted from the email field. `POST /api/v1/auth/continue` returned HTTP 200 with `{"next":"email_sent","retryAfterSeconds":60}`. **Check your email** appeared, with no **Password** field, and **Use a different email** returned to the form. An earlier click that did not advance had no matching request in browser resource timings; the autofill popup was observed covering **Continue** on the retry, but whether it intercepted the earlier click is unverified.

Human-edited sections: None.

Password-path self-check: entered the active production test account's email, observed HTTP 200 with `next: "password"`, entered the password once, and selected **Sign in**. The authenticated workspace and navigation loaded. Did not repeat sign-in after drafting.

Gap classification: CHANGED in this repo (added the verified password path). [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

The second **Continue** is traced to the deployed [sign-in confirmation change](https://github.com/Fohlio/fohlio-spechub/commit/b4b7d3dc591e7e1c50476985f5a5b41395f4bcb8).

[NEEDS VERIFICATION: confirm the second Continue with a valid production link, enabled Resend link, email delivery and redemption, and invitee/vendor flows.]

Routing evidence: [SignupController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.controller.ts#L38-L43) dispatches email submission to [SignupService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.service.ts#L83-L144), which returns the password step only for active accounts with a stored password hash. Several other account states return the indistinguishable email response. [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L116-L156) shows that step only for `next: "password"`; [AuthController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.controller.ts#L310-L326) verifies the single-use token from a sign-in link, not a typed one-time code.

Environment check: the [feature-video recipe](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/.agents/skills/gtm-demo-producer/references/feature-video.md#L11-L16) names test01, a [separate QA host](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/docs/test-cases/catalog-project-sync/qa-gtm-demo-guide.md#L43-L46), and provides no special sign-in steps. QA is not evidence of production access.

Editorial expansion: the two-screen explanation is supported by the routing evidence above. The recovery pointers link to the existing [email-link](../07-troubleshoot/get-a-new-sign-in-link.md) and [password-reset](../07-troubleshoot/reset-your-password.md) articles; checking junk mail is general inbox advice, not a delivery guarantee. No additional production flow was exercised.

Walkthrough evidence: the password heading and displayed address, email-screen controls, and branch handling are in the deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx). The incorrect-credentials message is traced to the form's sign-in error handler and deployed [English auth copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L24). The recovery articles above distinguish the purpose of each link. The autofill example is hypothetical; no new sign-in path or email delivery was tested.
