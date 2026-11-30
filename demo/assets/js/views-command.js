/* AccredTech OS demo — Overview (P5 executive), Readiness and Standards explorer. */
window.AT = window.AT || {};
(function (AT) {
  'use strict';
  const U = AT.ui, esc = U.esc, icon = U.icon, L = U.L, T = U.T, N = U.N;
  AT.views = AT.views || {};
  const KEYS = ['gahar', 'naqaae', 'egea'];

  function pageHead(title, sub, right) {
    return '<div class="page-head"><div><h1>' + esc(title) + '</h1>' + (sub ? '<p class="sub">' + sub + '</p>' : '') + '</div>' + (right ? '<div class="head-right">' + right + '</div>' : '') + '</div>';
  }
  AT.pageHead = pageHead;

  function packChip(k) { const p = AT.packs[k]; return '<span class="pchip" style="--acc:' + p.accent + '"><i></i>' + esc(L(p.short)) + '</span>'; }
  AT.packChip = packChip;

  function scopeSelect(pack) {
    if (pack.scopes.length < 2) return '<span class="scope-one">' + esc(L(pack.scopes[0].name)) + '</span>';
    return '<label class="select-wrap"><span class="sr">' + T('Scope', 'النطاق') + '</span><select data-scope>' + pack.scopes.map(function (s, i) {
      return '<option value="' + i + '"' + (AT.state.scope[pack.key] === i ? ' selected' : '') + '>' + esc(L(s.name)) + '</option>';
    }).join('') + '</select></label>';
  }
  function bindScope(el) {
    const s = el.querySelector('[data-scope]');
    if (s) s.addEventListener('change', function () { AT.state.scope[AT.state.pack] = +s.value; AT.state.whatIf[AT.state.pack] = {}; AT.refresh(); });
  }
  AT.scopeSelect = scopeSelect; AT.bindScope = bindScope;
  function sevLabel(s) { return s === 'crit' ? T('Critical', 'حرج') : s === 'serious' ? T('High', 'مرتفع') : T('Watch', 'للمتابعة'); }
  AT.sevLabel = sevLabel;
  function lvLabel(pack, id) { const s = pack.levelScale.find(function (x) { return x.id === id; }); return s ? L(s.label) : T('Not applicable', 'لا ينطبق'); }
  AT.lvLabel = lvLabel;

  /* ======================= OVERVIEW ======================= */
  AT.views.overview = function (el) {
    const st = AT.state;
    const res = {}; KEYS.forEach(function (k) { res[k] = AT.evalPack(k); });
    const ev = st.evidence;
    const maps = ev.reduce(function (s, e) { return s + e.maps.length; }, 0);
    const multi = ev.filter(function (e) { return uniq(e.maps.map(function (m) { return m.pack; })).length > 1; });
    const stale = ev.filter(function (e) { return e.state === 'expired' || (e.state === 'expiring'); }).length;
    const open = st.actions.filter(function (a) { return a.status !== 'done'; });
    const overdue = open.filter(function (a) { return a.due < AT.TODAY; }).length;
    const acc = AT.agents.filter(function (a) { return a.stats.accept != null; });
    const accept = acc.reduce(function (s, a) { return s + a.stats.accept * a.stats.runs; }, 0) / acc.reduce(function (s, a) { return s + a.stats.runs; }, 0);

    let html = pageHead(U.t('overview'), esc(L(AT.tenant.name)) + ' · ' + T('3 frameworks on one compliance graph', '3 أطر على قاعدة امتثال واحدة') + ' · ' + U.fmtDate(AT.TODAY, { day: 'numeric', month: 'long', year: 'numeric' }));

    html += '<div class="kpi-strip">' +
      kpi(T('Evidence reuse ratio', 'معدل إعادة استخدام الأدلة'), (maps / ev.length).toFixed(2) + '×', T(maps + ' mappings across ' + ev.length + ' artefacts · target 2.5', maps + ' رابطاً عبر ' + ev.length + ' دليلاً · المستهدف 2.5')) +
      kpi(T('Stale or expiring evidence', 'أدلة منتهية أو قاربت على الانتهاء'), Math.round(stale / ev.length * 100) + '%', T(stale + ' artefacts need renewal before survey dates', stale + ' أدلة تحتاج تجديداً قبل مواعيد الزيارات'), stale / ev.length > 0.03 ? 'warn' : null) +
      kpi(T('Agent suggestions accepted', 'نسبة قبول اقتراحات الوكلاء'), Math.round(accept * 100) + '%', T('as proposed or with minor edits · target 70%', 'كما اقتُرحت أو بتعديلات طفيفة · المستهدف 70%')) +
      kpi(T('Open actions', 'الإجراءات المفتوحة'), open.length, T(overdue + ' overdue · ' + open.filter(function (a) { return a.sev === 'crit'; }).length + ' on a binding constraint', overdue + ' متأخرة · ' + open.filter(function (a) { return a.sev === 'crit'; }).length + ' على قيد حاكم'), overdue ? 'warn' : null) +
      '</div>';

    html += '<div class="fw-cards">' + KEYS.map(function (k) {
      const p = AT.packs[k], r = res[k], fc = AT.engine.forecast(p.history, r.overall, p.cycle.start, p.cycle.visit, AT.TODAY);
      const days = U.daysBetween(AT.TODAY, p.cycle.visit);
      const b = r.binding[0];
      return '<article class="card fw-card" style="--acc:' + p.accent + '"><div class="fw-card-head">' + packChip(k) + '<span class="muted small">' + esc(L(p.sector)) + '</span></div>' +
        '<h3>' + esc(L(p.title)) + '</h3><p class="muted small">' + esc(L(r.scope.name)) + '</p>' +
        '<div class="metric"><div class="metric-row"><span class="metric-val">' + r.overall.toFixed(1) + '%</span><span class="muted small">' + T('target ', 'المستهدف ') + p.overallThreshold + '%</span></div>' + U.meter(r.overall, { threshold: p.overallThreshold, color: p.accent, label: L(p.short) }) + '</div>' +
        '<dl class="fw-meta"><div><dt>' + esc(U.t('predicted')) + (k === 'naqaae' ? ' ' + T('(advisory)', '(استرشادية)') : '') + '</dt><dd>' + U.outcomeBadge(r.decision.outcome) + '</dd></div>' +
        '<div><dt>' + esc(L(p.cycle.visitLabel)) + '</dt><dd>' + U.fmtDate(p.cycle.visit) + ' · ' + T(days + ' days', days + ' يوماً') + '</dd></div>' +
        '<div><dt>' + T('Forecast at that date', 'التوقع في ذلك الموعد') + '</dt><dd>' + fc.atVisit.v.toFixed(0) + '% <span class="muted">(' + fc.atVisit.lo.toFixed(0) + '–' + fc.atVisit.hi.toFixed(0) + ')</span></dd></div></dl>' +
        '<div class="fw-bind">' + (b ? '<span class="muted small">' + T('Top constraint', 'القيد الأهم') + '</span><p>' + U.badge(sevLabel(b.severity), b.severity) + ' ' + esc(L(b.text)) + '</p>' : '<p>' + U.badge(T('No binding constraints', 'لا توجد قيود حاكمة'), 'good') + '</p>') + '</div>' +
        '<button class="btn ghost sm" data-go="readiness" data-gopack="' + k + '">' + T('Open readiness', 'فتح الجاهزية') + icon('chev', 'flip') + '</button></article>';
    }).join('') + '</div>';

    const risks = [];
    KEYS.forEach(function (k) { res[k].binding.forEach(function (b) { risks.push({ k: k, b: b }); }); });
    const order = { crit: 0, serious: 1, warn: 2 };
    risks.sort(function (a, b) { return order[a.b.severity] - order[b.b.severity]; });

    html += '<div class="grid-2"><section class="card"><div class="card-head"><h2>' + T('Top risks across frameworks', 'أهم المخاطر عبر الأطر') + '</h2><span class="muted small">' + T('From each Pack’s decision trace', 'من تتبع القرار في كل حزمة') + '</span></div><table class="tbl clickable"><thead><tr><th>' + T('Severity', 'الخطورة') + '</th><th>' + T('Framework', 'الإطار') + '</th><th>' + T('Constraint', 'القيد') + '</th></tr></thead><tbody>' +
      risks.slice(0, 7).map(function (r) {
        return '<tr ' + (r.b.code ? 'data-go="explorer?code=' + encodeURIComponent(r.b.code) + '" data-gopack="' + r.k + '"' : 'data-go="readiness" data-gopack="' + r.k + '"') + ' tabindex="0"><td>' + U.badge(sevLabel(r.b.severity), r.b.severity) + '</td><td>' + packChip(r.k) + '</td><td>' + esc(L(r.b.text)) + '</td></tr>';
      }).join('') + '</tbody></table></section>';

    html += '<section class="card"><div class="card-head"><h2>' + T('Evidence once, credit many', 'دليل واحد لأكثر من إطار') + '</h2><span class="muted small">' + T(multi.length + ' artefacts serve more than one framework', multi.length + ' دليلاً يخدم أكثر من إطار') + '</span></div><table class="tbl clickable"><thead><tr><th>' + T('ID', 'الرقم') + '</th><th>' + T('Artefact', 'الدليل') + '</th><th>' + T('Credits', 'يُحتسب في') + '</th></tr></thead><tbody>' +
      multi.sort(function (a, b) { return b.maps.length - a.maps.length; }).slice(0, 6).map(function (e) {
        return '<tr data-go="evidence?id=' + e.id + '" tabindex="0"><td><code>' + e.id + '</code></td><td>' + esc(L(e.title)) + '</td><td><div class="packs">' + uniq(e.maps.map(function (m) { return m.pack; })).map(packChip).join('') + '</div></td></tr>';
      }).join('') + '</tbody></table></section></div>';

    html += '<section class="card"><div class="card-head"><h2>' + T('Coverage by common control', 'التغطية حسب الضوابط المشتركة') + '</h2><span class="muted small">' + T('A weak control hurts every framework it serves', 'ضعف أي ضابط يؤثر في كل إطار يخدمه') + '</span></div><div class="table-wrap"><table class="tbl matrix"><thead><tr><th>' + T('Control', 'الضابط') + '</th>' + KEYS.map(function (k) { return '<th>' + packChip(k) + '</th>'; }).join('') + '<th>' + T('Frameworks at risk', 'الأطر المعرضة للخطر') + '</th></tr></thead><tbody>' +
      AT.controls.map(function (c) {
        let weak = 0;
        const cells = KEYS.map(function (k) {
          const code = c.maps[k][0];
          const r = AT.engine.evaluate(AT.packs[k], findScope(k, code), AT.state.live[k]);
          const n = r.nodes[code];
          if (!n) return '<td class="muted">—</td>';
          if (n.level !== 'met') weak++;
          return '<td><button class="cell-btn" data-go="explorer?code=' + encodeURIComponent(code) + '" data-gopack="' + k + '"><code>' + code + '</code>' + U.levelBadge(AT.packs[k], n.level) + '</button></td>';
        }).join('');
        return '<tr><th scope="row">' + esc(L(c.name)) + '<br><code class="muted">' + c.id + '</code></th>' + cells + '<td>' + (weak >= 2 ? U.badge(T(weak + ' of 3', weak + ' من 3'), 'serious') : weak ? U.badge(T('1 of 3', '1 من 3'), 'warn') : U.badge(T('None', 'لا يوجد'), 'good')) + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';

    el.innerHTML = '<div class="page">' + html + '</div>';
    el.querySelectorAll('tr[data-go]').forEach(function (tr) { tr.addEventListener('keydown', function (e) { if (e.key === 'Enter') tr.click(); }); });
  };
  function findScope(k, code) { const f = AT.engine.findNode(AT.packs[k], code); return f ? f.scopeIdx : 0; }
  AT.findScope = findScope;
  function kpi(label, value, sub, tone) {
    return '<div class="kpi card"><div class="kpi-label">' + esc(label) + '</div><div class="kpi-val' + (tone ? ' t-' + tone : '') + '">' + esc(value) + '</div><div class="muted small">' + esc(sub) + '</div></div>';
  }
  AT.kpi = kpi;
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  AT.uniq = uniq;

  /* ======================= READINESS ======================= */
  AT.views.readiness = function (el) {
    const st = AT.state, pack = AT.pack(), key = pack.key;
    const r = AT.evalPack();
    const wi = st.whatIf[key];
    const hasWI = Object.keys(wi).length > 0;
    const rw = hasWI ? AT.evalPack(key, wi) : null;
    const fc = AT.engine.forecast(pack.history, r.overall, pack.cycle.start, pack.cycle.visit, AT.TODAY);
    const days = U.daysBetween(AT.TODAY, pack.cycle.visit);
    const lv = pack.levels, leafLv = lv[lv.length - 1];

    let html = pageHead(U.t('readiness') + ' · ' + L(pack.title), esc(L(pack.regulator)) + ' · <code>' + esc(pack.id + '@' + pack.version) + '</code>' + (pack.extends ? ' · ' + T('extends', 'مشتقة من') + ' <code>' + esc(pack.extends) + '</code>' : ''), scopeSelect(pack));

    html += '<div class="kpis">' +
      '<div class="card kpi"><div class="kpi-label">' + esc(U.t('overall')) + (key === 'naqaae' ? ' ' + T('(internal overlay)', '(مؤشر داخلي)') : '') + '</div><div class="kpi-val">' + r.overall.toFixed(1) + '%</div>' + U.meter(r.overall, { threshold: pack.overallThreshold, color: pack.accent }) + '<div class="muted small">' + (key === 'egea' ? T('Weighted 60 / 20 / 20', 'مرجّح 60 / 20 / 20') : esc(T('Mean of ' + lv[0].plural.en.toLowerCase(), 'متوسط ' + lv[0].plural.ar))) + ' · ' + T('target ', 'المستهدف ') + pack.overallThreshold + '%</div></div>' +
      '<div class="card kpi"><div class="kpi-label">' + esc(U.t('predicted')) + (key === 'naqaae' ? ' ' + T('(advisory)', '(استرشادية)') : '') + '</div>' + U.outcomeBadge(r.decision.outcome, true) + '<div class="muted small">' + T('Rule', 'القاعدة') + ' <code>' + esc(r.decision.rule.id) + '</code>' + (r.decision.rule.hardStop ? ' · ' + T('hard stop', 'رفض قاطع') : '') + '</div></div>' +
      '<div class="card kpi"><div class="kpi-label">' + esc(L(pack.cycle.visitLabel)) + '</div><div class="kpi-val">' + days + ' <small>' + T('days', 'يوماً') + '</small></div><div class="muted small">' + U.fmtDate(pack.cycle.visit) + '</div></div>' +
      '<div class="card kpi"><div class="kpi-label">' + T('Forecast at that date', 'التوقع في ذلك الموعد') + '</div><div class="kpi-val">' + fc.atVisit.v.toFixed(0) + '%</div><div class="muted small">' + T('Range ', 'النطاق ') + fc.atVisit.lo.toFixed(0) + '–' + fc.atVisit.hi.toFixed(0) + '% · ' + (fc.slope >= 0 ? '+' : '') + fc.slope.toFixed(1) + T(' points a week', ' نقطة أسبوعياً') + '</div></div>' +
      '<div class="card kpi"><div class="kpi-label">' + esc(L(leafLv.short || leafLv.plural)) + '</div>' + stack(r.stats) + '<div class="muted small">' + r.stats.met + ' ' + lvName(pack, 'met') + ' · ' + r.stats.partial + ' ' + lvName(pack, 'partial') + ' · ' + r.stats.not_met + ' ' + lvName(pack, 'not_met') + (r.stats.na ? ' · ' + r.stats.na + ' ' + T('N/A', 'لا ينطبق') : '') + '</div></div>' +
      '</div>';

    html += '<div class="grid-2 wide-left"><section class="card decision-card"><div class="card-head"><h2>' + T('Why this outcome', 'سبب هذه النتيجة') + '</h2><span class="muted small">' + T('Rules evaluated top to bottom; the first match wins', 'تُقيَّم القواعد من الأعلى إلى الأسفل، وتُطبَّق أول قاعدة متحققة') + '</span></div><ol class="trace">' +
      r.decision.trace.map(function (t, i) {
        const o = pack.outcomes[t.rule.outcome];
        const stTxt = t.state === 'fired' ? T('Applied', 'طُبِّقت') : t.state === 'no' ? T('Not satisfied', 'لم تتحقق') : T('Not evaluated', 'لم تُقيَّم');
        return '<li class="tr-' + t.state + '"><div class="tr-head"><span class="tr-n">' + (i + 1) + '</span><code>' + esc(t.rule.id) + '</code>' + (t.rule.hardStop ? U.chip(T('hard stop', 'رفض قاطع'), 'crit') : '') + '<span class="tr-out">' + U.outcomeBadge(o) + '</span><span class="tr-state">' + stTxt + '</span></div>' +
          '<pre class="expr">when: ' + esc(t.rule.expr) + '</pre>' + (t.values ? '<div class="tr-vals">' + esc(L(t.values)) + '</div>' : '') + '</li>';
      }).join('') + '</ol>' +
      (r.decision.rule.post ? '<p class="note">' + icon('calendar') + '<span><b>' + T('After this decision:', 'بعد هذا القرار:') + '</b> ' + esc(L(r.decision.rule.post)) + '</span></p>' : '') +
      (pack.reviewFlag ? '<p class="note warn">' + icon('flag') + '<span><b>' + T('Pack review flag:', 'ملاحظة مراجعة الحزمة:') + '</b> ' + esc(L(pack.reviewFlag)) + '</span></p>' : '') +
      (key === 'egea' ? '<p class="note">' + icon('info') + '<span>' + T('Pillar weights 60/20/20 are confirmed in the official guide. Criterion weights are unconfirmed, so the Pack splits weight equally inside each pillar; the 5-level maturity scale is illustrative. Benchmark: ', 'أوزان المحاور 60/20/20 مؤكدة في الدليل الرسمي. أوزان المعايير غير مؤكدة، فتوزع الحزمة الوزن بالتساوي داخل كل محور، ومقياس النضج ذو المستويات الخمسة توضيحي. المرجع: ') + esc(L(pack.benchmark.label)) + ' = ' + pack.benchmark.leader + '%.</span></p>' : '') +
      '</section>' +
      '<section class="card"><div class="card-head"><h2>' + esc(U.t('binding')) + '</h2><span class="tag">' + r.binding.length + '</span></div><ul class="bind-list">' +
      (r.binding.length ? r.binding.map(function (b) {
        return '<li>' + U.badge(sevLabel(b.severity), b.severity) + '<span>' + esc(L(b.text)) + '</span>' + (b.code ? '<button class="link-btn" data-go="explorer?code=' + encodeURIComponent(b.code) + '">' + T('Open', 'فتح') + '</button>' : '') + '</li>';
      }).join('') : '<li>' + U.badge(T('None', 'لا يوجد'), 'good') + '<span>' + T('Every rule above the applied one is satisfied.', 'كل القواعد التي تسبق القاعدة المطبقة متحققة.') + '</span></li>') + '</ul></section></div>';

    const groupRows = r.groups.map(function (g) { return { code: g.code, label: L(g.node.title), value: g.pct, extra: g.node.weight ? T('weight ', 'الوزن ') + g.node.weight + '%' : (g.counts ? g.counts.met + ' ' + lvName(pack, 'met') + ' / ' + g.counts.partial + ' ' + lvName(pack, 'partial') + ' / ' + g.counts.not_met + ' ' + lvName(pack, 'not_met') : ''), action: g.code }; });
    let barsHtml = U.bars(groupRows, { threshold: pack.groupThreshold, thLabel: pack.groupThreshold ? T('Tier 1 needs every chapter at ' + pack.groupThreshold + '% or more', 'المستوى الأول يتطلب ' + pack.groupThreshold + '% على الأقل لكل فصل') : null, color: pack.accent });
    if (key === 'egea') {
      const crit = [];
      r.groups.forEach(function (g) { g.node.children.forEach(function (c) { const n = r.nodes[c.code]; crit.push({ code: c.code, label: L(c.title), value: n.pct, extra: g.code, action: c.code }); }); });
      barsHtml += '<h3 class="sub-h">' + T('The 10 criteria', 'المعايير العشرة') + '</h3>' + U.bars(crit, { color: pack.accent });
    }
    html += '<div class="grid-2"><section class="card"><div class="card-head"><h2>' + esc(T('By ' + lv[0].label.en.toLowerCase(), 'حسب ' + lv[0].label.ar)) + '</h2><span class="muted small">' + T('Select a row to open it', 'اختر صفاً لفتحه') + '</span></div>' + barsHtml + '</section>' +
      '<section class="card"><div class="card-head"><h2>' + T('Trajectory and forecast', 'المسار والتوقع') + '</h2><span class="muted small">' + T('Readiness Forecaster · L0, read-only', 'متنبئ الجاهزية · L0، قراءة فقط') + '</span></div>' +
      U.forecastChart(fc, { threshold: pack.overallThreshold, thLabel: (key === 'gahar' ? T('Accreditation threshold ', 'حد الاعتماد ') : key === 'egea' ? T('Distinguished band ', 'فئة التميز ') : T('Internal target ', 'المستهدف الداخلي ')) + pack.overallThreshold + '%', visitLabel: L(pack.cycle.visitLabel), startLabel: T('12 weeks ago', 'قبل 12 أسبوعاً') }) +
      '<p class="muted small">' + T('At the current closure rate readiness reaches about ', 'بمعدل الإغلاق الحالي تصل الجاهزية إلى نحو ') + '<b>' + fc.atVisit.v.toFixed(0) + '%</b>' + T(' by ', ' بحلول ') + U.fmtDate(pack.cycle.visit) + '. ' + forecastDriver(r, pack) + '</p></section></div>';

    html += whatIfPanel(pack, r, rw, wi);
    if (key === 'egea') html += kpiTable(pack, r);
    if (key === 'naqaae' && st.scope.naqaae === 1) html += narsMatrix(pack);

    el.innerHTML = '<div class="page">' + html + '</div>';
    bindScope(el);
    el.querySelectorAll('.bar-row[data-action]').forEach(function (b) { b.addEventListener('click', function () { AT.go('explorer', { code: b.dataset.action }); }); });
    bindWhatIf(el, pack, r);
  };

  function lvName(pack, id) { return lvLabel(pack, id).toLowerCase(); }
  function stack(s) {
    const t = s.total - s.na || 1;
    return '<div class="stackbar" role="img" aria-label="' + s.met + ' / ' + s.partial + ' / ' + s.not_met + '"><span class="bg-good" style="flex:' + s.met / t + '"></span><span class="bg-warn" style="flex:' + s.partial / t + '"></span><span class="bg-crit" style="flex:' + s.not_met / t + '"></span></div>';
  }
  function forecastDriver(r, pack) {
    if (r.decision.rule.hardStop && pack.key === 'gahar') return T('The forecast is not the binding constraint: until the safety requirements move off “Not met”, any score ends in rejection.', 'التوقع ليس القيد الحاكم: ما دامت متطلبات السلامة «غير مستوفاة» فأي درجة تنتهي بالرفض.');
    if (pack.key === 'naqaae') return T('The percentage is an internal overlay; the binding constraint is a standard judged not met, not the average.', 'النسبة مؤشر داخلي، والقيد الحاكم هو معيار غير مستوفى وليس المتوسط.');
    return T('The weakest pillar sets the pace; see the what-if planner below.', 'المحور الأضعف يحدد الوتيرة؛ راجع مخطط المحاكاة أدناه.');
  }

  function whatIfPanel(pack, r, rw, wi) {
    const cands = [];
    r.leaves.forEach(function (l) {
      if (l.na || (pack.strategy !== 'rubric' && l.level === 'met') || (pack.strategy === 'rubric' && l.cap >= 5 && l.res >= 5)) return;
      const ov = {}; ov[l.code] = AT.engine.improve(pack, l.node, l);
      const t = AT.evalPack(pack.key, ov);
      cands.push({ l: l, d: t.overall - r.overall, rank: t.decision.rank - r.decision.rank, gsr: l.node.tags.indexOf('gsr') >= 0 && l.level === 'not_met', gNotMet: t.ctx.standardsNotMet < r.ctx.standardsNotMet });
    });
    cands.sort(function (a, b) { return (b.gsr - a.gsr) || (b.rank - a.rank) || (b.gNotMet - a.gNotMet) || (b.d - a.d); });
    const top = cands.slice(0, 10);
    const sel = Object.keys(wi);
    top.forEach(function (c) { c.on = sel.indexOf(c.l.code) >= 0; });
    sel.forEach(function (code) { if (!top.some(function (c) { return c.l.code === code; })) { const l = r.nodes[code]; if (l) top.push({ l: l, d: 0, rank: 0, on: true, extra: true }); } });
    const fixLabel = pack.strategy === 'ratio_threshold' ? T('raise to 80% or more (Met)', 'رفع النسبة إلى 80% فأكثر (مستوفى)') : pack.strategy === 'judgement' ? T('new evidence makes it Met', 'دليل جديد يجعله مستوفى') : T('one maturity level up on capabilities and results', 'رفع مستوى نضج واحد في القدرات والنتائج');
    return '<section class="card whatif"><div class="card-head"><h2>' + T('What-if simulator', 'محاكي السيناريوهات') + '</h2><span class="muted small">' + T('Each candidate: ', 'كل خيار: ') + esc(fixLabel) + '</span></div>' +
      '<div class="whatif-grid"><div><div class="row gap wrap"><button class="btn sm" data-plan>' + icon('route') + T('Find the shortest path', 'إيجاد أقصر مسار') + '</button><button class="btn ghost sm" data-wiclear ' + (sel.length ? '' : 'disabled') + '>' + T('Clear', 'مسح') + '</button></div>' +
      '<ul class="wi-list">' + top.map(function (c) {
        const l = c.l;
        return '<li><label><input type="checkbox" data-wi="' + l.code + '"' + (c.on ? ' checked' : '') + '><code>' + l.code + '</code><span class="wi-t">' + esc(L(l.node.title)) + '</span>' +
          (c.gsr ? U.chip((l.node.gsrId || 'GSR'), 'crit') : '') + U.levelBadge(pack, l.level) + (c.extra ? '' : '<span class="wi-d">' + (c.d >= 0 ? '+' : '') + c.d.toFixed(2) + '</span>') + '</label></li>';
      }).join('') + '</ul></div>' +
      '<div class="wi-result">' + (rw ? '<div class="muted small">' + T('With ' + sel.length + ' simulated fix' + (sel.length === 1 ? '' : 'es'), 'مع ' + sel.length + ' إصلاحات محاكاة') + '</div><table class="tbl compare"><thead><tr><th></th><th>' + T('Overall', 'الإجمالي') + '</th><th>' + T('Outcome', 'النتيجة') + '</th></tr></thead><tbody><tr><th>' + T('Now', 'الآن') + '</th><td><b>' + r.overall.toFixed(1) + '%</b></td><td>' + U.outcomeBadge(r.decision.outcome) + '</td></tr><tr><th>' + T('Simulated', 'بعد المحاكاة') + '</th><td><b>' + rw.overall.toFixed(1) + '%</b></td><td>' + U.outcomeBadge(rw.decision.outcome) + '</td></tr></tbody></table>' +
        '<p class="muted small">' + T('Applied rule: ', 'القاعدة المطبقة: ') + '<code>' + esc(rw.decision.rule.id) + '</code>. ' + (rw.binding.length ? T('Still binding: ', 'ما زال قائماً: ') + esc(L(rw.binding[0].text)) : T('No binding constraints left.', 'لم تعد هناك قيود حاكمة.')) + '</p><button class="btn ghost sm" data-wiactions>' + icon('kanban') + T('Turn into ' + sel.length + ' actions', 'تحويلها إلى ' + sel.length + ' إجراءات') + '</button>'
        : '<div class="empty">' + icon('target') + '<p>' + T('Tick items, or let the planner find the smallest set of fixes that reaches ', 'حدد بنوداً، أو دع المخطط يجد أصغر مجموعة إصلاحات تحقق ') + '<b>' + esc(L(bestOutcome(pack).label)) + '</b>.</p></div>') + '</div></div></section>';
  }
  function bestOutcome(pack) { let b = null; Object.keys(pack.outcomes).forEach(function (k) { if (!b || pack.outcomes[k].rank > b.rank) b = pack.outcomes[k]; }); return b; }
  function bindWhatIf(el, pack, r) {
    const key = pack.key;
    el.querySelectorAll('[data-wi]').forEach(function (c) {
      c.addEventListener('change', function () {
        const code = c.dataset.wi, wi = AT.state.whatIf[key];
        if (c.checked) wi[code] = AT.engine.improve(pack, r.nodes[code].node, r.nodes[code]); else delete wi[code];
        AT.refresh();
      });
    });
    const pl = el.querySelector('[data-plan]');
    if (pl) pl.addEventListener('click', function () {
      const out = AT.engine.plan(pack, AT.state.scope[key], AT.state.live[key], 24);
      const wi = {};
      Object.keys(out.overrides).forEach(function (k) { if (!AT.state.live[key][k]) wi[k] = out.overrides[k]; });
      AT.state.whatIf[key] = wi;
      const n = Object.keys(wi).length, o = out.result.decision.outcome.label;
      AT.log('Readiness Forecaster', 'agent', { en: 'What-if plan for ' + pack.id + ': ' + n + ' fixes reach ' + o.en, ar: 'خطة محاكاة للحزمة ' + pack.id + ': ' + n + ' إصلاحات تحقق ' + o.ar }, 'engine.plan');
      AT.refresh();
      U.toast(T('Planner: ' + n + ' fixes reach ' + o.en, 'المخطط: ' + n + ' إصلاحات تحقق ' + o.ar), 'good');
    });
    const cl = el.querySelector('[data-wiclear]');
    if (cl) cl.addEventListener('click', function () { AT.state.whatIf[key] = {}; AT.refresh(); });
    const wa = el.querySelector('[data-wiactions]');
    if (wa) wa.addEventListener('click', function () {
      let n = 0;
      Object.keys(AT.state.whatIf[key]).forEach(function (code) {
        if (AT.state.actions.some(function (a) { return a.code === code && a.status !== 'done'; })) return;
        const node = r.nodes[code];
        AT.state.actions.push({ id: 'A-' + (400 + AT.state.actions.length), pack: key, code: code, title: { en: 'Close gap: ' + node.node.title.en, ar: 'سد الفجوة: ' + node.node.title.ar }, owner: 'Unassigned', due: '2027-01-15', status: 'todo', impact: AT.IMPACT.whatif, sev: node.node.tags.indexOf('gsr') >= 0 ? 'crit' : 'warn', fresh: true });
        n++;
      });
      AT.log(AT.persona().name, 'human', { en: 'Created ' + n + ' actions from a what-if plan (' + pack.id + ')', ar: 'أنشأ ' + n + ' إجراءات من خطة محاكاة (' + pack.id + ')' });
      U.toast(T(n + ' actions created, sequenced by impact', 'أُنشئت ' + n + ' إجراءات مرتبة حسب الأثر'), 'good');
      AT.go('actions');
    });
  }

  function kpiTable(pack, r) {
    const rows = r.leaves.filter(function (l) { return l.node.kpi; });
    return '<section class="card"><div class="card-head"><h2>' + T('Results evidence (KPIs)', 'أدلة النتائج (المؤشرات)') + '</h2><span class="muted small">' + T('Bound to sub-criteria · last 5 quarters · watched by KPI Sentinel', 'مرتبطة بالمعايير الفرعية · آخر 5 أرباع · يراقبها رقيب المؤشرات') + '</span></div><div class="table-wrap"><table class="tbl"><thead><tr><th>' + T('Sub-criterion', 'المعيار الفرعي') + '</th><th>' + T('KPI', 'المؤشر') + '</th><th>' + T('Trend against target', 'الاتجاه مقابل المستهدف') + '</th><th>' + T('Latest', 'الأحدث') + '</th><th>' + T('Target', 'المستهدف') + '</th><th>' + T('Capabilities', 'القدرات') + '</th><th>' + T('Results', 'النتائج') + '</th></tr></thead><tbody>' +
      rows.map(function (l) {
        const k = l.node.kpi, last = k.values[k.values.length - 1];
        const ok = k.better === 'down' ? last <= k.target : last >= k.target;
        return '<tr><td><code>' + l.code + '</code></td><td>' + esc(L(k.name)) + '</td><td>' + U.spark(k.values, k.target) + '</td><td class="num"><b>' + last + esc(k.unit) + '</b></td><td class="num">' + k.target + esc(k.unit) + ' ' + (ok ? U.badge(T('On target', 'محقق'), 'good') : U.badge(T('Below', 'أقل'), 'warn')) + '</td><td>' + maturity(pack, l.cap) + '</td><td>' + maturity(pack, l.res) + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';
  }
  function maturity(pack, lvl) { const m = pack.maturity.find(function (x) { return x.level === lvl; }); return '<span class="mat"><span class="mat-dots" aria-hidden="true">' + [1, 2, 3, 4, 5].map(function (i) { return '<i class="' + (i <= lvl ? 'on' : '') + '"></i>'; }).join('') + '</span>' + esc(L(m.label)) + '</span>'; }
  AT.maturity = maturity;

  function narsMatrix(pack) {
    return '<section class="card"><div class="card-head"><h2>' + T('NARS Medicine coverage matrix', 'مصفوفة تغطية المعايير المرجعية للطب') + '</h2><span class="muted small">' + T('Rule: every competency covered by at least one ILO and assessed', 'القاعدة: كل جدارة يغطيها ناتج تعلم واحد على الأقل وتُقيَّم') + '</span></div><div class="table-wrap"><table class="tbl"><thead><tr><th>' + T('Competency area (illustrative)', 'مجال الجدارة (توضيحي)') + '</th><th>' + T('Programme ILOs', 'نواتج تعلم البرنامج') + '</th><th>' + T('Courses', 'المقررات') + '</th><th>' + T('Assessed in mapped courses', 'يُقيَّم في المقررات المرتبطة') + '</th><th>' + T('Status', 'الحالة') + '</th></tr></thead><tbody>' +
      pack.nars.map(function (n) {
        return '<tr><td>' + esc(L(n.area)) + '</td><td class="num">' + n.ilos + '</td><td class="num">' + n.courses + '</td><td><div class="mini-bar"><span style="width:' + n.assessed * 100 + '%"></span></div> ' + Math.round(n.assessed * 100) + '%</td><td>' + (n.assessed >= 0.6 ? U.badge(T('Covered', 'مغطى'), 'good') : U.badge(T('Weak assessment', 'تقييم ضعيف'), 'warn')) + '</td></tr>';
      }).join('') + '</tbody></table></div><p class="muted small">' + T('Feeds indicator ', 'يغذي المؤشر ') + '<code>PS-02.2</code>. ' + T('Only a framework with a reference set needs this view; the Pack declares it and the engine renders it.', 'لا يحتاج هذا العرض إلا إطار له مجموعة مرجعية؛ تعلنه الحزمة ويعرضه المحرك.') + '</p></section>';
  }

  /* ======================= STANDARDS EXPLORER ======================= */
  AT.views.explorer = function (el, q) {
    const pack = AT.pack(), key = pack.key;
    if (q.code) { const f = AT.engine.findNode(pack, q.code); if (f && f.scopeIdx !== AT.state.scope[key]) AT.state.scope[key] = f.scopeIdx; }
    const r = AT.evalPack();
    const filter = q.f || 'all';
    let code = q.code && r.nodes[q.code] ? q.code : null;
    if (!code) { const first = r.leaves.find(function (l) { return l.level === 'not_met'; }) || r.leaves[0]; code = first.code; }
    const lv = pack.levels;
    const openPath = pathOf(r, code);

    function leafVisible(l) {
      if (filter === 'all') return true;
      if (filter === 'gsr') return l.node.tags.indexOf('gsr') >= 0;
      return l.level === filter;
    }
    function treeNode(n) {
      const rec = r.nodes[n.code];
      if (!n.children) {
        if (!leafVisible(rec)) return '';
        return '<li><a class="tn leaf' + (n.code === code ? ' on' : '') + '" href="#/explorer?code=' + encodeURIComponent(n.code) + (filter !== 'all' ? '&f=' + filter : '') + '">' + dot(pack, rec.level) + '<code>' + n.code + '</code><span>' + esc(L(n.title)) + '</span>' + (n.tags.indexOf('gsr') >= 0 ? U.chip(n.gsrId || 'GSR', 'crit') : '') + '</a></li>';
      }
      const inner = n.children.map(treeNode).join('');
      if (!inner) return '';
      const open = openPath.indexOf(n.code) >= 0 || filter !== 'all';
      return '<li><details' + (open ? ' open' : '') + '><summary class="tn' + (n.code === code ? ' on' : '') + '">' + dot(pack, rec.level) + '<code>' + n.code + '</code><span>' + esc(L(n.title)) + '</span><span class="tn-pct">' + U.pct(rec.pct) + '</span></summary><ul>' + inner + '</ul></details></li>';
    }

    const filters = [['all', T('All', 'الكل')], ['not_met', lvLabel(pack, 'not_met')], ['partial', lvLabel(pack, 'partial')]].concat(key === 'gahar' ? [['gsr', T('Safety requirements', 'متطلبات السلامة')]] : []);
    let html = pageHead(U.t('explorer') + ' · ' + L(pack.title), T('Hierarchy, labels and applicability come from the Pack: ', 'الهيكل والمسميات وقواعد الانطباق مصدرها الحزمة: ') + lv.map(function (l) { return '<b>' + esc(L(l.label)) + '</b>'; }).join(' ← ') + (key === 'gahar' ? T(', plus a cross-cutting safety-requirement tag', '، مع وسم متطلبات السلامة الشامل') : ''), scopeSelect(pack));
    html += '<div class="explorer"><aside class="card tree-card"><div class="filters" role="tablist">' + filters.map(function (f) { return '<a role="tab" class="fchip' + (filter === f[0] ? ' on' : '') + '" href="#/explorer?code=' + encodeURIComponent(code) + '&f=' + f[0] + '">' + esc(f[1]) + '</a>'; }).join('') + '</div>' +
      '<ul class="tree">' + r.scope.tree.map(treeNode).join('') + '</ul></aside>' +
      '<section class="card node-detail">' + nodeDetail(pack, r, code) + '</section></div>';
    el.innerHTML = '<div class="page">' + html + '</div>';
    bindScope(el);
    bindFinding(el, pack, r, code);
  };
  function dot(pack, level) { return '<i class="ldot l-' + level + '" title="' + esc(lvLabel(pack, level)) + '"></i>'; }
  function pathOf(r, code) { const out = []; let n = r.nodes[code]; while (n) { out.unshift(n.code); n = n.parent ? r.nodes[n.parent] : null; } return out; }

  function nodeDetail(pack, r, code) {
    const n = r.nodes[code], lv = pack.levels, key = pack.key;
    const path = pathOf(r, code);
    const crumbs = path.map(function (c, i) { return '<span><small>' + esc(L(lv[i].label)) + '</small> <a href="#/explorer?code=' + encodeURIComponent(c) + '">' + c + '</a></span>'; }).join('<span class="crumb-sep">/</span>');
    let h = '<div class="crumbs">' + crumbs + '</div><h2 class="node-title">' + esc(L(n.node.title)) + '</h2>';
    if (n.node.section) h += '<p class="muted small">' + esc(L(n.node.section)) + '</p>';
    if (n.node.part) h += '<p class="muted small">' + T('Part: ', 'المحور: ') + esc(L(n.node.part)) + '</p>';
    h += '<div class="row gap wrap">' + U.levelBadge(pack, n.level) + (n.pct != null && !n.leaf ? U.chip(n.pct.toFixed(1) + '%') : '') + (n.node.tags && n.node.tags.indexOf('gsr') >= 0 ? U.chip((n.node.gsrId || 'GSR') + ' · ' + L(pack.tagLabels.gsr.long), 'crit') : '') + (n.overridden ? U.chip(T('Updated by new evidence', 'حُدِّث بدليل جديد'), 'good') : '') + '</div>';
    if (n.node.applicability) h += '<p class="note">' + icon('code') + '<span>' + T('Applicability: ', 'شرط الانطباق: ') + '<code>' + esc(n.node.applicability) + '</code></span></p>';
    if (n.na) h += '<p class="note">' + icon('info') + '<span>' + T('Not applicable: ', 'لا ينطبق: ') + esc(L(n.node.naReason) || T('excluded by an applicability rule', 'مستبعد بقاعدة انطباق')) + T('. Excluded from numerator and denominator.', '. يُستبعد من البسط والمقام.') + '</span></p>';

    if (!n.leaf) {
      const kids = n.node.children;
      h += '<h3 class="sub-h">' + esc(L(lv[n.depth + 1].plural || lv[n.depth + 1].label)) + ' (' + kids.length + ')</h3><ul class="kid-list">' + kids.map(function (k) {
        const kr = r.nodes[k.code];
        return '<li><a href="#/explorer?code=' + encodeURIComponent(k.code) + '">' + dot(pack, kr.level) + '<code>' + k.code + '</code><span>' + esc(L(k.title)) + '</span><span class="tn-pct">' + U.pct(kr.pct) + '</span></a></li>';
      }).join('') + '</ul>';
      h += '<p class="muted small">' + T('Aggregation from the Pack: ', 'طريقة التجميع في الحزمة: ') + (pack.strategy === 'judgement' ? T('the panel judges the standard; the assistant suggests ', 'تحكم اللجنة على المعيار، ويقترح المساعد ') + '<code>worst_of(indicators) unless all others met</code>.' : pack.strategy === 'rubric' ? '<code>mean</code> ' + T('of children; pillars combine by ', 'للعناصر الفرعية، وتُجمع المحاور بـ ') + '<code>weighted_mean</code>.' : '<code>mean</code> ' + T('of children, normalised to percent; not-applicable items excluded.', 'للعناصر الفرعية محوَّلاً إلى نسبة مئوية، مع استبعاد غير المنطبق.')) + '</p>';
      return h;
    }

    h += '<dl class="score-box">';
    if (pack.strategy === 'ratio_threshold' && !n.na) {
      h += '<div><dt>' + T('Measured compliance', 'الالتزام المقيس') + '</dt><dd>' + Math.round(n.ratio * 100) + '%</dd></div><div><dt>' + T('Band', 'الشريحة') + '</dt><dd>' + (n.ratio >= 0.8 ? '≥ 80%' : n.ratio >= 0.5 ? '50–79%' : '< 50%') + '</dd></div><div><dt>' + T('Points', 'النقاط') + '</dt><dd>' + n.points + ' / 2</dd></div><div><dt>' + T('Survey method', 'طريقة التقييم') + '</dt><dd>' + esc(L(n.node.method)) + '</dd></div>';
    } else if (pack.strategy === 'judgement') {
      h += '<div><dt>' + T('Judgement', 'الحكم') + '</dt><dd>' + esc(lvLabel(pack, n.level)) + '</dd></div><div><dt>' + T('Internal overlay', 'المؤشر الداخلي') + '</dt><dd>' + n.points + ' / 2</dd></div><div><dt>' + T('Evidence method', 'طريقة جمع الأدلة') + '</dt><dd>' + esc(L(n.node.method)) + '</dd></div>';
    } else if (pack.strategy === 'rubric') {
      h += '<div><dt>' + T('(a) Capabilities', '(أ) القدرات') + '</dt><dd>' + AT.maturity(pack, n.cap) + '</dd></div><div><dt>' + T('(b) Achievements and results', '(ب) الإنجازات والنتائج') + '</dt><dd>' + AT.maturity(pack, n.res) + '</dd></div><div><dt>' + T('Sub-criterion score', 'درجة المعيار الفرعي') + '</dt><dd>' + n.pct.toFixed(1) + '%</dd></div>';
    }
    h += '</dl>';
    if (n.node.kpi) { const kp = n.node.kpi; h += '<div class="kpi-inline">' + U.spark(kp.values, kp.target) + '<span>' + esc(L(kp.name)) + ': <b>' + kp.values[kp.values.length - 1] + esc(kp.unit) + '</b> ' + T('against a target of ', 'مقابل مستهدف ') + kp.target + esc(kp.unit) + '</span></div>'; }

    const ev = AT.mapsFor(key, code);
    h += '<h3 class="sub-h">' + T('Mapped evidence', 'الأدلة المرتبطة') + ' (' + ev.length + ')</h3>';
    h += ev.length ? '<ul class="ev-mini">' + ev.map(function (e) {
      const m = e.maps.find(function (x) { return x.pack === key && x.code === code; }) || e.maps[0];
      const others = e.maps.filter(function (x) { return x.pack !== key; });
      return '<li><a href="#/evidence?id=' + e.id + '"><code>' + e.id + '</code><span class="et">' + esc(L(e.title)) + '</span>' + stateBadge(e.state) + '</a><div class="muted small">' + T('Strength ', 'قوة الربط ') + esc(N(m.strength)) + ' · ' + T('confidence ', 'الثقة ') + m.conf.toFixed(2) + ' · ' + T('approved by ', 'اعتمده ') + (m.by === 'pending' ? T('pending', 'قيد الانتظار') : esc(N(m.by))) + (others.length ? ' · ' + T('also credits ', 'يُحتسب أيضاً في ') + AT.uniq(others.map(function (o) { return o.pack; })).map(packChip).join('') : '') + '</div><blockquote>' + esc(L(e.snippet)) + '</blockquote></li>';
    }).join('') + '</ul>' : '<div class="empty slim">' + icon('file') + '<p>' + T('No artefact mapped yet', 'لم يُربط أي دليل بعد') + (key === 'gahar' ? T(' within the 4-month lookback window', ' خلال فترة الامتثال (4 أشهر)') : '') + '.</p></div>';

    if (!n.na) {
      const f = finding(pack, n, ev);
      const st = AT.state.findings[key + ':' + code];
      h += '<div class="finding"><div class="finding-head">' + icon('bot') + '<b>' + esc(N('Gap Analyst')) + '</b>' + U.chip(T('L0 · suggestion', 'L0 · اقتراح')) + '<span class="muted small">gap-analyst@1.4.0 · ' + T('confidence ', 'الثقة ') + f.conf.toFixed(2) + '</span></div>' +
        '<p><b>' + T('Proposed level:', 'المستوى المقترح:') + '</b> ' + U.levelBadge(pack, n.level) + '</p><p>' + esc(L(f.rationale)) + '</p>' +
        (f.cites.length ? '<p class="small"><b>' + T('Citations:', 'الاستشهادات:') + '</b> ' + f.cites.map(function (c) { return '<a class="cite" href="#/evidence?id=' + c.id + '">[' + c.id + T(' p.', ' ص') + c.p + ']</a>'; }).join(' ') + '</p>' : '<p class="small t-warn">' + T('Unsupported: no citation is available, so this finding cannot be approved as it stands.', 'غير مدعومة: لا يوجد استشهاد، فلا يمكن اعتماد هذه الملاحظة بصيغتها الحالية.') + '</p>') +
        (f.missing.length ? '<p class="small"><b>' + T('Missing evidence:', 'الأدلة الناقصة:') + '</b></p><ul class="ticks small">' + f.missing.map(function (m) { return '<li>' + esc(L(m)) + '</li>'; }).join('') + '</ul>' : '') +
        (st ? '<p class="decided">' + U.badge(st === 'accepted' ? T('Accepted by ', 'اعتمدها ') + N(AT.persona().name) : st === 'edited' ? T('Edited by ', 'عدّلها ') + N(AT.persona().name) : T('Rejected by ', 'رفضها ') + N(AT.persona().name), st === 'rejected' ? 'crit' : 'good') + '</p>' :
          '<div class="row gap wrap"><button class="btn sm" data-find="accepted"' + (f.cites.length ? '' : ' disabled') + '>' + T('Accept', 'اعتماد') + '</button><button class="btn ghost sm" data-find="edited">' + T('Edit level', 'تعديل المستوى') + '</button><button class="btn ghost sm" data-find="rejected">' + T('Reject with reason', 'رفض مع ذكر السبب') + '</button><button class="btn ghost sm" data-mkaction>' + icon('kanban') + T('Create action', 'إنشاء إجراء') + '</button></div>') + '</div>';
    }
    return h;
  }
  function stateBadge(s) { return U.badge(N(s), s === 'approved' ? 'good' : s === 'expiring' ? 'warn' : s === 'expired' ? 'crit' : 'muted'); }
  AT.stateBadge = stateBadge;

  function finding(pack, n, ev) {
    const cites = ev.map(function (e) { return { id: e.id, p: 1 + (parseInt(e.id.slice(2), 10) % e.pages) }; });
    const missing = [];
    let rationale;
    if (pack.strategy === 'ratio_threshold') {
      const k = Math.round(n.ratio * 20), p = Math.round(n.ratio * 100), mk = n.node.method.key;
      const band = n.ratio >= 0.8 ? { en: 'Met (80% or more)', ar: 'مستوفى (80% فأكثر)' } : n.ratio >= 0.5 ? { en: 'Partially met (50–79%)', ar: 'مستوفى جزئياً (50–79%)' } : { en: 'Not met (below 50%)', ar: 'غير مستوفى (أقل من 50%)' };
      rationale = mk === 'doc'
        ? (n.level === 'met' ? { en: 'An approved, in-date document covers the requirement and is signed by the accountable owner.', ar: 'وثيقة معتمدة وسارية تغطي المتطلب وموقعة من المسؤول عنها.' } : { en: 'The document exists but does not cover every element of the requirement’s intent (' + p + '% of required elements found).', ar: 'الوثيقة موجودة لكنها لا تغطي كل عناصر المتطلب (وُجد ' + p + '% من العناصر المطلوبة).' })
        : { en: 'Sampled 20 ' + (mk === 'obs' ? 'observations or records' : 'data points') + ': ' + k + ' compliant (' + p + '%), which is ' + band.en + ' under the Pack’s ratio bands.', ar: 'رُوجعت عينة من 20 ' + (mk === 'obs' ? 'ملاحظة أو سجلاً' : 'نقطة بيانات') + ': ' + k + ' ملتزمة (' + p + '%)، أي ' + band.ar + ' وفق شرائح الحزمة.' };
      if (n.level !== 'met') {
        if (!ev.length) missing.push(mk === 'data' ? { en: 'No monitoring report dated within the 4-month lookback window.', ar: 'لا يوجد تقرير متابعة مؤرخ خلال فترة الامتثال (4 أشهر).' } : { en: 'No audit record dated within the 4-month lookback window.', ar: 'لا يوجد سجل تدقيق مؤرخ خلال فترة الامتثال (4 أشهر).' });
        ev.filter(function (e) { return e.state === 'expired'; }).forEach(function (e) { missing.push({ en: e.id + ' passed its review date (' + e.review + ') and is stale at the survey date.', ar: 'انقضى تاريخ مراجعة ' + e.id + ' (' + e.review + ') فلن يكون سارياً في موعد الزيارة.' }); });
        if (mk === 'data') missing.push({ en: 'Evidence that results were discussed and acted on (committee minutes with actions).', ar: 'دليل على مناقشة النتائج واتخاذ إجراءات بشأنها (محاضر لجان تتضمن إجراءات).' });
      }
    } else if (pack.strategy === 'judgement') {
      rationale = n.node.note || { en: 'Evidence on file satisfies the indicator; no contradictions found against bound KPI data.', ar: 'الأدلة المتوفرة تستوفي المؤشر، ولا تناقض مع بيانات المؤشرات المرتبطة.' };
      if (n.level !== 'met') missing.push(n.level === 'not_met' ? { en: 'Documented evidence of follow-through (owners, dates, closure records).', ar: 'دليل موثق على المتابعة (المسؤولون والمواعيد وسجلات الإغلاق).' } : { en: 'Evidence covering the full period under review.', ar: 'أدلة تغطي كامل الفترة محل المراجعة.' });
    } else {
      const kp = n.node.kpi, last = kp ? kp.values[kp.values.length - 1] : null;
      rationale = { en: 'Capabilities judged ' + n.cap + '/5 and achievements and results ' + n.res + '/5 against the maturity descriptors. ' + (kp ? 'Latest value of “' + kp.name.en + '” is ' + last + kp.unit + ' against a target of ' + kp.target + kp.unit + '.' : 'No KPI series is bound, so results rely on narrative evidence.'),
        ar: 'قُيّمت القدرات ' + n.cap + '/5 والإنجازات والنتائج ' + n.res + '/5 وفق أوصاف مستويات النضج. ' + (kp ? 'أحدث قيمة لمؤشر «' + kp.name.ar + '» هي ' + last + kp.unit + ' مقابل مستهدف ' + kp.target + kp.unit + '.' : 'لا توجد سلسلة مؤشرات مرتبطة، فتعتمد النتائج على الأدلة السردية.') };
      if (n.res < 4) missing.push({ en: 'A three-year trend with targets and a peer benchmark (the “leading position” dimension).', ar: 'اتجاه لثلاث سنوات مع مستهدفات ومقارنة مرجعية بالنظراء (بُعد «الريادة»).' });
      if (n.cap < 4) missing.push({ en: 'Evidence that the approach is reviewed and improved (learning and development).', ar: 'دليل على مراجعة المنهجية وتحسينها (التعلم والتطوير).' });
    }
    return { rationale: rationale, cites: cites, missing: missing, conf: ev.length ? 0.78 + (cites.length * 0.05) % 0.18 : 0.52 };
  }

  function bindFinding(el, pack, r, code) {
    const who = AT.persona().name;
    el.querySelectorAll('[data-find]').forEach(function (b) {
      b.addEventListener('click', function () {
        const k = pack.key + ':' + code, v = b.dataset.find;
        if (v === 'rejected') {
          const reasons = [['Evidence was misread', 'أُسيء فهم الدليل'], ['Wrong requirement', 'متطلب غير صحيح'], ['Level too harsh', 'المستوى متشدد'], ['Level too lenient', 'المستوى متساهل']];
          U.modal('<h2>' + T('Reject finding', 'رفض الملاحظة') + '</h2><p class="muted">' + T('Reasons feed the Gap Analyst’s evaluation set.', 'تُضاف الأسباب إلى مجموعة تقييم محلل الفجوات.') + '</p><label class="field">' + T('Reason', 'السبب') + '<select id="rj">' + reasons.map(function (x, i) { return '<option value="' + i + '">' + esc(T(x[0], x[1])) + '</option>'; }).join('') + '</select></label><div class="row gap end"><button class="btn" id="rjok">' + T('Reject', 'رفض') + '</button></div>');
          document.getElementById('rjok').onclick = function () { const x = reasons[+document.getElementById('rj').value]; AT.state.findings[k] = 'rejected'; AT.log(who, 'human', { en: 'Rejected Gap Analyst finding ' + code + ': ' + x[0], ar: 'رفض ملاحظة محلل الفجوات ' + code + ': ' + x[1] }); U.closeModal(); AT.refresh(); };
          return;
        }
        AT.state.findings[k] = v;
        AT.log(who, 'human', v === 'accepted' ? { en: 'Accepted Gap Analyst finding ' + code + ' (' + pack.id + ')', ar: 'اعتمد ملاحظة محلل الفجوات ' + code + ' (' + pack.id + ')' } : { en: 'Edited Gap Analyst finding ' + code + ' (' + pack.id + ')', ar: 'عدّل ملاحظة محلل الفجوات ' + code + ' (' + pack.id + ')' }, 'F-' + (2300 + Object.keys(AT.state.findings).length));
        U.toast(T('Finding recorded in the audit log', 'سُجّلت الملاحظة في سجل التدقيق'), 'good');
        AT.refresh();
      });
    });
    const mk = el.querySelector('[data-mkaction]');
    if (mk) mk.addEventListener('click', function () {
      const n = r.nodes[code];
      AT.state.actions.push({ id: 'A-' + (400 + AT.state.actions.length), pack: pack.key, code: code, title: { en: 'Close gap: ' + n.node.title.en, ar: 'سد الفجوة: ' + n.node.title.ar }, owner: 'Unassigned', due: '2027-01-15', status: 'todo', impact: n.node.tags.indexOf('gsr') >= 0 ? AT.IMPACT.gsr : AT.IMPACT.finding, sev: n.node.tags.indexOf('gsr') >= 0 ? 'crit' : 'warn', fresh: true });
      U.toast(T('Action created for ', 'أُنشئ إجراء للبند ') + code, 'good');
      AT.go('actions');
    });
  }
})(window.AT);
