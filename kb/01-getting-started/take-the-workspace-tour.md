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
  - q: Do I have to finish the tour before I can create a project?
    a: No. The tour introduces the sidebar. Use Create your first project for the separate project setup workflow.
  - q: Which button marks the tour as finished?
    a: Select Done on the last step. Learn counts Around your workspace as finished.
---

# Take the workspace tour

## Summary

On **Home**, open **Learn** and choose **Around your workspace** for a guided tour of the sidebar. If you see a welcome card, you can also start the tour from **Take the tour**.

### What the workspace tour is

**Around your workspace** is an introduction to where things live in the sidebar. Each stop explains what a control or area is for. For example, **Projects** is where you'd look for work on a particular job; **Catalog** introduces the library your team reuses across projects. You may not see both stops: the tour shows steps based on what you can access.

## Before you start

Sign in and open [the workspace you want to explore](find-your-workspace.md). You don't need a project for this tour.

### When to take the tour

Take the tour if you've just joined a team or want a refresher on the sidebar. It works even if your workspace has no projects. You don't need to create a practice project just to learn where things are.

Use it to answer “Where would I go to do this?” rather than “How do I set everything up?” For example, if a teammate asked you to use the team's library later, pay attention to the **Catalog** stop if it appears. If you already need to create a project now, you can go directly to [Create your first project](create-your-first-project.md).

## Steps

### Open the tour

1. Select **Home** in the sidebar. Start there even if you're coming from **Project list**.
2. Select **Learn** to open the guides. Look for **Around your workspace**.

   ![Around your workspace guide in Learn](../../assets/onboarding/workspace-tour-learn.png)

3. Select **Around your workspace** to start. If **Home** shows a welcome card, **Take the tour** starts the same tour instead. You only need one of these entry points.

   ![Welcome card showing Take the tour, with the workspace name redacted](../../assets/onboarding/workspace-tour-entry.png)

### Follow the sidebar stops

1. Read the explanation at the current stop and note which part of the sidebar it points to. For example, a **Projects** stop explains what a project holds; it's not asking you to create one.
2. Select **Next** to move to the next stop. Follow the stops on your screen rather than counting the ones shown in someone else's workspace.

   ![A workspace tour step with a Next button](../../assets/onboarding/workspace-tour-step.png)

3. On the last step, select **Done**. This ends the tour and records it as finished in **Learn**.

## Expected result

The tour closes and **Learn** counts **Around your workspace** as finished.

If you want a refresher later, open **Learn** and select **Around your workspace** again. Seeing a finished count doesn't mean the guide is no longer available.

## Troubleshooting

- If the welcome card isn't there, use **Learn** on **Home**.
- If you closed the tour early, select **Around your workspace** from **Learn** to start it again.
- If your tour doesn't match someone else's, use the stops you see. For help finding a specific feature, ask your workspace admin to check what you can access.

### Tips for getting more from the tour

- **Pick a task you expect to do.** If you'll spend most of your time on a project, use the tour to learn where **Projects** is. You can follow the detailed project guides when you need them.
- **Keep the starting point in mind.** Remember **Home** → **Learn** so you can reopen the tour without looking for the welcome card.
- **Use the tour to orient yourself, not to verify permissions.** If a stop you expected isn't there, ask your workspace admin about that feature instead of trying to match a teammate's step count.

## FAQ

### Can I take the tour without a project?

Yes. Open **Around your workspace** from **Learn** on **Home**.

### How do I reopen the tour?

Open **Learn** on **Home** and select **Around your workspace** again.

### Why might my tour have different steps?

SpeCurate shows steps based on which features you can access.

### Do I have to finish the tour before I can create a project?

No. The tour introduces the sidebar. Use [Create your first project](create-your-first-project.md) for the separate project setup workflow.

### Which button marks the tour as finished?

Select **Done** on the last step. **Learn** counts **Around your workspace** as finished.

## Related articles

- Previous: [Navigate SpeCurate](navigate-specurate.md).

### What's next

Continue to [Create your first project](create-your-first-project.md) when you have a job to set up and permission to create it. You'll choose the workspace, enter the job details, and start from a blank project.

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

Walkthrough evidence: the existing production self-check covers both entry points, completion, and reopening. The deployed [GuideRunner](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/ui/GuideRunner.tsx) separates completing a guide from closing it early. Project creation is a separate workflow; the deployed tour has no create-project completion requirement.
