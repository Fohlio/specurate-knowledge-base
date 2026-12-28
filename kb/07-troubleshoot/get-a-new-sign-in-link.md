---
id: troubleshoot-get-a-new-sign-in-link
slug: get-a-new-sign-in-link
title: My SpeCurate sign-in link is missing or doesn't work
meta_description: Get back to your FF&E spec without changing your password if your SpeCurate sign-in email is missing or its link no longer works.
module: Troubleshooting & FAQ
stage: 07-troubleshoot
order: 3
plans: ["[NEEDS VERIFICATION: plan coverage was not assessed]"]
roles: [Active SpeCurate account holders]
status: In Review
last_verified: '2026-12-16'
related: [troubleshoot-get-back-to-your-project, onboarding-find-your-studios-project, onboarding-start-signing-in-with-email, troubleshoot-reset-your-password]
prev: troubleshoot-account-and-project-access-overview
next: troubleshoot-reset-your-password
tags: [Designers, Troubleshooting, sign-in, email, magic-link]
faq:
  - q: Can I reuse a sign-in link?
    a: No. A sign-in link can only be used once. Request a new one to sign in again.
  - q: Does Check your email mean a link was delivered?
    a: No. The message is conditional and does not confirm delivery or that the address has an account.
  - q: Is a sign-in link the same as a password reset link?
    a: No. A sign-in link opens SpeCurate without a password. A reset link lets you choose a new password.
---

# My SpeCurate sign-in link is missing or doesn't work

## Summary

Get back to your FF&E spec without changing your password. If your link doesn't work,
select **Request new link**; if the email is missing, select **Sign in with a magic link**
on the sign-in page. Use your SpeCurate email address, then open the new link.

### When to use a sign-in link

If an old sign-in link won't open SpeCurate when you're ready to update the lobby finishes,
request a fresh one. Use a [password reset](reset-your-password.md) instead if you want to
choose a new password for future sign-ins.

## Before you start

You need an active SpeCurate account and access to its email inbox. If you haven't joined
yet and the sign-in page says access is invite-only, ask your team for an invitation.

- Persona: Designers
- Plan: [NEEDS VERIFICATION: availability by plan tier.]

## Steps

### Request and open a new link

1. Start a fresh request: select **Request new link** on the error screen. If the email
   never arrived, select **Sign in with a magic link** on the [sign-in page](https://app.specurate.com/login).

   ![Sign-in link error with Request new link and Back to login buttons](../../assets/troubleshoot/sign-in-link-invalid.png)

2. In **Email**, enter the address you use for SpeCurate.
3. Select **Send magic link**.

   ![Sign-in link request form with Email and Send magic link](../../assets/troubleshoot/request-sign-in-link.png)

4. Open the sign-in email from this request and follow its link. Don't use a password
   reset email or a sign-in link you've already used.
5. Finish signing in: on **Sign in to SpeCurate**, select **Continue**.

## Expected result

Opening a valid, unused sign-in link for your active SpeCurate account signs you in without changing your password.
**Check your email** confirms the request, not that an email was sent or delivered.

## Troubleshooting

### You opened the email, but the link doesn't work

If you see **This sign-in link is invalid or has expired. Please request a new one.**,
select **Request new link** and open the email from that request.

Why this happens: A link can expire or already have been used.

If a fresh link also fails, contact support with the exact message. Don't share the link.

### You never received the email

Check the address on **Check your email**, then resend if it's correct.

Why this happens: A typo can send you to the wrong inbox, and the confirmation can
appear even if SpeCurate didn't send a sign-in email.

1. If the address is wrong, select **Back to login** and start again. If you reached
   the page through **Continue** instead, select **Use a different email**.
2. If the address is right, check spam or junk. If the email isn't there, select
   **Resend link**. On the **Continue** path, wait for the countdown to end first.
3. If the email still doesn't arrive, ask whoever manages SpeCurate at your company
   to confirm the address your team invited. If you're still stuck, tell support
   what you saw and whether you resent the email. Don't share the sign-in link.

## FAQ

### Can I reuse a sign-in link?

No. A sign-in link can only be used once. Request a new one to sign in again.

### Does **Check your email** mean a link was delivered?

No. The message is conditional and does not confirm delivery or that the address has an account.

### Is a sign-in link the same as a password reset link?

No. A sign-in link opens SpeCurate without a password. A reset link lets you choose a new password.

## Related articles

- [Get back to the project you were specifying](get-back-to-the-project-you-were-specifying.md) for the full recovery guide.
- Once you're signed in, [find the project your studio asked you to work on](../01-getting-started/find-the-project-your-studio-asked-you-to-work-on.md).
- [Sign in to SpeCurate with your email](../01-getting-started/start-signing-in-with-email.md).
- Next: [Reset your password](reset-your-password.md) if you want to change it instead of signing in with a link.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Exact sign-in link error and **Request new link** recovery | Production [/magic-link/verify](https://app.specurate.com/magic-link/verify) without a token; [error screenshot](../../assets/troubleshoot/sign-in-link-invalid.png). Deployed [verification component](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/MagicLinkVerify.tsx#L31-L105) and [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L86-L101). |
| **Sign in with a magic link**, **Email**, **Send magic link**, conditional confirmation and **Resend link** | Production [/magic-link](https://app.specurate.com/magic-link), opened through **Request new link**; [request form screenshot](../../assets/troubleshoot/request-sign-in-link.png). Deployed [login component](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx), [request form](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/MagicLinkRequestForm.tsx#L32-L143), and [mail request logic](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L732-L765). |
| Link signs the user in and cannot be reused | Deployed [AuthService.verifyMagicLink](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L768-L792), [SingleUseTokenService.consumeToken](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/single-use-token.service.ts#L54-L63), and [session establishment](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/api/useAuthApi.ts#L32-L37). |
| **Continue** confirmation, countdown, address correction, invite-only prompt | Prior production evidence in [Sign in to SpeCurate with your email](../01-getting-started/start-signing-in-with-email.md); deployed [email confirmation UI](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx#L214-L253), [English labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json#L32-L38), and [email dispatch](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.service.ts#L79-L147). |
| Choose the right email: a sign-in link opens a session, while a reset link lets you choose a password | Deployed [sign-in verification](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L768-L792) and [password reset](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/auth/auth.service.ts#L316-L346) use different link types and perform different actions. |

Last verified in prod: 2026-12-16 UTC by Devin. Checked the public sign-in and missing-token recovery controls, followed **Request new link**, and recaptured the two screenshots. No email was requested. Screenshots are cropped to the relevant controls.

Code review: Rechecked the request, address correction, resend, verification, and session
paths against frontend and backend `origin/main` at the SHAs above.

Human-edited sections: None.

Gap classification: CHANGED — existing Troubleshooting article rewritten for Designers.

The second **Continue** is traced to the deployed [sign-in confirmation change](https://github.com/Fohlio/fohlio-spechub/commit/b4b7d3dc591e7e1c50476985f5a5b41395f4bcb8).

[NEEDS VERIFICATION: verify the live Continue and resend paths, email delivery, and redemption on a dedicated active account. Confirm plan coverage.]
