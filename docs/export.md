# Export and integrate the Help Center

## Build locally or in CI

Use Node.js 20 or later. Run `npm ci` to install the locked dependencies, then `npm test` and `npm run build`. The build runs offline once dependencies are installed. It validates all drafts against the [article schema](../schema/article.schema.json) and rebuilds `dist/`. Only articles with status **Published** are exported. A PR preview is the rendered Markdown on the review branch; it is not an ingestion source. The first export is deliberately empty until content is approved and published.

| Output | Use |
| --- | --- |
| `dist/kb.json` | Versioned journey tree and article records for an in-app Help Center or a CMS importer. |
| `dist/kb.jsonl` | One record per top-level H2 section, with article ID, section title, plan, role, tag, and verification metadata, for Lio or another search index. |
| `dist/llms.txt` | Journey-ordered links to the exported Markdown. |
| `dist/kb/<stage>/<slug>.md`, `dist/assets/…` | Published Markdown plus the referenced screenshots. Preserve this relative layout for file-based hosts. |

## Import elsewhere

1. Build from the GitHub revision you intend to publish. Hand off only `dist/`, never the repository checkout. The repository holds internal evidence and work in review.
2. Use each article's immutable `id` as the import key and `slug` as the URL segment. Use `journey[].articles` for navigation order, and resolve `prev`, `next`, and `related` by article ID. Hide empty stages if the host is customer-facing. If you change a published slug, arrange a redirect on the host.
3. Render `markdown` using `source_path` as its relative-link base; sanitize rendered HTML. Copy images from `assets/` or rewrite those URLs during import. Use `meta_description` for SEO and serialize `faq_schema` as JSON-LD using the host's safe JSON serializer. Display FAQ content as well as the JSON-LD.
4. For Lio or another retrieval index, load `kb.jsonl` and link answers to the Article ID → public URL map. Use `chunk_id` as the key inside the current snapshot. Replace the snapshot (or delete missing IDs) on refresh so retired sections don't linger. Use plan and role labels as filters only after mapping them to the host's verified access policy; they are descriptive metadata, not authorization rules.

The exporter strips internal evidence and human-edit marker comments, excludes drafts and unapproved links in structured navigation, and copies only published screenshot references. Approval is a human PR decision, not something the build can infer. Keep Markdown, inventory, and the changelog in Git; keep platform-specific publishing credentials and automation outside this repository until the destination is chosen.

## Concept Help Center website

`npm run site` builds a browsable Help Center into `site/` (home, one page per journey stage, one page per article, search, and screenshots). It is a preview: it includes **In Review** and **Approved** articles as well as **Published** ones, labels their review status and `NEEDS VERIFICATION` items, and blocks search engines (`noindex` and `robots.txt`). Internal evidence is never included. Set `KB_SITE_MODE=public` to drop the preview labels and allow indexing; restrict it to Published articles before using it for customers.

The [Publish Help Center preview](../.github/workflows/site.yml) workflow rebuilds the site on every push to `main` and publishes it to the `gh-pages` branch, which GitHub Pages serves. Page templates live in `scripts/build-site`; styles and scripts live in `site-src/`. The styles follow the Specurate design system (Fohlio UI Kit / SpecHub `--sh-*` tokens, Geist, violet accent), and the logo files in `site-src/brand/` come from it unchanged.
