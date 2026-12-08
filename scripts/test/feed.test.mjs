// RSS feed and post discoverability (goal #45, to-do #693): only live posts, newest first, linked from every page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const feed = path.join(ROOT, 'dist', 'feed.xml');
const today = new Date().toISOString().slice(0, 10);
test('feed lists live posts only, newest first, and every page links to it', { skip: !fs.existsSync(feed) && 'run npm run build first' }, () => {
  const x = fs.readFileSync(feed, 'utf8');
  assert.match(x, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<rss version="2.0"/);
  const dates = [...x.matchAll(/<pubDate>([^<]+)<\/pubDate>/g)].map((m) => new Date(m[1]).toISOString().slice(0, 10));
  assert.ok(dates.length > 0, 'feed has no items');
  assert.ok(dates.length <= 50);
  for (const d of dates) assert.ok(d <= (process.env.PREVIEW_DATE || today), `future post in feed: ${d}`);
  assert.deepEqual(dates, [...dates].sort().reverse(), 'feed not newest first');
  for (const m of x.matchAll(/<link>https:\/\/technicalanalysisbible\.com(\/[^<]*)<\/link>/g)) {
    if (m[1] === '/') continue;
    assert.ok(fs.existsSync(path.join(ROOT, 'dist', m[1], 'index.html')), `feed links a page that was not built: ${m[1]}`);
  }
  const home = fs.readFileSync(path.join(ROOT, 'dist', 'index.html'), 'utf8');
  assert.match(home, /<link rel="alternate" type="application\/rss\+xml"[^>]*href="\/feed.xml">/);
  assert.match(home, /href="\/feed.xml">Follow new posts by RSS/);
});
