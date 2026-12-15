---
id: onboarding-take-the-workspace-tour
slug: take-the-workspace-tour
title: Take the workspace tour
meta_description: Open Around your workspace from Learn on Home and use the guided tour to find your way around SpeCurate.
module: Onboarding & Account Setup
stage: 01-getting-started
order: 4
plans: ["[NEEDS VERIFICATION: tour steps across plan tiers were not assessed]"]
roles: [Signed-in workspace members]
status: In Review
last_verified: '2026-12-15'
related: [onboarding-navigate-specurate, onboarding-create-your-first-project]
prev: onboarding-navigate-specurate
next: onboarding-create-your-first-project
tags: [workspace-tour, onboarding, learn, navigation]
faq:
  - q: Can I take the tour without a project?
    a: Yes. Open Around your workspace from Learn on Home.
  - q: How do I reopen the tour?
    a: Open Learn on Home and select Around your workspace again.
  - q: Why might my tour have different steps?
    a: SpeCurate shows steps based on which features you can access.
---

# Take the workspace tour

## Summary

On **Home**, open **Learn** and choose **Around your workspace** for a guided tour of the sidebar. If you see a welcome card, you can also start the tour from **Take the tour**.

## Before you start

Sign in and open [the workspace you want to explore](find-your-workspace.md). You don't need a project for this tour.

### What the tour is good for

Take the tour if you've just joined a workspace or want a refresher on the sidebar. Think of it as a map, not a setup checklist: it points out where to go when you're ready to do a task. For example, the **Projects** stop points you to project work, and the **Catalog** stop introduces the library your team can reuse across projects. You may not see both stops; the tour shows steps based on what you can access.

## Steps

1. Select **Home** in the sidebar.
2. Select **Learn**, then **Around your workspace**. If you see the welcome card, you can select **Take the tour** instead.

   ![Around your workspace guide in Learn](../../assets/onboarding/workspace-tour-learn.png)

   ![Welcome card showing Take the tour, with the workspace name redacted](../../assets/onboarding/workspace-tour-entry.png)

3. Select **Next** to move through the tour.

   ![A workspace tour step with a Next button](../../assets/onboarding/workspace-tour-step.png)

4. On the last step, select **Done**.

## Expected result

The tour closes and **Learn** counts **Around your workspace** as finished.

You don't have to remember each stop. If you need to find a project later, use [the sidebar guide](navigate-specurate.md). If you're setting up a new job, follow [Create your first project](create-your-first-project.md) for the details the tour doesn't cover.

## Troubleshooting

- If the welcome card isn't there, use **Learn** on **Home**.
- If you closed the tour early, select **Around your workspace** from **Learn** to start it again.
- If your tour doesn't match someone else's, use the stops you see. For help finding a specific feature, ask your workspace admin to check what you can access.

## FAQ

**Can I take the tour without a project?**

Yes. Open **Around your workspace** from **Learn** on **Home**.

**How do I reopen the tour?**

Open **Learn** on **Home** and select **Around your workspace** again.

**Why might my tour have different steps?**

SpeCurate shows steps based on which features you can access.

## Related articles

- Previous: [Navigate SpeCurate](navigate-specurate.md).
- Next: [Create your first project](create-your-first-project.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Take the tour** on the welcome card and **Around your workspace** in **Learn** start the same tour | Production [Home](https://app.specurate.com/), [welcome card](../../assets/onboarding/workspace-tour-entry.png) with the workspace name replaced before capture, and [Learn entry](../../assets/onboarding/workspace-tour-learn.png). Deployed [WelcomeCard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/home/ui/WelcomeCard.tsx), [GuidesCard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/ui/GuidesCard.tsx), and [guide labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/guides.json). |
| **Next**, **Done**, finished count, and the ability to reopen the guide | Production [Home](https://app.specurate.com/) and [tour step](../../assets/onboarding/workspace-tour-step.png). Deployed [GuideRunner](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/ui/GuideRunner.tsx#L243-L274) and [GuidesCard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/ui/GuidesCard.tsx). |
| No project required; available steps depend on access | Completed the tour in an empty workspace. Deployed [guide configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/model/guides.ts) and [guide step filtering](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/model/select-guides.ts). |

Last verified in prod: 2026-12-15 by Devin.

Self-check: started the welcome-card tour, selected **Next** through all five steps, and selected **Done**. The tour closed and **Learn** went from 0 to 1 finished. Reopened **Around your workspace** from **Learn** to verify the alternate entry. No workspace records were created.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

[NEEDS VERIFICATION: check how the tour and welcome entry vary by plan, role, and device. This session used one invited member on desktop.]

Editorial expansion: the **Projects** and **Catalog** examples reflect the deployed [tour copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/guides.json#L23-L45) and the access filtering documented above. The examples are not promises that a particular stop is available to every member. No additional production tour was run.
