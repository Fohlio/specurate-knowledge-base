import assert from 'node:assert/strict';
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { parse, stringify } from 'yaml';
import { build } from '../scripts/build';

const stage = '01-getting-started';
const headings = ['Summary', 'Before you start', 'Steps', 'Expected result',
  'Troubleshooting', 'FAQ', 'Related articles', 'Video'];

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'help-center-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await Promise.all(['schema', `kb/${stage}`, 'assets'].map(path => mkdir(join(root, path), { recursive: true })));
  await Promise.all([
    copyFile(new URL('../schema/article.schema.json', import.meta.url), join(root, 'schema/article.schema.json')),
    writeFile(join(root, 'kb/journey.json'), JSON.stringify([{ id: stage, title: 'Get started' }])),
    writeFile(join(root, 'kb', stage, 'README.md'), '# Get started'),
    writeFile(join(root, 'assets/step screenshot.png'), 'sample asset')
  ]);
  return root;
}

async function writeArticle(root, id, overrides = {}, steps = '1. Do this.', { includeTitle = true } = {}) {
  const meta = {
    id, slug: id, title: 'How to begin', meta_description: 'Get started.', module: 'Onboarding',
    stage, order: 1, plans: ['Tier'], roles: ['Member'], status: 'Published',
    last_verified: '2026-12-15', related: [], prev: null, next: null, tags: ['start'],
    faq: [1, 2, 3].map(i => ({ q: `Question ${i}?`, a: `Answer ${i}.` })),
    ...overrides
  };
  const text = headings.map(heading =>
    `## ${heading}\n\n${heading === 'Steps' ? steps : 'Public text.'}\n`
  ).join('\n');
  const title = includeTitle ? `# ${meta.title}\n\n` : '';
  await writeFile(join(root, 'kb', stage, `${id}.md`),
    `---\n${stringify(meta)}---\n${title}${text}\n<!-- INTERNAL -->\nPrivate evidence.`);
}

test('exports only published content with FAQ JSON-LD, valid journey links, and referenced assets', async t => {
  const root = await fixture(t);
  await writeArticle(root, 'start', { next: 'under-review', related: ['under-review'] },
    '1. Do this.\n\n![A screenshot](../../assets/step%20screenshot.png)\n\n```markdown\n## Not a section\n```');
  await writeArticle(root, 'under-review', { order: 2, status: 'In Review', prev: 'start' });
  await writeArticle(root, 'already-approved', { order: 3, status: 'Approved' });
  assert.deepEqual(await build(root), { articles: 3, published: 1, chunks: 8 });
  const dist = join(root, 'dist');
  const bundle = await readFile(join(dist, 'kb.json'), 'utf8');
  const { journey, articles: [record] } = JSON.parse(bundle);
  assert.deepEqual(journey[0].articles, ['start']);
  assert.equal(record.next, null);
  assert.deepEqual(record.related, []);
  assert.equal(record.faq_schema['@type'], 'FAQPage');
  assert.equal(record.faq_schema.mainEntity[0].acceptedAnswer.text, 'Answer 1.');
  assert.deepEqual(record.assets, ['assets/step screenshot.png']);
  assert.equal(await readFile(join(dist, 'assets/step screenshot.png'), 'utf8'), 'sample asset');
  const index = await readFile(join(dist, 'llms.txt'), 'utf8');
  assert.match(index, /kb\/01-getting-started\/start\.md/);
  const chunks = await readFile(join(dist, 'kb.jsonl'), 'utf8');
  assert.equal(chunks.trimEnd().split('\n').map(JSON.parse)[2].heading, 'Steps');
  const page = await readFile(join(dist, record.source_path), 'utf8');
  assert.deepEqual(page.match(/^# .*$/gm), ['# How to begin']);
  assert.match(page, /\.\.\/\.\.\/assets\/step%20screenshot\.png/);
  for (const result of [bundle, index, chunks, page]) {
    assert.doesNotMatch(result, /Private evidence|under-review|already-approved|<!-- INTERNAL -->/);
  }
});

test('adds the frontmatter title to standalone Markdown when the source has no H1', async t => {
  const root = await fixture(t);
  await writeArticle(root, 'start', {}, '```markdown\n# A code example\n```', { includeTitle: false });
  await build(root);
  const page = await readFile(join(root, 'dist', 'kb', stage, 'start.md'), 'utf8');
  assert.match(page, /^# How to begin\n\n## Summary\n/);
});

test('rejects asset links that leave the assets directory after URL decoding', async t => {
  const root = await fixture(t);
  await writeArticle(root, 'start', {}, '![Outside](../../assets/%2e%2e%2foutside.png)');
  await assert.rejects(build(root), /screenshot must be a local file under assets/);
});

test('rejects invalid article metadata before writing the export', async t => {
  const root = await fixture(t);
  await writeArticle(root, 'start', { meta_description: 'x'.repeat(156) });
  await assert.rejects(build(root), /meta_description/);
});

test('rejects unresolved verification placeholders in Published articles', async t => {
  const root = await fixture(t);
  await writeArticle(root, 'start', {}, '[NEEDS VERIFICATION: exact UI label]');
  await assert.rejects(build(root), /published text must be verified/);
});

test('the source articles form one continuous journey in stage and article order', async () => {
  const stages = JSON.parse(await readFile(new URL('../kb/journey.json', import.meta.url), 'utf8'));
  const articles = [];
  for (const { id } of stages) {
    const folder = new URL(`../kb/${id}/`, import.meta.url);
    const names = (await readdir(folder)).filter(name => name.endsWith('.md') && name !== 'README.md');
    const stageArticles = await Promise.all(names.map(async name => {
      const source = await readFile(new URL(name, folder), 'utf8');
      return parse(source.split(/^---\r?$/m, 3)[1]);
    }));
    articles.push(...stageArticles.sort((a, b) => a.order - b.order));
  }

  for (const [index, article] of articles.entries()) {
    assert.equal(article.prev, articles[index - 1]?.id ?? null, `${article.id}: prev`);
    assert.equal(article.next, articles[index + 1]?.id ?? null, `${article.id}: next`);
  }
});
