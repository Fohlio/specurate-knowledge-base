---
id: troubleshoot-get-a-new-sign-in-link
slug: get-a-new-sign-in-link
title: Get a new SpeCurate sign-in link
meta_description: Request a new SpeCurate sign-in link if yours is missing, invalid, or expired.
module: Troubleshooting & FAQ
stage: 07-troubleshoot
order: 1
plans: ["[NEEDS VERIFICATION: plan coverage was not assessed]"]
roles: [SpeCurate account holders]
status: In Review
last_verified: '2026-12-15'
related: [onboarding-start-signing-in-with-email, troubleshoot-reset-your-password]
prev: admin-connect-autodesk
next: troubleshoot-reset-your-password
tags: [sign-in, email, magic-link]
faq:
  - q: Can I reuse a sign-in link?
    a: No. A sign-in link can only be used once. Request a new one to sign in again.
  - q: Does Check your email mean a link was delivered?
    a: No. The message is conditional and does not confirm delivery or that the address has an account.
  - q: Is a sign-in link the same as a password reset link?
    a: No. A sign-in link opens SpeCurate without a password. A reset link lets you choose a new password.
---

# Get a new SpeCurate sign-in link

## Summary

If your email sign-in link is missing or SpeCurate says it is invalid or expired, request a new link using the email address for your SpeCurate account.

## Before you start

You need access to the inbox for the address you use to sign in. If you have more than one work address, start with the one your team used for SpeCurate. If you are new to SpeCurate and the sign-in screen says access is invite-only, ask your team to invite you.

### When to use a sign-in link

A magic link signs you in without a password. Use it when you want to get back into SpeCurate, not when you want to change your password. For example, if you can open your work inbox but want a new password for future sign-ins, [reset your password](reset-your-password.md) instead.

## Steps

### Request and open a new link

1. On the invalid-link screen, select **Request new link**. If you never received a link, go to [SpeCurate sign-in](https://app.specurate.com/login) and select **Sign in with a magic link** instead.

   ![Sign-in link error with Request new link and Back to login buttons](../../assets/troubleshoot/sign-in-link-invalid.png)

2. In **Email**, enter the address you use for SpeCurate.
3. Select **Send magic link**.

   ![Sign-in link request form with Email and Send magic link](../../assets/troubleshoot/request-sign-in-link.png)

4. Open the email from this request and follow its link. If you have several SpeCurate emails, check that you're opening a sign-in email, not a password reset email or an earlier link you already used.

## Expected result

After you select **Send magic link**, SpeCurate shows **Check your email**. Opening a valid, unused sign-in link signs you in.

## Troubleshooting

### You opened the email, but the link doesn't work

If you see **This sign-in link is invalid or has expired. Please request a new one.**, select **Request new link** and open the email from that request. A link you used successfully won't work again, even if you still have the email. Request a fresh link rather than saving an old one for next time.

If the link from the new email also fails, contact support with the exact message you saw. Don't include the sign-in link itself.

### You never received the email

1. Compare the address shown on **Check your email** with the inbox you're checking. If it's wrong, select **Back to login** and start again. If you reached this screen through **Continue** on the sign-in page instead, select **Use a different email**.
2. If the address is right, check your spam or junk folder, then select **Resend link**. On the screen you reach through **Continue**, wait for the countdown to end before resending.
3. If the email still doesn't arrive, ask the person who manages SpeCurate at your company to confirm the address your team invited. If the address is right and you're still stuck, contact support. Share the screen or error you saw and whether you tried resending. Don't include the sign-in link itself.

## FAQ

**Can I reuse a sign-in link?**

No. A sign-in link can only be used once. Request a new one to sign in again.

**Does Check your email mean a link was delivered?**

No. The message is conditional and does not confirm delivery or that the address has an account.

**Is a sign-in link the same as a password reset link?**

No. A sign-in link opens SpeCurate without a password. A reset link lets you choose a new password.

## Related articles

- [Sign in to SpeCurate with your email](../01-getting-started/start-signing-in-with-email.md)
- Next: [Reset your SpeCurate password](reset-your-password.md)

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

Last verified in prod: 2026-12-15 by Devin (error and recovery form).

Self-check: Opened the missing-token route and selected **Request new link** in production. Did not request or redeem an email for the shared test account.

Human-edited sections: None.

Gap classification: NEW to this repository; the prior Help Center was not available for a gap check.

[NEEDS VERIFICATION: Verify live email delivery and complete a fresh sign-in link on a dedicated account with inbox access. Plan coverage was not assessed.]
