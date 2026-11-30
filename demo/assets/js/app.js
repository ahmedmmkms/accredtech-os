/* AccredTech OS demo — app shell: state, router, framework switcher, personas, guided tour. */
window.AT = window.AT || {};
(function (AT) {
  'use strict';
  const U = AT.ui, esc = U.esc, icon = U.icon, T = U.T, L = U.L, N = U.N;
  AT.views = AT.views || {};

  const STORE = 'accredtech-demo-v2';
  function load() { try { return JSON.parse(localStorage.getItem(STORE) || '{}'); } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(STORE, JSON.stringify({ pack: AT.state.pack, persona: AT.state.persona, lang: AT.state.lang, theme: AT.state.theme, scope: AT.state.scope, hideInfo: AT.state.hideInfo })); } catch (e) { /* private mode */ } }

  function freshState(saved) {
    const qLang = (location.search.match(/[?&]lang=(ar|en)/) || [])[1];
    return {
      pack: saved.pack || 'gahar', persona: saved.persona || 'karim', lang: qLang || saved.lang || 'en', theme: saved.theme || 'auto',
      scope: saved.scope || { gahar: 0, naqaae: 0, egea: 0 }, hideInfo: !!saved.hideInfo,
      fast: /[?&]fast/.test(location.search),
      live: { gahar: {}, naqaae: {}, egea: {} },
      whatIf: { gahar: {}, naqaae: {}, egea: {} },
      evidence: AT.evidence.slice(), inbox: AT.inbox.slice(), findings: {}, actions: JSON.parse(JSON.stringify(AT.actions)),
      snapshots: AT.history.snapshots.slice(), agentOff: {}, ceilings: {}, room: null, drafts: {}, approvals: {}, obligations: [], ownerDone: false, tour: null, change: null
    };
  }
  AT.state = freshState(load());

  AT.pack = function (k) { return AT.packs[k || AT.state.pack]; };
  AT.evalPack = function (k, extra) {
    const key = k || AT.state.pack, p = AT.packs[key];
    return AT.engine.evaluate(p, AT.state.scope[key] || 0, Object.assign({}, AT.state.live[key], extra || {}));
  };
  AT.persona = function () { return AT.personas.find(function (p) { return p.id === AT.state.persona; }); };
  /** Append to the audit log. `what` and `meta` may be { en, ar }. */
  AT.log = function (who, kind, what, meta) {
    const d = new Date(), pad = function (n) { return (n < 10 ? '0' : '') + n; };
    AT.audit.unshift({ t: AT.TODAY + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()), who: who, kind: kind, what: what, meta: meta || '' });
  };
  AT.mapsFor = function (packKey, code) {
    return AT.state.evidence.filter(function (e) { return e.maps.some(function (m) { return m.pack === packKey && (m.code === code || m.code.indexOf(code + '.') === 0); }); });
  };

  /* ---------- Routing ---------- */
  function parse() {
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('?');
    const q = {};
    (parts[1] || '').split('&').forEach(function (kv) { if (!kv) return; const p = kv.split('='); q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); });
    return { view: parts[0] || 'overview', q: q };
  }
  AT.go = function (view, q) {
    const qs = q ? '?' + Object.keys(q).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(q[k]); }).join('&') : '';
    const target = '#/' + view + qs;
    if (location.hash === target) render(); else location.hash = target;
  };
  AT.setPack = function (k, silent) {
    if (!AT.packs[k]) return;
    AT.state.pack = k; save();
    if (!silent) render();
  };
  AT.refresh = function () { render(); };

  const NAV = [
    ['g_command', [['overview', 'home'], ['readiness', 'gauge']]],
    ['g_prepare', [['explorer', 'layers'], ['evidence', 'file'], ['actions', 'kanban'], ['selfstudy', 'pen']]],
    ['g_ai', [['agents', 'bot'], ['survey', 'clipboard']]],
    ['g_govern', [['cycle', 'clock'], ['room', 'shield'], ['studio', 'package']]],
    ['g_mobile', [['owner', 'phone']]]
  ];

  function shell() {
    const st = AT.state, packs = ['gahar', 'naqaae', 'egea'];
    const per = AT.persona();
    document.documentElement.lang = st.lang;
    document.documentElement.dir = st.lang === 'ar' ? 'rtl' : 'ltr';
    if (st.theme === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', st.theme);
    const cur = parse().view;
    return '<a class="skip" href="#view">' + T('Skip to content', 'انتقل إلى المحتوى') + '</a><div class="app">' +
      '<aside class="side" id="side">' +
      '<div class="brand">' + logo() + '<div><b>AccredTech OS</b><small>' + esc(U.t('demo')) + '</small></div></div>' +
      '<div class="side-label">' + esc(U.t('framework')) + '</div><div class="fw-switch" role="radiogroup" aria-label="' + esc(U.t('framework')) + '">' +
      packs.map(function (k) {
        const p = AT.packs[k], r = AT.evalPack(k);
        return '<button role="radio" aria-checked="' + (st.pack === k) + '" class="fw-btn' + (st.pack === k ? ' on' : '') + '" data-setpack="' + k + '" style="--acc:' + p.accent + '">' +
          '<span class="fw-mark"></span><span class="fw-txt"><b>' + esc(L(p.short)) + '</b><small>' + esc(L(p.sector)) + '</small></span><span class="fw-val">' + r.overall.toFixed(0) + '%</span></button>';
      }).join('') + '</div>' +
      '<nav class="nav" aria-label="' + T('Main', 'القائمة الرئيسية') + '">' + NAV.map(function (g) {
        return '<div class="side-label">' + esc(U.t(g[0])) + '</div>' + g[1].map(function (n) {
          return '<a href="#/' + n[0] + '" class="nav-link' + (cur === n[0] ? ' on' : '') + '" ' + (cur === n[0] ? 'aria-current="page"' : '') + '>' + icon(n[1]) + '<span>' + esc(U.t(n[0])) + '</span></a>';
        }).join('');
      }).join('') + '</nav>' +
      '<div class="side-foot"><button class="side-link" data-about>' + icon('info') + T('About this demo', 'عن هذا العرض') + '</button></div>' +
      '</aside><div class="scrim" data-closeside></div>' +
      '<div class="main"><header class="top">' +
      '<button class="icon-btn menu-btn" data-openside aria-label="' + T('Menu', 'القائمة') + '">' + icon('menu') + '</button>' +
      '<div class="crumb"><span class="tenant">' + esc(L(AT.tenant.name)) + '</span><span class="sep">/</span><span class="pk" style="--acc:' + AT.pack().accent + '"><i></i>' + esc(L(AT.pack().title)) + '</span></div>' +
      '<div class="top-actions">' +
      '<button class="btn ghost sm tour-btn" data-tour>' + icon('route') + '<span>' + esc(U.t('tour')) + '</span></button>' +
      '<button class="btn ghost sm lang-btn" data-lang lang="' + (st.lang === 'ar' ? 'en' : 'ar') + '" aria-label="' + (st.lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية') + '">' + (st.lang === 'ar' ? 'English' : 'العربية') + '</button>' +
      '<button class="icon-btn" data-theme aria-label="' + T('Toggle dark mode', 'تبديل الوضع الداكن') + '">' + icon(isDark() ? 'sun' : 'moon') + '</button>' +
      '<button class="persona-btn" data-personas aria-haspopup="dialog"><span class="av">' + esc(U.ar() ? per.initialsAr : per.initials) + '</span><span class="pn"><small>' + esc(U.t('persona')) + '</small><b>' + esc(N(per.name)) + '</b></span>' + icon('down') + '</button>' +
      '</div></header>' + infoBar() + '<main id="view" tabindex="-1"></main></div></div><div id="tour-layer"></div>';
  }
  function infoBar() {
    if (AT.state.hideInfo || AT.state.fast) return '';
    return '<div class="info-bar" role="note">' + icon('info') + '<span>' + T('Concept demo with a fictional tenant, simulated agents and a real scoring engine. Nothing leaves your browser.', 'عرض توضيحي لمؤسسة افتراضية، بوكلاء محاكاة ومحرك تقييم حقيقي. لا تغادر أي بيانات متصفحك.') + '</span>' +
      '<button class="link-btn" data-tour>' + T('Take the guided tour', 'ابدأ الجولة الإرشادية') + '</button><button class="icon-btn sm" data-hideinfo aria-label="' + T('Dismiss', 'إخفاء') + '">' + icon('x') + '</button></div>';
  }
  function isDark() { return AT.state.theme === 'dark' || (AT.state.theme === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); }
  function logo() { return '<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="6" fill="#2f6fe4"/><path d="M9 22l7-13 7 13M11.8 17h8.4" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  AT.logo = logo;

  function render() {
    const r = parse();
    const root = document.getElementById('root');
    root.innerHTML = shell();
    const v = AT.views[r.view] || AT.views.overview;
    const el = document.getElementById('view');
    try { v(el, r.q); } catch (err) { el.innerHTML = '<div class="page"><div class="card"><h2>' + T('Something went wrong', 'حدث خطأ') + '</h2><pre>' + esc(err.stack || err) + '</pre></div></div>'; console.error(err); }
    U.wireChart(el);
    document.title = U.t(r.view) + ' · AccredTech OS';
    if (AT.state.tour != null) drawTour();
  }

  /* ---------- Global interactions ---------- */
  document.addEventListener('click', function (e) {
    const t = e.target.closest('[data-setpack],[data-go],[data-lang],[data-theme],[data-personas],[data-persona],[data-tour],[data-openside],[data-closeside],[data-about],[data-reset],[data-hideinfo]');
    if (!t) return;
    if (t.dataset.setpack) { AT.setPack(t.dataset.setpack); closeSide(); }
    else if (t.dataset.go) { e.preventDefault(); const p = t.dataset.go.split('?'); const q = {}; (p[1] || '').split('&').forEach(function (kv) { if (kv) { const a = kv.split('='); q[a[0]] = decodeURIComponent(a[1]); } }); if (t.dataset.gopack) AT.state.pack = t.dataset.gopack; AT.go(p[0], p[1] ? q : null); }
    else if (t.hasAttribute('data-lang')) { AT.state.lang = AT.state.lang === 'ar' ? 'en' : 'ar'; save(); render(); }
    else if (t.hasAttribute('data-theme')) { AT.state.theme = isDark() ? 'light' : 'dark'; save(); render(); }
    else if (t.hasAttribute('data-personas')) personaMenu();
    else if (t.dataset.persona) { switchPersona(t.dataset.persona); }
    else if (t.hasAttribute('data-tour')) startTour();
    else if (t.hasAttribute('data-openside')) document.body.classList.add('side-open');
    else if (t.hasAttribute('data-closeside')) closeSide();
    else if (t.hasAttribute('data-about')) about();
    else if (t.hasAttribute('data-hideinfo')) { AT.state.hideInfo = true; save(); render(); }
    else if (t.hasAttribute('data-reset')) { const s = load(); AT.state = freshState(s); U.closeModal(); render(); U.toast(T('Demo state reset', 'أُعيد ضبط العرض'), 'good'); }
  });
  function closeSide() { document.body.classList.remove('side-open'); }
  window.addEventListener('hashchange', function () { closeSide(); render(); window.scrollTo(0, 0); });

  function personaMenu() {
    U.modal('<h2>' + T('Switch persona', 'تغيير الشخصية') + '</h2><p class="muted">' + T('The personas come from the PRD. Each one opens on the screen built for their job.', 'الشخصيات مأخوذة من وثيقة المتطلبات، وتفتح كل شخصية على الشاشة المصممة لعملها.') + '</p><div class="persona-list">' +
      AT.personas.map(function (p) {
        return '<button class="persona-item' + (p.id === AT.state.persona ? ' on' : '') + '" data-persona="' + p.id + '"><span class="av">' + esc(U.ar() ? p.initialsAr : p.initials) + '</span><span><b>' + esc(N(p.name)) + '</b><small>' + esc(L(p.role)) + '</small></span><span class="tag">' + p.pid + '</span></button>';
      }).join('') + '</div>');
  }
  function switchPersona(id) {
    const p = AT.personas.find(function (x) { return x.id === id; });
    AT.state.persona = id; AT.state.pack = p.pack; save(); U.closeModal();
    AT.go(p.home);
    U.toast(T('Viewing as ', 'العرض بصفة ') + N(p.name) + ' · ' + L(p.role), 'info');
  }

  function about() {
    U.modal('<h2>' + T('About this demo', 'عن هذا العرض') + '</h2>' +
      '<p>' + T('AccredTech OS is a concept product from a portfolio PRD: an operating system for accreditation and institutional excellence. This demo shows the PRD’s personas, journeys, agents and the Framework Pack model, with three very different Egyptian frameworks running on one engine.',
        'AccredTech OS منتج مفاهيمي من وثيقة متطلبات ضمن ملف أعمال: نظام تشغيل للاعتماد والتميز المؤسسي. يعرض هذا النموذج الشخصيات ورحلات الاستخدام والوكلاء ونموذج حزم الأطر، مع تشغيل ثلاثة أطر مصرية مختلفة على محرك واحد.') + '</p>' +
      '<ul class="ticks"><li>' + T('Static site: no backend and no API keys. Agents are simulated; their steps, tool calls and guardrails follow the agent architecture document.', 'موقع ثابت بلا خادم ولا مفاتيح برمجية. الوكلاء محاكاة، وخطواتهم واستدعاءاتهم للأدوات وضوابطهم تتبع وثيقة معمارية الوكلاء.') + '</li>' +
      '<li>' + T('The scoring and decision engine is real: it executes each Pack’s scoring strategy, aggregation and ordered decision rules in your browser, so every number and what-if result is computed.', 'محرك التقييم والقرار حقيقي: ينفّذ في متصفحك استراتيجية التقييم والتجميع وقواعد القرار المرتبة لكل حزمة، فكل رقم وكل نتيجة محاكاة محسوبة فعلاً.') + '</li>' +
      '<li>' + T('Nefertiti University, its hospital, people, files and figures are fictional. Framework structures follow public sources cited in the PRD; requirement wording is paraphrased.', 'جامعة نفرتيتي ومستشفاها والأشخاص والملفات والأرقام كلها افتراضية. هياكل الأطر تتبع مصادر عامة مذكورة في وثيقة المتطلبات، وصياغة المتطلبات معاد صياغتها.') + '</li>' +
      '<li>' + T('Not affiliated with or endorsed by NAQAAE, GAHAR or the Ministry of Planning and Economic Development.', 'لا يتبع الهيئة القومية لضمان جودة التعليم والاعتماد ولا الهيئة العامة للاعتماد والرقابة الصحية ولا وزارة التخطيط والتنمية الاقتصادية، ولا يحظى باعتمادها.') + '</li></ul>' +
      '<div class="row gap"><a class="btn" href="https://github.com/ahmedmmkms/accredtech-os/blob/main/PRD.md">' + T('Read the PRD', 'اقرأ وثيقة المتطلبات') + '</a><button class="btn ghost" data-reset>' + icon('refresh') + T('Reset demo state', 'إعادة ضبط العرض') + '</button></div>');
  }

  /* ---------- Guided tour ---------- */
  const TOUR = [
    { view: 'overview', pack: 'gahar', sel: '.fw-cards', title: ['One institution, three frameworks', 'مؤسسة واحدة وثلاثة أطر'],
      body: ['The president’s view: readiness and predicted outcome for GAHAR, NAQAAE and the Excellence Award, computed by one engine from three Framework Packs. None of it is framework-specific code.', 'منظور رئيس الجامعة: الجاهزية والنتيجة المتوقعة لاعتماد المستشفى والاعتماد الأكاديمي وجائزة التميز، يحسبها محرك واحد من ثلاث حزم أطر، دون أي برمجة خاصة بإطار بعينه.'] },
    { view: 'readiness', pack: 'gahar', sel: '.decision-card', title: ['Readiness with the reasoning shown', 'الجاهزية مع إظهار طريقة الحساب'],
      body: ['The hospital scores 75% overall, which looks like conditioned accreditation. But two GAHAR Safety Requirements are Not met, and the Pack’s first rule is a hard stop. The trace shows which rule fired and why.', 'يحقق المستشفى 75% إجمالاً، وهو ما يبدو اعتماداً مشروطاً. لكن متطلبي سلامة غير مستوفيين، والقاعدة الأولى في الحزمة رفض قاطع. يوضح التتبع أي قاعدة طُبقت ولماذا.'] },
    { view: 'readiness', pack: 'gahar', sel: '.whatif', title: ['What would it take?', 'ما المطلوب للوصول؟'],
      body: ['The what-if planner searches for the smallest set of fixes that reaches full accreditation, binding constraints first. Try “Find the shortest path”.', 'يبحث مخطط المحاكاة عن أصغر مجموعة إصلاحات تحقق الاعتماد الكامل، بدءاً بالقيود الحاكمة. جرّب «إيجاد أقصر مسار».'] },
    { view: 'explorer', pack: 'gahar', q: { code: 'IPC.02.2' }, sel: '.node-detail', title: ['Vocabulary comes from the Pack', 'المصطلحات تأتي من الحزمة'],
      body: ['GAHAR speaks in chapters, standards and evidence of compliance. The Gap Analyst proposes a level with citations to real artefacts and lists what is missing. A person accepts it.', 'تستخدم الهيئة مصطلحات الفصول والمعايير وأدلة الامتثال. يقترح محلل الفجوات مستوى مع استشهادات من أدلة فعلية ويحدد الناقص، ويعتمده شخص مسؤول.'] },
    { view: 'owner', pack: 'gahar', sel: '.phone', title: ['Two minutes for an evidence owner', 'دقيقتان لمالك الدليل'],
      body: ['Samar, an ICU head nurse, gets a plain-language task in Arabic with the reason it matters. Upload the re-audit and the hospital’s safety-requirement status changes on the readiness screen.', 'تتلقى سمر، رئيسة تمريض العناية المركزة، مهمة بلغة واضحة مع سبب أهميتها. ارفع إعادة التدقيق وستتغير حالة متطلب السلامة في شاشة الجاهزية.'] },
    { view: 'evidence', pack: 'gahar', sel: '.inbox', title: ['Evidence Librarian at L1', 'أمين الأدلة في المستوى L1'],
      body: ['Imports are read, redacted and mapped with a quoted rationale. Mappings at 0.90 confidence or more apply automatically and can be reversed; the rest wait for the owner. One file contains a prompt injection, which is treated as data.', 'تُقرأ الملفات المستوردة وتُحجب بياناتها الشخصية وتُربط بالمتطلبات مع اقتباس المبرر. الروابط بثقة 0.90 فأكثر تُطبَّق تلقائياً مع إمكانية التراجع، والباقي ينتظر المالك. أحد الملفات يحوي تعليمات مدسوسة تُعامل كبيانات.'] },
    { view: 'readiness', pack: 'naqaae', sel: '.decision-card', title: ['Same engine, judgement-based framework', 'المحرك نفسه لإطار قائم على الحكم المهني'],
      body: ['NAQAAE panels judge indicators and standards as met, partly met or not met, and no formula is published. So the Pack computes advisory readiness and never claims to compute the regulator’s decision.', 'تحكم لجان الهيئة على المؤشرات والمعايير بأنها مستوفاة أو مستوفاة جزئياً أو غير مستوفاة، دون معادلة منشورة. لذا تحسب الحزمة جاهزية استرشادية ولا تدّعي حساب قرار الهيئة.'] },
    { view: 'selfstudy', pack: 'naqaae', sel: '.draft-area', title: ['Grounded drafting or none', 'صياغة موثقة أو لا صياغة'],
      body: ['Every factual sentence carries a citation or is flagged “needs evidence”. The consistency checker catches a 1:20 staff–student ratio claim that HR data contradicts (1:31).', 'كل جملة واقعية تحمل استشهاداً أو تُعلَّم «تحتاج دليلاً». ويكشف فاحص الاتساق ادعاء نسبة 1:20 تناقضه بيانات الموارد البشرية (1:31).'] },
    { view: 'readiness', pack: 'egea', sel: '.kpis', title: ['An award, not an accreditation', 'جائزة وليست اعتماداً'],
      body: ['The Excellence Award ranks entities. The Pack uses weighted pillars (60/20/20) and maturity rubrics on capabilities and results, and shows the gap to a band instead of pass or fail.', 'ترتّب جائزة التميز الجهات. تستخدم الحزمة محاور موزونة (60/20/20) ومقاييس نضج للقدرات والنتائج، وتعرض الفجوة إلى الفئة بدلاً من النجاح أو الإخفاق.'] },
    { view: 'actions', pack: 'gahar', sel: '.board', title: ['Action Orchestrator at L2', 'منسق الإجراءات في المستوى L2'],
      body: ['Findings become actions sorted by impact on the decision. The orchestrator chases owners in Arabic within policy, and needs a person to escalate further.', 'تتحول الملاحظات إلى إجراءات مرتبة حسب أثرها على القرار. يتابع المنسق المسؤولين بالعربية ضمن السياسة، ويحتاج موافقة بشرية لأي تصعيد أبعد.'] },
    { view: 'survey', pack: 'gahar', sel: '.survey-run', title: ['Mock survey and tracer', 'زيارة تجريبية وتتبع مسار'],
      body: ['The Mock Surveyor follows a patient across admission, intensive care, medication and infection control. People confirm the scores of record, and the engine freezes a replayable snapshot.', 'يتتبع المقيّم التجريبي مسار مريض عبر الدخول والعناية المركزة والدواء ومكافحة العدوى. يؤكد المسؤولون الدرجات المعتمدة، ويحفظ المحرك لقطة قابلة لإعادة التشغيل.'] },
    { view: 'studio', pack: 'gahar', sel: '.studio-tabs', title: ['Frameworks are data', 'الأطر بيانات'],
      body: ['The Pack’s scoring rules, decision rules and tests are visible and executable. Change Watch turns a new handbook edition into a diff and an impact report.', 'قواعد التقييم والقرار والاختبارات في الحزمة ظاهرة وقابلة للتنفيذ. ويحوّل مراقب التغييرات أي إصدار جديد من الدليل إلى مقارنة وتقرير أثر.'] },
    { view: 'room', pack: 'gahar', sel: '.audit', title: ['Integrity by design', 'النزاهة جزء من التصميم'],
      body: ['Agents can never create evidence. Every agent run, guardrail block and human approval lands in an append-only audit log. That is the end of the tour.', 'لا يمكن للوكلاء إنشاء أدلة مطلقاً. وكل تشغيل لوكيل وكل حظر وكل موافقة بشرية تُسجَّل في سجل تدقيق غير قابل للتعديل. انتهت الجولة.'] }
  ];
  function startTour() { U.closeModal(); AT.state.tour = 0; goTour(); }
  function goTour() {
    const s = TOUR[AT.state.tour];
    AT.state.pack = s.pack;
    AT.go(s.view, s.q || null);
  }
  function endTour() { AT.state.tour = null; document.getElementById('tour-layer').innerHTML = ''; document.querySelectorAll('.tour-focus').forEach(function (n) { n.classList.remove('tour-focus'); }); }
  function drawTour() {
    const i = AT.state.tour, s = TOUR[i], layer = document.getElementById('tour-layer');
    if (!s) return;
    document.querySelectorAll('.tour-focus').forEach(function (n) { n.classList.remove('tour-focus'); });
    const target = document.querySelector(s.sel);
    if (target) { target.classList.add('tour-focus'); setTimeout(function () { target.scrollIntoView({ behavior: AT.state.fast ? 'auto' : 'smooth', block: 'center' }); }, 60); }
    const ar = U.ar();
    layer.innerHTML = '<div class="tour-card" role="dialog" aria-label="' + esc(U.t('tour')) + '"><div class="tour-top"><span class="muted small">' + T('Step ', 'الخطوة ') + (i + 1) + T(' of ', ' من ') + TOUR.length + '</span><button class="icon-btn sm" data-tourx aria-label="' + T('End tour', 'إنهاء الجولة') + '">' + icon('x') + '</button></div>' +
      '<h3>' + esc(s.title[ar ? 1 : 0]) + '</h3><p>' + esc(s.body[ar ? 1 : 0]) + '</p><div class="tour-progress"><span style="width:' + ((i + 1) / TOUR.length * 100) + '%"></span></div>' +
      '<div class="row gap end"><button class="btn ghost sm" data-tourprev ' + (i === 0 ? 'disabled' : '') + '>' + T('Back', 'السابق') + '</button>' +
      (i < TOUR.length - 1 ? '<button class="btn sm" data-tournext>' + T('Next', 'التالي') + '</button>' : '<button class="btn sm" data-tourx>' + T('Finish', 'إنهاء') + '</button>') + '</div></div>';
    layer.querySelectorAll('[data-tourx]').forEach(function (b) { b.onclick = endTour; });
    const nx = layer.querySelector('[data-tournext]'); if (nx) nx.onclick = function () { AT.state.tour++; goTour(); };
    const pv = layer.querySelector('[data-tourprev]'); if (pv) pv.onclick = function () { if (AT.state.tour > 0) { AT.state.tour--; goTour(); } };
  }

  document.addEventListener('DOMContentLoaded', render);
})(window.AT);
