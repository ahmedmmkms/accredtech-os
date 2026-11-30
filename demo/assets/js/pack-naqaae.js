/* AccredTech OS demo — NAQAAE Framework Pack (illustrative).
 * Judgement-based scoring with an internal ordinal overlay, per docs/case-studies/naqaae.md.
 * Standard names and indicator counts follow the case study; indicator wording is an illustrative paraphrase. */
window.AT = window.AT || {};
(function (AT) {
  'use strict';
  const CAP = { en: 'Institutional capacity', ar: 'القدرة المؤسسية' };
  const EFF = { en: 'Educational effectiveness', ar: 'الفاعلية التعليمية' };

  // [code, title, titleAr, part, [[indicator, indicatorAr], ...]]
  const INST = [
    ['IS-01', 'Strategic planning', 'التخطيط الاستراتيجي', CAP, [
      ['Mission and vision are approved, published and known', 'الرسالة والرؤية معتمدتان ومعلنتان ومعروفتان'],
      ['Environmental (SWOT) analysis informs the plan', 'التحليل البيئي (الرباعي) يُبنى عليه التخطيط'],
      ['Strategic objectives align with the university plan', 'الأهداف الاستراتيجية متسقة مع خطة الجامعة'],
      ['The plan has a timeline, budget and owners', 'للخطة جدول زمني وموازنة ومسؤولون'],
      ['Operational plans translate the strategy into KPIs', 'الخطط التنفيذية تترجم الاستراتيجية إلى مؤشرات أداء'],
      ['Plan progress is monitored and reviewed', 'يُتابَع تقدم الخطة ويُراجَع'],
      ['Stakeholders took part in preparing the plan', 'شارك المعنيون في إعداد الخطة']]],
    ['IS-02', 'Leadership and governance', 'القيادة والحوكمة', CAP, [
      ['Organisational structure is approved and fit for purpose', 'الهيكل التنظيمي معتمد وملائم للغرض'],
      ['Leadership selection follows declared criteria', 'اختيار القيادات يتم وفق معايير معلنة'],
      ['Councils and committees work to terms of reference', 'المجالس واللجان تعمل وفق اختصاصات محددة'],
      ['Leadership capabilities are developed', 'تُنمّى قدرات القيادات'],
      ['A code of ethics is approved and communicated', 'ميثاق أخلاقيات معتمد ومعمَّم'],
      ['Conflict-of-interest declarations are collected', 'تُجمع إقرارات تعارض المصالح'],
      ['Decisions and information are transparent', 'القرارات والمعلومات تتسم بالشفافية'],
      ['Stakeholders evaluate leadership performance', 'يقيّم المعنيون أداء القيادات']]],
    ['IS-03', 'Quality management and development', 'إدارة الجودة والتطوير', CAP, [
      ['The QA unit has a mandate, staff and budget', 'لوحدة ضمان الجودة تكليف وعاملون وموازنة'],
      ['An annual self-evaluation is produced and discussed', 'يُعد تقييم ذاتي سنوي ويُناقش'],
      ['Internal audit and KPI reviews take place', 'تُجرى مراجعة داخلية ومراجعة للمؤشرات'],
      ['Improvement plans have owners and deadlines', 'لخطط التحسين مسؤولون ومواعيد'],
      ['Follow-up of improvement plans is evidenced', 'متابعة خطط التحسين موثقة بالأدلة']]],
    ['IS-04', 'Faculty and teaching assistants', 'أعضاء هيئة التدريس والهيئة المعاونة', CAP, [
      ['The staff–student ratio is adequate', 'نسبة أعضاء هيئة التدريس إلى الطلاب ملائمة'],
      ['The staffing plan covers future needs', 'خطة الموارد البشرية تغطي الاحتياجات المستقبلية'],
      ['Recruitment and promotion criteria are transparent', 'معايير التعيين والترقية شفافة'],
      ['A training needs analysis drives a development plan', 'تحليل الاحتياجات التدريبية يُبنى عليه خطة للتنمية'],
      ['Teaching performance is evaluated', 'يُقيَّم الأداء التدريسي'],
      ['Workload is balanced and monitored', 'العبء التدريسي متوازن ومُتابَع'],
      ['Staff satisfaction is measured and used', 'يُقاس رضا أعضاء هيئة التدريس ويُستفاد منه']]],
    ['IS-05', 'Administrative staff', 'الجهاز الإداري', CAP, [
      ['Administrative staffing is adequate', 'أعداد الجهاز الإداري كافية'],
      ['Job descriptions are current', 'التوصيفات الوظيفية محدَّثة'],
      ['Administrative staff are trained', 'يُدرَّب العاملون الإداريون'],
      ['Performance appraisal is applied', 'يُطبَّق تقييم الأداء']]],
    ['IS-06', 'Financial and material resources', 'الموارد المالية والمادية', CAP, [
      ['The budget is adequate for the plan', 'الموازنة كافية لتنفيذ الخطة'],
      ['Funding sources are diversified', 'مصادر التمويل متنوعة'],
      ['Buildings and facilities are adequate and safe', 'المباني والمرافق ملائمة وآمنة'],
      ['Laboratories and skills labs are equipped', 'المعامل ومعامل المهارات مجهزة'],
      ['Library and e-resources meet needs', 'المكتبة والمصادر الإلكترونية تلبي الاحتياجات'],
      ['Information systems are secure and used for decisions', 'نظم المعلومات آمنة وتُستخدم في اتخاذ القرار'],
      ['A maintenance plan is in place', 'توجد خطة للصيانة']]],
    ['IS-07', 'Academic standards and programmes', 'المعايير الأكاديمية والبرامج التعليمية', EFF, [
      ['Each programme adopts NARS or an approved reference', 'يتبنى كل برنامج المعايير القومية المرجعية أو مرجعاً معتمداً'],
      ['Programme and course specifications are approved', 'توصيفات البرامج والمقررات معتمدة'],
      ['Annual programme reports are produced', 'تُعد تقارير سنوية للبرامج'],
      ['Programmes are externally reviewed', 'تخضع البرامج لمراجعة خارجية'],
      ['Programme changes are evidence-based', 'تعديلات البرامج مبنية على الأدلة'],
      ['Alignment matrices are maintained', 'مصفوفات المواءمة محدَّثة']]],
    ['IS-08', 'Teaching and learning', 'التدريس والتعلم', EFF, [
      ['The teaching and learning strategy is approved', 'استراتيجية التعليم والتعلم معتمدة'],
      ['Teaching methods are varied', 'طرق التدريس متنوعة'],
      ['Learning is student-centred', 'التعلم متمركز حول الطالب'],
      ['Clinical training is adequate', 'التدريب الإكلينيكي كافٍ'],
      ['E-learning use is monitored', 'يُتابَع استخدام التعلم الإلكتروني'],
      ['The assessment strategy is approved', 'استراتيجية التقويم معتمدة'],
      ['Assessment is fair, with an appeals route', 'التقويم عادل مع وجود آلية للتظلم'],
      ['Exams are blueprinted to ILOs', 'الامتحانات مبنية على جدول مواصفات مرتبط بنواتج التعلم'],
      ['Item analysis is run and acted upon', 'يُجرى تحليل للأسئلة ويُبنى عليه إجراء'],
      ['Students get feedback on assessment', 'يتلقى الطلاب تغذية راجعة عن التقويم'],
      ['Academic integrity is protected', 'النزاهة الأكاديمية مصونة']]],
    ['IS-09', 'Students and graduates', 'الطلاب والخريجون', EFF, [
      ['The admission policy is transparent', 'سياسة القبول شفافة'],
      ['New students are oriented', 'يُهيَّأ الطلاب الجدد'],
      ['Academic advising is in place', 'يوجد نظام للإرشاد الأكاديمي'],
      ['Struggling and outstanding students are supported', 'يُدعم الطلاب المتعثرون والمتفوقون'],
      ['Student services and welfare are provided', 'تُقدَّم الخدمات والرعاية الطلابية'],
      ['Students sit on faculty committees', 'يُمثَّل الطلاب في لجان الكلية'],
      ['Student complaints are handled and analysed', 'تُعالج شكاوى الطلاب وتُحلَّل'],
      ['Alumni are tracked', 'يُتابَع الخريجون'],
      ['Graduate employability is measured', 'تُقاس قابلية توظيف الخريجين'],
      ['Student satisfaction is measured and used', 'يُقاس رضا الطلاب ويُستفاد منه']]],
    ['IS-10', 'Research and scientific activities', 'البحث العلمي والأنشطة العلمية', EFF, [
      ['The research plan aligns with national priorities', 'الخطة البحثية متسقة مع الأولويات القومية'],
      ['Research is funded', 'يتوفر تمويل للبحث العلمي'],
      ['Research output is monitored against targets', 'يُتابَع الإنتاج البحثي مقارنة بالمستهدفات'],
      ['A research ethics committee operates', 'تعمل لجنة لأخلاقيات البحث العلمي'],
      ['Research facilities are adequate', 'التجهيزات البحثية كافية'],
      ['Students take part in research', 'يشارك الطلاب في البحث العلمي'],
      ['Partnerships support research', 'الشراكات تدعم البحث العلمي'],
      ['Research results are put to use', 'يُستفاد من نتائج البحوث']]],
    ['IS-11', 'Postgraduate studies', 'الدراسات العليا', EFF, [
      ['The postgraduate policy is approved', 'سياسة الدراسات العليا معتمدة'],
      ['Postgraduate programme specifications exist', 'توجد توصيفات لبرامج الدراسات العليا'],
      ['Supervision rules are applied', 'تُطبَّق قواعد الإشراف'],
      ['Thesis quality is assured', 'جودة الرسائل العلمية مضمونة'],
      ['Postgraduate admission is transparent', 'القبول في الدراسات العليا شفاف'],
      ['Postgraduate resources are adequate', 'موارد الدراسات العليا كافية'],
      ['Postgraduate programmes are evaluated', 'تُقيَّم برامج الدراسات العليا'],
      ['Postgraduate student satisfaction is measured', 'يُقاس رضا طلاب الدراسات العليا'],
      ['Time to completion is monitored', 'تُتابَع مدة الحصول على الدرجة'],
      ['Research skills training is provided', 'يُقدَّم تدريب على مهارات البحث'],
      ['Postgraduate research links to the faculty research plan', 'بحوث الدراسات العليا مرتبطة بالخطة البحثية للكلية']]],
    ['IS-12', 'Community participation and environmental development', 'المشاركة المجتمعية وتنمية البيئة', CAP, [
      ['Community needs are assessed', 'تُقيَّم احتياجات المجتمع'],
      ['A community service plan exists', 'توجد خطة لخدمة المجتمع'],
      ['Community projects report outcomes', 'المشروعات المجتمعية تُقدّم تقارير بنتائجها'],
      ['Community representatives sit on councils', 'يُمثَّل المجتمع في المجالس'],
      ['Environmental development activities take place', 'تُنفَّذ أنشطة لتنمية البيئة']]]
  ];
  const INST_JUDGED = {
    'IS-01.6': ['partial', 'Only one of two required annual progress reviews is minuted.', 'وُثِّقت في المحاضر مراجعة واحدة فقط من مراجعتي التقدم السنويتين المطلوبتين.'],
    'IS-02.6': ['partial', 'Declarations cover 64% of committee members.', 'الإقرارات تغطي 64% فقط من أعضاء اللجان.'],
    'IS-03.4': ['not_met', 'Improvement Plan 2024 lists 14 actions with no owners or due dates.', 'تتضمن خطة التحسين 2024 عدد 14 إجراءً بلا مسؤولين ولا مواعيد.'],
    'IS-03.5': ['not_met', 'Closure evidence exists for 3 of 14 actions: the follow-up weakness NAQAAE’s 2026 external review flags sector-wide.', 'توجد أدلة إغلاق لـ 3 من 14 إجراءً، وهو ضعف المتابعة الذي رصدته المراجعة الخارجية للهيئة في 2026 على مستوى القطاع.'],
    'IS-04.1': ['partial', 'HR export shows 1:31 against a 1:20 claim in the draft self-study.', 'بيانات الموارد البشرية تُظهر 1:31 مقابل 1:20 في مسودة الدراسة الذاتية.'],
    'IS-04.2': ['partial', 'The plan exists but has no costed recruitment schedule.', 'الخطة موجودة لكن دون جدول تعيينات بتكلفة محددة.'],
    'IS-06.6': ['partial', 'Security policy approved; access reviews not evidenced this year.', 'سياسة الأمن معتمدة، لكن مراجعات صلاحيات الوصول غير موثقة هذا العام.'],
    'IS-08.9': ['partial', 'Item analysis run; no record of action on 38 flagged items.', 'أُجري تحليل الأسئلة دون سجل لأي إجراء على 38 سؤالاً مُعلَّماً.'],
    'IS-09.7': ['partial', 'Complaints answered, but no trend analysis presented to the council.', 'يُرد على الشكاوى، لكن لم يُعرض تحليل للاتجاهات على المجلس.'],
    'IS-10.3': ['partial', 'Targets exist; the 2025 report does not compare against them.', 'المستهدفات موجودة، لكن تقرير 2025 لا يقارن بها.'],
    'IS-11.9': ['partial', 'Completion times collected for MSc only.', 'تُجمع مدد الحصول على الدرجة للماجستير فقط.'],
    'IS-12.1': ['partial', 'The latest community needs assessment is from 2021.', 'آخر تقييم لاحتياجات المجتمع يعود إلى 2021.']
  };

  const PROG = [
    ['PS-01', 'Programme mission and management', 'رسالة البرنامج وإدارته', null, [
      ['The programme mission aligns with the faculty mission', 'رسالة البرنامج متسقة مع رسالة الكلية'],
      ['A programme coordinator and committee are appointed', 'يوجد منسق ولجنة للبرنامج'],
      ['Management structure and roles are clear', 'الهيكل الإداري والأدوار واضحة'],
      ['Stakeholders take part in programme management', 'يشارك المعنيون في إدارة البرنامج'],
      ['Programme resources are planned', 'موارد البرنامج مخططة'],
      ['Programme decisions are documented', 'قرارات البرنامج موثقة'],
      ['Programme information is published', 'معلومات البرنامج معلنة'],
      ['Programme risks are identified and managed', 'مخاطر البرنامج محددة وتُدار']]],
    ['PS-02', 'Programme design', 'تصميم البرنامج', null, [
      ['NARS Medicine is adopted as the reference standard', 'تبنّي المعايير القومية المرجعية للطب معياراً مرجعياً'],
      ['Programme ILOs cover every NARS competency', 'نواتج تعلم البرنامج تغطي كل جدارات المعايير المرجعية'],
      ['The programme specification is approved', 'توصيف البرنامج معتمد'],
      ['Course specifications exist for all courses', 'توجد توصيفات لجميع المقررات'],
      ['The ILO–course alignment matrix is maintained', 'مصفوفة مواءمة نواتج التعلم مع المقررات محدَّثة'],
      ['ILO–assessment alignment is shown', 'مواءمة نواتج التعلم مع التقويم موضَّحة'],
      ['Basic and clinical sciences are integrated', 'العلوم الأساسية والإكلينيكية متكاملة'],
      ['Programme structure meets credit rules', 'هيكل البرنامج يستوفي قواعد الساعات المعتمدة']]],
    ['PS-03', 'Teaching, learning and assessment', 'التعليم والتعلم والتقويم', null, [
      ['Teaching methods match the ILOs', 'طرق التدريس تتوافق مع نواتج التعلم'],
      ['Student-centred methods are used in clinical years', 'تُستخدم طرق متمركزة حول الطالب في السنوات الإكلينيكية'],
      ['Clinical training uses reviewed logbooks', 'التدريب الإكلينيكي يعتمد على سجلات أداء مُراجَعة'],
      ['The assessment blueprint maps every exam to ILOs', 'جدول مواصفات التقويم يربط كل امتحان بنواتج التعلم'],
      ['Assessment methods match competencies', 'طرق التقويم تتوافق مع الجدارات'],
      ['Item analysis is acted upon', 'يُبنى على تحليل الأسئلة إجراء'],
      ['External examiners review final exams', 'يراجع ممتحنون خارجيون الامتحانات النهائية'],
      ['Students get timely feedback', 'يتلقى الطلاب تغذية راجعة في الوقت المناسب']]],
    ['PS-04', 'Students and graduates', 'الطلاب والخريجون', null, [
      ['Admission criteria are published', 'معايير القبول معلنة'],
      ['Students are supported academically', 'يُدعم الطلاب أكاديمياً'],
      ['Progression and completion are monitored', 'يُتابَع تقدم الطلاب وإتمامهم للبرنامج'],
      ['Students are represented in programme bodies', 'يُمثَّل الطلاب في هيئات البرنامج'],
      ['Graduate attributes are measured', 'تُقاس مواصفات الخريجين'],
      ['Alumni are tracked', 'يُتابَع الخريجون'],
      ['Employer feedback is collected', 'تُجمع آراء جهات التوظيف']]],
    ['PS-05', 'Faculty and teaching assistants', 'أعضاء هيئة التدريس والهيئة المعاونة', null, [
      ['Staff numbers are adequate for the programme', 'أعداد أعضاء هيئة التدريس كافية للبرنامج'],
      ['All specialties are covered', 'جميع التخصصات مغطاة'],
      ['Staff are developed as teachers', 'يُنمَّى أعضاء هيئة التدريس في مهارات التدريس'],
      ['Teaching is evaluated', 'يُقيَّم التدريس'],
      ['Teaching assistants are supervised', 'يُشرف على أعضاء الهيئة المعاونة'],
      ['Workload is reasonable', 'العبء التدريسي معقول'],
      ['Visiting staff are used appropriately', 'يُستعان بالأساتذة الزائرين بشكل ملائم']]],
    ['PS-06', 'Resources, learning resources and support facilities', 'الموارد ومصادر التعلم والتسهيلات الداعمة', null, [
      ['Teaching spaces are adequate', 'قاعات التدريس كافية'],
      ['Labs and the clinical skills lab are equipped', 'المعامل ومعمل المهارات الإكلينيكية مجهزة'],
      ['Clinical training sites are adequate', 'أماكن التدريب الإكلينيكي كافية'],
      ['Library and digital resources meet needs', 'المكتبة والمصادر الرقمية تلبي الاحتياجات'],
      ['The learning management system is used', 'نظام إدارة التعلم مُستخدم'],
      ['The programme has its own budget line', 'للبرنامج بند مستقل في الموازنة'],
      ['Facilities are accessible', 'المرافق متاحة للجميع']]],
    ['PS-07', 'Programme quality assurance and evaluation', 'ضمان جودة البرنامج وتقويمه', null, [
      ['An annual programme report is produced', 'يُعد تقرير سنوي للبرنامج'],
      ['Course reports are produced every term', 'تُعد تقارير المقررات كل فصل دراسي'],
      ['Student, graduate and employer surveys run annually', 'تُجرى استبيانات سنوية للطلاب والخريجين وجهات التوظيف'],
      ['Survey results lead to documented programme changes', 'نتائج الاستبيانات تؤدي إلى تعديلات موثقة في البرنامج'],
      ['Changes are communicated back to stakeholders', 'تُبلَّغ التعديلات إلى المعنيين'],
      ['The programme is benchmarked externally', 'يُقارَن البرنامج مرجعياً ببرامج خارجية']]]
  ];
  const PROG_JUDGED = {
    'PS-02.2': ['partial', 'The coverage matrix shows 2 NARS competency areas assessed in fewer than half of mapped courses.', 'مصفوفة التغطية تُظهر مجالين من جدارات المعايير المرجعية يُقيَّمان في أقل من نصف المقررات المرتبطة.'],
    'PS-03.2': ['partial', 'Problem-based sessions documented for 3 of 6 clinical departments.', 'جلسات التعلم القائم على حل المشكلات موثقة في 3 من 6 أقسام إكلينيكية.'],
    'PS-03.6': ['partial', 'Item analysis run; no record of action on flagged items.', 'أُجري تحليل الأسئلة دون سجل لأي إجراء على الأسئلة المُعلَّمة.'],
    'PS-07.2': ['partial', '31 of 42 course reports submitted for 2025/26.', 'قُدِّم 31 من 42 تقرير مقرر للعام 2025/26.'],
    'PS-07.4': ['not_met', 'Feedback collected, but no evidence it was used: the weakness NAQAAE’s 2026 review flags sector-wide.', 'جُمعت الآراء دون دليل على الاستفادة منها، وهو الضعف الذي رصدته مراجعة الهيئة في 2026 على مستوى القطاع.'],
    'PS-07.5': ['partial', 'One newsletter item; no closing-the-loop report.', 'خبر واحد في النشرة، دون تقرير يُغلق دائرة التغذية الراجعة.']
  };

  const METHODS = [{ key: 'doc', en: 'Document review', ar: 'مراجعة الوثائق' }, { key: 'data', en: 'Interview · data review', ar: 'مقابلة · مراجعة البيانات' }];
  function build(list, judged) {
    return list.map(function (s) {
      return {
        code: s[0], title: { en: s[1], ar: s[2] }, part: s[3],
        children: s[4].map(function (t, i) {
          const code = s[0] + '.' + (i + 1), j = judged[code];
          return { code: code, title: { en: t[0], ar: t[1] }, level: j ? j[0] : 'met', note: j ? { en: j[1], ar: j[2] } : null, tags: [], method: METHODS[i % 2] };
        })
      };
    });
  }

  AT.packs = AT.packs || {};
  AT.packs.naqaae = {
    key: 'naqaae',
    id: 'naqaae.he', version: '2015r+2022r',
    short: { en: 'NAQAAE', ar: 'ضمان الجودة' },
    accent: 'var(--fw-naqaae)',
    sector: { en: 'Higher education', ar: 'التعليم العالي' },
    title: { en: 'NAQAAE Institutional & Programme Accreditation', ar: 'الاعتماد المؤسسي والبرامجي للتعليم العالي' },
    regulator: { en: 'National Authority for Quality Assurance and Accreditation of Education', ar: 'الهيئة القومية لضمان جودة التعليم والاعتماد' },
    owner: 'mona',
    scopes: [
      { id: 'institutional', name: { en: 'Faculty of Medicine · institutional (2015, 12 standards / 89 indicators)', ar: 'كلية الطب · الاعتماد المؤسسي (2015، 12 معياراً / 89 مؤشراً)' }, tree: build(INST, INST_JUDGED) },
      { id: 'programme', name: { en: 'MBBCh programme · NARS Medicine (2022, 7 standards / 51 indicators)', ar: 'برنامج بكالوريوس الطب والجراحة · المعايير المرجعية للطب (2022، 7 معايير / 51 مؤشراً)' }, tree: build(PROG, PROG_JUDGED), reference: 'nars.medicine' }
    ],
    levels: [
      { key: 'standard', label: { en: 'Standard', ar: 'المعيار' }, plural: { en: 'Standards', ar: 'المعايير' } },
      { key: 'indicator', label: { en: 'Indicator', ar: 'المؤشر' }, plural: { en: 'Indicators', ar: 'المؤشرات' }, short: { en: 'Indicator', ar: 'المؤشرات' }, scorable: true }
    ],
    tagLabels: {},
    strategy: 'judgement',
    strategyLabel: { en: 'Panel judgement', ar: 'حكم لجنة المراجعة' },
    levelScale: [
      { id: 'met', label: { en: 'Met', ar: 'مستوفى' }, tone: 'good', points: 2 },
      { id: 'partial', label: { en: 'Partly met', ar: 'مستوفى جزئياً' }, tone: 'warn', points: 1 },
      { id: 'not_met', label: { en: 'Not met', ar: 'غير مستوفى' }, tone: 'crit', points: 0 }
    ],
    groupThreshold: null, overallThreshold: 75,
    outcomes: {
      ready: { label: { en: 'Ready for peer review', ar: 'جاهز للمراجعة الخارجية' }, tone: 'good', rank: 2 },
      at_risk: { label: { en: 'At risk', ar: 'معرَّض للخطر' }, tone: 'crit', rank: 1 }
    },
    panelOutcomes: [{ en: 'Accredit · 5-year validity', ar: 'اعتماد · صلاحية 5 سنوات' }, { en: 'Defer accreditation', ar: 'إرجاء الاعتماد' }, { en: 'Do not accredit', ar: 'عدم الاعتماد' }],
    reviewFlag: { en: 'NAQAAE publishes no numeric threshold for the panel’s recommendation. The engine computes advisory readiness only; the regulator’s decision stays a human recommendation.',
      ar: 'لا تنشر الهيئة حداً رقمياً لتوصية لجنة المراجعة. يحسب المحرك جاهزية استرشادية فقط، ويبقى قرار الهيئة توصية بشرية.' },
    rules: [
      { id: 'ready', expr: "count_where(node == 'standard' and level == 'not_met') == 0\n  and count_where(node == 'standard' and level == 'partially_met') <= 2", outcome: 'ready',
        when: function (c) { return c.standardsNotMet === 0 && c.standardsPartial <= 2; },
        values: function (c) { return { en: 'standards not met = ' + c.standardsNotMet + ', partly met = ' + c.standardsPartial, ar: 'المعايير غير المستوفاة = ' + c.standardsNotMet + '، المستوفاة جزئياً = ' + c.standardsPartial }; } },
      { id: 'at_risk', expr: 'true', outcome: 'at_risk', when: function () { return true; },
        values: function (c) { return { en: 'standards not met = ' + c.standardsNotMet + ', partly met = ' + c.standardsPartial, ar: 'المعايير غير المستوفاة = ' + c.standardsNotMet + '، المستوفاة جزئياً = ' + c.standardsPartial }; } }
    ],
    tests: [
      { name: { en: 'Any standard not met → at risk', ar: 'أي معيار غير مستوفى ← معرَّض للخطر' }, given: { standardsNotMet: 1, standardsPartial: 0, overall: 90 }, expect: 'at_risk' },
      { name: { en: 'All met, at most 2 partly met → ready', ar: 'الكل مستوفى ومعياران جزئيان على الأكثر ← جاهز' }, given: { standardsNotMet: 0, standardsPartial: 2, overall: 81 }, expect: 'ready' },
      { name: { en: 'Many partly met → at risk', ar: 'معايير جزئية كثيرة ← معرَّض للخطر' }, given: { standardsNotMet: 0, standardsPartial: 5, overall: 70 }, expect: 'at_risk' }
    ],
    cycle: { start: '2026-06-01', visit: '2027-03-21', visitLabel: { en: 'Peer-review visit', ar: 'زيارة المراجعين' },
      lookback: { en: 'Current academic year and the previous review’s improvement plan', ar: 'العام الأكاديمي الحالي وخطة التحسين من المراجعة السابقة' } },
    history: [70.2, 72.0, 74.5, 76.1, 78.0, 80.4, 82.2, 84.0, 86.1, 87.5, 89.4, 90.6],
    lifecycle: [
      { label: { en: 'Eligibility (quality assurance unit in place)', ar: 'الأهلية (وجود وحدة لضمان الجودة)' }, done: true },
      { label: { en: 'Application to NAQAAE', ar: 'التقدم إلى الهيئة' }, done: true },
      { label: { en: 'Self-study (institution and programme)', ar: 'الدراسة الذاتية (المؤسسة والبرنامج)' }, current: true },
      { label: { en: 'Peer-review visit', ar: 'زيارة المراجعين' } },
      { label: { en: 'Draft report verification', ar: 'التحقق من مسودة التقرير' } },
      { label: { en: 'Board decision', ar: 'قرار مجلس الإدارة' } },
      { label: { en: 'Improvement-plan follow-up (5-year cycle)', ar: 'متابعة خطة التحسين (دورة 5 سنوات)' } }
    ],
    obligations: [
      { id: 'improvement-plan', title: { en: 'Improvement-plan follow-up', ar: 'متابعة خطة التحسين' }, trigger: 'after(decision)',
        steps: [{ label: { en: 'Annual progress report on the improvement plan', ar: 'تقرير التقدم السنوي في خطة التحسين' }, due: 'P1Y', hours: 365 * 24 }] }
    ],
    submission: [
      { id: 'context', title: { en: 'Institutional context', ar: 'السياق المؤسسي' } },
      { id: 'is04', title: { en: 'Standard 4 · Faculty and teaching assistants', ar: 'المعيار 4 · أعضاء هيئة التدريس والهيئة المعاونة' } },
      { id: 'is03', title: { en: 'Standard 3 · Quality management and development', ar: 'المعيار 3 · إدارة الجودة والتطوير' } },
      { id: 'ps07', title: { en: 'Programme · Standard 7 · Quality assurance and evaluation', ar: 'البرنامج · المعيار 7 · ضمان الجودة والتقويم' } }
    ],
    nars: [
      { area: { en: 'Graduate as a health care provider', ar: 'الخريج مقدماً للرعاية الصحية' }, ilos: 14, courses: 22, assessed: 0.92 },
      { area: { en: 'Graduate as a health promoter', ar: 'الخريج معززاً للصحة' }, ilos: 4, courses: 6, assessed: 0.75 },
      { area: { en: 'Graduate as a professional', ar: 'الخريج مهنياً' }, ilos: 6, courses: 9, assessed: 0.67 },
      { area: { en: 'Graduate as a scholar and scientist', ar: 'الخريج باحثاً وعالماً' }, ilos: 7, courses: 12, assessed: 0.86 },
      { area: { en: 'Member of the health team and health system', ar: 'عضو في الفريق الصحي والنظام الصحي' }, ilos: 3, courses: 4, assessed: 0.33 },
      { area: { en: 'Lifelong learner and researcher', ar: 'متعلم مدى الحياة وباحث' }, ilos: 2, courses: 3, assessed: 0.5 }
    ],
    survey: { name: { en: 'Peer-review panel simulation', ar: 'محاكاة لجنة المراجعة الخارجية' }, persona: { en: 'Mock Surveyor in peer-reviewer mode', ar: 'المقيّم التجريبي بنمط المراجع الخارجي' }, role: { en: 'a NAQAAE peer reviewer', ar: 'مراجع الهيئة' } },
    audience: { en: 'NAQAAE review panel', ar: 'لجنة المراجعة بالهيئة' },
    yaml: {
      scoring: "scoring:\n  item:                        # indicator\n    strategy: ordinal\n    levels: [met, partially_met, not_met]\n    require_rationale: true\n    require_citations: true\n  standard:\n    strategy: judgement          # panel judges the standard\n    levels: [met, partially_met, not_met]\n    assist: { suggest: \"worst_of(indicators) unless all others met\", editable: true }\noutcomes:                      # panel recommendation\n  - accredit                   # validity P5Y\n  - defer_accreditation\n  - do_not_accredit\ndecision:\n  mode: human_recommendation   # engine does NOT compute the regulator's decision",
      structure: "scopes:\n  - id: institutional          # 3rd ed. 2015: 12 standards, 89 indicators\n    pack_part: institutional-standards@2015r\n    applies_to: org_unit.type in ['faculty', 'institute']\n  - id: programme              # 2nd ed. 2022: 7 standards, 51 indicators\n    pack_part: programme-standards@2022r\n    applies_to: org_unit.type == 'programme'\n    requires_reference_set: true   # NARS discipline\nlevels:\n  - { key: part,      label: { en: Part, ar: محور }, optional: true }\n  - { key: standard,  label: { en: Standard,  ar: معيار } }\n  - { key: indicator, label: { en: Indicator, ar: مؤشر }, scorable: true }",
      lifecycle: "lifecycle:\n  stages: [eligibility, application, self_assessment, peer_review_visit,\n           draft_report_verification, board_decision, monitoring]\n  validity: P5Y                  # renewable five-year cycle\n  conditional: supported\nreference_sets:\n  - id: nars.medicine\n    coverage_rule: \"every NARS item covered by >= 1 programme ILO\""
    },
    disclaimer: { en: 'For judgement-based frameworks AccredTech OS computes readiness, not the regulator’s decision. Standard names and indicator counts follow NAQAAE’s published standards; indicator wording is paraphrased for the demo.',
      ar: 'في الأطر القائمة على الحكم المهني يحسب النظام الجاهزية لا قرار الهيئة. أسماء المعايير وأعداد المؤشرات تتبع معايير الهيئة المنشورة، وصياغة المؤشرات معاد صياغتها لأغراض العرض.' }
  };
})(window.AT);
