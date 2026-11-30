/* AccredTech OS demo — Egypt Government Excellence Award Framework Pack (illustrative).
 * Inherits the UAE GEM structure; 60/20/20 pillar weights confirmed, criterion weights unconfirmed (docs/case-studies/egea.md). */
window.AT = window.AT || {};
(function (AT) {
  'use strict';

  function k(en, ar, unit, values, target, better) { return { name: { en: en, ar: ar }, unit: unit, values: values, target: target, better: better }; }
  // [code, title, titleAr, weight, [[critCode, title, titleAr, [[subCode, title, titleAr, cap, res, kpi?], ...]], ...]]
  // Pillars, weights and the 10 criteria follow the official guide [S23]. Criterion weights are unconfirmed: equal split inside each pillar.
  const PILLARS = [
    ['VA', 'Vision Achievement', 'تحقيق الرؤية', 60, [
      ['C1', 'Egypt Vision 2030', 'رؤية مصر 2030', [
        ['C1.1', 'Planning and following up Vision 2030 implementation', 'تخطيط تنفيذ رؤية 2030 ومتابعته', 4, 4, k('Vision 2030 targets with a university KPI', 'مستهدفات الرؤية المرتبطة بمؤشر للجامعة', '%', [48, 55, 61, 66, 70], 80)],
        ['C1.2', 'Results against national KPIs', 'النتائج مقارنة بالمؤشرات الوطنية', 4, 3, k('National KPIs on target', 'المؤشرات الوطنية المحققة للمستهدف', '%', [41, 44, 52, 55, 58], 70)]]],
      ['C2', 'Main functions', 'المهام الرئيسية', [
        ['C2.1', 'Core service performance (education, research, community)', 'أداء الخدمات الرئيسية (التعليم والبحث وخدمة المجتمع)', 4, 3, k('On-time graduation rate', 'نسبة التخرج في الموعد', '%', [68, 70, 71, 73, 74], 80)],
        ['C2.2', 'Efficiency of core operations', 'كفاءة العمليات الرئيسية', 3, 3, k('Cost per graduate (index)', 'تكلفة الخريج (مؤشر)', '', [100, 98, 97, 95, 94], 90, 'down')]]],
      ['C3', 'Seven-star services', 'خدمات سبع نجوم', [
        ['C3.1', 'Designing and managing services', 'تصميم الخدمات وإدارتها', 4, 4, k('Services meeting charter time', 'الخدمات الملتزمة بزمن الميثاق', '%', [72, 76, 79, 83, 85], 90)],
        ['C3.2', 'Customer satisfaction and complaints', 'رضا المتعاملين والشكاوى', 3, 3, k('Student and citizen satisfaction', 'رضا الطلاب والمواطنين', '%', [69, 71, 70, 74, 76], 85)]]],
      ['C4', 'E- and smart government', 'الحكومة الإلكترونية والذكية', [
        ['C4.1', 'Digital service coverage and usage', 'تغطية الخدمات الرقمية واستخدامها', 4, 3, k('Transactions completed digitally', 'المعاملات المنجزة رقمياً', '%', [38, 46, 53, 59, 64], 75)],
        ['C4.2', 'Data and cyber security', 'أمن البيانات والأمن السيبراني', 3, 3, k('Systems with a current access review', 'الأنظمة ذات مراجعة صلاحيات محدَّثة', '%', [40, 45, 52, 58, 61], 90)]]]]],
    ['INN', 'Innovation', 'الابتكار', 20, [
      ['C5', 'Future foresight', 'استشراف المستقبل', [
        ['C5.1', 'Foresight and scenario planning', 'الاستشراف والتخطيط بالسيناريوهات', 2, 2, null],
        ['C5.2', 'Agility of policies and services', 'مرونة السياسات والخدمات', 3, 2, null]]],
      ['C6', 'Innovation management', 'إدارة الابتكار', [
        ['C6.1', 'Innovation system and pipeline', 'منظومة الابتكار ومسار الأفكار', 3, 3, k('Ideas reaching pilot', 'الأفكار التي وصلت إلى التجريب', '', [3, 5, 6, 9, 11], 15)],
        ['C6.2', 'Innovation outcomes', 'نتائج الابتكار', 3, 2, null]]]]],
    ['ENB', 'Enablers', 'الممكنات', 20, [
      ['C7', 'Human capital', 'رأس المال البشري', [
        ['C7.1', 'Talent and competency development', 'تنمية المواهب والجدارات', 4, 4, k('Staff with a competency assessment', 'العاملون الذين أُجري لهم تقييم جدارات', '%', [55, 63, 70, 78, 82], 90)],
        ['C7.2', 'Employee engagement', 'ارتباط الموظفين', 3, 3, k('Engagement index', 'مؤشر الارتباط الوظيفي', '%', [61, 62, 64, 66, 67], 75)]]],
      ['C8', 'Assets and resources', 'الأصول والموارد', [
        ['C8.1', 'Facilities and asset management', 'إدارة المرافق والأصول', 4, 4, null],
        ['C8.2', 'Financial sustainability', 'الاستدامة المالية', 4, 3, k('Budget execution rate', 'نسبة تنفيذ الموازنة', '%', [81, 84, 86, 88, 91], 95)]]],
      ['C9', 'Governance', 'الحوكمة', [
        ['C9.1', 'Governance and accountability', 'الحوكمة والمساءلة', 4, 4, null],
        ['C9.2', 'Performance management', 'إدارة الأداء', 3, 3, null]]],
      ['C10', 'Risk management and business continuity', 'إدارة المخاطر واستمرارية الأعمال', [
        ['C10.1', 'Designing and applying a risk-management framework', 'تصميم إطار لإدارة المخاطر وتطبيقه', 3, 2, null],
        ['C10.2', 'Business continuity planning and testing', 'تخطيط استمرارية الأعمال واختبارها', 2, 2, null]]]]]
  ];

  const METHOD = { key: 'field', en: 'Desk review · field visit', ar: 'مراجعة مكتبية · زيارة ميدانية' };
  const tree = PILLARS.map(function (p) {
    return {
      code: p[0], title: { en: p[1], ar: p[2] }, weight: p[3],
      children: p[4].map(function (c) {
        return {
          code: c[0], title: { en: c[1], ar: c[2] },
          children: c[3].map(function (s) {
            return { code: s[0], title: { en: s[1], ar: s[2] }, cap: s[3], res: s[4], kpi: s[5], tags: [], method: METHOD };
          })
        };
      })
    };
  });
  function f1(v) { return v.toFixed(1); }

  AT.packs = AT.packs || {};
  AT.packs.egea = {
    key: 'egea',
    id: 'egea.entity', version: '2026', extends: 'gem.uae@2.0-2018',
    short: { en: 'Excellence Award', ar: 'جائزة التميز' },
    accent: 'var(--fw-egea)',
    sector: { en: 'Public sector', ar: 'القطاع الحكومي' },
    title: { en: 'Egypt Government Excellence Award · entities', ar: 'جائزة مصر للتميز الحكومي · الجهات' },
    regulator: { en: 'Ministry of Planning and Economic Development (award secretariat)', ar: 'وزارة التخطيط والتنمية الاقتصادية (الأمانة الفنية للجائزة)' },
    owner: 'heba',
    scopes: [{ id: 'university', name: { en: 'Nefertiti University · category: universities', ar: 'جامعة نفرتيتي · فئة الجامعات' }, tree: tree }],
    levels: [
      { key: 'pillar', label: { en: 'Pillar', ar: 'المحور' }, plural: { en: 'Pillars', ar: 'المحاور' } },
      { key: 'criterion', label: { en: 'Criterion', ar: 'المعيار' }, plural: { en: 'Criteria', ar: 'المعايير' } },
      { key: 'sub', label: { en: 'Sub-criterion', ar: 'المعيار الفرعي' }, plural: { en: 'Sub-criteria', ar: 'المعايير الفرعية' }, short: { en: 'Sub-criterion', ar: 'المعايير الفرعية' }, scorable: true }
    ],
    tagLabels: {},
    strategy: 'rubric',
    strategyLabel: { en: 'Maturity rubric', ar: 'مقياس النضج' },
    maturity: [
      { level: 1, label: { en: 'Initial', ar: 'مبدئي' }, pct: 0 }, { level: 2, label: { en: 'Developing', ar: 'نامٍ' }, pct: 25 }, { level: 3, label: { en: 'Established', ar: 'راسخ' }, pct: 50 },
      { level: 4, label: { en: 'Advanced', ar: 'متقدم' }, pct: 75 }, { level: 5, label: { en: 'Leading', ar: 'رائد' }, pct: 100 }
    ],
    levelScale: [
      { id: 'met', label: { en: 'Advanced or better', ar: 'متقدم فأعلى' }, tone: 'good' },
      { id: 'partial', label: { en: 'Established', ar: 'راسخ' }, tone: 'warn' },
      { id: 'not_met', label: { en: 'Developing', ar: 'نامٍ' }, tone: 'crit' }
    ],
    weightsPlaceholder: false, criterionWeightsUnconfirmed: true,
    groupThreshold: null, overallThreshold: 65,
    benchmark: { leader: 74.0, label: { en: 'Category leader, 2025 cycle (anonymised)', ar: 'متصدر الفئة في دورة 2025 (دون ذكر الاسم)' } },
    outcomes: {
      winner: { label: { en: 'Winner contender', ar: 'منافس على الفوز' }, tone: 'good', rank: 3 },
      distinguished: { label: { en: 'Distinguished band', ar: 'فئة التميز' }, tone: 'warn', rank: 2 },
      participant: { label: { en: 'Participant band', ar: 'فئة المشاركة' }, tone: 'serious', rank: 1 }
    },
    rules: [
      { id: 'band-winner', expr: 'overall >= benchmark.leader', outcome: 'winner',
        when: function (c) { return c.overall >= 74; }, values: function (c) { return { en: 'overall = ' + f1(c.overall) + ' vs leader 74.0', ar: 'الإجمالي = ' + f1(c.overall) + ' مقابل 74.0 للمتصدر' }; } },
      { id: 'band-distinguished', expr: 'overall >= 65', outcome: 'distinguished',
        when: function (c) { return c.overall >= 65; }, values: function (c) { return { en: 'overall = ' + f1(c.overall), ar: 'الإجمالي = ' + f1(c.overall) }; } },
      { id: 'band-participant', expr: 'true', outcome: 'participant', when: function () { return true; }, values: function () { return { en: 'fallback', ar: 'الحالة الافتراضية' }; } }
    ],
    tests: [
      { name: { en: 'Above last leader → contender', ar: 'أعلى من المتصدر السابق ← منافس' }, given: { overall: 76 }, expect: 'winner' },
      { name: { en: '65–74 → distinguished', ar: '65–74 ← فئة التميز' }, given: { overall: 68 }, expect: 'distinguished' },
      { name: { en: 'Below 65 → participant', ar: 'أقل من 65 ← فئة المشاركة' }, given: { overall: 58 }, expect: 'participant' }
    ],
    cycle: { start: '2026-10-01', visit: '2027-06-15', visitLabel: { en: 'Electronic application closes', ar: 'إغلاق التقديم الإلكتروني' },
      lookback: { en: 'Results for the last 3 fiscal years', ar: 'نتائج آخر 3 سنوات مالية' } },
    history: [43.0, 44.5, 46.0, 47.0, 48.8, 50.0, 51.2, 52.0, 53.0, 53.9, 54.6, 55.3],
    lifecycle: [
      { label: { en: 'Registration and category selection', ar: 'التسجيل واختيار الفئة' }, done: true },
      { label: { en: 'Internal self-assessment (rubric)', ar: 'التقييم الذاتي الداخلي (مقياس النضج)' }, current: true },
      { label: { en: 'Electronic application (May–June)', ar: 'التقديم الإلكتروني (مايو–يونيو)' } },
      { label: { en: 'Desk review (July–September)', ar: 'المراجعة المكتبية (يوليو–سبتمبر)' } },
      { label: { en: 'Field visit (July–September)', ar: 'الزيارة الميدانية (يوليو–سبتمبر)' } },
      { label: { en: 'Jury and results', ar: 'لجنة التحكيم والنتائج' } },
      { label: { en: 'Feedback report into the improvement backlog', ar: 'تقرير التغذية الراجعة إلى قائمة التحسين' } }
    ],
    obligations: [],
    submission: [
      { id: 'overview', title: { en: 'Entity overview', ar: 'نبذة عن الجهة' } },
      { id: 'c4', title: { en: 'Criterion 4 · E- and smart government', ar: 'المعيار 4 · الحكومة الإلكترونية والذكية' } },
      { id: 'inn', title: { en: 'Innovation pillar narrative', ar: 'السرد الخاص بمحور الابتكار' } },
      { id: 'kpi', title: { en: 'Results tables (KPIs)', ar: 'جداول النتائج (المؤشرات)' } }
    ],
    survey: { name: { en: 'Assessor field-visit simulation', ar: 'محاكاة الزيارة الميدانية للمقيّمين' }, persona: { en: 'Mock Surveyor in assessor mode', ar: 'المقيّم التجريبي بنمط مقيّم الجائزة' }, role: { en: 'an award assessor', ar: 'مقيّم الجائزة' } },
    audience: { en: 'Award assessors', ar: 'مقيّمو الجائزة' },
    yaml: {
      scoring: "scoring:\n  item:\n    strategy: rubric\n    dimensions:\n      capabilities: [effectiveness, efficiency, learning_and_development]\n      results: [comprehensiveness_usability, achievement,\n                performance_development, leading_position]\n    levels:   # illustrative 5-level scale\n      - { level: 1, label: Initial,     pct: 0   }\n      - { level: 2, label: Developing,  pct: 25  }\n      - { level: 3, label: Established, pct: 50  }\n      - { level: 4, label: Advanced,    pct: 75  }\n      - { level: 5, label: Leading,     pct: 100 }\n  aggregate:\n    criterion: { fn: mean, of: sub_criterion }\n    pillar:    { fn: mean, of: criterion }\n    overall:   { fn: weighted_mean, of: pillar, weights: { VA: 60, INN: 20, ENB: 20 } }  # confirmed\noutcomes:\n  type: ranking     # relative, per category",
      structure: "id: egea.entity\nversion: \"2026\"\nextends: gem.uae@2.0-2018\noverrides:\n  pillars.VA.criteria:\n    replace: national_agenda\n    with: egypt_vision_2030            # criterion 1\n  pillars.ENB.criteria:\n    append: risk_management_and_business_continuity   # criterion 10, Egypt-specific\n  pillars.*.weight: inherit            # 60 / 20 / 20 confirmed in the official guide\n  criteria.*.weight:\n    status: unconfirmed                # equal split inside each pillar\n  subcriteria.*.parts: [capabilities, achievements_and_results]\ncategories: [ministry, governorate, service_authority,\n             economic_authority, university, health_directorate, local_unit]",
      lifecycle: "lifecycle:\n  cadence: annual\n  stages:\n    - registration_and_category_selection\n    - self_assessment\n    - electronic_application    # May–June\n    - desk_review               # July–Sept\n    - field_visit               # July–Sept\n    - jury_and_results\n    - feedback_report_and_improvement"
    },
    disclaimer: { en: 'Pillar weights (60/20/20) and the 10 criteria are confirmed in the official guide. Criterion weights and the numeric maturity scale are not published, so the Pack splits weight equally inside each pillar and uses an illustrative 5-level scale; the interface flags both.',
      ar: 'أوزان المحاور (60/20/20) والمعايير العشرة مؤكدة في الدليل الرسمي. أوزان المعايير ومقياس النضج الرقمي غير منشورين، لذا توزع الحزمة الوزن بالتساوي داخل كل محور وتستخدم مقياساً توضيحياً من 5 مستويات، وتشير الواجهة إلى ذلك.' }
  };
})(window.AT);
