---
id: onboarding-take-the-workspace-tour
slug: take-the-workspace-tour
title: Take the workspace tour
meta_description: Find your way around SpeCurate before you start specifying. Take the workspace tour to learn where to look for projects and the team library.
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
tags: [workspace-tour, onboarding, learn, navigation, How-to, Designers]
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
    a: Select Done on the last step. Learn shows Around your workspace as finished in the browser where you took the tour.
---

# Take the workspace tour

## Summary

Find where to work on a job or look for your team's product library before you start specifying.
On **Home**, open **Learn** and select **Around your workspace** to tour the sidebar.
Choose **Done** at the last stop to mark it finished in that browser.

### Why take the tour?

Take the tour when you're new to a studio. On a hotel lobby refresh, look for the **Projects** stop
to find where jobs live and the **Catalog** stop to see where you'd look for a lounge chair,
if those stops are available to you.

Use the tour to get oriented; if you already know where to go and need to set up a job, go straight to [Create your first project](create-your-first-project.md).

## Before you start

You can take the tour as a signed-in workspace member, even if you don't have a project. Open [the workspace you want to explore](find-your-workspace.md).

The tour shows stops based on your feature access, so you may not see both **Projects** and **Catalog**.

- Article type: How-to
- Persona: Designers
- Plan: Tour stops across plan tiers were not verified.
- Role: Signed-in workspace members.

## Steps

Start the sidebar tour from **Home** and follow the stops available to you.

1. Return to your workspace home: select **Home** in the sidebar.
2. Open the guides: select **Learn**.
3. Start the sidebar tour: select **Around your workspace**.
4. Move through the sidebar: select **Next** until you reach the last stop.

   ![A workspace tour step with a Next button](../../assets/onboarding/workspace-tour-step.png)

5. Mark the tour finished: select **Done** on the last stop.

### Alternate entry

If **Home** shows a welcome card, **Take the tour** starts the same tour without opening **Learn**.

![Welcome card showing Take the tour, with the workspace name redacted](../../assets/onboarding/workspace-tour-entry.png)

## Expected result

The tour closes and returns you to **Home** with **Learn** open. **Around your workspace** is marked
finished in the browser where you took the tour. The tour doesn't create a project or change the team's library.

![Around your workspace marked as finished in Learn](../../assets/onboarding/workspace-tour-learn.png)

## Troubleshooting

Use **Learn** on **Home** to start the tour if the welcome card isn't there or you closed it before selecting **Done**.

If a stop you expected is missing, it may not be available with your feature access. Ask your workspace admin to check your access to that feature.

## FAQ

You can take the workspace tour without a project and reopen it any time from **Learn**.

### Can I take the tour without a project?

Yes. Open **Around your workspace** from **Learn** on **Home**.

### How do I reopen the tour?

Open **Learn** on **Home** and select **Around your workspace** again.

### Why might my tour have different steps?

SpeCurate shows steps based on which features you can access.

### Do I have to finish the tour before I can create a project?

No. The tour introduces the sidebar. Use [Create your first project](create-your-first-project.md) for the separate project setup workflow.

### Which button marks the tour as finished?

Select **Done** on the last step. **Learn** shows **Around your workspace** as finished in the browser where you took the tour.

## Related articles

If you're ready to set up a new job and have permission to do so, [create your first project](create-your-first-project.md).

- Use-case guide: [Find the project your studio asked you to work on](find-the-project-your-studio-asked-you-to-work-on.md).
- Sidebar reference: [Navigate SpeCurate](navigate-specurate.md).
- Stage index: [Get started](README.md).

## Video

Video needed

<!-- INTERNAL -->

### Evidence Log

| Claim | Source |
| --- | --- |
| **Take the tour** on the welcome card and **Around your workspace** in **Learn** start the same tour | Production [Home](https://app.specurate.com/), [welcome card](../../assets/onboarding/workspace-tour-entry.png) with the workspace name replaced before capture, and [Learn entry](../../assets/onboarding/workspace-tour-learn.png). Deployed [WelcomeCard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/home/ui/WelcomeCard.tsx), [GuidesCard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/ui/GuidesCard.tsx), and [guide labels](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/guides.json). |
| **Next**, **Done**, finished count, and the ability to reopen the guide | Production [Home](https://app.specurate.com/) and [tour step](../../assets/onboarding/workspace-tour-step.png). Deployed [GuideRunner](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/ui/GuideRunner.tsx#L243-L274) and [GuidesCard](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/ui/GuidesCard.tsx). |
| No project required; available steps depend on access | Completed the tour in an empty workspace. Deployed [guide configuration](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/model/guides.ts) and [guide step filtering](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/model/select-guides.ts). |
| The tour points designers to the job and library entry points without changing project or library records | Deployed [tour stops and guide contract](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/model/guides.ts#L71-L121) and [completion handler](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/model/journey-end.ts#L8-L14). The hotel refresh and lounge chair are fictional. |
| **Learn** uses workspace feature access; tour completion is stored in the current browser | Deployed [HomePage](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/home/ui/HomePage.tsx), [useLearnGuides](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/api/useLearnGuides.ts), [guide progress](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/model/guide-progress.ts), and backend [LicenseSeatsController](https://github.com/Fohlio/fohlio-spechub-backend/blob/f450f4d6761e7377b2edd92c9c3f2b890f7e1cda/src/modules/workspace-licenses/license-seats.controller.ts). |

Last verified in prod: 2026-12-15 by Devin.

Self-check: started the welcome-card tour, selected **Next** through all five steps, and selected **Done**. The tour closed and **Learn** went from 0 to 1 finished. Reopened **Around your workspace** from **Learn** to verify the alternate entry. No workspace records were created.

Human-edited sections: None.

Gap classification: NEW in this repo. [NEEDS VERIFICATION: compare against the previous Help Center after its location is provided.]

[NEEDS VERIFICATION: check how the tour and welcome entry vary by plan, role, and device. This session used one invited member on desktop.]

Editorial expansion: the **Projects** and **Catalog** examples reflect the deployed [tour copy](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_shared/i18n/locales/en/guides.json#L23-L45) and the access filtering documented above. The examples are not promises that a particular stop is available to every member. No additional production tour was run.

Walkthrough evidence: the existing production self-check covers both entry points, completion, and reopening. The deployed [GuideRunner](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_features/guides/ui/GuideRunner.tsx) separates completing a guide from closing it early. Project creation is a separate workflow; the deployed tour has no create-project completion requirement.

Stage 1 review: [NEEDS VERIFICATION: re-check the retained screenshots in production and capture the final Done step. No new production walk was run for this revision.]
