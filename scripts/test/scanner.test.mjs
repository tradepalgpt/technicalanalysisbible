// Scanner page (goal #45): built from data/scanner/scanner.json, checklist wording only, links only to built pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { SCAN_BANNED, loadScanner, staleness, neutralName, scannerPage } from '../scanner.mjs';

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
  assert.ok(Buffer.byteLength(JS) < 12 * 1024, `src/scanner.js is ${Buffer.byteLength(JS)} bytes`);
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

// ---- review fixes (goal #45, 12 December) ----
const mini = (over = {}) => ({
  c: [{ i: 'a', l: 'A', s: 'up', g: 'g' }, { i: 'b', l: 'B', s: 'down', g: 'g' }, { i: 'x', l: 'X', s: 'down', g: 'g' }, { i: 'y', l: 'Y', s: 'down', g: 'g' }],
  L: {}, b: {}, off: [],
  r: [{ i: 'r1', s: 'Book', g: [], f: { long: { n: 'R one', t: 'R one form', p: [['p1', 'Part one', ['a']]], x: ['x', 'y', 'b'] } } }],
  m: [{ s: 'm', n: 'Mkt', a: '2026-10-30',
    c: { a: ['yes', 'ok', '2026-10-29'], b: ['no', ''], x: ['yes', ''], y: ['na', 'off'] }, p: [],
    r: { r1: { long: { met: 0, judged: 1, of: 1, parts: { p1: 'no' }, met_by: {}, against: ['x'], match: 'partial' }, ...over } } }],
});

test('stale prices: more than 5 days before the build date, with the review notice and real dates', () => {
  const a = ['2026-10-30', '2026-11-02'];
  assert.equal(staleness('2026-12-12', '2026-12-12', a).pricesStale, true);
  assert.equal(staleness('2026-12-12', '2026-12-12', a).priceDays, 43);
  assert.equal(staleness('2026-12-12', '2026-12-12', ['2026-12-07']).pricesStale, false);
  assert.equal(staleness('2026-12-12', '2026-12-12', ['2026-12-06']).pricesStale, true);
  assert.equal(staleness('2026-12-12', '2026-12-12', ['2026-12-12', '2026-12-01']).priceDate, '2026-12-01');
  const ctx = (today) => {
    const { scan, bundles } = loadScanner(path.join(ROOT, 'data', 'scanner'));
    const esc = (t) => String(t);
    const longDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${new Date(Date.UTC(y, m - 1, d)).toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' })} ${y}`; };
    return scannerPage({ scan, bundles, today, pub: {}, bySlug: {}, answersByGuide: {}, pillarsByGuide: {}, esc, longDate, riskNote: 'Educational only.', render: scanRender });
  };
  const { scan } = loadScanner(path.join(ROOT, 'data', 'scanner'));
  const oldest = scan.markets.map((m) => m.as_of).sort()[0];
  const late = new Date(Date.parse(oldest) + 43 * 86400000).toISOString().slice(0, 10);
  const r = ctx(late);
  assert.equal(r.stale.pricesStale, true);
  assert.match(r.body, /<strong>Prices end \d{1,2} [A-Z][a-z]+ \d{4}, 43 days before this page was built\.<\/strong> These results describe that day, not today\./);
  assert.match(r.body, /as it was at that close/);
  assert.doesNotMatch(r.body, /as it is now/);
  const fresh = ctx(new Date(Date.parse(oldest) + 5 * 86400000).toISOString().slice(0, 10));
  assert.doesNotMatch(fresh.body, /Prices end/);
});

test('"Mixed" is carried to the page and shown with the review sentence', () => {
  const D = mini({ mixed: true });
  assert.match(scanRender(D, 0, { a: 1 }), /Mixed: the up and down forms both have 2 or more parts ticked\./);
  assert.doesNotMatch(scanRender(mini(), 0, { a: 1 }), /Mixed:/);
  const h = fs.existsSync(file) ? data(read()) : null;
  if (h) assert.ok(h.m.some((m) => Object.values(m.r).some((v) => v.mixed === true)), 'mixed never reaches the page data');
});

test('Against counts only conditions that can be judged, and says how many were not', () => {
  const out = scanRender(mini(), 0, { a: 1 });
  assert.match(out, /Against \(1 of 2 checks true; 1 not judged\):/);
  assert.doesNotMatch(out, /Partial\./, 'no "Partial." when 0 are ticked');
  const ok = mini(); ok.m[0].c.y = ['no', ''];
  assert.match(scanRender(ok, 0, { a: 1 }), /Against \(1 of 3 checks true\):/);
});

test('recent patterns are newest first, and read "up"/"down" rather than "points up"', () => {
  const h = read(), D = data(h);
  for (const m of D.m) for (let i = 1; i < m.p.length; i++) assert.ok(m.p[i - 1][3] >= m.p[i][3], `${m.s}: patterns not newest first`);
  const D2 = mini(); D2.m[0].p = [['Eng (up)', 's', 1, '2026-10-28', 0, 'new', '', '', ''], ['Doji', 'd', -1, '2026-10-29', 0, 'new', '', '', '']];
  const out = scanRender(D2, 0, {});
  assert.doesNotMatch(out, /points (up|down)/);
  assert.match(out, /\(up, new\)/);
});

test('values that go into HTML are escaped: met, of and the year', () => {
  const D = mini(); D.m[0].r.r1.long.met = '<i>1</i>'; D.m[0].r.r1.long.of = '<b>2</b>'; D.m[0].c.a = ['yes', 'ok', '<u>-01-02'];
  D.m[0].a = '<s>-01-02';
  const out = scanRender(D, 0, { a: 1 });
  assert.doesNotMatch(out, /<[ius]>|<b>2/);
  assert.match(out, /&#60;i&#62;1&#60;\/i&#62; of &#60;b&#62;2/);
});

test('page: skip link to the tick boxes, and visible "(coming soon)" beside unpublished guides', () => {
  const h = noScripts(read());
  assert.match(h, /<a href="#choose">Choose conditions one by one<\/a>/);
  assert.ok(h.includes('id="choose"'));
  assert.match(h, /Each checklist is a list of things one textbook looks for/);
  assert.doesNotMatch(h, /set-up/i);
  for (const l of Object.values(data(read()).L)) if (l.includes('class="soon"')) assert.match(l, /\(coming soon\)<\/span>/);
});

// ---- history under each checklist (goal #45) ----
test('history: 30 or more matches show figures for the matches and random days; fewer show only the count; no ranking or colour', { skip }, () => {
  const h = read(), D = data(h);
  const scan = loadScanner(path.join(ROOT, 'data', 'scanner')).scan;
  const all = Object.fromEntries(D.c.map((c) => [c.i, 1]));
  let big = 0, small = 0;
  for (const r of scan.recipes.filter((x) => x.enabled !== false)) for (const [k, f] of Object.entries(r.forms)) {
    const hist = f.history, n = hist?.sample?.matches;
    const dr = D.r.find((x) => x.i === r.id).f[k];
    assert.ok(dr.h, `${r.id} ${k}: history missing in page data`);
    assert.equal(dr.h.n, n);
    const html = scanRender(D, 0, all);
    const block = html.slice(html.indexOf(`<h4>${dr.n} checklist:`));
    const para = block.slice(0, block.indexOf('</div>'));
    if (n >= 30) {
      big++;
      assert.equal(dr.h.hz.length, 3);
      assert.ok(para.includes('Exploratory: what happened on our sample, not a tested result.'));
      assert.ok(para.includes(`Past full matches on these 10 markets: ${n}.`));
      for (const x of hist.horizons) {
        const sg = (v) => (v > 0 ? '+' : '') + v.toFixed(2);
        assert.ok(para.includes(`After ${x.bars} bars, the median move was ${sg(x.median_atr)} ATR; random days on the same markets: ${sg(x.baseline_random.median_atr)} ATR. Share of moves above zero: ${Math.round(x.share_above_zero * 100)}%; random days: ${Math.round(x.baseline_random.share_above_zero * 100)}%.`), `${r.id} ${k} ${x.bars}`);
      }
      assert.ok(para.includes('href="/methods/#scanner-history"'));
    } else {
      small++;
      assert.equal(dr.h.hz.length, 0);
      assert.ok(para.includes(`Past full matches on these 10 markets: ${n}. Too few to show figures.`));
      assert.ok(!/ATR|Exploratory/.test(para.slice(para.indexOf('scan-hist'))), 'figures shown under 30');
    }
  }
  assert.ok(big >= 1 && small >= 1);
  // Server-rendered and browser output agree (same function; the default view already compared above). History carries no colour classes.
  assert.doesNotMatch(allRenders(D).match(/<(?:div|p) class="scan-hist"[\s\S]*?(?=<h4|<h3|$)/g).join(''), /st-yes|st-no|class="[^"]*(?:good|bad|rank|best|worst)/);
  assert.match(fs.readFileSync(path.join(ROOT, 'content', 'pages', 'methods.md'), 'utf8'), /<h2 id="scanner-history">The scanner history/);
});

test('banned list covers edge, win rate and outperform on this page', () => {
  for (const w of ['edge', 'win rate', 'outperform', 'outperformed']) assert.match(`a ${w} here`, SCAN_BANNED);
  assert.doesNotMatch('knowledge of ledger', SCAN_BANNED);
});

test('plain-English summary: every condition has a reading, softened, and true ones are shown first', { skip }, () => {
  const h = read(), D = data(h);
  for (const c of D.c) assert.ok(D.w[c.i], `no reading for ${c.i}`);
  for (const t of Object.values(D.w)) assert.match(t, /commonly|Basic theory|reads as|treats|textbooks|Nison|Bollinger|classic|^The latest|larger than|lean|setting/, `reading sounds like a rule: ${t}`);
  const all = allRenders(D);
  assert.match(all, /<h3>In short<\/h3>/);
  assert.match(all, /These are common readings, not rules/);
  assert.ok(all.indexOf('In short') < all.indexOf('Your chosen conditions'));
});

test('true, not-true and not-judged ticks are separate groups; only "True" starts open', { skip }, () => {
  const D = data(read());
  const all = allRenders(D);
  assert.match(all, /<details class="group scan-grp" data-k="c-yes" open><summary>True /);
  assert.doesNotMatch(all, /data-k="c-no" open/);
  assert.doesNotMatch(all, /data-k="r-zero" open/);
});

test('group buttons carry an on/off state the browser updates', { skip }, () => {
  const h = read();
  assert.match(h, /<button type="button" aria-pressed="false" data-bundle=/);
  assert.match(JS, /aria-pressed/);
  assert.match(fs.readFileSync(path.join(ROOT, 'src', 'site.css'), 'utf8'), /aria-pressed=true/);
});
