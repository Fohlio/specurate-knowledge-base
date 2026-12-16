# Style and review rules

- Work one module at a time. Walk the production workflow, trace its deployed code and enabled flags, then compare with the existing Help Center. Classify gaps as NEW, CHANGED, UNCHANGED, or DEPRECATED.
- Verify each claim using production or deployed code; use released Linear work and existing articles as supporting sources only. Record the claim, production URL or screenshot, deployed SHA/path, and flag or released issue when applicable. Do not guess limits, permissions, availability, or intended behavior. Use `[NEEDS VERIFICATION: what and why]` and flag it for review.
- Write one task per article. Use plain US English, second person, active voice, and short steps with one action each. Bold exact UI labels. Use fresh screenshots per key step and redact private data without altering controls or labels.
- Follow the article headings in order: Summary, Before you start, Steps, Expected result, Troubleshooting, FAQ, Related articles, Video. Start with a direct answer in one or two sentences. State prerequisites and permissions, numbered instructions, what to expect, and remedies with exact error text when available. Use three to five FAQs; keep the visible FAQ and metadata answers in sync. Use “Video needed” when no video exists.
- Explain the task as well as the clicks. Define unfamiliar concepts in plain language, help readers decide when to use the feature, and connect the result to their next task. Put that guidance inside the template sections; use subheadings or a small decision table when they help readers scan. Add a realistic example or practical tip where it clarifies a choice. Keep examples fictional and ground any product behavior they illustrate in verified evidence.
- Put Evidence Log, last verification in production (UTC, by Devin), and human-edited sections below `<!-- INTERNAL -->`. Never put credentials, customer data, or private URLs in sources or assets. Record the source and reason when redacting part of a capture.
- Follow the draft in production before requesting review. Request review with the diff, evidence, gaps, and preview link before starting the next module. Statuses: Draft → In Review → Approved → Published. Only a human reviewer may approve; only an Approved article may be published. Record the approver in the changelog and notify the Lio administrator with the affected article IDs.
- Keep `<!-- HUMAN-EDITED: <name> <date> -->` sections unchanged. If one is wrong, flag it and suggest a change in review. For a `LOCKED` article, report issues only. Address reviewer comments and record recurring corrections here.
- Treat broken behavior as a bug: log production steps, evidence, and the affected article with engineering; do not fix it here or document workarounds as normal. Mark a bug critical if it blocks a core workflow or loses data; tag high-value-customer only when applicability is known. Unpublish deprecated content only after approval and redirect it to the closest live article.

## Proposed personas — awaiting approval

Tag each article with one primary persona: the person doing the job in that article. Keep persona separate from the actual SpeCurate role, permissions, and plan stated in the article. Use the reader's FF&E vocabulary (spec, schedule, finish, vendor, rep, approval, revision) and use exact product labels only when naming UI controls or product surfaces.

| Persona | Job and vocabulary | KB examples |
| --- | --- | --- |
| Designer / spec writer | Finds products and finishes, builds the FF&E spec, and assigns quantities by area. | [Find products and materials in Catalog](03-build-specifications/find-products-and-materials-in-catalog.md), [Assign item quantities by area](03-build-specifications/assign-item-quantities-by-area.md) |
| Project lead / firm principal | Sets up projects, coordinates internal approval and client review, and checks the project budget. | [Review project settings](02-set-up-a-project/review-project-settings.md), [Prepare and send a client review](04-review-and-share/send-client-review.md) |
| Procurement / purchasing | Requests supplier quotes and works with purchase orders, goods receipts, and supplier invoices. | [Request quotes from suppliers](05-budget-and-purchase/request-supplier-quotes.md), [Match a supplier invoice](05-budget-and-purchase/match-supplier-invoice.md) |
| Client / external collaborator | An invited recipient reviews a proposal and responds to the items the studio shared. Don't assume they are workspace members. | [Respond to a client review](04-review-and-share/respond-to-client-review.md) |
| Workspace owner / admin | Manages workspace details, access, invitations, seats, and settings. Name the applicable role as documented (for example, Account Owner or workspace Admin). | [Invite someone to your workspace](06-administer-and-integrate/invite-a-workspace-member.md), [Review license seats](06-administer-and-integrate/review-license-seats.md) |
| Workspace member | An account holder or signed-in member getting set up, finding their workspace, or recovering access; use when no job function is implied. | [Find your workspace](01-getting-started/find-your-workspace.md), [Reset your SpeCurate password](07-troubleshoot/reset-your-password.md) |

Compared with the addendum: keep all four proposed personas and add **Workspace owner / admin** and **Workspace member**. Remove none. Defer adding a supplier/vendor persona until the vendor-facing workflows in the [module inventory](module-inventory.md) are verified; purchasing articles address the workspace member doing the purchasing, not the supplier.

## Proposed journey order (writing rule 7) — awaiting confirmation

[Get started](01-getting-started/) → [Set up a project](02-set-up-a-project/) → [Build specifications](03-build-specifications/) → [Review and share](04-review-and-share/) → [Budget and purchase](05-budget-and-purchase/) → [Administer and integrate](06-administer-and-integrate/) → [Troubleshoot](07-troubleshoot/).

Keep the seven existing stages in [journey.json](journey.json). Instead of adding a separate library stage, direct readers to Catalog and collections in **Build specifications**, with links from onboarding or project setup when they need them. **Administer and integrate** and **Troubleshoot** are also available whenever readers need access, settings, or recovery. End each article with a next step for its reader, not just the next stage in the navigation. Recovery articles should link back to the task the reader was trying to finish.

## Audit checklist

Once configured, audit Monday, Wednesday, and Friday. Review deployment and flag changes and released Linear work. Re-check the affected articles and a rotating sample of untouched ones in production. Look for missing or deprecated content, stale screenshots, broken links, exact labels, and missing role or plan details. Use Lio and live chat transcripts for content gaps once the source is available. Draft updates, do not publish them during the audit.

Include in the review: date; deployed changes (count and links); NEW, CHANGED, and DEPRECATED articles and evidence; broken links and stale screenshots fixed in drafts; content gaps; verification gaps; bugs with ticket IDs; conflicts with human edits; and coverage (verified articles/total, and percent of modules up to date). Route to the configured reviewer and channel.
