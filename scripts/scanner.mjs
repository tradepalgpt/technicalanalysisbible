// /scanner/ page (goal #45): textbook checklists for 10 US stocks and funds, from the nightly scan.
// The scan is built off the server and committed to data/scanner/scanner.json (schema: SCANNER-SPEC-v1 section 9).
// Wording follows Dean's 11 December decision: checklist style only, no call-to-act words (SCAN_BANNED).
import fs from 'node:fs';
import path from 'node:path';

export const SCAN_DIR = (root) => path.join(root, 'data', 'scanner');
export const STALE_DAYS = 3;
export const PRICE_STALE_DAYS = 5;
// Words that must never appear in the scanner page text or its JavaScript.
export const SCAN_BANNED = /\b(buy|buys|buying|sell|sells|selling|signals?|strong|strongly|stronger|bullish|bearish|opportunit(?:y|ies)|high-probability|edge|win rate|outperform(?:s|ed|ing)?)\b/i;

// The scan and the editable bundles, or null when the scan file is missing (the page is then skipped).
export function loadScanner(dir) {
  const f = path.join(dir, 'scanner.json');
  if (!fs.existsSync(f)) return null;
  const scan = JSON.parse(fs.readFileSync(f, 'utf8'));
  const bf = path.join(dir, 'bundles.json');
  const bundles = fs.existsSync(bf) ? JSON.parse(fs.readFileSync(bf, 'utf8')).bundles : (scan.bundles || []);
  return { scan, bundles };
}

// Days between the scan's `generated` date and the build date; stale after STALE_DAYS.
// With `asOfDates` (the markets' last price dates) it also marks the page stale when the oldest price date
// is more than PRICE_STALE_DAYS before the build date.
export function staleness(generated, today, asOfDates) {
  const g = String(generated || '').slice(0, 10);
  const gap = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
  const days = gap(g, today);
  const scanStale = !(days <= STALE_DAYS);
  const dates = (asOfDates || []).filter(Boolean).map((d) => String(d).slice(0, 10)).sort();
  const priceDate = dates[0] || '';
  const priceDays = priceDate ? gap(priceDate, today) : 0;
  const pricesStale = !!priceDate && !(priceDays <= PRICE_STALE_DAYS);
  return { date: g, days, scanStale, priceDate, priceDays, pricesStale, stale: scanStale || pricesStale };
}

// Catalogue names such as "Bullish Engulfing" read as directions on this page: "Engulfing (up)".
export function neutralName(name) {
  return String(name)
    .replace(/^Bullish (.+)$/i, '$1 (up)').replace(/^Bearish (.+)$/i, '$1 (down)')
    .replace(/\s*\((?:bullish|bearish)\/(?:bullish|bearish),\s*/i, ' (')
    .replace(/\bbullish\b/gi, 'upward').replace(/\bbearish\b/gi, 'downward');
}

// Plain-English readings for the "In short" summary (Dean 12 Dec): what each true condition is commonly taken to mean,
// told as a common reading, never as a rule or a forecast. Checked against SCAN_BANNED by the tests.
export const MEAN = {
  trend_up_ma: 'Price is above its rising 50-day and 200-day averages. This is commonly read as an uptrend.',
  trend_down_ma: 'Price is below its falling 50-day and 200-day averages. This is commonly read as a downtrend.',
  weekly_trend_up: 'The weekly average and weekly momentum are both rising, which Elder reads as the weekly tide running up.',
  weekly_trend_down: 'The weekly average and weekly momentum are both falling, which Elder reads as the weekly tide running down.',
  adx_trending: 'ADX is 25 or more, commonly associated with a market that is trending rather than drifting.',
  adx_no_trend: 'ADX is below 20, commonly associated with a weak trend or a sideways range.',
  di_up: 'The +DI line is above the -DI line: recent moves up have been larger than recent moves down.',
  di_down: 'The -DI line is above the +DI line: recent moves down have been larger than recent moves up.',
  rsi_oversold: 'RSI has dipped below 30 ("oversold"). Basic theory has it that the fall may be stretched, though prices can stay oversold for a long time.',
  rsi_overbought: 'RSI has risen above 70 ("overbought"). Basic theory has it that the rise may be stretched, though prices can stay overbought for a long time.',
  rsi_low_40: 'RSI has touched 40 or below. In an uptrend, Brown treats this area as the usual floor of a pullback.',
  rsi_high_60: 'RSI has touched 60 or above. In a downtrend, Brown treats this area as the usual ceiling of a bounce.',
  stoch_oversold: 'The stochastic is below 20, commonly read as price sitting near the bottom of its recent range.',
  stoch_overbought: 'The stochastic is above 80, commonly read as price sitting near the top of its recent range.',
  macd_above_trigger: 'MACD is above its average line, commonly read as momentum turning up.',
  macd_below_trigger: 'MACD is below its average line, commonly read as momentum turning down.',
  macd_hist_rising: 'The MACD histogram is rising, commonly read as upward momentum building or downward momentum fading.',
  macd_hist_falling: 'The MACD histogram is falling, commonly read as downward momentum building or upward momentum fading.',
  divergence_up: 'Price made a lower low but RSI did not. Basic theory has it that the fall may be losing force.',
  divergence_down: 'Price made a higher high but RSI did not. Basic theory has it that the rise may be losing force.',
  divergence_rsi_low: 'That divergence began with RSI at 30 or below, the setting the textbooks describe for it.',
  divergence_rsi_high: 'That divergence began with RSI at 70 or above, the setting the textbooks describe for it.',
  bb_close_above_upper: 'The close is above the upper Bollinger Band, an unusually large move up for this market. Bollinger notes this can be a stretched move or the start of a run.',
  bb_close_below_lower: 'The close is below the lower Bollinger Band, an unusually large move down for this market. Bollinger notes this can be a stretched move or the start of a run.',
  bb_squeeze_recent: 'The Bollinger Bands have recently been at their narrowest in about six months. A squeeze is commonly associated with a quiet spell that may come before a bigger move, in either direction.',
  donchian_high_break: 'The close is above the highest high of the 20 days before: the classic channel breakout up.',
  donchian_low_break: 'The close is below the lowest low of the 20 days before: the classic channel breakout down.',
  above_prev_high: 'The latest high is above the high of the day before.',
  below_prev_low: 'The latest low is below the low of the day before.',
  volume_high: 'Volume is at least 1.5 times its recent average, commonly read as more interest behind the latest move.',
  obv_rising: 'On-balance volume is above its average, commonly read as volume favouring up days.',
  obv_falling: 'On-balance volume is below its average, commonly read as volume favouring down days.',
  at_support: 'Price is near a support zone, a level where falls have stopped before. Basic theory has it that it may hold again, though levels do break.',
  at_resistance: 'Price is near a resistance zone, a level where rises have stopped before. Basic theory has it that it may hold again, though levels do break.',
  broke_resistance: 'Price recently closed above a resistance zone. Basic theory has it that old resistance may now act as support.',
  broke_support: 'Price recently closed below a support zone. Basic theory has it that old support may now act as resistance.',
  doji: 'A doji formed: the open and close were almost equal. It is commonly read as indecision, with no side on its own.',
  reversal_candle_up: 'A reversal candle formed after a decline. These are commonly associated with a fall pausing or turning, more so at a support level.',
  reversal_candle_down: 'A reversal candle formed after an advance. These are commonly associated with a rise pausing or turning, more so at a resistance level.',
  candle_confirmed_up: 'A reversal candle or doji was followed by a close above its high, the confirmation Nison looks for.',
  candle_confirmed_down: 'A reversal candle or doji was followed by a close below its low, the confirmation Nison looks for.',
  pattern_break_up: 'A chart pattern was completed by a close above its boundary. Basic theory has it that the move may carry on upward.',
  pattern_break_down: 'A chart pattern was completed by a close below its boundary. Basic theory has it that the move may carry on downward.',
  break_volume_up: 'That upside break came on heavy volume, which the textbooks look for to back up a break.',
  break_volume_down: 'That downside break came on heavy volume, which the textbooks look for to back up a break.',
};

const FAMILY = {
  trend: 'Trend', 'trend-strength': 'Trend strength', momentum: 'Momentum', volatility: 'Volatility', breakout: 'Breakouts',
  volume: 'Volume', levels: 'Support and resistance', candle: 'Candlesticks', 'chart-pattern': 'Chart patterns',
};
const STATUS = { new: 'new: first seen in the last 3 bars', recent: 'recent: first seen 4 to 10 bars ago', withdrawn: 'withdrawn: shown before, no longer found' };

// History for one checklist side, as the page shows it: matches, and (30 or more) per horizon the median move
// and share above zero for the matches and for random days. Null when the file has no history block.
export function histOf(h) {
  if (!h || !h.sample || typeof h.sample.matches !== 'number') return null;
  const hz = h.status === 'shown' ? (h.horizons || []).filter((x) => x.baseline_random && x.median_atr != null && x.baseline_random.median_atr != null)
    .map((x) => [x.bars, x.median_atr, x.share_above_zero, x.baseline_random.median_atr, x.baseline_random.share_above_zero]) : [];
  return { n: h.sample.matches, k: h.sample.markets, hz: h.status === 'shown' && hz.length ? hz : [] };
}

// Builds the page body and the data the browser script reads.
// ctx: { scan, bundles, today, pub, bySlug, answersByGuide, pillarsByGuide, esc, longDate, riskNote, render }
export function scannerPage(ctx) {
  const { scan, bundles, today, pub, bySlug, answersByGuide, pillarsByGuide, esc, longDate, riskNote, render } = ctx;
  const problems = [];
  const st = staleness(scan.generated, today, (scan.markets || []).map((m) => m.as_of));
  const clean = (t) => !SCAN_BANNED.test(t);

  // Link HTML per guide slug: the guide (plain text until published), live answers and the complete guide for that family.
  const L = {};
  const addLinks = (slug) => {
    if (!slug || L[slug] != null) return;
    const name = neutralName(bySlug[slug]?.name || slug.replace(/-/g, ' '));
    const parts = [pub[slug] ? `Guide: <a href="/${slug}/">${esc(name)}</a>` : `Guide: <span class="soon" title="Coming soon">${esc(name)} (coming soon)</span>`];
    const ans = (answersByGuide[slug] || []).filter((a) => clean(a.data.title));
    if (ans.length) parts.push(`Questions: ${ans.map((a) => `<a href="/answers/${a.data.slug}/">${esc(a.data.title)}</a>`).join('; ')}`);
    const pil = (pillarsByGuide[slug] || []).filter((x) => clean(x.data.title));
    if (pil.length) parts.push(`Complete guide: ${pil.map((x) => `<a href="/guide/${x.data.slug}/">${esc(x.data.title)}</a>`).join('; ')}`);
    L[slug] = parts.join(' · ');
  };

  const conds = scan.conditions || [];
  for (const c of conds) if (!MEAN[c.id]) problems.push(`condition ${c.id}: no plain-English reading in MEAN`);
  const known = new Set(conds.map((c) => c.id));
  for (const c of conds) addLinks(c.guide);
  const recipes = (scan.recipes || []).filter((r) => r.enabled !== false);
  for (const r of recipes) for (const g of r.guides || []) addLinks(g);
  const markets = [...(scan.markets || [])].sort((a, b) => a.name.localeCompare(b.name));
  for (const m of markets) for (const p of m.patterns || []) addLinks(p.slug);

  const bmap = {};
  for (const b of bundles) {
    for (const id of b.conditions || []) if (!known.has(id)) problems.push(`bundle ${b.id}: unknown condition "${id}"`);
    bmap[b.id] = (b.conditions || []).filter((id) => known.has(id));
  }
  const D = {
    c: conds.map((c) => ({ i: c.id, l: neutralName(c.label), s: c.side, g: c.guide, f: c.family })),
    w: Object.fromEntries(conds.filter((c) => MEAN[c.id]).map((c) => [c.id, MEAN[c.id]])),
    fn: FAMILY,
    L,
    b: bmap,
    off: (scan.recipes || []).filter((r) => r.enabled === false).map((r) => neutralName(r.name)),
    r: recipes.map((r) => ({ i: r.id, s: r.source || 'the textbooks', g: r.guides || [], f: Object.fromEntries(Object.entries(r.forms || {}).map(([k, f]) => [k, {
      n: neutralName(f.checklist || f.name || r.name), t: neutralName(f.name || r.name),
      p: (f.parts || []).map((p) => [p.id, neutralName(p.label), p.any_of || []]), x: f.conflicts || [], h: histOf(f.history) }])) })),
    m: markets.map((m) => ({ s: m.symbol, n: m.name, a: m.as_of,
      c: Object.fromEntries(Object.entries(m.conditions || {}).map(([id, v]) => [id, [v.state, v.state === 'na' ? v.why || 'Not available.' : v.detail || '', v.state === 'yes' ? v.since || '' : '']])),
      p: [...(m.patterns || [])].sort((a, b) => String(b.first_seen || '').localeCompare(String(a.first_seen || ''))).map((p) => [neutralName(p.name), p.slug, p.direction, p.first_seen, p.lag_bars ?? 0, STATUS[p.status] || p.status, p.note || '', p.start || '', p.end || '']),
      r: Object.fromEntries(Object.entries(m.recipes || {}).map(([id, v]) => [id, { ...Object.fromEntries(['long', 'short'].filter((k) => v[k]).map((k) => [k,
        { met: v[k].met, judged: v[k].judged, of: v[k].of, parts: v[k].parts || {}, met_by: v[k].met_by || {}, against: v[k].against || [], match: v[k].match || '' }])), ...(v.mixed ? { mixed: true } : {}) }])) })),
  };

  // Server-rendered default: SPY (or the first market) with the first bundle ticked. JavaScript takes over from there.
  const mi = Math.max(0, markets.findIndex((m) => m.symbol === 'spy'));
  const defBundle = bundles[0];
  const disabled = new Set(conds.filter((c) => c.enabled === false).map((c) => c.id));
  const on = Object.fromEntries((bmap[defBundle?.id] || []).filter((id) => !disabled.has(id)).map((id) => [id, 1]));
  const asOf = markets.map((m) => m.as_of).filter(Boolean).sort();
  const latest = asOf.at(-1);

  const fams = [];
  for (const c of conds) if (!fams.includes(c.family)) fams.push(c.family);
  const boxes = fams.map((f) => {
    const list = conds.filter((c) => c.family === f);
    const n = list.filter((c) => on[c.id]).length;
    return `<details class="group scan-fam" data-fam="${esc(f)}"${n ? ' open' : ''}><summary>${esc(FAMILY[f] || f)} <small class="scan-n">${n} ticked</small></summary><fieldset><legend>${esc(FAMILY[f] || f)} conditions</legend>`
      + list.map((c) => `<div class="scan-box"><input type="checkbox" id="c-${esc(c.id)}" name="c" value="${esc(c.id)}"${on[c.id] ? ' checked' : ''}${c.enabled === false ? ' disabled' : ''}>`
        + ` <label for="c-${esc(c.id)}">${esc(neutralName(c.label))} <small>(${esc(c.side)}${c.enabled === false ? '; switched off while its detector is checked' : ''})</small></label></div>`).join('')
      + `</fieldset></details>`;
  }).join('');

  D.hl = scan.history?.page_line || '';
  const json = JSON.stringify(D).replace(/</g, '\\u003c');
  const body = `<h1>Scanner: textbook checklists for 10 US stocks and funds</h1>
<p class="lead">Pick a market and the conditions you want to check. The page shows the textbook checklists they belong to, how many boxes each one has ticked on the latest daily bar, what goes against it, and any candlestick patterns found recently.</p>
${st.pricesStale ? `<p class="scan-stale" role="status" data-stale="true"><strong>Prices end ${esc(longDate(st.priceDate))}, ${st.priceDays} days before this page was built.</strong> These results describe that day, not today.</p>` : ''}
${st.scanStale ? `<p class="scan-stale" role="status" data-stale="true"><strong>Data last updated ${esc(longDate(st.date))}.</strong> The nightly scan has not run since, so these results are out of date.</p>` : ''}
<p class="count">Prices: daily bars to the close of ${latest ? esc(longDate(latest)) : 'an unknown date'}. Scan run ${esc(longDate(st.date))}. <a href="#how">How the checklists work</a>.</p>
<div id="scan-form" class="scan">
<p class="scan-skip"><a href="#choose">Choose conditions one by one</a></p>
<p class="scan-pick"><label for="scan-market">Market</label> <select id="scan-market" name="m">${markets.map((m, i) => `<option value="${esc(m.symbol)}"${i === mi ? ' selected' : ''}>${esc(m.name)}</option>`).join('')}</select></p>
<div id="scan-bundles" class="scan-bundles" hidden><p>Tick a group of conditions at once. A highlighted group is on; press it again to untick it.</p>${bundles.map((b) => `<button type="button" aria-pressed="false" data-bundle="${esc(b.id)}">${esc(b.name)}</button>`).join(' ')} <button type="button" data-clear>Clear all ticks</button></div>
<noscript><p>JavaScript is off, so this shows ${esc(markets[mi]?.name || 'the first market')} with the ${esc(defBundle?.name || 'first')} group ticked. Turn JavaScript on to pick another market or other conditions.</p></noscript>
<section class="scan-results" aria-labelledby="results">
<h2 id="results">Results</h2>
<p class="scan-risk"><strong>Risk note:</strong> ${esc(riskNote)} A ticked checklist describes the chart as it was at that close; it does not say what price will do next. <a href="/risk-warning/">Read the full risk warning</a>.</p>
<p id="scan-status" class="scan-sr" aria-live="polite"></p>
<div id="scan-out">${render(D, mi, on)}</div>
</section>
<h2 id="choose">Choose conditions one by one</h2>
<p class="count">Each condition is a yes-or-no fact about the latest daily bar, tied to one guide. Up and down say which way the condition leans; context conditions lean neither way.</p>
${boxes}
</div>
<section class="scan-methods">
<h2 id="how">How the checklists work</h2>
<ul>
<li>Each checklist is a list of things one textbook looks for: Elder's triple screen, Murphy's trend and range rules, Nison's reversal candles at a level, Bollinger's squeeze and Donchian's channel break.</li>
<li>The count is parts ticked out of parts in the list. A part counts once however many of its conditions are true. Nothing is weighted or blended into one score.</li>
<li>Conditions that go against a checklist are listed beside it, always. They are never subtracted from the count.</li>
<li>Everything here describes past prices: completed daily bars only, to the close of ${latest ? esc(longDate(latest)) : 'the latest bar'}, scanned on ${esc(longDate(st.date))}. Detector quality scores are not used.</li>
<li>Read more about our data and detectors on the <a href="/methods/">methods page</a>.</li>
<li>How the history under each checklist is measured (first-seen dates, no overlap, random days): <a href="/methods/#scanner-history">the scanner history on the methods page</a>.</li>
</ul>
</section>`;
  return { body, json, stale: st, latest, problems };
}
