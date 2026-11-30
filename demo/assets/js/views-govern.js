/* AccredTech OS demo — Cycle & obligations, Evidence room & audit, Pack Studio, Evidence-owner mobile app. */
window.AT = window.AT || {};
(function (AT) {
  'use strict';
  const U = AT.ui, esc = U.esc, icon = U.icon, L = U.L, T = U.T, N = U.N;
  AT.views = AT.views || {};

  /* ======================= CYCLE & OBLIGATIONS ======================= */
  AT.views.cycle = function (el) {
    const pack = AT.pack(), key = pack.key, r = AT.evalPack();
    const obl = AT.state.obligations.filter(function (o) { return o.pack === key; });
    let html = AT.pageHead(U.t('cycle') + ' · ' + L(pack.short), T('Stages, lookback windows, validity and event-driven duties are declared in the Pack’s <code>lifecycle</code> and <code>obligations</code>. The workflow engine runs them; nothing here is built by hand for one regulator.', 'المراحل وفترات الامتثال والصلاحية والالتزامات المرتبطة بالأحداث معلنة في <code>lifecycle</code> و<code>obligations</code> داخل الحزمة. يشغّلها محرك سير العمل، ولا شيء هنا مبني يدوياً لجهة بعينها.'));
    html += '<section class="card"><div class="card-head"><h2>' + T('Cycle stages', 'مراحل الدورة') + '</h2><span class="muted small">' + U.fmtDate(pack.cycle.start) + ' – ' + U.fmtDate(pack.cycle.visit) + '</span></div><ol class="stepper">' +
      pack.lifecycle.map(function (s, i) { return '<li class="' + (s.done ? 'done' : s.current ? 'current' : '') + '"><span class="st-dot">' + (s.done ? icon('check') : i + 1) + '</span><span class="st-label">' + esc(L(s.label)) + '</span>' + (s.current ? '<span class="tag">' + T('Current', 'الحالية') + '</span>' : '') + '</li>'; }).join('') + '</ol>' +
      '<dl class="meta-grid"><div><dt>' + T('Lookback', 'فترة الامتثال') + '</dt><dd>' + esc(L(pack.cycle.lookback)) + '</dd></div><div><dt>' + esc(L(pack.cycle.visitLabel)) + '</dt><dd>' + U.fmtDate(pack.cycle.visit) + '</dd></div><div><dt>' + T('If the predicted outcome holds', 'إذا تحققت النتيجة المتوقعة') + '</dt><dd>' + esc(L(r.decision.outcome.label)) + (r.decision.rule.post ? ' · ' + esc(L(r.decision.rule.post)) : '') + '</dd></div></dl></section>';

    html += '<section class="card"><div class="card-head"><h2>' + T('Event-driven obligations', 'الالتزامات المرتبطة بالأحداث') + '</h2></div>';
    if (!pack.obligations.length) html += '<div class="empty slim">' + icon('calendar') + '<p>' + T('This Pack declares no event-driven obligations. The award runs on an annual cycle, so the engine shows none, without any award-specific code.', 'لا تعلن هذه الحزمة أي التزامات مرتبطة بالأحداث. الجائزة تعمل بدورة سنوية، لذا لا يعرض المحرك أياً منها دون أي برمجة خاصة بالجائزة.') + '</p></div>';
    else html += '<div class="obl-grid">' + pack.obligations.map(function (o) {
      return '<div class="obl"><h3>' + esc(L(o.title)) + '</h3><p class="muted small">' + T('Trigger', 'المُشغِّل') + ': <code>' + esc(o.trigger) + '</code></p><ol class="small">' + o.steps.map(function (s) { return '<li>' + esc(L(s.label)) + ' · <code>' + esc(s.due) + '</code></li>'; }).join('') + '</ol><button class="btn sm" data-trigger="' + o.id + '">' + (o.id === 'sentinel-event' ? T('Report a sentinel event', 'الإبلاغ عن حدث جسيم') : T('Trigger', 'تشغيل')) + '</button></div>';
    }).join('') + '</div>';
    if (obl.length) html += '<h3 class="sub-h">' + T('Open workflows', 'مسارات العمل المفتوحة') + '</h3><ul class="obl-live">' + obl.map(function (o) {
      return '<li><div class="row gap wrap"><b>' + esc(L(o.title)) + '</b><span class="muted small">' + T('opened ', 'فُتح ') + esc(new Date(o.opened).toLocaleString(U.ar() ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) + '</span></div><ul>' + o.steps.map(function (s, i) {
        return '<li class="' + (s.done ? 'done' : '') + '">' + (s.done ? U.badge(T('Done', 'منجز'), 'good') : U.badge(T('Open', 'مفتوح'), 'warn')) + '<span>' + esc(L(s.label)) + '</span><span class="cd" data-deadline="' + s.deadline + '"></span>' + (s.done ? '' : '<button class="btn ghost sm" data-stepdone="' + o.id + '|' + i + '">' + T('Mark done', 'تحديد كمنجز') + '</button>') + '</li>';
      }).join('') + '</ul></li>';
    }).join('') + '</ul>';
    html += '</section>';

    el.innerHTML = '<div class="page">' + html + '</div>';
    const who = AT.persona().name;
    el.querySelectorAll('[data-trigger]').forEach(function (b) {
      b.addEventListener('click', function () {
        const o = pack.obligations.find(function (x) { return x.id === b.dataset.trigger; });
        const now = Date.now();
        AT.state.obligations.unshift({ id: o.id + '-' + now, pack: key, title: { en: o.title.en + ' · ICU fall with injury (demo)', ar: o.title.ar + ' · سقوط مريض مع إصابة في العناية المركزة (للعرض)' }, opened: now, steps: o.steps.map(function (s) { return { label: s.label, deadline: now + s.hours * 3600e3, done: false }; }) });
        AT.log(who, 'human', { en: 'Opened obligation workflow: ' + o.title.en, ar: 'فتح مسار التزام: ' + o.title.ar }, 'pack.obligations');
        AT.log('Action Orchestrator', 'agent', { en: 'Scheduled escalations for the ' + o.title.en.toLowerCase() + ' deadlines', ar: 'جدول التصعيدات لمواعيد ' + o.title.ar }, 'L2');
        AT.refresh();
      });
    });
    el.querySelectorAll('[data-stepdone]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = b.dataset.stepdone.split('|'), o = AT.state.obligations.find(function (x) { return x.id === p[0]; });
        const s = o.steps[+p[1]];
        s.done = true; AT.log(who, 'human', { en: 'Completed: ' + s.label.en, ar: 'أنجز: ' + s.label.ar }); AT.refresh();
      });
    });
    tick();
  };
  let timer;
  function tick() {
    clearInterval(timer);
    function upd() {
      document.querySelectorAll('.cd[data-deadline]').forEach(function (c) {
        const ms = +c.dataset.deadline - Date.now();
        const h = Math.floor(ms / 3600e3), m = Math.floor(ms % 3600e3 / 60e3), s = Math.floor(ms % 60e3 / 1e3);
        c.textContent = h >= 48 ? T(Math.round(h / 24) + ' days left', 'متبقٍ ' + Math.round(h / 24) + ' يوماً') : T(h + 'h ' + m + 'm ' + s + 's left', 'متبقٍ ' + h + ' س ' + m + ' د ' + s + ' ث');
        c.className = 'cd' + (h < 12 ? ' t-crit' : '');
      });
    }
    upd(); timer = setInterval(upd, 1000);
  }

  /* ======================= EVIDENCE ROOM & AUDIT ======================= */
  AT.views.room = function (el, q) {
    const pack = AT.pack(), key = pack.key, room = AT.state.room;
    const f = q.f || 'all';
    const inRoom = AT.state.evidence.filter(function (e) { return e.maps.some(function (m) { return m.pack === key; }); });
    const excluded = inRoom.filter(function (e) { return e.state !== 'approved'; });
    let html = AT.pageHead(U.t('room'), T('A time-limited, read-only evidence room for the survey team, and the append-only audit log of every human and agent action.', 'غرفة أدلة للقراءة فقط ومحددة المدة لفريق التقييم، وسجل تدقيق غير قابل للتعديل لكل إجراء بشري أو آلي.'));
    html += '<section class="card"><div class="card-head"><h2>' + T('Evidence room', 'غرفة الأدلة') + ' · ' + esc(L(pack.short)) + '</h2>' + (room && room.pack === key ? U.badge(T('Open', 'مفتوحة'), 'good') : U.badge(T('Closed', 'مغلقة'), 'muted')) + '</div>';
    if (room && room.pack === key) {
      html += '<div class="room-link"><code dir="ltr">https://room.accredtech.example/r/' + room.code + '</code><span class="muted small">' + T('Expires ', 'تنتهي ') + U.fmtDate(room.expires) + T(' · watermark: viewer name and time · downloads off', ' · علامة مائية باسم المطّلع والوقت · التنزيل معطّل') + '</span></div>' +
        '<h3 class="sub-h">' + T('Access log', 'سجل الوصول') + '</h3><ul class="audit compact">' + room.log.map(function (x) { return '<li class="a-human"><span class="a-t">' + esc(L(x[0])) + '</span><span class="a-kind">' + T('Access', 'وصول') + '</span><span class="a-who">' + esc(N(x[1])) + '</span><span class="a-what">' + esc(L(x[2])) + '</span></li>'; }).join('') + '</ul><div class="row gap"><button class="btn ghost sm" data-closeroom>' + T('Close room now', 'إغلاق الغرفة الآن') + '</button></div>';
    } else {
      html += '<p>' + T((inRoom.length - excluded.length) + ' approved artefacts mapped to ', 'ستُشارك ' + (inRoom.length - excluded.length) + ' أدلة معتمدة مرتبطة بالحزمة ') + '<code>' + esc(pack.id) + '</code>' + T(' will be shared read-only. ', ' للقراءة فقط. ') + (excluded.length ? '<span class="t-warn">' + T(excluded.length + ' excluded (draft, expiring or expired): ', 'استُبعد ' + excluded.length + ' (مسودة أو قارب على الانتهاء أو منتهٍ): ') + excluded.map(function (e) { return e.id; }).join(', ') + '.</span>' : '') + '</p>' +
        '<div class="row gap wrap"><label class="select-wrap"><span class="muted small">' + T('Audience', 'الجهة') + '</span><select><option>' + esc(L(pack.audience)) + '</option></select></label><label class="select-wrap"><span class="muted small">' + T('Duration', 'المدة') + '</span><select><option>' + T('14 days', '14 يوماً') + '</option><option>' + T('7 days', '7 أيام') + '</option><option>' + T('Visit days only', 'أيام الزيارة فقط') + '</option></select></label><button class="btn" data-openroom>' + icon('lock') + T('Open evidence room', 'فتح غرفة الأدلة') + '</button></div>';
    }
    html += '</section>';
    const kinds = [['all', T('All', 'الكل')], ['agent', T('Agents', 'الوكلاء')], ['human', T('People', 'الأشخاص')], ['guard', T('Policy guard', 'حارس السياسات')]];
    html += '<section class="card audit"><div class="card-head wrap"><h2>' + T('Audit log', 'سجل التدقيق') + '</h2><div class="filters">' + kinds.map(function (k) { return '<a class="fchip' + (f === k[0] ? ' on' : '') + '" href="#/room?f=' + k[0] + '">' + esc(k[1]) + '</a>'; }).join('') + '</div></div><ul class="audit">' +
      AT.audit.filter(function (x) { return f === 'all' || x.kind === f; }).map(AT.auditRow).join('') + '</ul><p class="muted small">' + T('Every agent entry records the model, prompt template version and tool calls, and is attributed to the person who approved its output.', 'يسجل كل قيد آلي النموذج وإصدار قالب التعليمات واستدعاءات الأدوات، ويُنسب إلى الشخص الذي اعتمد مخرجاته.') + '</p></section>';
    el.innerHTML = '<div class="page">' + html + '</div>';
    const who = AT.persona().name;
    const o = el.querySelector('[data-openroom]');
    if (o) o.addEventListener('click', function () {
      const n = inRoom.length - excluded.length, first = inRoom[0] ? inRoom[0].id : '';
      AT.state.room = { pack: key, code: Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.random().toString(36).slice(2, 6).toUpperCase(), expires: '2026-12-11',
        log: [[{ en: 'just now', ar: 'الآن' }, who, { en: 'Room created with ' + n + ' artefacts, read-only', ar: 'أُنشئت الغرفة بـ ' + n + ' دليلاً للقراءة فقط' }],
          [{ en: '+2 min (simulated)', ar: 'بعد دقيقتين (محاكاة)' }, 'Surveyor A. (external, MFA)', { en: 'Viewed ' + first + ' pages 1–3', ar: 'اطّلع على ' + first + ' الصفحات 1–3' }],
          [{ en: '+6 min (simulated)', ar: 'بعد 6 دقائق (محاكاة)' }, 'Surveyor A. (external, MFA)', { en: 'Searched “hand hygiene” and opened 2 artefacts', ar: 'بحث عن «نظافة الأيدي» وفتح دليلين' }]] };
      AT.log(who, 'human', { en: 'Opened the evidence room for ' + pack.id + ' (14 days, read-only)', ar: 'فتح غرفة الأدلة للحزمة ' + pack.id + ' (14 يوماً، قراءة فقط)' });
      AT.refresh();
    });
    const c = el.querySelector('[data-closeroom]');
    if (c) c.addEventListener('click', function () { AT.state.room = null; AT.log(who, 'human', { en: 'Closed the evidence room', ar: 'أغلق غرفة الأدلة' }); AT.refresh(); });
  };

  /* ======================= PACK STUDIO ======================= */
  function row(kind, node, en, ar, impEn, impAr) { return { kind: kind, node: node, what: { en: en, ar: ar }, impact: { en: impEn, ar: impAr } }; }
  const KIND = { added: ['Added', 'إضافة'], reworded: ['Reworded', 'إعادة صياغة'], renumbered: ['Renumbered', 'إعادة ترقيم'], removed: ['Removed', 'حذف'], rule: ['Rule changed', 'تعديل قاعدة'],
    restructured: ['Restructured', 'إعادة هيكلة'], merged: ['Merged', 'دمج'], renamed: ['Renamed', 'إعادة تسمية'], inherited: ['Inheritance check', 'فحص الوراثة'], kept: ['Unchanged', 'دون تغيير'] };
  const CHANGES = {
    gahar: { from: '2025.2', to: '2026.1-draft', source: { en: 'GAHAR publications page (simulated new edition)', ar: 'صفحة إصدارات الهيئة (إصدار جديد محاكى)' }, totals: { changed: 37, added: 9, removed: 3, mappings: 212, hardStops: 4 },
      rows: [row('added', 'GSR.30', 'Workplace violence prevention (new safety requirement)', 'الوقاية من العنف في مكان العمل (متطلب سلامة جديد)', 'New hard stop', 'سبب رفض قاطع جديد'),
        row('reworded', 'IPC.02.2', 'Observation sample raised to 30 opportunities per unit per month', 'رفع عينة الملاحظة إلى 30 فرصة لكل وحدة شهرياً', 'Lookback evidence may fall short', 'قد لا تكفي أدلة فترة الامتثال'),
        row('renumbered', 'QPI.03 → QPI.04', 'Incident management moved after risk management', 'نُقلت إدارة الحوادث بعد إدارة المخاطر', 'Mappings re-pointed automatically', 'أُعيد توجيه الروابط تلقائياً'),
        row('removed', 'CAI.02.3', 'Merged into CAI.02.2', 'دُمج في CAI.02.2', '2 mappings to re-check', 'رابطان يحتاجان مراجعة'),
        row('rule', 'decision-2', '“or” replaced by “and” for the chapter floor', 'استُبدل «أو» بـ«و» في الحد الأدنى للفصول', 'Resolves the review flag; may lower the predicted outcome', 'يحسم ملاحظة المراجعة، وقد يخفض النتيجة المتوقعة')] },
    naqaae: { from: 'programme-standards@2009', to: 'programme-standards@2022r', source: { en: 'NAQAAE programme standards, 2nd edition (July 2022)', ar: 'معايير البرامج الصادرة عن الهيئة، الإصدار الثاني (يوليو 2022)' }, totals: { changed: 51, added: 20, removed: 11, mappings: 96, hardStops: 0 },
      rows: [row('restructured', 'domains', '11 standards and 31 indicators became 7 standards and 51 indicators', 'تحولت 11 معياراً و31 مؤشراً إلى 7 معايير و51 مؤشراً', 'Whole tree re-mapped', 'إعادة ربط الهيكل بالكامل'),
        row('merged', 'PS-03', 'Teaching and assessment are now one standard: teaching, learning and assessment', 'أصبح التدريس والتقويم معياراً واحداً: التعليم والتعلم والتقويم', 'Evidence carried over', 'نُقلت الأدلة'),
        row('added', 'PS-02', 'Programme design must adopt NARS or another approved reference', 'يجب أن يتبنى تصميم البرنامج المعايير المرجعية أو مرجعاً معتمداً آخر', 'Reference set required', 'تلزم مجموعة مرجعية'),
        row('added', 'PS-07.6', 'External benchmarking indicator', 'مؤشر المقارنة المرجعية الخارجية', 'New gap for the MBBCh programme', 'فجوة جديدة لبرنامج الطب والجراحة')] },
    egea: { from: 'gem.uae@2.0-2018', to: 'gem.uae@2.1', source: { en: 'Parent model update (UAE GEM 2.1)', ar: 'تحديث النموذج الأصل (النموذج الإماراتي 2.1)' }, totals: { changed: 12, added: 3, removed: 2, mappings: 0, hardStops: 0 },
      rows: [row('renamed', 'pillars', 'Pillar names changed in the parent model', 'تغيرت أسماء المحاور في النموذج الأصل', 'Parent only', 'في النموذج الأصل فقط'),
        row('inherited', 'egea.entity@2026', 'The national profile overrides pillar names; nothing propagates until the award secretariat adopts it', 'يتجاوز الملف الوطني أسماء المحاور، ولا ينتقل أي تغيير حتى تعتمده الأمانة الفنية للجائزة', 'Change Watch keeps watching', 'يواصل مراقب التغييرات المتابعة'),
        row('kept', 'C10', 'Risk management and business continuity is Egypt-specific and unaffected', 'معيار إدارة المخاطر واستمرارية الأعمال خاص بمصر ولا يتأثر', '—', '—')] }
  };
  AT.views.studio = function (el, q) {
    const pack = AT.pack(), key = pack.key, tab = q.tab || 'rules';
    const tabs = [['rules', T('Scoring and rules', 'التقييم والقواعد')], ['tests', T('Tests and validator', 'الاختبارات والمدقق')], ['change', T('Change Watch', 'مراقب التغييرات')], ['anatomy', T('Pack anatomy', 'بنية الحزمة')], ['cross', T('Crosswalks', 'جداول المقابلة')]];
    let html = AT.pageHead(U.t('studio'), '<code>' + esc(pack.id + '@' + pack.version) + '</code> · ' + T('Frameworks are data, not code. A Pack is a signed, versioned bundle the engine executes, so adding a framework is a content release, not an engineering project.', 'الأطر بيانات وليست برمجيات. الحزمة ملف موقّع له إصدار ينفذه المحرك، فإضافة إطار جديد إصدار محتوى وليست مشروعاً برمجياً.'));
    html += '<div class="tabs studio-tabs" role="tablist">' + tabs.map(function (t) { return '<a role="tab" aria-selected="' + (t[0] === tab) + '" class="' + (t[0] === tab ? 'on' : '') + '" href="#/studio?tab=' + t[0] + '">' + esc(t[1]) + '</a>'; }).join('') + '</div>';
    if (tab === 'rules') {
      const rulesY = 'outcomes: [' + Object.keys(pack.outcomes).join(', ') + ']\nrules:     # ordered; first match wins\n' + pack.rules.map(function (r) { return '  - id: ' + r.id + '\n    when: ' + r.expr.replace(/\n/g, '\n          ') + '\n    outcome: ' + r.outcome + (r.hardStop ? '\n    hard_stop: true' : '') + (r.validity ? '\n    validity: ' + r.validity : '') + (r.post ? '\n    post_decision: "' + r.post.en + '"' : ''); }).join('\n');
      html += '<div class="grid-2"><section class="card"><div class="card-head"><h2>scoring.yaml</h2>' + U.chip(L(pack.strategyLabel)) + '</div><pre class="code" dir="ltr">' + esc(pack.yaml.scoring) + '</pre></section><section class="card"><div class="card-head"><h2>decisions.yaml</h2>' + U.chip(T(pack.rules.length + ' rules', pack.rules.length + ' قواعد')) + '</div><pre class="code" dir="ltr">' + esc(rulesY) + '</pre>' + (pack.reviewFlag ? '<p class="note warn">' + icon('flag') + '<span>' + esc(L(pack.reviewFlag)) + '</span></p>' : '') + (pack.panelOutcomes ? '<p class="note">' + icon('users') + '<span>' + T('Panel recommendation (made by people, not computed): ', 'توصية اللجنة (يقررها أشخاص ولا تُحسب): ') + pack.panelOutcomes.map(function (o) { return esc(L(o)); }).join(' · ') + '</span></p>' : '') + '</section></div>' +
        '<section class="card"><div class="card-head"><h2>lifecycle.yaml</h2></div><pre class="code" dir="ltr">' + esc(pack.yaml.lifecycle) + '</pre></section>';
    } else if (tab === 'tests') {
      const res = AT.engine.runTests(pack);
      const nPass = res.filter(function (t) { return t.pass; }).length;
      html += '<section class="card"><div class="card-head"><h2>tests/decisions.yaml</h2>' + U.badge(T(nPass + ' of ' + res.length + ' pass', 'نجح ' + nPass + ' من ' + res.length), nPass === res.length ? 'good' : 'crit') + '</div><p class="muted small">' + T('These fixtures run in your browser through the same engine that powers every screen in this demo.', 'تُنفَّذ هذه الحالات في متصفحك عبر المحرك نفسه الذي يشغّل كل شاشات هذا العرض.') + '</p><div class="table-wrap"><table class="tbl"><thead><tr><th>' + T('Fixture', 'الحالة') + '</th><th>' + T('Given', 'المُعطى') + '</th><th>' + T('Expected', 'المتوقع') + '</th><th>' + T('Result', 'الناتج') + '</th><th>' + T('Rule', 'القاعدة') + '</th><th>' + T('Status', 'الحالة') + '</th></tr></thead><tbody>' +
        res.map(function (t) { return '<tr><td>' + esc(L(t.name)) + '</td><td><code class="small" dir="ltr">' + esc(JSON.stringify(t.given)) + '</code></td><td><code>' + esc(t.expect) + '</code></td><td><code>' + esc(t.got) + '</code></td><td><code>' + esc(t.rule) + '</code></td><td>' + (t.pass ? U.badge(T('Pass', 'ناجح'), 'good') : U.badge(T('Fail', 'فاشل'), 'crit')) + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
        '<section class="card"><div class="card-head"><h2>' + T('Validator', 'المدقق') + '</h2></div><div class="row gap"><button class="btn" data-validate>' + icon('play') + T('Run validator', 'تشغيل المدقق') + '</button></div><div class="val-out"></div></section>';
    } else if (tab === 'change') {
      const c = CHANGES[key], cs = AT.state.change && AT.state.change.pack === key ? AT.state.change : null;
      html += '<section class="card"><div class="card-head"><h2>' + esc(N('Change Watch')) + '</h2>' + U.chip('L1') + '</div><p><b>' + T('Detected:', 'رُصد:') + '</b> ' + esc(L(c.source)) + ' · <code>' + esc(c.from) + '</code> → <code>' + esc(c.to) + '</code></p>' +
        (!cs ? '<div class="row gap"><button class="btn" data-ingest>' + icon('bot') + T('Run Framework Ingestion in diff mode', 'تشغيل وكيل استيعاب الأطر بنمط المقارنة') + '</button></div><div class="ing-out"></div>' : diffHtml(c, cs)) + '</section>';
    } else if (tab === 'anatomy') {
      let nodes = 0, scorable = 0;
      pack.scopes.forEach(function (s) { const st = s.tree.slice(); while (st.length) { const n = st.shift(); nodes++; if (n.children) st.push.apply(st, n.children); else scorable++; } });
      const packY = 'id: ' + pack.id + '\nversion: ' + pack.version + (pack.extends ? '\nextends: ' + pack.extends : '') + '\ntitle: { en: "' + pack.title.en + '", ar: "' + pack.title.ar + '" }\npublisher: { en: "' + pack.regulator.en + '", ar: "' + pack.regulator.ar + '" }\nlicence:\n  text_included: false    # tenant loads licensed text\nlocale: [ar, en]\nengine_min_version: 1.0';
      html += '<div class="grid-2"><section class="card"><div class="card-head"><h2>' + T('Bundle', 'الحزمة') + '</h2>' + U.chip(T(nodes + ' nodes · ' + scorable + ' scorable', nodes + ' عنصراً · ' + scorable + ' قابلاً للتقييم')) + '</div><pre class="code" dir="ltr">' + esc('pack/\n├── pack.yaml\n├── structure.yaml\n├── scopes.yaml          # ' + pack.scopes.length + ' scope(s)\n├── requirements/\n├── evidence_specs.yaml\n├── scoring.yaml         # ' + pack.strategy + '\n├── decisions.yaml       # ' + pack.rules.length + ' rules\n├── lifecycle.yaml\n├── obligations.yaml     # ' + pack.obligations.length + '\n├── submissions/         # ' + pack.submission.length + ' sections\n' + (pack.nars ? '├── reference_sets/      # nars.medicine\n' : '') + '├── crosswalks/\n└── tests/               # ' + pack.tests.length + ' fixtures') + '</pre></section><section class="card"><div class="card-head"><h2>pack.yaml</h2></div><pre class="code" dir="ltr">' + esc(packY) + '</pre><h3 class="sub-h">structure.yaml</h3><pre class="code" dir="ltr">' + esc(pack.yaml.structure) + '</pre></section></div>' +
        '<section class="card"><p class="muted small">' + esc(L(pack.disclaimer)) + '</p></section>';
    } else {
      html += '<section class="card"><div class="card-head"><h2>' + T('Common control library', 'مكتبة الضوابط المشتركة') + '</h2><span class="muted small">' + T('N frameworks need N crosswalks through controls, not N²', 'عدد N من الأطر يحتاج N جدول مقابلة عبر الضوابط، لا N²') + '</span></div><div class="table-wrap"><table class="tbl"><thead><tr><th>' + T('Control', 'الضابط') + '</th>' + ['gahar', 'naqaae', 'egea'].map(function (k) { return '<th>' + AT.packChip(k) + '</th>'; }).join('') + '<th>' + T('Evidence attached', 'الأدلة المرفقة') + '</th></tr></thead><tbody>' +
        AT.controls.map(function (c) {
          const ev = AT.state.evidence.filter(function (e) { return e.maps.some(function (m) { return c.maps[m.pack] && m.code.indexOf(c.maps[m.pack][0]) === 0; }); });
          return '<tr><td><b>' + esc(L(c.name)) + '</b><br><code class="muted">' + c.id + '</code></td>' + ['gahar', 'naqaae', 'egea'].map(function (k) { return '<td><code>' + c.maps[k].join(', ') + '</code> <span class="muted small">' + (k === 'gahar' && c.id === 'CTRL-FEEDBACK' ? N('full') : N('partial')) + '</span></td>'; }).join('') + '<td>' + T(ev.length + ' artefacts', ev.length + ' أدلة') + '</td></tr>';
        }).join('') + '</tbody></table></div><pre class="code" dir="ltr">' + esc('crosswalk:\n  from: gahar.hospital@2025.2\n  to: control-library@1.0\n  mappings:\n    - { from: "WFM.*", to: CTRL-HR-COMPETENCY, strength: partial }\n    - { from: "QPI.*", to: CTRL-QMS,           strength: full }\n    - { from: "PCC.03", to: CTRL-FEEDBACK,     strength: full }') + '</pre></section>';
    }
    el.innerHTML = '<div class="page">' + html + '</div>';
    const v = el.querySelector('[data-validate]');
    if (v) v.addEventListener('click', function () {
      const res = AT.engine.runTests(pack);
      const nPass = res.filter(function (t) { return t.pass; }).length;
      let nodes = 0; pack.scopes.forEach(function (s) { const st = s.tree.slice(); while (st.length) { const n = st.shift(); nodes++; if (n.children) st.push.apply(st, n.children); } });
      U.stream(el.querySelector('.val-out'), [
        { k: 'tool', text: T('Schema check: ' + nodes + ' nodes conform to ', 'فحص البنية: ' + nodes + ' عنصراً مطابقة لـ ') + '<code>structure.levels</code>' },
        { k: 'ok', text: T('No unreachable nodes; every scorable node has an evidence spec', 'لا عناصر معزولة، ولكل عنصر قابل للتقييم مواصفات أدلة') },
        { k: 'ok', text: key === 'egea' ? T('Pillar weights sum to 100 (60 + 20 + 20); criterion weights flagged as unconfirmed', 'مجموع أوزان المحاور 100 (60 + 20 + 20)، مع الإشارة إلى أن أوزان المعايير غير مؤكدة') : T('Aggregation functions resolve at every level', 'دوال التجميع معرّفة في كل مستوى') },
        { k: 'ok', text: T('Decision rules cover the full score range (the last rule is a fallback)', 'قواعد القرار تغطي النطاق الكامل للدرجات (القاعدة الأخيرة افتراضية)') },
        { k: nPass === res.length ? 'ok' : 'warn', text: T(nPass + ' of ' + res.length + ' fixtures pass', 'نجحت ' + nPass + ' من ' + res.length + ' حالات') },
        { k: 'gate', text: T('Ready to sign. Decision rules need two-person approval before publishing.', 'جاهزة للتوقيع. تحتاج قواعد القرار إلى موافقة شخصين قبل النشر.') }
      ]);
    });
    const ing = el.querySelector('[data-ingest]');
    if (ing) ing.addEventListener('click', function () {
      ing.disabled = true;
      const c = CHANGES[key];
      U.stream(el.querySelector('.ing-out'), [
        { k: 'tool', text: '<code>parser.layout</code> · ' + T('headings, numbered codes and tables extracted (Arabic and English)', 'استُخرجت العناوين والرموز المرقمة والجداول (بالعربية والإنجليزية)') },
        { k: 'tool', text: T('Hierarchy induction: node types and codes proposed for ', 'استنتاج الهيكل: اقتُرحت أنواع العناصر ورموزها لـ ') + '<code>structure</code>' },
        { k: 'tool', text: T('Requirement extraction: statements, intent, evidence items, survey methods', 'استخراج المتطلبات: النصوص والغرض وعناصر الأدلة وطرق التقييم') },
        { k: 'warn', text: T('Rule extraction: scoring tables and decision rules proposed as code, each with its source passage (human verification required)', 'استخراج القواعد: اقتُرحت جداول التقييم وقواعد القرار كرموز برمجية مع المقطع المصدر لكل منها (يلزم تحقق بشري)') },
        { k: 'tool', text: '<code>pack.validate</code> · ' + T('passes with ' + (c.totals.added ? 2 : 0) + ' unresolved items', 'ناجح مع ' + (c.totals.added ? 2 : 0) + ' بنود معلقة') },
        { k: 'ok', text: '<code>pack.diff</code> · ' + T(c.totals.changed + ' requirements changed, ' + c.totals.added + ' added, ' + c.totals.removed + ' removed', 'تغيّر ' + c.totals.changed + ' متطلباً، وأُضيف ' + c.totals.added + '، وحُذف ' + c.totals.removed) },
        { k: 'gate', text: T('Pack Author review and two-person approval of decision rules', 'مراجعة مؤلف الحزمة وموافقة شخصين على قواعد القرار') }
      ], function () { AT.state.change = { pack: key, approvals: 0 }; AT.log('Framework Ingestion Agent', 'agent', { en: 'Drafted ' + c.to + ' with a diff against ' + c.from, ar: 'أعدّ مسودة ' + c.to + ' مع مقارنة بـ ' + c.from }, 'ingestion@0.9.4'); AT.refresh(); });
    });
    const apr = el.querySelector('[data-approve-pack]');
    if (apr) apr.addEventListener('click', function () { AT.state.change.approvals++; const n = AT.state.change.approvals; AT.log(n === 1 ? AT.persona().name : 'Second reviewer (simulated)', 'human', { en: 'Approved decision rules for ' + CHANGES[key].to + ' (' + n + ' of 2)', ar: 'وافق على قواعد القرار للإصدار ' + CHANGES[key].to + ' (' + n + ' من 2)' }); AT.refresh(); });
  };
  function diffHtml(c, cs) {
    const t = c.totals;
    return '<div class="kpi-strip">' + AT.kpi(T('Requirements changed', 'متطلبات تغيرت'), t.changed, T(t.added + ' added · ' + t.removed + ' removed', 'أُضيف ' + t.added + ' · حُذف ' + t.removed)) + AT.kpi(T('Mappings to re-check', 'روابط تحتاج مراجعة'), t.mappings, T('in this tenant', 'في هذه المؤسسة'), t.mappings ? 'warn' : null) + AT.kpi(T('New hard stops', 'أسباب رفض قاطع جديدة'), t.hardStops, T('safety-requirement rules', 'قواعد متطلبات السلامة'), t.hardStops ? 'crit' : null) + '</div>' +
      '<div class="table-wrap"><table class="tbl"><thead><tr><th>' + T('Change', 'التغيير') + '</th><th>' + T('Node', 'العنصر') + '</th><th>' + T('What changed', 'ما الذي تغير') + '</th><th>' + T('Tenant impact', 'الأثر على المؤسسة') + '</th></tr></thead><tbody>' + c.rows.map(function (r) { return '<tr><td>' + U.chip(T(KIND[r.kind][0], KIND[r.kind][1])) + '</td><td><code>' + esc(r.node) + '</code></td><td>' + esc(L(r.what)) + '</td><td class="muted">' + esc(L(r.impact)) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="row gap wrap">' + (cs.approvals < 2 ? '<button class="btn" data-approve-pack>' + icon('check') + T('Approve decision rules (' + cs.approvals + ' of 2)', 'الموافقة على قواعد القرار (' + cs.approvals + ' من 2)') + '</button><span class="muted small">' + T('Two-person rule for decision logic', 'قاعدة الشخصين لمنطق القرار') + '</span>' : U.badge(T('Published as ' + c.to + '; tenant cycles stay pinned to ' + c.from + ' until migrated', 'نُشر بالإصدار ' + c.to + '، وتبقى دورات المؤسسة على ' + c.from + ' حتى الترحيل'), 'good')) + '</div>';
  }

  /* ======================= EVIDENCE-OWNER MOBILE APP ======================= */
  AT.views.owner = function (el, q) {
    const ar = (q.l || 'ar') === 'ar';
    const done = AT.state.ownerDone;
    const t = ar ? {
      hi: 'مرحباً سمر', tasks: 'مهامك اليوم', title: 'ارفعي تدقيق نظافة الأيدي لشهر نوفمبر — العناية المركزة', why: 'لماذا؟ هذا الدليل مرتبط بمتطلب السلامة GSR.22. ما دام «غير مستوفى» يُرفض اعتماد المستشفى مهما كانت النتيجة الكلية.', due: 'الموعد: 10 ديسمبر', btn: 'التقطي صورة أو ارفعي ملفاً', t2: 'أكّدي ربط ملخص الخروج بالمعيار ACT.03', t3: 'وقّعي على جدول المناوبات المحدّث', ok: 'تم. أُضيف الدليل وصُنّف تلقائياً', took: 'استغرق دقيقة و40 ثانية', impact: 'لم يعد متطلب GSR.22 «غير مستوفى».', tag: 'متطلب سلامة'
    } : {
      hi: 'Hello Samar', tasks: 'Your tasks today', title: 'Upload the November hand-hygiene audit — ICU', why: 'Why? This evidence is tied to safety requirement GSR.22. While it stays “Not met”, the hospital is rejected whatever its overall score.', due: 'Due 10 Dec', btn: 'Take a photo or upload a file', t2: 'Confirm the discharge-summary mapping to ACT.03', t3: 'Sign the updated shift roster', ok: 'Done. Evidence added and classified', took: 'Took 1 min 40 s', impact: 'GSR.22 is no longer “Not met”.', tag: 'Safety requirement'
    };
    let phone = '<div class="phone" dir="' + (ar ? 'rtl' : 'ltr') + '" lang="' + (ar ? 'ar' : 'en') + '"><div class="ph-screen"><div class="ph-top">' + AT.logo() + '<b>' + t.hi + '</b><span class="av sm">' + (ar ? 'س إ' : 'SI') + '</span></div><p class="ph-sub">' + t.tasks + '</p>';
    if (!done) {
      phone += '<div class="ph-task main"><span class="ph-tag">' + t.tag + ' · GSR.22</span><h3>' + t.title + '</h3><p>' + t.why + '</p><p class="ph-due">' + icon('calendar') + t.due + '</p><button class="ph-btn" data-upload>' + icon('upload') + t.btn + '</button><div class="ph-run"></div></div>';
    } else {
      phone += '<div class="ph-task ok"><h3>' + icon('check') + t.ok + '</h3><p>' + t.took + '</p><p>' + t.impact + '</p></div>';
    }
    phone += '<div class="ph-task"><h4>' + t.t2 + '</h4></div><div class="ph-task"><h4>' + t.t3 + '</h4></div></div></div>';

    const r = AT.evalPack('gahar'), ipc = r.nodes['IPC.02.2'];
    let html = AT.pageHead(U.t('owner'), T('For department heads and head nurses who are not quality professionals. The PRD target is a two-minute task on mobile, in Arabic, with the reason it matters.', 'لرؤساء الأقسام ورؤساء التمريض من غير المتخصصين في الجودة. مستهدف وثيقة المتطلبات مهمة لا تتجاوز دقيقتين على الجوال، بالعربية، مع توضيح سبب أهميتها.'),
      '<div class="seg" aria-label="' + T('App language', 'لغة التطبيق') + '"><a class="' + (ar ? 'on' : '') + '" href="#/owner?l=ar">' + T('Arabic app', 'التطبيق بالعربية') + '</a><a class="' + (ar ? '' : 'on') + '" href="#/owner?l=en">' + T('English app', 'التطبيق بالإنجليزية') + '</a></div>');
    html += '<div class="owner-layout">' + phone + '<div class="owner-side"><section class="card"><h3>' + T('What makes this a two-minute task', 'ما الذي يجعلها مهمة دقيقتين') + '</h3><ul class="ticks small"><li>' + T('The Action Orchestrator wrote the request in plain Arabic, with the reason and the deadline.', 'كتب منسق الإجراءات الطلب بعربية واضحة مع السبب والموعد.') + '</li><li>' + T('One button: camera or file, with resumable uploads on mobile data.', 'زر واحد للكاميرا أو الملف، مع رفع يُستأنف عند انقطاع بيانات الجوال.') + '</li><li>' + T('The Evidence Librarian classifies, dates and maps the file; the nurse never sees a requirement code unless she wants to.', 'يصنّف أمين الأدلة الملف ويؤرخه ويربطه، ولا ترى الممرضة رمز المتطلب إلا إن أرادت.') + '</li><li>' + T('The confirmation shows the impact, which keeps owners engaged (target: 60% of owners active each week).', 'يُظهر التأكيد أثر المهمة، ما يحافظ على تفاعل المالكين (المستهدف: 60% من المالكين نشطون أسبوعياً).') + '</li></ul></section>' +
      '<section class="card"><h3>' + T('Live effect on the hospital', 'الأثر المباشر على المستشفى') + '</h3><dl class="meta-grid one"><div><dt>' + esc(L(AT.packs.gahar.short)) + '</dt><dd>' + r.overall.toFixed(1) + '% · ' + U.outcomeBadge(r.decision.outcome) + '</dd></div><div><dt>IPC.02.2 (GSR.22)</dt><dd>' + U.levelBadge(AT.packs.gahar, ipc.level) + ' · ' + T('pooled compliance ', 'الالتزام المجمّع ') + Math.round(ipc.ratio * 100) + '%</dd></div></dl><div class="row gap"><a class="btn ghost sm" href="#/readiness" data-setpack="gahar">' + T('Open hospital readiness', 'فتح جاهزية المستشفى') + '</a></div></section></div></div>';
    el.innerHTML = '<div class="page">' + html + '</div>';
    const up = el.querySelector('[data-upload]');
    if (up) up.addEventListener('click', function () {
      up.disabled = true;
      U.stream(el.querySelector('.ph-run'), [
        { k: 'tool', text: ar ? 'جارٍ الرفع… 2.1 ميجابايت' : 'Uploading… 2.1 MB' },
        { k: 'ok', text: ar ? 'صُنّف: سجل تدقيق · 26 نوفمبر 2026 · 150 من 180 (83%)' : 'Classified: audit record · 26 Nov 2026 · 150/180 (83%)' },
        { k: 'ok', text: ar ? 'رُبط بالبند IPC.02.2 (الثقة 0.96، تلقائياً)' : 'Mapped to IPC.02.2 (0.96, applied automatically)' }
      ], function () {
        const id = AT.nextEvidenceId();
        AT.state.evidence.unshift({ id: id, title: { en: 'Hand Hygiene Re-audit — ICU, Nov 2026', ar: 'إعادة تدقيق نظافة الأيدي — العناية المركزة، نوفمبر 2026' }, type: 'Audit record', owner: 'Samar Ibrahim', unit: 'ICU', date: '2026-11-26', review: '2027-02-26', state: 'approved', lang: 'ar', pages: 3, fresh: true,
          snippet: { en: '150 of 180 observed opportunities compliant (83%). Signed by the ICU head nurse and the IPC nurse.', ar: '150 من 180 فرصة ملاحظة ملتزمة (83%). موقّع من رئيسة تمريض العناية المركزة وممرضة مكافحة العدوى.' }, maps: [{ pack: 'gahar', code: 'IPC.02.2', strength: 'full', conf: 0.96, by: 'auto (L1)' }] });
        AT.addHH(id, 150, 180);
        AT.state.ownerDone = true;
        const a = AT.state.actions.find(function (x) { return x.id === 'A-301'; }); if (a && a.status === 'doing') a.status = 'verify';
        AT.log('Samar Ibrahim', 'human', { en: 'Uploaded ' + id + ' from mobile (1 min 40 s)', ar: 'رفعت ' + id + ' من الجوال (دقيقة و40 ثانية)' }, { en: 'owner app', ar: 'تطبيق المالك' });
        AT.log('Evidence Librarian', 'agent', { en: 'Auto-mapped ' + id + ' → IPC.02.2 (0.96)', ar: 'ربط تلقائياً ' + id + ' ← IPC.02.2 (0.96)' }, 'L1');
        AT.refresh();
      });
    });
  };
})(window.AT);
