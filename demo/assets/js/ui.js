/* AccredTech OS demo — UI helpers: i18n, escaping, icons, status labels, charts, modals, agent run logs. */
window.AT = window.AT || {};
(function (AT) {
  'use strict';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- i18n ---------- */
  function lang() { return AT.state ? AT.state.lang : 'en'; }
  function ar() { return lang() === 'ar'; }
  /** Inline bilingual string. */
  function T(en, a) { return ar() ? a : en; }
  /** Pick a label from a { en, ar } object (or pass a plain string through). */
  function L(obj) { if (obj == null) return ''; if (typeof obj === 'string') return obj; return (ar() && obj.ar) ? obj.ar : (obj.en || obj.ar || ''); }
  /** Names of people, units and document types: English key, Arabic from the tenant dictionary. */
  function N(s) { if (s == null) return ''; if (typeof s !== 'string') return L(s); return ar() && AT.NAMES && AT.NAMES[s] ? AT.NAMES[s] : s; }
  /** "a, b and c" in either language. */
  function list(items) { const sep = T(', ', '، '); return items.join(sep); }

  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
    gauge: '<path d="M12 14l4-4"/><path d="M3.5 18a9 9 0 1 1 17 0"/>',
    layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="M2 13l10 5 10-5"/>',
    file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>',
    bot: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 4h6v3H9zM9 13l2 2 4-4"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    kanban: '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M9 4v16M15 4v16"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    package: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/>',
    play: '<path d="M7 5l11 7-11 7z"/>',
    moon: '<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .6 3.2 2.5 3.5 5.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="1.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
    route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>'
  };
  function icon(name, cls) { return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || '') + '</svg>'; }

  /* ---------- Status labels: a coloured dot plus text, never colour alone ---------- */
  function badge(text, tone) { return '<span class="st st-' + (tone || 'muted') + '"><i aria-hidden="true"></i>' + esc(text) + '</span>'; }
  function chip(text, cls) { return '<span class="tag ' + (cls || '') + '">' + esc(text) + '</span>'; }
  function levelBadge(pack, level) {
    const s = pack.levelScale.find(function (x) { return x.id === level; }) || { label: { en: 'Not applicable', ar: 'لا ينطبق' }, tone: 'muted' };
    return badge(L(s.label), s.tone);
  }
  function outcomeBadge(outcome, big) {
    if (big) return '<span class="outcome st-' + outcome.tone + '"><i aria-hidden="true"></i>' + esc(L(outcome.label)) + '</span>';
    return badge(L(outcome.label), outcome.tone);
  }

  function fmtDate(iso, opts) {
    const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
    return d.toLocaleDateString(ar() ? 'ar-EG-u-nu-latn' : 'en-GB', opts || { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 864e5); }
  function pct(v, d) { return v == null ? '—' : v.toFixed(d == null ? 0 : d) + '%'; }
  function plural(n, en1, enN, ar1, ar2, arN) {
    if (!ar()) return n + ' ' + (n === 1 ? en1 : enN);
    if (n === 1) return ar1;
    if (n === 2) return ar2;
    return n + ' ' + arN;
  }

  /* ---------- Meter: value bar with a threshold marker ---------- */
  function meter(value, opts) {
    opts = opts || {};
    const v = Math.max(0, Math.min(100, value || 0));
    return '<div class="meter" role="img" aria-label="' + esc((opts.label || '') + ' ' + v.toFixed(1) + '%') + '"><span class="meter-fill" style="width:' + v + '%;' + (opts.color ? 'background:' + opts.color : '') + '"></span>' +
      (opts.threshold != null ? '<span class="meter-th" style="inset-inline-start:' + opts.threshold + '%" title="' + esc(T('Threshold ', 'الحد ') + opts.threshold + '%') + '"></span>' : '') + '</div>';
  }

  function bars(rows, opts) {
    opts = opts || {};
    const th = opts.threshold;
    return '<div class="bars" role="list">' + rows.map(function (r) {
      const below = th != null && r.value != null && r.value < th;
      const tip = r.code + ' · ' + r.label + ': ' + (r.value == null ? T('not applicable', 'لا ينطبق') : r.value.toFixed(1) + '%') + (r.extra ? ' · ' + r.extra : '');
      return '<button class="bar-row' + (below ? ' below' : '') + '" role="listitem" data-tip="' + esc(tip) + '" ' + (r.action ? 'data-action="' + esc(r.action) + '"' : '') + '>' +
        '<span class="bar-code">' + esc(r.code) + '</span><span class="bar-label">' + esc(r.label) + '</span>' +
        '<span class="bar-track">' + (r.value == null ? '<span class="bar-na">' + T('N/A', 'لا ينطبق') + '</span>' : '<span class="bar-fill" style="width:' + r.value + '%;' + (opts.color ? 'background:' + opts.color : '') + '"></span>') +
        (th != null ? '<span class="bar-th" style="inset-inline-start:' + th + '%"></span>' : '') + '</span>' +
        '<span class="bar-val">' + (r.value == null ? '—' : r.value.toFixed(0) + '%') + '</span></button>';
    }).join('') + '</div>' + (th != null ? '<div class="bars-legend"><span class="bar-th-key"></span>' + esc(opts.thLabel || (T('Threshold ', 'الحد ') + th + '%')) + '</div>' : '');
  }

  function forecastChart(fc, opts) {
    const W = 640, H = 220, padL = 34, padR = 14, padT = 14, padB = 26;
    const hist = fc.history, proj = fc.proj;
    const total = hist.length - 1 + proj.length;
    const lo = Math.max(0, Math.floor((Math.min.apply(null, hist.concat(proj.map(function (p) { return p.lo; }))) - 5) / 10) * 10);
    const x = function (i) { return padL + (i / total) * (W - padL - padR); };
    const y = function (v) { return padT + (1 - (v - lo) / (100 - lo)) * (H - padT - padB); };
    let grid = '';
    for (let g = lo; g <= 100; g += 10) grid += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y(g) + '" y2="' + y(g) + '" class="grid"/><text x="' + (padL - 6) + '" y="' + (y(g) + 3) + '" class="axis" text-anchor="end">' + g + '</text>';
    const hp = hist.map(function (v, i) { return x(i) + ',' + y(v); }).join(' ');
    const n0 = hist.length - 1;
    const pp = [x(n0) + ',' + y(hist[n0])].concat(proj.map(function (p, i) { return x(n0 + i + 1) + ',' + y(p.v); })).join(' ');
    const band = [x(n0) + ',' + y(hist[n0])].concat(proj.map(function (p, i) { return x(n0 + i + 1) + ',' + y(p.hi); })).concat(proj.slice().reverse().map(function (p, i) { return x(n0 + proj.length - i) + ',' + y(p.lo); })).join(' ');
    const th = opts.threshold;
    const thLine = th != null ? '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y(th) + '" y2="' + y(th) + '" class="th-line"/>' : '';
    const vx = x(total);
    const today = T('Today', 'اليوم');
    const pts = hist.map(function (v, i) { return { i: i, v: v, kind: 'snapshot', label: i === n0 ? today : T((n0 - i) + ' wk ago', 'قبل ' + (n0 - i) + ' أسابيع') }; })
      .concat(proj.map(function (p, i) { return { i: n0 + i + 1, v: p.v, lo: p.lo, hi: p.hi, kind: 'forecast', label: T('In ' + p.w + ' wk', 'بعد ' + p.w + ' أسابيع') }; }));
    const id = 'fc' + Math.random().toString(36).slice(2, 7);
    return '<div class="chart-wrap" dir="ltr" id="' + id + '" data-points="' + esc(JSON.stringify(pts.map(function (p) { return [p.i, +p.v.toFixed(1), p.kind, p.label, p.lo != null ? +p.lo.toFixed(1) : null, p.hi != null ? +p.hi.toFixed(1) : null]; }))) + '" data-geom="' + [padL, padR, W, total, lo, padT, padB, H].join(',') + '" data-lf="' + esc(T('Forecast', 'التوقع')) + '" data-lr="' + esc(T('Readiness', 'الجاهزية')) + '">' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" class="chart" role="img" aria-label="' + esc(T('Readiness history and forecast', 'سجل الجاهزية والتوقع')) + '">' + grid +
      '<polygon points="' + band + '" class="band"/>' + thLine +
      '<polyline points="' + hp + '" class="line"/><polyline points="' + pp + '" class="line dashed"/>' +
      '<line x1="' + vx + '" x2="' + vx + '" y1="' + padT + '" y2="' + (H - padB) + '" class="visit-line"/><text x="' + (vx - 4) + '" y="' + (H - 8) + '" class="axis" text-anchor="end">' + esc(opts.visitLabel) + '</text>' +
      '<text x="' + x(0) + '" y="' + (H - 8) + '" class="axis">' + esc(opts.startLabel) + '</text><text x="' + x(n0) + '" y="' + (H - 8) + '" class="axis" text-anchor="middle">' + today + '</text>' +
      '<circle cx="' + x(n0) + '" cy="' + y(hist[n0]) + '" r="3.5" class="dot"/>' +
      '<g class="hover"><line class="hover-line" y1="' + padT + '" y2="' + (H - padB) + '"/><circle class="hover-dot" r="3.5"/></g></svg><div class="tip" hidden></div></div>' +
      '<div class="legend"><span><i class="lg-line"></i>' + T('Weekly snapshot', 'لقطة أسبوعية') + '</span><span><i class="lg-dash"></i>' + T('Forecast', 'التوقع') + '</span><span><i class="lg-band"></i>' + T('Confidence band', 'نطاق الثقة') + '</span>' + (th != null ? '<span><i class="lg-th"></i>' + esc(opts.thLabel) + '</span>' : '') + '</div>';
  }

  function wireChart(root) {
    root.querySelectorAll('.chart-wrap').forEach(function (w) {
      const pts = JSON.parse(w.dataset.points), g = w.dataset.geom.split(',').map(Number);
      const padL = g[0], padR = g[1], W = g[2], total = g[3], lo = g[4], padT = g[5], padB = g[6], H = g[7];
      const svg = w.querySelector('svg'), tip = w.querySelector('.tip'), hl = w.querySelector('.hover-line'), hd = w.querySelector('.hover-dot');
      const hover = w.querySelector('.hover');
      function move(ev) {
        const r = svg.getBoundingClientRect();
        const sx = (ev.clientX - r.left) / r.width * W;
        let i = Math.round((sx - padL) / (W - padL - padR) * total);
        i = Math.max(0, Math.min(total, i));
        const p = pts.find(function (q) { return q[0] === i; }); if (!p) return;
        const px = padL + (i / total) * (W - padL - padR), py = padT + (1 - (p[1] - lo) / (100 - lo)) * (H - padT - padB);
        hover.style.display = 'block'; hl.setAttribute('x1', px); hl.setAttribute('x2', px); hd.setAttribute('cx', px); hd.setAttribute('cy', py);
        tip.hidden = false;
        tip.innerHTML = '<b>' + esc(p[3]) + '</b><br>' + (p[2] === 'forecast' ? esc(w.dataset.lf) + ' ' + p[1] + '% <span class="muted">(' + p[4] + '–' + p[5] + ')</span>' : esc(w.dataset.lr) + ' ' + p[1] + '%');
        const left = (px / W) * r.width;
        tip.style.left = Math.min(r.width - 150, Math.max(0, left - 70)) + 'px';
        tip.style.top = Math.max(0, (py / H) * r.height - 58) + 'px';
      }
      svg.addEventListener('mousemove', move);
      svg.addEventListener('mouseleave', function () { tip.hidden = true; hover.style.display = 'none'; });
    });
  }

  function spark(values, target) {
    const W = 120, H = 30, mn = Math.min.apply(null, values.concat([target])), mx = Math.max.apply(null, values.concat([target]));
    const x = function (i) { return 3 + i * (W - 6) / (values.length - 1); };
    const y = function (v) { return 3 + (1 - (v - mn) / ((mx - mn) || 1)) * (H - 6); };
    return '<svg class="spark" dir="ltr" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T('Trend ', 'الاتجاه ') + values.join(', ') + T(', target ', '، المستهدف ') + target) + '"><line x1="0" x2="' + W + '" y1="' + y(target) + '" y2="' + y(target) + '" class="th-line"/><polyline points="' + values.map(function (v, i) { return x(i) + ',' + y(v); }).join(' ') + '" class="line"/><circle cx="' + x(values.length - 1) + '" cy="' + y(values[values.length - 1]) + '" r="2.5" class="dot"/></svg>';
  }

  /* ---------- Modal, toast, tooltip ---------- */
  function modal(html, opts) {
    closeModal();
    const m = document.createElement('div');
    m.className = 'modal-backdrop';
    m.innerHTML = '<div class="modal ' + ((opts && opts.wide) ? 'wide' : '') + '" role="dialog" aria-modal="true"><button class="icon-btn modal-x" data-close aria-label="' + esc(T('Close', 'إغلاق')) + '">' + icon('x') + '</button>' + html + '</div>';
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-close]')) closeModal(); });
    document.body.appendChild(m);
    const f = m.querySelector('button:not(.modal-x), input, select'); if (f) f.focus();
    return m;
  }
  function closeModal() { document.querySelectorAll('.modal-backdrop').forEach(function (m) { m.remove(); }); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  function toast(text, tone) {
    const t = document.createElement('div');
    t.className = 'toast t-' + (tone || 'info');
    t.setAttribute('role', 'status');
    t.innerHTML = icon(tone === 'good' ? 'check' : 'info') + '<span>' + esc(text) + '</span>';
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('out'); }, 3200);
    setTimeout(function () { t.remove(); }, 3600);
  }

  let tipEl;
  document.addEventListener('mouseover', function (e) {
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (!el) { if (tipEl) tipEl.hidden = true; return; }
    if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'floating-tip'; document.body.appendChild(tipEl); }
    tipEl.textContent = el.dataset.tip; tipEl.hidden = false;
    const r = el.getBoundingClientRect();
    tipEl.style.left = Math.min(window.innerWidth - 300, Math.max(8, r.left + 12)) + 'px';
    tipEl.style.top = (r.top + window.scrollY - 32) + 'px';
  });

  /* ---------- Agent run log ---------- */
  // step: { k: 'plan'|'tool'|'ok'|'warn'|'block'|'gate'|'out', text, ms }
  const KIND = {
    plan: ['Plan', 'خطة'], tool: ['Tool call', 'استدعاء أداة'], ok: ['Result', 'نتيجة'], warn: ['Flag', 'تنبيه'],
    block: ['Blocked', 'محظور'], gate: ['Human gate', 'موافقة بشرية'], out: ['Output', 'المخرج']
  };
  function stream(el, steps, done) {
    el.innerHTML = '';
    el.classList.add('run-log');
    let i = 0;
    const fast = AT.state && AT.state.fast;
    function next() {
      if (i >= steps.length) { if (done) done(); return; }
      const s = steps[i++];
      const row = document.createElement('div');
      row.className = 'run-step k-' + s.k;
      row.innerHTML = '<span class="rs-kind">' + esc(T(KIND[s.k][0], KIND[s.k][1])) + '</span><div class="rs-text">' + s.text + '</div>';
      el.appendChild(row);
      el.scrollTop = el.scrollHeight;
      setTimeout(next, fast ? 0 : (s.ms || 380));
    }
    next();
  }

  /* ---------- App chrome dictionary ---------- */
  const DICT = {
    overview: ['Portfolio overview', 'نظرة عامة على المحفظة'], readiness: ['Readiness', 'الجاهزية'], explorer: ['Standards', 'المعايير'],
    evidence: ['Evidence library', 'مكتبة الأدلة'], actions: ['Actions', 'الإجراءات'], selfstudy: ['Self-study & submission', 'الدراسة الذاتية والتقديم'],
    agents: ['Agent console', 'لوحة الوكلاء'], survey: ['Mock survey', 'التقييم التجريبي'], cycle: ['Cycle & obligations', 'الدورة والالتزامات'],
    room: ['Evidence room & audit', 'غرفة الأدلة وسجل التدقيق'], studio: ['Pack Studio', 'استوديو الحزم'], owner: ['Evidence-owner app', 'تطبيق مالك الدليل'],
    g_command: ['Command', 'المتابعة'], g_prepare: ['Prepare', 'الإعداد'], g_ai: ['Agents', 'الوكلاء'], g_govern: ['Govern', 'الحوكمة'], g_mobile: ['Mobile', 'الجوال'],
    framework: ['Framework', 'الإطار'], tour: ['Guided tour', 'جولة إرشادية'], persona: ['Viewing as', 'العرض بصفة'],
    predicted: ['Predicted outcome', 'النتيجة المتوقعة'], binding: ['Binding constraints', 'القيود الحاكمة'], overall: ['Overall readiness', 'الجاهزية الإجمالية'],
    demo: ['Concept demo', 'عرض توضيحي']
  };
  function t(k) { const d = DICT[k]; return d ? (ar() ? d[1] : d[0]) : k; }

  AT.T = T;
  AT.ui = { esc: esc, icon: icon, badge: badge, chip: chip, L: L, T: T, N: N, list: list, t: t, ar: ar, plural: plural, levelBadge: levelBadge, outcomeBadge: outcomeBadge, fmtDate: fmtDate, daysBetween: daysBetween, pct: pct,
    meter: meter, bars: bars, forecastChart: forecastChart, wireChart: wireChart, spark: spark, modal: modal, closeModal: closeModal, toast: toast, stream: stream };
})(window.AT);
