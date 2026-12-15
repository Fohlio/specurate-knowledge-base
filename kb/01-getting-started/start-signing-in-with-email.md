---
id: onboarding-start-signing-in-with-email
slug: start-signing-in-with-email
title: Start signing in to SpeCurate with your email
meta_description: Enter your email to start signing in to SpeCurate. Learn what the Check your email screen means and how to correct your address.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 1
plans: ["[NEEDS VERIFICATION: plan coverage was not assessed from a signed-in workspace]"]
roles: ["[NEEDS VERIFICATION: invited-user and vendor paths were not tested]"]
status: In Review
last_verified: '2026-12-15'
related: []
prev: null
next: null
tags: [sign-in, email, account-access]
faq:
  - q: Which email address should I enter?
    a: Enter the email address you use for SpeCurate.
  - q: Does Check your email confirm I have an account?
    a: No. The screen says the app sent a sign-in link if the address has a SpeCurate account.
  - q: Can I change the address I entered?
    a: Yes. On Check your email, select Use a different email.
---

# Start signing in to SpeCurate with your email

## Summary

Enter your email address on the SpeCurate sign-in page and select **Continue**. If you see **Check your email**, look for the sign-in link in the inbox for the address you entered.

## Before you start

Have the email address you use for SpeCurate and access to its inbox.

## Steps

1. Open the [SpeCurate sign-in page](https://app.specurate.com/login).
2. Enter your address in **Email**.

   ![SpeCurate sign-in page with an empty Email field and a Continue button](../../assets/onboarding/sign-in-email.png)

3. Select **Continue**.

   ![Check your email screen with the entered email address redacted](../../assets/onboarding/sign-in-check-email.png)

## Expected result

If you see **Check your email**, SpeCurate shows the address you entered and says it sent a sign-in link if that address has an account.

## Troubleshooting

- If you entered the wrong address, select **Use a different email** to go back to the **Email** field.
- If you don't see an email, check the address on the screen. You can select **Resend link** once its countdown ends.
- If you're new to SpeCurate, the screen says SpeCurate is invite-only and asks you to contact your team for an invitation.

## FAQ

**Which email address should I enter?**

Enter the email address you use for SpeCurate.

**Does Check your email confirm I have an account?**

No. The screen says the app sent a sign-in link if the address has a SpeCurate account.

**Can I change the address I entered?**

Yes. On **Check your email**, select **Use a different email**.

## Related articles

This is the first article in the journey. No previous or next article is ready for review yet.

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| Sign-in URL, **Email**, and **Continue** | Production [/login](https://app.specurate.com/login), [email entry screenshot](../../assets/onboarding/sign-in-email.png). Deployed [auth labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json) and [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx). |
| **Check your email**, conditional delivery wording, and invite-only copy | Production [/login](https://app.specurate.com/login), [confirmation screenshot with account address redacted](../../assets/onboarding/sign-in-check-email.png). Deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx) uses the signup status for the invite-only copy, backed by [SignupService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/signup/signup.service.ts) and `ONBOARDING_SELF_SERVE_ENABLED` in [OnboardingService](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/onboarding/onboarding.service.ts). |
| **Use a different email** returns to **Email**; countdown precedes **Resend link** | Observed returning to the email form and the countdown in production; enabled button text and resend behavior traced to deployed [LoginForm](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/auth/ui/LoginForm.tsx) and [auth labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/auth.json). |

Last verified in prod: 2026-12-15 by Devin (email entry through the confirmation screen; also checked the return control).

Self-check: reopening the sign-in page confirmed the **Email** and **Continue** labels. [NEEDS VERIFICATION: on the repeat walk, the form did not advance after selecting Continue and no error was visible. Recheck from a fresh signed-out session before approving.]

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

[NEEDS VERIFICATION: the production test login reached Check your email instead of a password field. A test inbox or known password-capable account is needed to check delivery, completed sign-in, and the authenticated onboarding journey. The same confirmation is used for several account states; do not infer the account state from the screen.]
