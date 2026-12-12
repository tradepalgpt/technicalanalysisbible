// Scanner page (goal #45). scanRender(D, market index, chosen ids) returns the results HTML.
// The build runs the same function in Node for the server-rendered default, so the page reads the same with JavaScript off.
// D is embedded in the page by scripts/scanner.mjs; D.L holds link HTML built by the site (unpublished pages are plain text there).
function scanRender(D, mi, on) {
  var m = D.m[mi], C = {}, o = [];
  var MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  D.c.forEach(function (c) { C[c.i] = c; });
  function e(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (x) { return '&#' + x.charCodeAt(0) + ';'; }); }
  function day(iso) { var p = String(iso || '').split('-'); return p.length === 3 ? +p[2] + ' ' + MO[p[1] - 1] + ' ' + e(p[0]) : 'date not available'; }
  function lk(slug) { return D.L[slug] ? '<span class="scan-links">' + D.L[slug] + '</span>' : ''; }
  function lab(id) { return C[id] ? C[id].l : id; }
  function bars(n) { return n + (n === 1 ? ' bar' : ' bars'); }
  function sg(x) { return (x > 0 ? '+' : '') + x.toFixed(2); }
  function hist(h) {
    if (!h) return '<p class="scan-hist">Past full matches: history not available.</p>';
    var t = 'Past full matches on these ' + h.k + ' markets: ' + h.n + '.';
    if (!h.hz.length) return '<p class="scan-hist">' + t + ' Too few to show figures.</p>';
    return '<div class="scan-hist"><p><b>Exploratory: what happened on our sample, not a tested result.</b> ' + t + '</p><ul>' + h.hz.map(function (z) {
      return '<li>After ' + z[0] + ' bars, the median move was ' + sg(z[1]) + ' ATR; random days on the same markets: ' + sg(z[3]) + ' ATR. Share of moves above zero: '
        + Math.round(z[2] * 100) + '%; random days: ' + Math.round(z[4] * 100) + '%.</li>';
    }).join('') + '</ul><p><small>' + e(D.hl) + ' <a href="/methods/#scanner-history">How this history is measured</a>.</small></p></div>';
  }
  function grp(k, t, n, body, op) { return n ? '<details class="group scan-grp" data-k="' + k + '"' + (op ? ' open' : '') + '><summary>' + t + ' <small>' + n + '</small></summary>' + body + '</details>' : ''; }
  var ST = { yes: ['st-yes', 'Yes'], no: ['st-no', 'No'], na: ['st-na', 'Not judged'] };
  if (!m) return '<p>Results are not available for this market.</p>';
  o.push('<p class="scan-for"><b>' + e(m.n) + '</b>: daily bars to the close of ' + day(m.a) + '.</p>');

  // 0. In short: the common reading of every true condition, by family, in plain words (Dean 12 Dec).
  var fam = [], by = {}, cnt = { yes: 0, up: 0, down: 0, context: 0 };
  D.c.forEach(function (c) {
    var v = m.c[c.i];
    if (!v || v[0] !== 'yes') return;
    cnt.yes++; cnt[c.s] = (cnt[c.s] || 0) + 1;
    if (!by[c.f]) { by[c.f] = []; fam.push(c.f); }
    if ((D.w || {})[c.i]) by[c.f].push(D.w[c.i]);
  });
  var tu = m.c.trend_up_ma, td = m.c.trend_down_ma;
  if (tu && td && tu[0] === 'no' && td[0] === 'no') { if (!by.trend) { by.trend = []; fam.unshift('trend'); } by.trend.unshift('The 50-day and 200-day averages do not line up either way, commonly read as no clear long-term trend.'); }
  o.push('<div class="scan-sum"><h3>In short</h3><p class="scan-sub">The usual textbook reading of each condition that is true for ' + e(m.n) + ', in plain words. These are common readings, not rules, and they say nothing certain about what happens next.</p>');
  o.push(fam.length ? '<ul>' + fam.map(function (f) { return '<li><b>' + e((D.fn || {})[f] || f) + ':</b> ' + e(by[f].join(' ')) + '</li>'; }).join('') + '</ul>' : '<p>None of the conditions we check is true on this bar.</p>');
  o.push('<p>Of the ' + D.c.length + ' conditions we check, ' + cnt.yes + ' ' + (cnt.yes === 1 ? 'is' : 'are') + ' true: ' + cnt.up + ' lean up, ' + cnt.down + ' lean down and ' + cnt.context + ' lean neither way.'
    + (cnt.up && cnt.down ? ' Signs pointing both ways are normal; the checklists below show how they fit together.' : '') + '</p></div>');

  // 1. The conditions the reader chose, one by one.
  var ids = D.c.filter(function (c) { return on[c.i]; }).map(function (c) { return c.i; });
  o.push('<h3>Your chosen conditions</h3>');
  if (!ids.length) o.push('<p>No conditions chosen. Tick some below, or pick a group above.</p>');
  else {
    var n = { yes: 0, na: 0, up: 0, down: 0, context: 0 }, li = { yes: [], no: [], na: [] };
    ids.forEach(function (id) {
      var v = m.c[id] || ['na', 'Not available for this market.'], s = v[0], st = ST[s] || ST.na;
      if (s === 'yes') { n.yes++; n[C[id].s] = (n[C[id].s] || 0) + 1; }
      if (s !== 'yes' && s !== 'no') n.na++;
      li[s === 'yes' || s === 'no' ? s : 'na'].push('<li class="' + st[0] + '"><span class="scan-st">' + st[1] + '</span> ' + e(lab(id)) + ' <small>(' + e(C[id].s) + ')</small>'
        + (v[1] ? '<br><small>' + e(v[1]) + (v[2] ? ' True since ' + day(v[2]) + '.' : '') + '</small>' : '') + lk(C[id].g) + '</li>');
    });
    o.push('<p>' + n.yes + ' of your ' + ids.length + ' chosen conditions ' + (n.yes === 1 ? 'is' : 'are') + ' true: '
      + n.up + ' up, ' + n.down + ' down, ' + n.context + ' context.' + (n.na ? ' ' + n.na + ' could not be judged.' : '') + '</p>');
    function ul(a) { return '<ul class="scan-list">' + a.join('') + '</ul>'; }
    o.push(grp('c-yes', 'True', li.yes.length, ul(li.yes), 1) + grp('c-no', 'Not true', li.no.length, ul(li.no)) + grp('c-na', 'Could not be judged', li.na.length, ul(li.na)));
  }

  // 2. Textbook checklists that use any chosen condition: parts ticked out of parts, and what goes against, never netted.
  o.push('<h3>Checklists that use your conditions</h3>');
  var shown = 0, keep = o, ck = [], zero = [];
  D.r.forEach(function (r) {
    ['long', 'short'].forEach(function (k) {
      var F = r.f[k];
      if (!F) return;
      var uses = F.x.some(function (id) { return on[id]; }) || F.p.some(function (p) { return p[2].some(function (id) { return on[id]; }); });
      if (!uses) return;
      shown++;
      var R = m.r[r.i] && m.r[r.i][k];
      o = R && R.met ? ck : zero;
      o.push('<div class="scan-check"><h4>' + e(F.n) + ' checklist: ' + (R ? e(R.met) + ' of ' + e(R.of) + ' ticked' : 'not available') + '</h4>');
      o.push('<p class="scan-sub">' + (R && R.match && !(R.met === 0 && R.match === 'partial') ? e(R.match.charAt(0).toUpperCase() + R.match.slice(1)) + '. ' : '') + e(F.t) + '. From ' + e(r.s) + '.'
        + (R && R.judged < R.of ? ' ' + (R.of - R.judged) + ' could not be judged.' : '')
        + (m.r[r.i] && m.r[r.i].mixed ? ' Mixed: the up and down forms both have 2 or more parts ticked.' : '') + '</p>' + r.g.map(lk).join(''));
      if (!R) { o.push('<p>This checklist is not available for this market.</p></div>'); return; }
      o.push('<ul class="scan-list">' + F.p.map(function (p) {
        var s = R.parts[p[0]] || 'na', st = ST[s] || ST.na, by = (R.met_by[p[0]] || []).map(lab);
        return '<li class="' + st[0] + '"><span class="scan-st">' + (s === 'yes' ? 'Ticked' : s === 'no' ? 'Not ticked' : 'Not judged') + '</span> ' + e(p[1])
          + (by.length ? ': ' + e(by.join('; ')) : '') + '</li>';
      }).join('') + '</ul>');
      var ag = R.against || [], judgedX = F.x.filter(function (id) { return m.c[id] && m.c[id][0] !== 'na'; }), nj = F.x.length - judgedX.length;
      o.push('<p class="scan-against"><b>Against (' + ag.length + ' of ' + judgedX.length + ' checks true' + (nj ? '; ' + nj + ' not judged' : '') + '):</b> '
        + (ag.length ? e(ag.map(lab).join('; ')) + '.' : 'none.') + '</p>' + hist(F.h) + '</div>');
    });
  });
  o = keep;
  o.push(ck.join('') + grp('r-zero', 'Checklists with nothing ticked', zero.filter(function (x) { return x.indexOf('<div class="scan-check">') === 0; }).length, zero.join('')));
  if (!shown) o.push('<p>None of the checklists uses the conditions you chose. Try one of the groups above.</p>');
  if (D.off.length) o.push('<p class="scan-sub">Switched off while their detectors are checked: ' + e(D.off.join('; ')) + '.</p>');

  // 3. Candlestick and chart patterns first seen in the last 10 bars, with the date first seen and the lag.
  o.push('<h3>Recent patterns</h3>');
  if (!m.p.length) o.push('<p>No patterns first seen in the last 10 bars.</p>');
  else o.push('<ul class="scan-list">' + m.p.map(function (p) {
    return '<li><b>' + e(p[0]) + '</b> <small>(' + (p[2] > 0 ? 'up' : p[2] < 0 ? 'down' : 'no side') + ', ' + e(p[5]) + ')</small><br><small>First seen '
      + day(p[3]) + ' (lag ' + bars(p[4]) + ' after it ended' + (p[7] && p[7] !== p[8] ? '; it formed from ' + day(p[7]) + ' to ' + day(p[8]) : '') + '). ' + e(p[6]) + '</small>' + lk(p[1]) + '</li>';
  }).join('') + '</ul>');
  return o.join('');
}
if (typeof document !== 'undefined') (function () {
  var data = document.getElementById('scan-data'), out = document.getElementById('scan-out'), form = document.getElementById('scan-form');
  if (!data || !out || !form) return;
  var D = JSON.parse(data.textContent), sel = document.getElementById('scan-market');
  var boxes = form.querySelectorAll('input[type=checkbox]');
  function chosen() { var on = {}; for (var i = 0; i < boxes.length; i++) if (boxes[i].checked) on[boxes[i].value] = 1; return on; }
  var status = document.getElementById('scan-status'), opening = false;
  var mem = {}, btn = document.querySelectorAll('#scan-bundles button[data-bundle]');
  function ids(b) { return (D.b[b.getAttribute('data-bundle')] || []).filter(function (id) { var x = document.getElementById('c-' + id); return x && !x.disabled; }); }
  out.addEventListener('toggle', function (ev) { var k = ev.target.getAttribute && ev.target.getAttribute('data-k'); if (k) mem[k] = ev.target.open; }, true);
  function show() {
    out.innerHTML = scanRender(D, sel.selectedIndex, chosen());
    var g = out.querySelectorAll('details[data-k]');
    for (var j = 0; j < g.length; j++) { var k = g[j].getAttribute('data-k'); if (k in mem) g[j].open = mem[k]; }
    for (j = 0; j < btn.length; j++) {
      var a = ids(btn[j]), all = a.length > 0 && a.every(function (id) { return document.getElementById('c-' + id).checked; });
      btn[j].setAttribute('aria-pressed', all ? 'true' : 'false');
    }
    var groups = form.querySelectorAll('details[data-fam]');
    for (var i = 0; i < groups.length; i++) {
      var n = groups[i].querySelectorAll('input:checked').length;
      groups[i].querySelector('.scan-n').textContent = n + ' ticked';
      if (n && opening) groups[i].open = true;
    }
    if (status) status.textContent = 'Results updated for ' + sel.options[sel.selectedIndex].text + '.';
  }
  form.addEventListener('change', show);
  var row = document.getElementById('scan-bundles');
  row.hidden = false;
  row.addEventListener('click', function (ev) {
    var b = ev.target.closest('button');
    if (!b) return;
    var clr = b.hasAttribute('data-clear'), set = clr ? [] : ids(b), to = b.getAttribute('aria-pressed') !== 'true';
    for (var i = 0; i < boxes.length; i++) {
      if (clr) boxes[i].checked = false;
      else if (set.indexOf(boxes[i].value) >= 0) boxes[i].checked = to;
    }
    opening = true; show(); opening = false;
  });
  show();
  if (status) status.textContent = '';
})();
