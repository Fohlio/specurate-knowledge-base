# Module inventory

This is a discovery backlog, not a feature-availability list. A deployed route, menu entry, or gated surface is not verification. Use **Not yet verified** until checked in production; **Partial** means only a named part of the flow was confirmed.

Code basis: [production frontend deployment](https://github.com/Fohlio/fohlio-spechub/actions/runs/49525612624) (`main`, [routes](https://github.com/Fohlio/fohlio-spechub/tree/816565bb19d828c95dc378125af44f0e15656f2d/src/app), [navigation](https://github.com/Fohlio/fohlio-spechub/blob/816565bb19d828c95dc378125af44f0e15656f2d/src/_widgets/app-shell/model/navigation-config.ts)); [production backend deployment](https://github.com/Fohlio/fohlio-spechub-backend/actions/runs/49351049505) (`main`, `f450f4d6761e7377b2edd92c9c3f2b890f7e1cda`). The deploy workflows are manually dispatched from a selected ref; these runs identify the production revisions used here.

| Module | Sub-feature | Live in prod? (Y/N/Partial) | Plan tiers | Article(s) | Last verified date | Owner/Reviewer | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Onboarding & Account Setup | Email entry and Check your email | Partial — request screen observed; link delivery and sign-in not verified | Not yet verified | [Sign in to SpeCurate with your email](01-getting-started/start-signing-in-with-email.md) | 2026-12-15 | TBD | In Review |
| Onboarding & Account Setup | Password sign-in | Y — reached the authenticated app | Not yet verified | [Sign in to SpeCurate with your email](01-getting-started/start-signing-in-with-email.md) | 2026-12-15 | TBD | In Review |
| Onboarding & Account Setup | Google sign-in and explicit magic-link entry | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Onboarding & Account Setup | Accept an invitation; sign up, verify, and join | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Onboarding & Account Setup | Password reset and email change confirmation | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Onboarding & Account Setup | Active workspace and workspace switcher | Partial — menu and current workspace observed; switching not exercised | Not yet verified | [Find your workspace](01-getting-started/find-your-workspace.md) | 2026-12-15 | TBD | In Review |
| Onboarding & Account Setup | Desktop sidebar navigation | Y — Home and Project list checked | Not yet verified | [Navigate SpeCurate](01-getting-started/navigate-specurate.md) | 2026-12-15 | TBD | In Review |
| Onboarding & Account Setup | Workspace tour from the welcome card and Learn | Y — completed the tour and reopened it from Learn | Not yet verified | [Take the workspace tour](01-getting-started/take-the-workspace-tour.md) | 2026-12-15 | TBD | In Review |
| Onboarding & Account Setup | First blank project | Partial — project and location forms observed; saves not exercised | Not yet verified | [Create your first project](01-getting-started/create-your-first-project.md) | 2026-12-15 | TBD | In Review |
| Onboarding & Account Setup | Account profile, security, and My access | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Projects & Properties | Project list and current project | Partial — empty Project list observed; populated list and current project not verified | Not yet verified | [Navigate SpeCurate](01-getting-started/navigate-specurate.md) | 2026-12-15 | TBD | In Review |
| Projects & Properties | Project settings and timeline | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Projects & Properties | Property locations, areas, and Assetflow | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Specifications & Catalog | Project Specifications and allocation matrix | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Specifications & Catalog | Product and material catalogs | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Specifications & Catalog | Brand collections | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Standards | Category settings; brand settings | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Standards | Project prototypes, settings, and matrix | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Standards | Standard documents and checks | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Standards | Accounting settings and tax rates | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Standards | Report templates and client review templates | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Presentations, Sharing & Collaboration | Project and workspace presentations; presentation versions | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Presentations, Sharing & Collaboration | Client presentations and versions | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Presentations, Sharing & Collaboration | Collaboration workspace, guest access, and accept link | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Presentations, Sharing & Collaboration | Public item and report links | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Reports & Financials | Cross-project reports, defaults, and report editor | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Reports & Financials | Project financial overview, budget planning and analysis | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Reports & Financials | Project pricing and funding | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Reports & Financials | Time log | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Procurement | Ready to order and need to purchase | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Procurement | Purchase orders | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Procurement | Goods receipts | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Procurement | Supplier invoices | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Procurement | Requests for quote | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Procurement | Submittals | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Procurement | Procurement and RFQ settings | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Vendor & Contacts | Partner and vendor contacts | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Vendor & Contacts | Vendor invitation, sign-in, and business profile | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Vendor & Contacts | Vendor requests and submittals | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Integrations | Autodesk | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Billing & Plans | Billing and licenses | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Users & Permissions | Workspace general settings and sandboxes | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Users & Permissions | Workspace users, regions, and locations | Not yet verified | Not yet verified | — | — | TBD | Backlog |
| Troubleshooting & FAQ | Account access, permissions, and errors | Not yet verified | Not yet verified | — | — | TBD | Backlog |
