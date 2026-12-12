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
  var ST = { yes: ['st-yes', 'Yes'], no: ['st-no', 'No'], na: ['st-na', 'Not judged'] };
  if (!m) return '<p>Results are not available for this market.</p>';
  o.push('<p class="scan-for"><b>' + e(m.n) + '</b>: daily bars to the close of ' + day(m.a) + '.</p>');

  // 1. The conditions the reader chose, one by one.
  var ids = D.c.filter(function (c) { return on[c.i]; }).map(function (c) { return c.i; });
  o.push('<h3>Your chosen conditions</h3>');
  if (!ids.length) o.push('<p>No conditions chosen. Tick some below, or pick a group above.</p>');
  else {
    var n = { yes: 0, na: 0, up: 0, down: 0, context: 0 }, li = [];
    ids.forEach(function (id) {
      var v = m.c[id] || ['na', 'Not available for this market.'], s = v[0], st = ST[s] || ST.na;
      if (s === 'yes') { n.yes++; n[C[id].s] = (n[C[id].s] || 0) + 1; }
      if (s !== 'yes' && s !== 'no') n.na++;
      li.push('<li class="' + st[0] + '"><span class="scan-st">' + st[1] + '</span> ' + e(lab(id)) + ' <small>(' + e(C[id].s) + ')</small>'
        + (v[1] ? '<br><small>' + e(v[1]) + (v[2] ? ' True since ' + day(v[2]) + '.' : '') + '</small>' : '') + lk(C[id].g) + '</li>');
    });
    o.push('<p>' + n.yes + ' of your ' + ids.length + ' chosen conditions ' + (n.yes === 1 ? 'is' : 'are') + ' true: '
      + n.up + ' up, ' + n.down + ' down, ' + n.context + ' context.' + (n.na ? ' ' + n.na + ' could not be judged.' : '') + '</p>');
    o.push('<ul class="scan-list">' + li.join('') + '</ul>');
  }

  // 2. Textbook checklists that use any chosen condition: parts ticked out of parts, and what goes against, never netted.
  o.push('<h3>Checklists that use your conditions</h3>');
  var shown = 0;
  D.r.forEach(function (r) {
    ['long', 'short'].forEach(function (k) {
      var F = r.f[k];
      if (!F) return;
      var uses = F.x.some(function (id) { return on[id]; }) || F.p.some(function (p) { return p[2].some(function (id) { return on[id]; }); });
      if (!uses) return;
      shown++;
      var R = m.r[r.i] && m.r[r.i][k];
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
  function show() {
    out.innerHTML = scanRender(D, sel.selectedIndex, chosen());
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
    var ids = b.hasAttribute('data-clear') ? [] : (D.b[b.getAttribute('data-bundle')] || []);
    for (var i = 0; i < boxes.length; i++) {
      if (b.hasAttribute('data-clear')) boxes[i].checked = false;
      else if (ids.indexOf(boxes[i].value) >= 0 && !boxes[i].disabled) boxes[i].checked = true;
    }
    opening = true; show(); opening = false;
  });
  show();
  if (status) status.textContent = '';
})();
