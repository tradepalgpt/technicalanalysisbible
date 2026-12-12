// Scanner page (goal #45): built from data/scanner/scanner.json, checklist wording only, links only to built pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { SCAN_BANNED, loadScanner, staleness, neutralName } from '../scanner.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const DIST = path.join(ROOT, 'dist');
const file = path.join(DIST, 'scanner', 'index.html');
const skip = !fs.existsSync(file) && 'run npm run build first (with data/scanner/scanner.json present)';
const read = () => fs.readFileSync(file, 'utf8');
const JS = fs.readFileSync(path.join(ROOT, 'src', 'scanner.js'), 'utf8');
const scanRender = new Function(JS + '\nreturn scanRender;')();
const data = (h) => JSON.parse(h.match(/<script type="application\/json" id="scan-data">([\s\S]*?)<\/script>/)[1]);
const noScripts = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '');
const decode = (s) => s.replace(/&#(\d+);/g, (m, n) => String.fromCharCode(n)).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
// What a reader sees: text between tags, plus the attributes that are read out or shown (title, alt, aria-label, placeholder, meta content).
const visible = (h) => decode(h.replace(/<[^>]*>/g, ' ')) + ' ' + [...h.matchAll(/\s(?:title|alt|aria-label|placeholder|content)="([^"]*)"/g)].map((m) => decode(m[1])).join(' ');
const banned = (text) => (text.match(new RegExp(SCAN_BANNED.source, 'gi')) || []);
const builtPage = (href) => {
  const u = href.split('#')[0].split('?')[0];
  return fs.existsSync(path.join(DIST, u, 'index.html')) || (fs.existsSync(path.join(DIST, u)) && fs.statSync(path.join(DIST, u)).isFile());
};
// Every result the browser can draw: each market with every condition ticked.
const allRenders = (D) => D.m.map((m, i) => scanRender(D, i, Object.fromEntries(D.c.map((c) => [c.i, 1])))).join('');

test('scanner page is built, indexable, in the sitemap, the main nav and on the home page', { skip }, () => {
  const h = read();
  assert.equal((h.match(/<h1[\s>]/g) || []).length, 1);
  assert.doesNotMatch(h, /name="robots"/, 'the scanner page must stay indexable');
  assert.match(fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8'), /<loc>https:\/\/technicalanalysisbible\.com\/scanner\/<\/loc>/);
  assert.match(h.match(/<header[\s\S]*?<\/header>/)[0], /<a href="\/scanner\/" aria-current="page">Scanner<\/a>/);
  assert.match(fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'), /<a href="\/scanner\/">Open the scanner<\/a>/);
  assert.ok(fs.existsSync(path.join(DIST, 'assets', 'scanner.js')));
});

test('no ad slot anywhere on the page, and no sidebar', { skip }, () => {
  const h = noScripts(read());
  assert.doesNotMatch(h, /partner-ad|data-ad-size|house-card|class="side"/);
  assert.doesNotMatch(h, /withside/);
});

test('every link on the page and in the results points at a built page; unpublished guides are plain text', { skip }, () => {
  const h = read(), D = data(h);
  const html = noScripts(h) + Object.values(D.L).join(' ') + allRenders(D);
  const hrefs = [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]).filter((u) => u.startsWith('/'));
  assert.ok(hrefs.length > 40);
  for (const u of hrefs) assert.ok(builtPage(u), `link to a page that was not built: ${u}`);
  const items = new Set(fs.readdirSync(path.join(ROOT, 'content', 'items')).map((f) => f.replace(/\.md$/, '')));
  for (const [slug, l] of Object.entries(D.L)) {
    if (items.has(slug)) assert.ok(l.includes(`href="/${slug}/"`), `${slug} is published but not linked`);
    else assert.ok(!l.includes(`/${slug}/`) && l.includes('class="soon"'), `${slug} is not published but linked`);
  }
  // Each condition and each pattern carries its guide link.
  for (const c of D.c) assert.ok(D.L[c.g], `condition ${c.i} has no guide link`);
  for (const m of D.m) for (const p of m.p) assert.ok(D.L[p[1]], `pattern ${p[1]} has no guide link`);
});

test('banned words appear nowhere in the page text, the results it can draw, or its JavaScript', { skip }, () => {
  const h = read(), D = data(h);
  assert.deepEqual(banned(visible(noScripts(h))), [], 'static page text');
  assert.deepEqual(banned(visible(allRenders(D))), [], 'results drawn in the browser');
  assert.deepEqual(banned(JS), [], 'src/scanner.js');
  // And the checklist style Dean chose is what the page says.
  assert.match(allRenders(D), /Pullback-to-support checklist: \d of 5 ticked/);
});

test('risk note sits on the page right above the results, with the methods note and data date', { skip }, () => {
  const h = read();
  const res = h.match(/<section class="scan-results"[\s\S]*?<\/section>/)[0];
  assert.match(res, /<p class="scan-risk"><strong>Risk note:<\/strong> Educational only, not advice\.[\s\S]*?href="\/risk-warning\/"/);
  assert.ok(res.indexOf('scan-risk') < res.indexOf('id="scan-out"'));
  assert.match(h, /<h2 id="how">How the checklists work<\/h2>[\s\S]*describes past prices[\s\S]*href="\/methods\/"/);
  assert.match(h, /Prices: daily bars to the close of \d{1,2} [A-Z][a-z]+ \d{4}\. Scan run \d{1,2} [A-Z][a-z]+ \d{4}\./);
});

test('every control is labelled; groups come from bundles.json; works with JavaScript off', { skip }, () => {
  const h = read(), D = data(h);
  const boxes = [...h.matchAll(/<input type="checkbox" id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(boxes.length, D.c.length);
  for (const id of boxes) assert.ok(h.includes(`<label for="${id}">`), `no label for ${id}`);
  assert.match(h, /<label for="scan-market">Market<\/label> <select id="scan-market"/);
  assert.equal((h.match(/<option /g) || []).length, 10);
  const { bundles } = loadScanner(path.join(ROOT, 'data', 'scanner'));
  for (const b of bundles) assert.ok(h.includes(`data-bundle="${b.id}">${b.name}</button>`), `no button for bundle ${b.id}`);
  assert.match(h, /<noscript><p>JavaScript is off/);
  assert.match(h, /<p id="scan-status" class="scan-sr" aria-live="polite"><\/p>/);
  // The server-rendered results are exactly what the script draws for the default market and ticks.
  const mi = [...h.matchAll(/<option [^>]*>/g)].findIndex((m) => m[0].includes(' selected'));
  const on = Object.fromEntries([...h.matchAll(/<input type="checkbox" id="c-[^"]+" name="c" value="([^"]+)" checked/g)].map((m) => [m[1], 1]));
  assert.ok(Object.keys(on).length > 0, 'default group not ticked');
  const out = h.match(/<div id="scan-out">([\s\S]*?)<\/div>\n<\/section>/)[1];
  assert.equal(out, scanRender(D, mi, on));
  assert.match(out, /checklist: \d of \d ticked/);
  assert.match(out, /Against \(\d of \d checks true\)/);
});

test('scanner JavaScript stays small and makes no requests', () => {
  assert.ok(Buffer.byteLength(JS) < 10 * 1024, `src/scanner.js is ${Buffer.byteLength(JS)} bytes`);
  assert.doesNotMatch(JS, /fetch\(|XMLHttpRequest|import\(|https?:\/\//);
});

test('stale rule: more than 3 days after the scan; missing scan file means no page', () => {
  assert.equal(staleness('2026-12-12T01:20:27Z', '2026-12-15').stale, false);
  assert.equal(staleness('2026-12-12T01:20:27Z', '2026-12-16').stale, true);
  assert.equal(staleness('', '2026-12-16').stale, true);
  assert.equal(loadScanner(path.join(ROOT, 'no-such-folder')), null);
  assert.equal(neutralName('Bullish Engulfing'), 'Engulfing (up)');
  assert.equal(neutralName('Divergence (bullish/bearish, regular)'), 'Divergence (regular)');
});

test('a build dated far ahead shows "Data last updated" and marks the page stale', { skip: !fs.existsSync(path.join(ROOT, 'data', 'scanner', 'scanner.json')) && 'no scan data' }, () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'tab-scan-'));
  try {
    execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build.mjs')], { env: { ...process.env, PREVIEW_DATE: '2030-01-01', DIST: out }, stdio: 'pipe' });
    const h = fs.readFileSync(path.join(out, 'scanner', 'index.html'), 'utf8');
    const { scan } = loadScanner(path.join(ROOT, 'data', 'scanner'));
    const [y, m, d] = scan.generated.slice(0, 10).split('-').map(Number);
    const when = `${d} ${new Date(Date.UTC(y, m - 1, d)).toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' })} ${y}`;
    assert.ok(h.includes(`<strong>Data last updated ${when}.</strong>`), 'stale notice missing');
    assert.match(h, /data-stale="true"/);
    assert.match(h, /<article class="scanner is-stale">/);
  } finally {
    fs.rmSync(out, { recursive: true, force: true });
  }
});
