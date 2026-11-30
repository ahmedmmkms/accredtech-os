/* AccredTech OS demo — GAHAR hospital Framework Pack (illustrative).
 * Structure and scoring follow docs/case-studies/gahar.md. Requirement wording is a
 * paraphrase written for the demo, not GAHAR's licensed text (PRD R3). */
window.AT = window.AT || {};
(function (AT) {
  'use strict';

  // [code, title, titleAr, topic, topicAr, ratios[], opts]
  // opts: gsr = index of the EOC tagged GSR, gsrId, na = [en, ar] reason, eoc = [[en, ar] x3] custom EOC text
  const CH = [
    ['APC', 1, 'Accreditation Prerequisites & Conditions', 'متطلبات وشروط الاعتماد', [
      ['APC.01', 'Licensing and legal requirements', 'الترخيص والمتطلبات القانونية', 'valid facility, service and professional licences', 'سريان تراخيص المنشأة والخدمات والمهنيين', [1, 1, 0.95]],
      ['APC.02', 'Accuracy of declared data', 'دقة البيانات المقدَّمة', 'accurate data submission and the sealed declaration', 'دقة البيانات المقدَّمة والإقرار المختوم', [1, 0.92, 0.9]],
      ['APC.03', 'Commitment to GAHAR circulars and notifications', 'الالتزام بتعاميم الهيئة وإخطاراتها', 'compliance with GAHAR circulars and required notifications', 'الالتزام بتعاميم الهيئة والإخطارات المطلوبة', [0.95, 0.9, 0.88]]]],
    ['PCC', 2, 'Patient-Centeredness Culture', 'ثقافة التمركز حول المريض', [
      ['PCC.01', 'Patient and family rights', 'حقوق المريض وأسرته', 'patient and family rights and responsibilities', 'حقوق المريض وأسرته ومسؤولياتهم', [0.94, 0.86, 0.72]],
      ['PCC.02', 'Informed consent', 'الموافقة المستنيرة', 'informed consent for procedures and treatments', 'الموافقة المستنيرة على الإجراءات والعلاج', [0.9, 0.68, 0.85]],
      ['PCC.03', 'Complaints and feedback management', 'إدارة الشكاوى والآراء', 'complaints, suggestions and patient feedback handling', 'التعامل مع الشكاوى والمقترحات وآراء المرضى', [0.88, 0.64, 0.55]]]],
    ['ACT', 2, 'Access, Continuity & Transition of Care', 'الإتاحة واستمرارية وانتقال الرعاية', [
      ['ACT.01', 'Registration and admission', 'التسجيل والدخول', 'patient registration and admission', 'تسجيل المرضى ودخولهم', [0.92, 0.88, 0.84]],
      ['ACT.02', 'Patient identification', 'التعرف على هوية المريض', 'patient identification using two identifiers', 'التعرف على هوية المريض باستخدام مُعرِّفَين', [0.9, 0.62, 0.38], { gsr: 1, gsrId: 'GSR.01',
        eoc: [['An approved policy requires at least two patient identifiers, neither being the room or bed number.', 'تشترط سياسة معتمدة استخدام مُعرِّفَين اثنين على الأقل للمريض، ليس منهما رقم الغرفة أو السرير.'],
              ['Two identifiers are used before medication, blood products, specimens and procedures (observation + record sampling).', 'يُستخدم المُعرِّفان قبل إعطاء الأدوية ومشتقات الدم وسحب العينات وإجراء التدخلات (ملاحظة ومراجعة عينة من السجلات).'],
              ['Identification errors and near misses are reported, analysed and acted upon.', 'يُبلَّغ عن أخطاء التعرف على الهوية والحوادث الوشيكة، وتُحلَّل ويُتخذ بشأنها إجراء.']] }],
      ['ACT.03', 'Discharge and transfer', 'الخروج والنقل', 'discharge planning and safe transfer', 'التخطيط للخروج والنقل الآمن', [0.86, 0.7, 0.58]]]],
    ['ICD', 2, 'Integrated Care Delivery', 'تقديم الرعاية المتكاملة', [
      ['ICD.01', 'Initial patient assessment', 'التقييم الأولي للمريض', 'initial medical and nursing assessment', 'التقييم الطبي والتمريضي الأولي', [0.9, 0.84, 0.66]],
      ['ICD.02', 'Care planning', 'تخطيط الرعاية', 'individualised, interdisciplinary care plans', 'خطط الرعاية الفردية متعددة التخصصات', [0.82, 0.6, 0.55]],
      ['ICD.03', 'Early warning and resuscitation', 'الإنذار المبكر والإنعاش', 'recognition of deterioration and resuscitation', 'اكتشاف تدهور الحالة والإنعاش', [0.88, 0.83, 0.7], { gsr: 1, gsrId: 'GSR.10' }]]],
    ['CSS', 2, 'Critical & Special Care Services', 'خدمات الرعاية الحرجة والخاصة', [
      ['CSS.01', 'Intensive care admission and discharge', 'الدخول إلى العناية المركزة والخروج منها', 'ICU admission and discharge criteria', 'معايير الدخول إلى العناية المركزة والخروج منها', [0.95, 0.81, 0.62]],
      ['CSS.02', 'Dialysis services', 'خدمات الغسيل الكلوي', 'haemodialysis service safety', 'سلامة خدمة الغسيل الكلوي', [0, 0, 0], { na: ['Facility profile: no dialysis unit on site', 'ملف المنشأة: لا توجد وحدة غسيل كلوي'] }],
      ['CSS.03', 'Neonatal intensive care', 'العناية المركزة لحديثي الولادة', 'neonatal intensive care', 'العناية المركزة لحديثي الولادة', [0.84, 0.71, 0.52]]]],
    ['DAS', 2, 'Diagnostic & Ancillary Services', 'الخدمات التشخيصية والمساندة', [
      ['DAS.01', 'Laboratory quality control', 'ضبط جودة المعمل', 'laboratory internal and external quality control', 'ضبط الجودة الداخلي والخارجي للمعمل', [0.97, 0.9, 0.86]],
      ['DAS.02', 'Critical results reporting', 'الإبلاغ عن النتائج الحرجة', 'timely communication of critical results', 'الإبلاغ عن النتائج الحرجة في الوقت المناسب', [0.92, 0.85, 0.74], { gsr: 1, gsrId: 'GSR.03' }],
      ['DAS.03', 'Radiation safety', 'السلامة الإشعاعية', 'radiation protection for patients and staff', 'الوقاية من الإشعاع للمرضى والعاملين', [0.8, 0.66, 0.6]]]],
    ['SAS', 2, 'Surgery, Anesthesia & Sedation', 'الجراحة والتخدير والتهدئة', [
      ['SAS.01', 'Pre-operative assessment', 'التقييم قبل الجراحة', 'pre-operative and pre-anaesthesia assessment', 'التقييم قبل الجراحة وقبل التخدير', [0.9, 0.86, 0.7]],
      ['SAS.02', 'Surgical safety checklist and site marking', 'قائمة التحقق من سلامة الجراحة وتحديد موضعها', 'surgical site marking and the safety checklist', 'تحديد موضع الجراحة وقائمة التحقق من السلامة', [0.9, 0.74, 0.6], { gsr: 1, gsrId: 'GSR.14' }],
      ['SAS.03', 'Procedural sedation monitoring', 'مراقبة التهدئة الإجرائية', 'monitoring of patients under procedural sedation', 'مراقبة المرضى أثناء التهدئة الإجرائية', [0.84, 0.68, 0.62]]]],
    ['MMS', 2, 'Medication Management & Safety', 'إدارة الدواء وسلامته', [
      ['MMS.01', 'Formulary and selection', 'قائمة الأدوية والاختيار', 'medication selection and the hospital formulary', 'اختيار الأدوية وقائمة أدوية المستشفى', [0.95, 0.82, 0.7]],
      ['MMS.02', 'Storage of medications', 'تخزين الأدوية', 'safe medication storage and expiry control', 'التخزين الآمن للأدوية ومراقبة الصلاحية', [0.85, 0.66, 0.55]],
      ['MMS.03', 'High-alert medications', 'الأدوية عالية الخطورة', 'high-alert and look-alike/sound-alike medications', 'الأدوية عالية الخطورة والأدوية متشابهة الشكل أو النطق', [0.86, 0.41, 0.32], { gsr: 1, gsrId: 'GSR.20',
        eoc: [['An approved list and policy define high-alert and look-alike/sound-alike medications.', 'تحدد قائمة وسياسة معتمدتان الأدوية عالية الخطورة والأدوية متشابهة الشكل أو النطق.'],
              ['High-alert medications are segregated, labelled and double-checked in every care area (observation of storage + record sampling).', 'تُفصل الأدوية عالية الخطورة وتُميَّز بملصقات ويُتحقق منها مرتين في كل منطقة رعاية (ملاحظة التخزين ومراجعة عينة من السجلات).'],
              ['Errors involving high-alert medications are tracked and acted upon.', 'تُتابَع الأخطاء المتعلقة بالأدوية عالية الخطورة ويُتخذ بشأنها إجراء.']] }],
      ['MMS.04', 'Medication reconciliation', 'مطابقة الأدوية', 'medication reconciliation at admission and transfer', 'مطابقة الأدوية عند الدخول والنقل', [0.81, 0.6, 0.52], { gsr: 1, gsrId: 'GSR.18' }]]],
    ['EFS', 3, 'Environmental & Facility Safety', 'سلامة البيئة والمنشأة', [
      ['EFS.01', 'Fire safety', 'السلامة من الحرائق', 'fire prevention, detection and evacuation', 'الوقاية من الحرائق واكتشافها والإخلاء', [0.93, 0.88, 0.76], { gsr: 1, gsrId: 'GSR.23' }],
      ['EFS.02', 'Hazardous materials', 'المواد الخطرة', 'hazardous materials and waste handling', 'التعامل مع المواد والنفايات الخطرة', [0.9, 0.82, 0.66]],
      ['EFS.03', 'Medical equipment maintenance', 'صيانة الأجهزة الطبية', 'planned preventive maintenance of medical equipment', 'الصيانة الوقائية المخططة للأجهزة الطبية', [0.84, 0.7, 0.58]]]],
    ['IPC', 3, 'Infection Prevention & Control', 'الوقاية من العدوى ومكافحتها', [
      ['IPC.01', 'IPC programme', 'برنامج مكافحة العدوى', 'the infection prevention and control programme', 'برنامج الوقاية من العدوى ومكافحتها', [0.86, 0.72, 0.6]],
      ['IPC.02', 'Hand hygiene', 'نظافة الأيدي', 'hand hygiene', 'نظافة الأيدي', [0.7, 0.46, 0.82], { gsr: 1, gsrId: 'GSR.22',
        eoc: [['An approved policy adopts the WHO five moments for hand hygiene and defines the audit method.', 'تتبنى سياسة معتمدة لحظات منظمة الصحة العالمية الخمس لنظافة الأيدي، وتحدد طريقة التدقيق.'],
              ['Staff perform hand hygiene at the required moments in all clinical areas (direct observation, monthly audits).', 'يلتزم العاملون بنظافة الأيدي في اللحظات المطلوبة في جميع المناطق الإكلينيكية (ملاحظة مباشرة وتدقيق شهري).'],
              ['Hand hygiene compliance is reported to the IPC committee and drives corrective actions.', 'تُرفع نتائج الالتزام بنظافة الأيدي إلى لجنة مكافحة العدوى، وتُبنى عليها إجراءات تصحيحية.']] }],
      ['IPC.03', 'Sterilisation and reprocessing', 'التعقيم وإعادة المعالجة', 'cleaning, disinfection and sterilisation of devices', 'تنظيف الأجهزة وتطهيرها وتعقيمها', [0.88, 0.64, 0.57]],
      ['IPC.04', 'HAI surveillance', 'ترصُّد العدوى المرتبطة بالرعاية الصحية', 'healthcare-associated infection surveillance', 'ترصُّد العدوى المرتبطة بالرعاية الصحية', [0.75, 0.62, 0.55]]]],
    ['OGM', 3, 'Organization Governance & Management', 'حوكمة المنظمة وإدارتها', [
      ['OGM.01', 'Governing body and leadership', 'مجلس الإدارة والقيادة', 'governance structure and leadership accountability', 'هيكل الحوكمة ومساءلة القيادة', [0.95, 0.9, 0.85]],
      ['OGM.02', 'Strategic and operational planning', 'التخطيط الاستراتيجي والتشغيلي', 'strategic and annual operational planning', 'التخطيط الاستراتيجي والتشغيلي السنوي', [0.9, 0.85, 0.7]],
      ['OGM.03', 'Contract management', 'إدارة العقود', 'oversight of contracted services', 'الإشراف على الخدمات المتعاقد عليها', [0.88, 0.82, 0.65]]]],
    ['CAI', 3, 'Community Assessment & Involvement', 'تقييم المجتمع والمشاركة المجتمعية', [
      ['CAI.01', 'Community needs assessment', 'تقييم احتياجات المجتمع', 'community health needs assessment', 'تقييم الاحتياجات الصحية للمجتمع', [0.85, 0.6, 0.55]],
      ['CAI.02', 'Health promotion', 'تعزيز الصحة', 'health promotion and education programmes', 'برامج تعزيز الصحة والتثقيف الصحي', [0.8, 0.7, 0.6]]]],
    ['WFM', 3, 'Workforce Management', 'إدارة القوى العاملة', [
      ['WFM.01', 'Workforce planning', 'تخطيط القوى العاملة', 'staffing plans aligned to services', 'خطط التوظيف المتوافقة مع الخدمات', [0.9, 0.84, 0.72]],
      ['WFM.02', 'Credentialing and privileging', 'التحقق من المؤهلات ومنح الامتيازات', 'credentialing and clinical privileging', 'التحقق من المؤهلات ومنح الامتيازات الإكلينيكية', [0.86, 0.66, 0.58]],
      ['WFM.03', 'Orientation and competency', 'التهيئة وتقييم الكفاءة', 'staff orientation and competency assessment', 'تهيئة العاملين وتقييم كفاءتهم', [0.82, 0.62, 0.6]]]],
    ['IMT', 3, 'Information Management & Technology', 'إدارة المعلومات والتكنولوجيا', [
      ['IMT.01', 'Medical record management', 'إدارة السجل الطبي', 'medical record content and completion', 'محتوى السجل الطبي واستكماله', [0.92, 0.81, 0.7]],
      ['IMT.02', 'Data security and confidentiality', 'أمن البيانات وسريتها', 'information security and confidentiality', 'أمن المعلومات وسريتها', [0.88, 0.6, 0.55]],
      ['IMT.03', 'Abbreviations and documentation standards', 'الاختصارات ومعايير التوثيق', 'approved abbreviations and documentation standards', 'الاختصارات المعتمدة ومعايير التوثيق', [0.8, 0.62, 0.58], { gsr: 1, gsrId: 'GSR.29' }]]],
    ['QPI', 3, 'Quality & Performance Improvement', 'الجودة وتحسين الأداء', [
      ['QPI.01', 'Quality programme and committee', 'برنامج الجودة ولجنتها', 'the quality and patient safety programme', 'برنامج الجودة وسلامة المرضى', [0.95, 0.85, 0.7]],
      ['QPI.02', 'Performance measurement', 'قياس الأداء', 'key performance indicator measurement and analysis', 'قياس مؤشرات الأداء الرئيسية وتحليلها', [0.9, 0.82, 0.68]],
      ['QPI.03', 'Incident and sentinel event management', 'إدارة الحوادث والأحداث الجسيمة', 'incident reporting and sentinel event management', 'الإبلاغ عن الحوادث وإدارة الأحداث الجسيمة', [0.85, 0.78, 0.58]]]],
    ['ATH', 4, 'Academic & Teaching Hospital Standards', 'معايير المستشفيات الجامعية والتعليمية', [
      ['ATH.01', 'Supervision of trainees', 'الإشراف على المتدربين', 'supervision of residents and medical students', 'الإشراف على الأطباء المقيمين وطلاب الطب', [0.84, 0.66, 0.6]],
      ['ATH.02', 'Education programme governance', 'حوكمة البرامج التعليمية', 'governance of medical education activities', 'حوكمة أنشطة التعليم الطبي', [0.82, 0.62, 0.58]]]]
  ];

  const SECTIONS = {
    1: { en: 'Section 1 · Accreditation Prerequisites & Conditions', ar: 'القسم 1 · متطلبات وشروط الاعتماد' },
    2: { en: 'Section 2 · Patient-Centered Standards', ar: 'القسم 2 · المعايير المتمركزة حول المريض' },
    3: { en: 'Section 3 · Organization-Centered Standards', ar: 'القسم 3 · المعايير المتمركزة حول المنظمة' },
    4: { en: 'Section 4 · Academic & Teaching Hospitals', ar: 'القسم 4 · المستشفيات الجامعية والتعليمية' }
  };

  function eocText(topic, topicAr, i) {
    return [
      { en: 'An approved policy and procedure guide ' + topic + '.', ar: 'توجد سياسة وإجراء معتمدان ينظمان ' + topicAr + '.' },
      { en: 'Staff implement ' + topic + ' as defined (observation, interviews, record sampling).', ar: 'يطبّق العاملون متطلبات ' + topicAr + ' كما هي محددة (ملاحظة ومقابلات ومراجعة عينة من السجلات).' },
      { en: 'Compliance with ' + topic + ' is monitored, analysed and used for improvement.', ar: 'يُراقَب الالتزام بمتطلبات ' + topicAr + ' ويُحلَّل ويُستخدم في التحسين.' }
    ][i];
  }
  const METHODS = [
    { key: 'doc', en: 'Document review', ar: 'مراجعة الوثائق' },
    { key: 'obs', en: 'Observation · record sampling', ar: 'ملاحظة · مراجعة عينة من السجلات' },
    { key: 'data', en: 'Data review · interview', ar: 'مراجعة البيانات · مقابلة' }
  ];

  const tree = CH.map(function (c) {
    return {
      code: c[0], section: SECTIONS[c[1]], title: { en: c[2], ar: c[3] }, applicability: c[1] === 4 ? 'facility.is_academic_or_teaching == true' : null,
      children: c[4].map(function (s) {
        const o = s[6] || {};
        return {
          code: s[0], title: { en: s[1], ar: s[2] }, topic: { en: s[3], ar: s[4] },
          children: s[5].map(function (r, i) {
            return {
              code: s[0] + '.' + (i + 1),
              title: o.eoc ? { en: o.eoc[i][0], ar: o.eoc[i][1] } : eocText(s[3], s[4], i),
              ratio: r, na: o.na ? true : false, naReason: o.na ? { en: o.na[0], ar: o.na[1] } : null,
              tags: o.gsr === i ? ['gsr'] : [], gsrId: o.gsr === i ? o.gsrId : null,
              method: METHODS[i]
            };
          })
        };
      })
    };
  });

  const BANDS = [
    { min: 0.8, level: 'met', points: 2 },
    { min: 0.5, level: 'partial', points: 1 },
    { min: 0, level: 'not_met', points: 0 }
  ];
  function f1(v) { return v.toFixed(1); }

  AT.packs = AT.packs || {};
  AT.packs.gahar = {
    key: 'gahar',
    id: 'gahar.hospital', version: '2025.2',
    short: { en: 'GAHAR', ar: 'الاعتماد الصحي' },
    accent: 'var(--fw-gahar)',
    sector: { en: 'Healthcare', ar: 'الرعاية الصحية' },
    title: { en: 'GAHAR Hospital Accreditation Standards', ar: 'معايير اعتماد المستشفيات' },
    regulator: { en: 'General Authority for Healthcare Accreditation and Regulation', ar: 'الهيئة العامة للاعتماد والرقابة الصحية' },
    owner: 'karim',
    scopes: [{ id: 'hospital', name: { en: 'Nefertiti University Hospital · 420 beds · teaching', ar: 'مستشفى جامعة نفرتيتي · 420 سريراً · تعليمي' }, tree: tree }],
    levels: [
      { key: 'chapter', label: { en: 'Chapter', ar: 'الفصل' }, plural: { en: 'Chapters', ar: 'الفصول' } },
      { key: 'standard', label: { en: 'Standard', ar: 'المعيار' }, plural: { en: 'Standards', ar: 'المعايير' } },
      { key: 'eoc', label: { en: 'Evidence of Compliance', ar: 'دليل الامتثال' }, plural: { en: 'Evidence of Compliance items', ar: 'أدلة الامتثال' }, short: { en: 'EOC', ar: 'أدلة الامتثال' }, scorable: true }
    ],
    tagLabels: { gsr: { en: 'GSR', ar: 'متطلب سلامة', long: { en: 'GAHAR Safety Requirement: any GSR “Not met” blocks accreditation', ar: 'متطلب سلامة: أي متطلب «غير مستوفى» يمنع الاعتماد' } } },
    strategy: 'ratio_threshold',
    strategyLabel: { en: 'Ratio thresholds', ar: 'حدود النِّسب' },
    bands: BANDS,
    levelScale: [
      { id: 'met', label: { en: 'Met', ar: 'مستوفى' }, tone: 'good' },
      { id: 'partial', label: { en: 'Partially met', ar: 'مستوفى جزئياً' }, tone: 'warn' },
      { id: 'not_met', label: { en: 'Not met', ar: 'غير مستوفى' }, tone: 'crit' },
      { id: 'na', label: { en: 'Not applicable', ar: 'لا ينطبق' }, tone: 'muted' }
    ],
    groupThreshold: 70, overallThreshold: 80,
    outcomes: {
      accredited: { label: { en: 'Accreditation · 3 years', ar: 'اعتماد · 3 سنوات' }, tone: 'good', rank: 4 },
      conditional2: { label: { en: 'Conditioned accreditation · 2 years', ar: 'اعتماد مشروط · سنتان' }, tone: 'warn', rank: 3 },
      conditional1: { label: { en: 'Conditioned accreditation · 1 year', ar: 'اعتماد مشروط · سنة واحدة' }, tone: 'serious', rank: 2 },
      rejected: { label: { en: 'Rejection', ar: 'رفض الاعتماد' }, tone: 'crit', rank: 1 }
    },
    reviewFlag: { en: 'The handbook joins tier-1 conditions with “and” but tiers 2–3 with “or”. The Pack evaluates rules top to bottom with rejection hard stops first, and flags this interpretation for confirmation with GAHAR.',
      ar: 'يربط الدليل شروط المستوى الأول بحرف «و» بينما يربط شروط المستويين الثاني والثالث بحرف «أو». تُقيّم الحزمة القواعد من الأعلى إلى الأسفل مع تقديم حالات الرفض القاطعة، وتضع على هذا التفسير علامة لتأكيده مع الهيئة.' },
    rules: [
      { id: 'reject-gsr', expr: "count_where(tag == 'gsr' and level == 'not_met') > 0", outcome: 'rejected', hardStop: true,
        when: function (c) { return c.gsrNotMet > 0; },
        values: function (c) { return { en: 'GSRs not met = ' + c.gsrNotMet, ar: 'متطلبات السلامة غير المستوفاة = ' + c.gsrNotMet }; } },
      { id: 'reject-floor', expr: "overall < 60 or min(chapter.percent) < 50\n  or any(chapter, count_where(node == 'standard' and level == 'not_met') > 2)", outcome: 'rejected', hardStop: true,
        when: function (c) { return c.overall < 60 || c.minGroup < 50 || c.maxStdNotMetInGroup > 2; },
        values: function (c) { return { en: 'overall = ' + f1(c.overall) + ', min chapter = ' + f1(c.minGroup) + ', max standards not met in a chapter = ' + c.maxStdNotMetInGroup, ar: 'الإجمالي = ' + f1(c.overall) + '، أدنى فصل = ' + f1(c.minGroup) + '، أكبر عدد معايير غير مستوفاة في فصل = ' + c.maxStdNotMetInGroup }; } },
      { id: 'decision-1', expr: "overall >= 80 and min(chapter.percent) >= 70\n  and count_where(node == 'standard' and level == 'not_met') <= 1", outcome: 'accredited', validity: 'P3Y',
        post: { en: 'Corrective action plan within 90 days', ar: 'خطة إجراءات تصحيحية خلال 90 يوماً' },
        when: function (c) { return c.overall >= 80 && c.minGroup >= 70 && c.standardsNotMet <= 1; },
        values: function (c) { return { en: 'overall = ' + f1(c.overall) + ', min chapter = ' + f1(c.minGroup) + ' (' + c.minGroupCode + '), standards not met = ' + c.standardsNotMet, ar: 'الإجمالي = ' + f1(c.overall) + '، أدنى فصل = ' + f1(c.minGroup) + ' (' + c.minGroupCode + ')، المعايير غير المستوفاة = ' + c.standardsNotMet }; } },
      { id: 'decision-2', expr: "overall >= 70 or min(chapter.percent) >= 60\n  or for_all(chapter, count_where(node == 'standard' and level == 'not_met') <= 1)", outcome: 'conditional2', validity: 'P2Y',
        post: { en: 'Corrective action plan within 60 days; pass a survey within 2 years', ar: 'خطة إجراءات تصحيحية خلال 60 يوماً، واجتياز زيارة تقييم خلال سنتين' },
        when: function (c) { return c.overall >= 70 || c.minGroup >= 60 || c.maxStdNotMetInGroup <= 1; },
        values: function (c) { return { en: 'overall = ' + f1(c.overall) + ', min chapter = ' + f1(c.minGroup) + ', max not met per chapter = ' + c.maxStdNotMetInGroup, ar: 'الإجمالي = ' + f1(c.overall) + '، أدنى فصل = ' + f1(c.minGroup) + '، أكبر عدد غير مستوفى في فصل = ' + c.maxStdNotMetInGroup }; } },
      { id: 'decision-3', expr: 'true   # overall ≥ 60, chapters ≥ 50, ≤ 2 not met per chapter', outcome: 'conditional1', validity: 'P1Y',
        post: { en: 'Corrective action plan within 30 days; pass a survey within 1 year', ar: 'خطة إجراءات تصحيحية خلال 30 يوماً، واجتياز زيارة تقييم خلال سنة' },
        when: function () { return true; }, values: function () { return { en: 'remaining cases', ar: 'الحالات المتبقية' }; } }
    ],
    tests: [
      { name: { en: '84% overall but one GSR Not met', ar: '84% إجمالاً مع متطلب سلامة واحد غير مستوفى' }, given: { overall: 84, minGroup: 75, gsrNotMet: 1, standardsNotMet: 0, maxStdNotMetInGroup: 0 }, expect: 'rejected' },
      { name: { en: 'Clean pass', ar: 'اجتياز كامل' }, given: { overall: 86, minGroup: 72, gsrNotMet: 0, standardsNotMet: 1, maxStdNotMetInGroup: 1 }, expect: 'accredited' },
      { name: { en: 'Weak chapter drags to tier 2', ar: 'فصل ضعيف يهبط إلى المستوى الثاني' }, given: { overall: 82, minGroup: 65, gsrNotMet: 0, standardsNotMet: 0, maxStdNotMetInGroup: 0 }, expect: 'conditional2' },
      { name: { en: 'One chapter below 50%', ar: 'فصل واحد أقل من 50%' }, given: { overall: 78, minGroup: 48, gsrNotMet: 0, standardsNotMet: 2, maxStdNotMetInGroup: 1 }, expect: 'rejected' },
      { name: { en: 'Two not met in one chapter, 65% overall', ar: 'معياران غير مستوفيين في فصل واحد، 65% إجمالاً' }, given: { overall: 65, minGroup: 55, gsrNotMet: 0, standardsNotMet: 3, maxStdNotMetInGroup: 2 }, expect: 'conditional1' }
    ],
    cycle: { start: '2026-08-03', visit: '2027-02-14', visitLabel: { en: 'GAHAR survey window opens', ar: 'بدء نافذة زيارة التقييم' },
      lookback: { en: '4 months of demonstrated compliance before an initial survey (P4M)', ar: '4 أشهر من الامتثال الموثق قبل زيارة التقييم الأولى (P4M)' } },
    history: [52.1, 55.4, 57.0, 60.2, 61.9, 64.5, 66.0, 68.3, 70.1, 71.6, 73.4, 74.2],
    lifecycle: [
      { label: { en: 'Eligibility (at least 6 months operating)', ar: 'الأهلية (6 أشهر تشغيل على الأقل)' }, done: true },
      { label: { en: 'Online application, sealed declaration, fees', ar: 'الطلب الإلكتروني والإقرار المختوم والرسوم' }, done: true },
      { label: { en: 'Self-assessment and 4-month lookback', ar: 'التقييم الذاتي وفترة الامتثال (4 أشهر)' }, current: true },
      { label: { en: 'Internal mock survey', ar: 'زيارة تقييم داخلية تجريبية' } },
      { label: { en: 'GAHAR survey (announced and unannounced)', ar: 'زيارة التقييم من الهيئة (معلنة وغير معلنة)' } },
      { label: { en: 'Decision within 30 working days', ar: 'القرار خلال 30 يوم عمل' } },
      { label: { en: 'Appeal window (15 days)', ar: 'مهلة التظلم (15 يوماً)' } },
      { label: { en: 'Corrective plan (90/60/30 days) and monitoring', ar: 'الخطة التصحيحية (90/60/30 يوماً) والمتابعة' } }
    ],
    obligations: [
      { id: 'sentinel-event', title: { en: 'Sentinel event', ar: 'حدث جسيم' }, trigger: "event.type == 'sentinel_event'",
        steps: [{ label: { en: 'Notify GAHAR', ar: 'إخطار الهيئة' }, due: 'PT48H', hours: 48 }, { label: { en: 'Submit root cause analysis', ar: 'تقديم تحليل السبب الجذري' }, due: 'P45D', hours: 45 * 24 }] },
      { id: 'service-change', title: { en: 'Service change', ar: 'تغيير في الخدمات' }, trigger: 'service.added or service.cancelled or volume_change > 0.20',
        steps: [{ label: { en: 'Notify GAHAR before the change', ar: 'إخطار الهيئة قبل التغيير' }, due: '>= P1M', hours: 30 * 24 }] }
    ],
    submission: [
      { id: 'profile', title: { en: 'Facility profile and scope of services', ar: 'ملف المنشأة ونطاق الخدمات' } },
      { id: 'ipc', title: { en: 'IPC chapter self-assessment summary', ar: 'ملخص التقييم الذاتي لفصل مكافحة العدوى' } },
      { id: 'gsr', title: { en: 'GSR compliance statement', ar: 'بيان الامتثال لمتطلبات السلامة' } },
      { id: 'cap', title: { en: 'Corrective action plan (open gaps)', ar: 'خطة الإجراءات التصحيحية (الفجوات المفتوحة)' } }
    ],
    survey: { name: { en: 'Patient tracer', ar: 'تتبع مسار مريض' }, persona: { en: 'Mock Surveyor in tracer mode', ar: 'المقيّم التجريبي بنمط التتبع' }, role: { en: 'a GAHAR surveyor', ar: 'مقيّم الهيئة' } },
    audience: { en: 'GAHAR survey team', ar: 'فريق التقييم بالهيئة' },
    yaml: {
      scoring: "scoring:\n  item:                         # per EOC\n    strategy: ratio_threshold\n    bands:\n      - { min: 0.80, level: met,           points: 2 }\n      - { min: 0.50, level: partially_met, points: 1 }\n      - { min: 0.00, level: not_met,       points: 0 }\n    not_applicable: exclude     # out of numerator and denominator\n  aggregate:\n    standard: { fn: mean, of: eoc.points, normalise_to: percent }\n    chapter:  { fn: mean, of: standard.percent }\n    overall:  { fn: mean, of: chapter.percent }",
      structure: "levels:\n  - { key: section,  label: { en: Section,  ar: قسم } }\n  - { key: chapter,  label: { en: Chapter,  ar: فصل },  code_pattern: \"^[A-Z]{3}$\" }\n  - { key: standard, label: { en: Standard, ar: معيار }, code_pattern: \"^[A-Z]{3}\\\\.\\\\d{2}$\" }\n  - { key: eoc,      label: { en: Evidence of Compliance, ar: دليل امتثال }, scorable: true }\ntags:\n  - key: gsr   # cross-cutting, does not change the tree\n    label: { en: GAHAR Safety Requirement, ar: متطلب سلامة }\napplicability:\n  section_4: \"facility.is_academic_or_teaching == true\"\n  CSS.02:    \"'dialysis' in facility.services\"",
      lifecycle: "lifecycle:\n  eligibility: { operational_for_at_least: P6M }\n  lookback: { initial: P4M, renewal: since_last_decision }\n  decision_notice: { within_working_days: 30 }\n  appeal_window: P15D\nobligations:\n  - id: sentinel-event\n    steps: [ { notify_regulator: PT48H }, { root_cause_analysis: P45D } ]\n  - id: service-change\n    trigger: \"service.added or service.cancelled or volume_change > 0.20\"\n    steps: [ { notify_regulator: { at_least_before: P1M } } ]"
    },
    disclaimer: { en: 'Decision rules follow the 2025 handbook (p.16–17), with the and/or ordering flagged for confirmation. Requirement wording is paraphrased for the demo; 9 of the 29 GSRs are modelled.',
      ar: 'تتبع قواعد القرار دليل 2025 (ص 16–17)، مع وضع علامة على ترتيب «و/أو» لتأكيده. صياغة المتطلبات معاد صياغتها لأغراض العرض، وتُمثَّل 9 من أصل 29 متطلب سلامة.' }
  };
})(window.AT);
