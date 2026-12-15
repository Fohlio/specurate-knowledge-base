---
id: troubleshoot-reset-your-password
slug: reset-your-password
title: Reset your SpeCurate password
meta_description: Reset your SpeCurate password when you forget it, or request a new link if your reset link has expired.
module: Troubleshooting & FAQ
stage: 07-troubleshoot
order: 2
plans: ["[NEEDS VERIFICATION: plan coverage was not assessed]"]
roles: [SpeCurate account holders]
status: In Review
last_verified: '2026-12-15'
related: [onboarding-start-signing-in-with-email, troubleshoot-get-a-new-sign-in-link]
prev: troubleshoot-get-a-new-sign-in-link
next: troubleshoot-open-an-unavailable-project
tags: [sign-in, password, password-reset]
faq:
  - q: Where is Forgot password?
    a: On the Password step of the sign-in page, below the password field.
  - q: What if I don't see a Password field?
    a: If SpeCurate shows Check your email instead, follow the email sign-in path or go directly to the password reset request page.
  - q: What if my password reset link is invalid or has expired?
    a: Select Request new link, then enter your account email and select Send reset link.
---

# Reset your SpeCurate password

## Summary

If you can't remember your SpeCurate password, select **Forgot password?** on the password screen to request a reset link. If a reset link is no longer valid, request a new one.

## Before you start

Make sure you can open the inbox for the email address you use for SpeCurate.

## Steps

1. On the [SpeCurate sign-in page](https://app.specurate.com/login), enter your **Email** and select **Continue**.
2. On the **Password** step, select **Forgot password?**. If you don't see a password field, open the [password reset request page](https://app.specurate.com/forgot-password) directly.

   ![Password step with Forgot password below the password field](../../assets/troubleshoot/password-sign-in.png)

3. Check that **Email** is your SpeCurate address, then select **Send reset link**.

   ![Password reset request form with Email and Send reset link](../../assets/troubleshoot/request-password-reset.png)

4. Open the reset email and follow its link.
5. Enter a **New password** that meets the requirements shown, then repeat it in **Confirm password** and select **Reset password**.

## Expected result

The request screen shows **Check your email**. When you submit matching passwords that meet the requirements from a valid reset link, SpeCurate saves the new password and signs you in.

## Troubleshooting

- **Invalid email or password. Please try again.** Check the email and password you entered. If you've forgotten the password, select **Forgot password?**.
- **Your account has been temporarily locked. Please try again later.** Wait before trying to sign in again.
- **This reset link is invalid or has expired. Please request a new one.** Select **Request new link**, then use **Send reset link** again.

  ![Invalid reset link message with Request new link and Back to login](../../assets/troubleshoot/reset-link-invalid.png)

- If you see **Passwords do not match**, enter the same password in **New password** and **Confirm password**.
- If the reset email doesn't arrive, check the address on **Check your email** and use **Click to resend** if the address is correct. The confirmation screen does not establish that a reset email was delivered.

## FAQ

**Where is Forgot password?**

On the **Password** step of the sign-in page, below the password field.

**What if I don't see a Password field?**

If SpeCurate shows **Check your email** instead, follow the email sign-in path or go directly to the [password reset request page](https://app.specurate.com/forgot-password).

**What if my password reset link is invalid or has expired?**

Select **Request new link**, then enter your account email and select **Send reset link**.

## Related articles

- Previous: [Get a new SpeCurate sign-in link](get-a-new-sign-in-link.md)
- [Sign in to SpeCurate with your email](../01-getting-started/start-signing-in-with-email.md)
- Next: [What to do when a project won't open](open-an-unavailable-project.md)

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Password step, **Forgot password?**, and the reset request form | Production [/login](https://app.specurate.com/login) and [/forgot-password](https://app.specurate.com/forgot-password); [password step](../../assets/troubleshoot/password-sign-in.png) and [request form](../../assets/troubleshoot/request-password-reset.png). Test address masked in both captures. Deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L338-L365) and [ForgotPasswordForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/ForgotPasswordForm.tsx#L32-L149). |
| Sign-in refusals and exact copy | Deployed [LoginForm status mapping](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L137-L157), [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L19-L28), [password check](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L127-L170), and [lockout check](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L1278-L1290). |
| **Check your email**, **Click to resend**, and delivery caveat | Deployed [request form confirmation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/ForgotPasswordForm.tsx#L32-L87), [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L50-L65), and [reset mail logic](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L266-L314). |
| Invalid reset link, **Request new link**, matching passwords, and successful reset behavior | Production [/reset-password](https://app.specurate.com/reset-password) without a token; [error screenshot](../../assets/troubleshoot/reset-link-invalid.png). Deployed [reset form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/ResetPasswordForm.tsx#L50-L203), [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L66-L86), [password change and token issuance](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L316-L346), and [session establishment](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/api/useAuthApi.ts#L23-L30). |

Last verified in prod: 2026-12-15 by Devin (password sign-in, reset request form, and missing-token recovery).

Self-check: Signed in with the shared production test account, and separately checked **Forgot password?** and **Request new link**. Did not send reset mail, change the shared password, or induce a lockout.

Human-edited sections: None.

Gap classification: NEW to this repository; the prior Help Center was not available for a gap check.

[NEEDS VERIFICATION: Capture the confirmation and new-password form with a dedicated account and verify email delivery and successful reset. Invalid credentials and temporary lockout were traced to deployed code, not induced in production. Plan coverage was not assessed.]
