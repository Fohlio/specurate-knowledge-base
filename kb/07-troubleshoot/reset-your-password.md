---
id: troubleshoot-reset-your-password
slug: reset-your-password
title: I forgot my SpeCurate password
meta_description: Choose a new SpeCurate password and get back to your FF&E spec, even if your original reset link has expired.
module: Troubleshooting & FAQ
stage: 07-troubleshoot
order: 4
plans: ["[NEEDS VERIFICATION: plan coverage was not assessed]"]
roles: [Active SpeCurate account holders]
status: In Review
last_verified: '2026-12-16'
related: [troubleshoot-get-back-to-your-project, onboarding-find-your-studios-project, troubleshoot-get-a-new-sign-in-link, troubleshoot-open-an-unavailable-project]
prev: troubleshoot-get-a-new-sign-in-link
next: troubleshoot-open-an-unavailable-project
tags: [Designers, Troubleshooting, sign-in, password, password-reset]
faq:
  - q: Where is Forgot password?
    a: On the Password step of the sign-in page, below the password field.
  - q: What if I don't see a Password field?
    a: If SpeCurate shows Check your email instead, follow the email sign-in path or go directly to the password reset request page.
  - q: What if my password reset link is invalid or has expired?
    a: Select Request new link, then enter your account email and select Send reset link.
---

# I forgot my SpeCurate password

## Summary

Get back to your FF&E spec with a password you can use next time. Select **Forgot password?**
or open the [reset request page](https://app.specurate.com/forgot-password), request a link
with your SpeCurate email, and use the link to save a new password.

### When to reset your password

If you can't remember your password when you sit down to revise the guest-room finish schedule,
reset it so you can sign in with a password next time. If you only need to sign in now,
use a [sign-in link](get-a-new-sign-in-link.md) without changing your password.

## Before you start

You need an active SpeCurate account and access to its email inbox. You can use the reset request page even if you've never set a password.

- Persona: Designers
- Plan: [NEEDS VERIFICATION: availability by plan tier.]

## Steps

### Request a reset link

1. Enter your **Email** on the [SpeCurate sign-in page](https://app.specurate.com/login).
2. Select **Continue**. If your active account already has a password, the **Password** field appears.
3. Select **Forgot password?**. If you don't see a **Password** field, open the
   [password reset request page](https://app.specurate.com/forgot-password) directly.

   ![Password step with Forgot password below the password field](../../assets/troubleshoot/password-sign-in.png)

4. Check that **Email** is your SpeCurate address.
5. Select **Send reset link**.

   ![Password reset request form with Email and Send reset link](../../assets/troubleshoot/request-password-reset.png)

### Choose a new password

1. Open the password reset email and follow its link. If you requested both kinds of email, use the reset email, not the sign-in email.
2. Enter a **New password** that meets the requirements shown.
3. Enter the same password in **Confirm password**.
4. Select **Reset password** to save it.

## Expected result

SpeCurate saves your new password and signs you in after you submit the reset form successfully.
The earlier **Check your email** screen doesn't change your password or confirm delivery.
If you use a password manager, update the saved password after the reset.

## Troubleshooting

### You can't get past the password step

- **Invalid email or password. Please try again.** Check your SpeCurate address. If you
  don't know the password, select **Forgot password?**.
  - Why this happens: SpeCurate couldn't verify the email and password you entered.
- **Your account has been temporarily locked. Please try again later.** Wait before
  trying to sign in again. If the message keeps coming back, share it with support.
  - Why this happens: Repeated failed sign-in attempts can trigger a temporary lockout.

### The reset email hasn't arrived

Check the address on **Check your email**. If it's wrong, return to the
[reset request page](https://app.specurate.com/forgot-password) and use your SpeCurate address.
If it's right, check your spam or junk folder, then select **Click to resend**.

Why this happens: SpeCurate shows the confirmation even if it didn't send a reset email.

### You received the email, but can't finish the reset

- **This reset link is invalid or has expired. Please request a new one.** Select
  **Request new link**, enter your **Email**, and select **Send reset link**.
  Open the new email when you're ready to save your password.
  - Why this happens: A reset link is single-use and can expire even after the form opens.

  ![Invalid reset link message with Request new link and Back to login](../../assets/troubleshoot/reset-link-invalid.png)

- If you see **Passwords do not match**, enter the same password in **New password** and **Confirm password**.
  - Why this happens: SpeCurate won't submit the form unless both entries match.

If a fresh reset link still fails or the email doesn't arrive after resending, contact support. Tell them where you got stuck: waiting for the email, opening the link, or submitting the form. Don't share your password or the reset link.

## FAQ

### Where is **Forgot password?**

On the **Password** step of the sign-in page, below the password field.

### What if I don't see a **Password** field?

If SpeCurate shows **Check your email** instead, follow the email sign-in path or go directly to the [password reset request page](https://app.specurate.com/forgot-password).

### What if my password reset link is invalid or has expired?

Select **Request new link**, then enter your account email and select **Send reset link**.

## Related articles

- [Get back to the project you were specifying](get-back-to-the-project-you-were-specifying.md) for the full recovery guide.
- Once you're signed in, [find the project your studio asked you to work on](../01-getting-started/find-the-project-your-studio-asked-you-to-work-on.md).
- To sign in without a password: [My SpeCurate sign-in link is missing or doesn't work](get-a-new-sign-in-link.md).
- Next: [My project won't open in SpeCurate](open-an-unavailable-project.md) if you're signed in but still blocked.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Password step, **Forgot password?**, and the reset request form | Production [/login](https://app.specurate.com/login) and [/forgot-password](https://app.specurate.com/forgot-password); [password step](../../assets/troubleshoot/password-sign-in.png) (test address masked) and [request form](../../assets/troubleshoot/request-password-reset.png) (empty form). Deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L338-L365) and [ForgotPasswordForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/ForgotPasswordForm.tsx#L32-L149). |
| Sign-in refusals and exact copy | Deployed [LoginForm status mapping](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L137-L157), [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L19-L28), [password check](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L127-L170), and [lockout check](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L1278-L1290). |
| **Continue** shows the password field for active accounts with a password | [Identifier-first dispatch](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.service.ts#L85-L108) and [LoginForm transition](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L116-L130). The [lockout service call](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L1293-L1306) records failed attempts against the configured threshold. |
| **Check your email**, **Click to resend**, and delivery caveat | Deployed [request form confirmation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/ForgotPasswordForm.tsx#L32-L87), [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L50-L65), and [reset mail logic](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L266-L314). |
| Invalid reset link, **Request new link**, matching passwords, and successful reset behavior | Production [/reset-password](https://app.specurate.com/reset-password) without a token; [error screenshot](../../assets/troubleshoot/reset-link-invalid.png). Deployed [reset form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/ResetPasswordForm.tsx#L50-L203), [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L66-L86), [password change and token issuance](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L316-L346), and [session establishment](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/api/useAuthApi.ts#L23-L30). |
| Requesting a reset doesn't change the password; a link can expire after the form opens | Deployed [request and reset service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L266-L346) changes the password only on a successful reset. The deployed [reset form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/ResetPasswordForm.tsx#L50-L102) verifies the link on open and returns to the recovery screen if it is rejected on submit. |
| Reset links are single-use | The [reset service](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L316-L333) uses [single-use redemption](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/single-use-token.service.ts#L54-L63). |

Last verified in prod: 2026-12-16 UTC by Devin. Checked the public missing-token recovery screen and followed **Request new link** to the reset request form, then recaptured those two screenshots. No reset email was requested. The public screenshots are cropped to the relevant controls; the masked password-step screenshot is from 2026-12-15.

Code review: Rechecked sign-in routing, reset request, form validation, and session
establishment against frontend and backend `origin/main` at the SHAs above.

Human-edited sections: None.

Gap classification: CHANGED — existing Troubleshooting article rewritten for Designers.

[NEEDS VERIFICATION: Refresh the password-step screenshot and confirm the confirmation/resend and new-password
forms, reset email delivery, and successful reset on a dedicated active account. Confirm
invalid credentials, temporary lockout, and plan coverage in production.]
