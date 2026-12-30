/* ============================================================
   ShareEdu — Teacher Entries Preview Dataset (15 Tabs, 8 Teachers)
   Inspired by real Dar Al-Thikr Supervisor view (Read-Only Prototype)
   ============================================================ */
(function () {
  'use strict';

  const ENTRY_TABS = [
    // Group: tasks (5)
    { id: 'hw',          group: 'tasks', label: 'الواجبات الإلكترونية' },
    { id: 'exams',       group: 'tasks', label: 'الاختبارات الإلكترونية' },
    { id: 'finals',      group: 'tasks', label: 'الاختبارات النهائية' },
    { id: 'worksheets',  group: 'tasks', label: 'أوراق العمل' },
    { id: 'activities',  group: 'tasks', label: 'أنشطة اختيارية' },
    // Group: plans (5)
    { id: 'followup',    group: 'plans', label: 'سجل متابعة الطالب' },
    { id: 'prep',        group: 'plans', label: 'تحضير الدروس' },
    { id: 'weekly',      group: 'plans', label: 'الخطة الأسبوعية' },
    { id: 'curriculum',  group: 'plans', label: 'توزيع المنهج' },
    { id: 'general',     group: 'plans', label: 'الخطة العامة' },
    // Group: docs (5)
    { id: 'cv',          group: 'docs',  label: 'السيرة الذاتية' },
    { id: 'projects',    group: 'docs',  label: 'توثيق المشاريع' },
    { id: 'assessments', group: 'docs',  label: 'أعمال تقويم الطلاب' },
    { id: 'library',     group: 'docs',  label: 'ملفات المكتبة' },
    { id: 'portfolio',   group: 'docs',  label: 'ملف الإنجاز للمعلم' }
  ];

  const GROUP_LABELS = {
    all: 'الكل (15)',
    tasks: 'المهام والتقييم (5)',
    plans: 'التحضير والخطط (5)',
    docs: 'الملفات والتوثيق (5)'
  };

  const TEACHERS = [
    { id: 'jawad',    name: 'جواد ماجد أحمد الحداد',     subject: 'تقنية رقمية 1-1 / الأمن السيبراني', stage: 'الثانوية' },
    { id: 'asim',     name: 'عاصم عبدالله عبدالمحسن محمد', subject: 'الفيزياء',                          stage: 'الثانوية' },
    { id: 'hassan',   name: 'حسن عبدالدايم حسن محمد',    subject: 'الرياضيات',                          stage: 'الثانوية' },
    { id: 'rania',    name: 'رانيا مصلح عطاالله الحربي', subject: 'اللغة الإنجليزية',                   stage: 'المتوسطة' },
    { id: 'saeed',    name: 'سعيد محمد سعيد القحطاني',   subject: 'الفيزياء',                           stage: 'الثانوية' },
    { id: 'balushi',  name: 'عبدالعزيز عباس موسى البلوشي', subject: 'الأحياء',                          stage: 'الثانوية' },
    { id: 'sulami',   name: 'عبدالعزيز نافع بخيت السلمي', subject: 'الكيمياء',                          stage: 'الثانوية' },
    { id: 'siddiqi',  name: 'عبدالعزيز جمال صديقي',      subject: 'علوم الحاسب',                        stage: 'المتوسطة' },
    { id: 'mishaal',  name: 'مشعل يحيى محمد دغريري',     subject: 'اللغة العربية',                      stage: 'الثانوية' }
  ];

  const QUICK_NOTES = [
    'تحضير متميز ومكتمل الأركان ✓',
    'يرجى إرفاق ورقة العمل المرتبطة بالدرس',
    'توضيح أداة تقويم تحقق الهدف بشكل أدق',
    'أحسنت في تنويع استراتيجيات التفكير'
  ];

  const ENTRIES = [
    // ---------- تحضير الدروس (prep) ----------
    {
      id: 'p-asim-1', tab: 'prep', teacherId: 'asim', term: '1', status: 'returned',
      title: 'تحضير متأخر: قوانين نيوتن وتطبيقاتها',
      subject: 'الفيزياء', grade: 'الأول الثانوي / 3', date: '2026-12-08', time: '09:15 ص',
      note: 'تحضير متأخر (70%) — يرجى استكمال الإجراءات وإرفاق ورقة العمل قبل نهاية اليوم.',
      meta: { tool: 'محاكاة تفاعلية + عرض شرائح', strategy: 'حل المشكلات', prior: 'مراجعة مفهوم السرعة والتسارع والقوى المتزنة.' },
      sessions: [
        { num: 1, checked: true,  date: '2026-12-09', period: 'الحصة 4', cls: 'أول ثانوي / 3' },
        { num: 2, checked: false, date: '—',          period: '—',       cls: '—' }
      ],
      keys: ['المعلومات', 'التنبؤ'],
      lenses: ['الأسباب والنتائج'],
      habits: ['المثابرة'],
      philosophy: ['هرم أندرسون'],
      objectives: [
        'أن يوضح الطالب نص القانون الثاني لنيوتن والعلاقة بين القوة والتسارع.',
        'أن يطبق المعادلة F = ma في حل مسائل عددية بسيطة.'
      ],
      procedures: [
        'عرض مثال عملي لدفع جسمين بكتلتين مختلفتين ومناقشة الفرق.',
        'تدريب الطلاب على مسألتين تطبيقيتين داخل الحصة.'
      ],
      evaluation: ['سؤال ختامي قصير لقياس الفهم قبل نهاية الحصة.'],
      linkedWorksheet: '— غير مرفق (مطلوب) —',
      attachment: null
    },
    {
      id: 'p-1', tab: 'prep', teacherId: 'jawad', term: '1', status: 'pending',
      title: 'إنشاء نموذج بلغة HTML',
      subject: 'تقنية رقمية (1-1)', grade: 'الأول الثانوي / 1', date: '2026-12-05', time: '02:40 م',
      note: '',
      meta: { tool: 'تطبيق عملي باستخدام برنامج Visual Studio Code', strategy: 'التعلم القائم على المشاريع', prior: 'استرجاع الوسوم الأساسية للغة HTML وهيكل الصفحة القياسي.' },
      sessions: [
        { num: 1, checked: true,  date: '2026-12-06', period: 'الحصة 3', cls: 'أول ثانوي / 1' },
        { num: 2, checked: true,  date: '2026-12-07', period: 'الحصة 5', cls: 'أول ثانوي / 2' },
        { num: 3, checked: false, date: '—',          period: '—',       cls: '—' },
        { num: 4, checked: false, date: '—',          period: '—',       cls: '—' },
        { num: 5, checked: false, date: '—',          period: '—',       cls: '—' }
      ],
      keys: ['الهدف', 'المعلومات', 'التنفيذ', 'التحسينات'],
      lenses: ['التسلسل', 'الجزء والكل'],
      habits: ['السعي للدقة والإتقان', 'الإبداع والابتكار'],
      philosophy: ['هرم أندرسون'],
      objectives: [
        'أن يتعرف الطالب على وسم النموذج <form> وخصائصه الأساسية.',
        'أن ينشئ حقول إدخال متنوعة (نص، بريد إلكتروني، زر إرسال).',
        'أن يتحقق من صحة البيانات قبل الإرسال باستخدام خصائص HTML5.'
      ],
      procedures: [
        'التمهيد بعرض نموذج تسجيل حقيقي ومناقشة عناصره مع الطلاب.',
        'التطبيق العملي المباشر لكتابة نموذج تسجيل طالب خطوة بخطوة.',
        'نشاط جماعي قصير لتحسين تصميم النموذج وإضافة تلميحات للمستخدم.'
      ],
      evaluation: [
        'تنفيذ تمرين إنشاء نموذج تواصل داخل الحصة ومراجعة الكود.',
        'حل ورقة العمل المرفقة على المنصة قبل نهاية اليوم.'
      ],
      linkedWorksheet: 'ورقة عمل الوحدة 3 الدرس 4 — النماذج التفاعلية',
      attachment: { name: 'HTML_Forms_Lesson.pdf', size: '1.4 MB' }
    },
    {
      id: 'p-2', tab: 'prep', teacherId: 'jawad', term: '1', status: 'pending',
      title: 'مراجعة وحدة الأمن السيبراني',
      subject: 'الأمن السيبراني', grade: 'الثالث الثانوي / 2', date: '2026-12-10', time: '01:35 م',
      note: '',
      meta: { tool: 'عرض تقديمي تفاعلي + بنك الأسئلة', strategy: 'العصف الذهني والتعلم التعاوني', prior: 'مراجعة مفاهيم التشفير المتماثل وغير المتماثل.' },
      sessions: [
        { num: 1, checked: true, date: '2026-12-11', period: 'الحصة 2', cls: 'ثالث ثانوي / 2' },
        { num: 2, checked: true, date: '2026-12-12', period: 'الحصة 4', cls: 'ثالث ثانوي / 4' }
      ],
      keys: ['المقارنة والمقابلة', 'القرار', 'التأمل'],
      lenses: ['الأسباب والنتائج', 'الربط'],
      habits: ['التفكير بمرونة', 'طرح الأسئلة والمشكلات'],
      philosophy: ['عجلة الأسئلة'],
      objectives: [
        'أن يميز الطالب بين أنواع التهديدات السيبرانية الشائعة.',
        'أن يطبق خطوات حماية الحسابات والشبكات المنزلية.'
      ],
      procedures: [
        'تقسيم الطلاب إلى مجموعات لتحليل سيناريو هجوم تصيّد إلكتروني.',
        'مناقشة الحلول المقترحة وربطها بسياسات الأمن المعتمدة.'
      ],
      evaluation: ['اختبار قصير إلكتروني من 10 أسئلة لقياس الفهم.'],
      linkedWorksheet: 'ورقة عمل درس 1 وحدة 2 — أمن العتاد والبرمجيات',
      attachment: { name: 'Cyber_Revision_W14.pdf', size: '2.1 MB' }
    },
    {
      id: 'p-3', tab: 'prep', teacherId: 'hassan', term: '1', status: 'approved',
      title: 'تطبيقات المشتقات والقيم القصوى',
      subject: 'الرياضيات', grade: 'الثالث الثانوي / 1', date: '2026-12-09', time: '11:15 ص',
      note: 'تحضير متميز ومكتمل الأركان ✓',
      meta: { tool: 'GeoGebra + السبورة التفاعلية', strategy: 'حل المشكلات', prior: 'قواعد الاشتقاق الأساسية وإيجاد النقاط الحرجة.' },
      sessions: [
        { num: 1, checked: true, date: '2026-12-10', period: 'الحصة 1', cls: 'ثالث ثانوي / 1' }
      ],
      keys: ['المعلومات', 'القرار', 'الآثار المترتبة'],
      lenses: ['الأسباب والنتائج'],
      habits: ['المثابرة', 'السعي للدقة والإتقان'],
      philosophy: ['هرم أندرسون'],
      objectives: ['إيجاد القيم العظمى والصغرى المحلية والمطلقة لدالة على فترة مغلقة.'],
      procedures: ['نمذجة مثال بياني ثم تدريب ثنائي على 3 مسائل تطبيقية.'],
      evaluation: ['تطبيق سريع فردي + مراجعة واجب المنصة.'],
      linkedWorksheet: 'ورقة عمل التفاضل وتطبيقاته',
      attachment: { name: 'Derivatives_Apps.pdf', size: '980 KB' }
    },
    {
      id: 'p-4', tab: 'prep', teacherId: 'saeed', term: '1', status: 'returned',
      title: 'قوانين نيوتن للحركة الدائرية',
      subject: 'الفيزياء', grade: 'الأول الثانوي / 3', date: '2026-12-08', time: '09:05 ص',
      note: 'يرجى إرفاق ورقة العمل المرتبطة بالدرس وتوضيح أداة التقويم.',
      meta: { tool: 'محاكاة PhET التفاعلية', strategy: 'الاستقصاء الموجه', prior: 'مفهوم القوة المحصلة والتسارع.' },
      sessions: [
        { num: 1, checked: true, date: '2026-12-09', period: 'الحصة 6', cls: 'أول ثانوي / 3' }
      ],
      keys: ['التنبؤ', 'المعايير'],
      lenses: ['الربط'],
      habits: ['التعلم المستمر'],
      philosophy: ['عجلة الأسئلة'],
      objectives: ['تفسير القوة المركزية المؤثرة على جسم يتحرك في مسار دائري.'],
      procedures: ['تشغيل المحاكاة واستنتاج العلاقة بين السرعة ونصف القطر.'],
      evaluation: ['سؤال شفهي ختامي.'],
      linkedWorksheet: '— غير مرفق —',
      attachment: null
    },
    {
      id: 'p-5', tab: 'prep', teacherId: 'rania', term: '2', status: 'pending',
      title: 'Reading Comprehension: Future Cities',
      subject: 'اللغة الإنجليزية', grade: 'الثالث المتوسط / 1', date: '2026-12-12', time: '10:20 ص',
      note: '',
      meta: { tool: 'بطاقات المفردات الرقمية', strategy: 'التعلم التعاوني', prior: 'مراجعة أزمنة المستقبل البسيط.' },
      sessions: [
        { num: 1, checked: true, date: '2026-12-14', period: 'الحصة 3', cls: 'ثالث متوسط / 1' }
      ],
      keys: ['وجهات النظر', 'التنبؤ'],
      lenses: ['المقابلة والمقارنة'],
      habits: ['الاستماع بفهم وتعاطف'],
      philosophy: ['عجلة الأسئلة'],
      objectives: ['استخلاص الأفكار الرئيسة والمفردات الجديدة من النص.'],
      procedures: ['قراءة صامتة متبوعة بمناقشة ثنائية للأسئلة.'],
      evaluation: ['إكمال خريطة المعاني على الدفتر.'],
      linkedWorksheet: 'Worksheet Unit 5 - Reading',
      attachment: { name: 'Future_Cities_U5.pdf', size: '1.1 MB' }
    },

    // ---------- أوراق العمل (worksheets) ----------
    {
      id: 'w-1', tab: 'worksheets', teacherId: 'jawad', term: '1', status: 'pending',
      title: 'ورقة عمل الوحدة 3 الدرس 4 الصحة والبيئة',
      subject: 'تقنية رقمية (1-1)', grade: 'الأول الثانوي / 1', date: '2026-11-08', time: '—',
      note: '', attachment: { name: 'Worksheet_U3_L4.pdf', size: '640 KB' },
      summary: 'تغطي أثر التقنية الرقمية في الصحة والبيئة وإرشادات الاستخدام الآمن، مع 5 أسئلة تطبيقية.'
    },
    {
      id: 'w-2', tab: 'worksheets', teacherId: 'jawad', term: '1', status: 'approved',
      title: 'ورقة عمل الوحدة 3 الدرس 2 الذكاء الاصطناعي',
      subject: 'تقنية رقمية (1-1)', grade: 'الأول الثانوي / 1', date: '2026-11-08', time: '—',
      note: 'أحسنت في تنويع الأسئلة ✓', attachment: { name: 'Worksheet_AI_U3_L2.pdf', size: '720 KB' },
      summary: 'أسئلة اختيار من متعدد وتصنيف أمثلة عملية لتطبيقات الذكاء الاصطناعي في الحياة اليومية.'
    },
    {
      id: 'w-3', tab: 'worksheets', teacherId: 'jawad', term: '1', status: 'pending',
      title: 'ورقة عمل درس 1 وحدة 2 أمن العتاد والبرمجيات ونظام التشغيل',
      subject: 'الأمن السيبراني', grade: 'الثالث الثانوي / 2', date: '2026-12-10', time: '—',
      note: '', attachment: { name: 'Cyber_HW_SW_Security.pdf', size: '810 KB' },
      summary: 'تمارين عملية على تأمين حسابات نظام التشغيل والتحديثات الأمنية وصلاحيات المستخدمين.'
    },
    {
      id: 'w-4', tab: 'worksheets', teacherId: 'jawad', term: '1', status: 'approved',
      title: 'ورقة عمل 2 درس 1 تمثيل البيانات (البوابات المنطقية)',
      subject: 'تقنية رقمية (1-1)', grade: 'الأول الثانوي / 1', date: '2026-09-19', time: '—',
      note: '', attachment: { name: 'Logic_Gates_W1.pdf', size: '530 KB' },
      summary: 'جداول الحقيقة للبوابات الأساسية (AND, OR, NOT) مع تدريبات التحويل الثنائي.'
    },

    // ---------- الواجبات الإلكترونية (hw) ----------
    {
      id: 'hw-1', tab: 'hw', teacherId: 'jawad', term: '1', status: 'pending',
      title: 'واجب الوحدة 3: مقدمة في نماذج HTML',
      subject: 'تقنية رقمية (1-1)', grade: 'الأول الثانوي / 1', date: '2026-12-06', time: '04:00 م',
      note: '', stats: { questions: 10, score: 10, duration: '15 دقيقة', submitted: '24 / 28', avg: '8.7 / 10' }
    },
    {
      id: 'hw-2', tab: 'hw', teacherId: 'hassan', term: '1', status: 'approved',
      title: 'واجب تطبيقات التفاضل (الأسبوع 14)',
      subject: 'الرياضيات', grade: 'الثالث الثانوي / 1', date: '2026-12-09', time: '05:00 م',
      note: 'متابعة ممتازة ✓', stats: { questions: 8, score: 10, duration: '20 دقيقة', submitted: '26 / 27', avg: '9.1 / 10' }
    },

    // ---------- الاختبارات الإلكترونية (exams) ----------
    {
      id: 'ex-1', tab: 'exams', teacherId: 'jawad', term: '1', status: 'approved',
      title: 'اختبار قصير 2 — الأمن السيبراني',
      subject: 'الأمن السيبراني', grade: 'الثالث الثانوي / 4', date: '2026-12-04', time: '09:00 ص',
      note: 'متوسط مرتفع وجودة أسئلة ممتازة', stats: { questions: 15, score: 15, duration: '25 دقيقة', submitted: '26 / 26', avg: '13.9 / 15' }
    },
    {
      id: 'ex-2', tab: 'exams', teacherId: 'saeed', term: '1', status: 'pending',
      title: 'اختبار الفترة الثانية — الميكانيكا',
      subject: 'الفيزياء', grade: 'الأول الثانوي / 3', date: '2026-12-11', time: '10:30 ص',
      note: '', stats: { questions: 20, score: 20, duration: '35 دقيقة', submitted: '22 / 25', avg: '14.2 / 20' }
    },

    // ---------- الاختبارات النهائية (finals) ----------
    {
      id: 'fn-1', tab: 'finals', teacherId: 'jawad', term: '1', status: 'pending',
      title: 'الاختبار النهائي — تقنية رقمية (1-1)',
      subject: 'تقنية رقمية (1-1)', grade: 'الأول الثانوي', date: '2026-12-29', time: '07:30 ص',
      note: '', stats: { questions: 40, score: 40, duration: '90 دقيقة', submitted: 'لم يبدأ', avg: '—' }
    },
    {
      id: 'fn-2', tab: 'finals', teacherId: 'sulami', term: '1', status: 'approved',
      title: 'الاختبار النهائي — الكيمياء (2-1)',
      subject: 'الكيمياء', grade: 'الثاني الثانوي', date: '2026-12-30', time: '07:30 ص',
      note: 'تمت مراجعة نموذج الأسئلة واعتماده ✓', stats: { questions: 35, score: 40, duration: '90 دقيقة', submitted: 'لم يبدأ', avg: '—' }
    },

    // ---------- أنشطة اختيارية (activities) ----------
    {
      id: 'ac-1', tab: 'activities', teacherId: 'balushi', term: '1', status: 'pending',
      title: 'نشاط إثرائي: نموذج الخلية النباتية والحيوانية',
      subject: 'الأحياء', grade: 'الأول الثانوي / 2', date: '2026-12-03', time: '—',
      note: '', attachment: { name: 'Cell_Activity.pdf', size: '1.2 MB' },
      summary: 'نشاط اختياري لتعزيز الفهم البصري ومقارنة العضيات الأساسية بالرسم أو التصميم الرقمي.'
    },

    // ---------- سجل متابعة الطالب (followup) ----------
    {
      id: 'fu-1', tab: 'followup', teacherId: 'jawad', term: '1', status: 'approved',
      title: 'سجل متابعة الفصل — الأسبوع 14',
      subject: 'تقنية رقمية (1-1)', grade: 'الأول الثانوي / 1', date: '2026-12-10', time: '—',
      note: 'انضباط ممتاز في الرصد اليومي',
      rows: [
        { name: 'تركي خالد العتيبي', attend: 'حاضر', hw: 'مكتمل', note: 'مشاركة متميزة' },
        { name: 'سلمان فهد البلوي',  attend: 'حاضر', hw: 'مكتمل', note: '—' },
        { name: 'عمر سعد الحربي',    attend: 'تأخر', hw: 'ناقص',  note: 'تم التنبيه ومتابعة ولي الأمر' }
      ]
    },

    // ---------- الخطة الأسبوعية (weekly) ----------
    {
      id: 'wk-1', tab: 'weekly', teacherId: 'jawad', term: '1', status: 'pending',
      title: 'خطة الأسبوع 14 — تقنية رقمية (1-1)',
      subject: 'تقنية رقمية (1-1)', grade: 'الأول الثانوي / 1', date: '2026-12-07', time: '—',
      note: '',
      rows: [
        { day: 'الأحد',    lesson: 'النماذج في HTML — الجزء الأول', hw: 'قراءة ص 84' },
        { day: 'الثلاثاء', lesson: 'التطبيق العملي وحقول الإدخال',   hw: 'ورقة عمل 4' },
        { day: 'الخميس',   lesson: 'مراجعة سريعة وتقييم ختامي',      hw: 'واجب إلكتروني 10' }
      ]
    },
    {
      id: 'wk-2', tab: 'weekly', teacherId: 'mishaal', term: '1', status: 'approved',
      title: 'خطة الأسبوع 14 — الكفايات اللغوية',
      subject: 'اللغة العربية', grade: 'الثالث الثانوي / 2', date: '2026-12-07', time: '—',
      note: 'مكتملة ومعتمدة ✓',
      rows: [
        { day: 'الإثنين',  lesson: 'الكتابة الوظيفية: التقارير', hw: 'إعداد مسودة تقرير' },
        { day: 'الأربعاء', lesson: 'تحليل ومناقشة التقارير',     hw: 'تعديل المسودة' }
      ]
    },

    // ---------- توزيع المنهج (curriculum) ----------
    {
      id: 'cu-1', tab: 'curriculum', teacherId: 'siddiqi', term: '1', status: 'approved',
      title: 'توزيع منهج علوم الحاسب — الفصل الأول',
      subject: 'علوم الحاسب', grade: 'الثالث المتوسط', date: '2026-09-01', time: '—',
      note: '',
      rows: [
        { week: 'الأسبوع 1–4',   unit: 'الوحدة الأولى: البرمجة بلغة بايثون', progress: '100%' },
        { week: 'الأسبوع 5–9',   unit: 'الوحدة الثانية: الشبكات والإنترنت', progress: '100%' },
        { week: 'الأسبوع 10–14', unit: 'الوحدة الثالثة: مشروع تطبيقي',      progress: '85%' }
      ]
    },

    // ---------- الخطة العامة (general) ----------
    {
      id: 'gn-1', tab: 'general', teacherId: 'sulami', term: '1', status: 'approved',
      title: 'الخطة العامة لمقرر الكيمياء 1448هـ',
      subject: 'الكيمياء', grade: 'الثالث الثانوي / 1', date: '2026-08-28', time: '—',
      note: '', attachment: { name: 'Chemistry_General_Plan_1448.pdf', size: '1.8 MB' },
      summary: 'تتضمن الأهداف العامة للمقرر وتوزيع الدرجات وخطة الأنشطة المعملية والزيارات.'
    },

    // ---------- السيرة الذاتية (cv) ----------
    {
      id: 'cv-1', tab: 'cv', teacherId: 'jawad', term: '1', status: 'approved',
      title: 'السيرة الذاتية المحدّثة — أ. جواد ماجد الحداد',
      subject: 'علوم الحاسب والأمن السيبراني', grade: 'المرحلة الثانوية', date: '2026-09-15', time: '—',
      note: '', attachment: { name: 'CV_Jawad_Alhaddad.pdf', size: '420 KB' },
      summary: 'بكالوريوس علوم حاسب، خبرة 9 سنوات في التدريس، مدرب معتمد في الأمن السيبراني وتطوير الويب.'
    },

    // ---------- توثيق المشاريع (projects) ----------
    {
      id: 'pr-1', tab: 'projects', teacherId: 'jawad', term: '1', status: 'pending',
      title: 'مشروع معرض الأمن السيبراني الطلابي',
      subject: 'الأمن السيبراني', grade: 'الثالث الثانوي / 2', date: '2026-12-08', time: '—',
      note: '', attachment: { name: 'Cyber_Expo_Photos.zip', size: '3.6 MB' },
      summary: 'مشاركة 18 طالبًا في تصميم بوسترات توعوية وعروض محاكاة عملية ضد التصيد الإلكتروني.'
    },

    // ---------- أعمال تقويم الطلاب (assessments) ----------
    {
      id: 'as-1', tab: 'assessments', teacherId: 'rania', term: '1', status: 'pending',
      title: 'ملف تقويم مهارات التحدث — الوحدة الرابعة',
      subject: 'اللغة الإنجليزية', grade: 'الثالث المتوسط / 1', date: '2026-12-02', time: '—',
      note: '', attachment: { name: 'Speaking_Rubric_U4.pdf', size: '890 KB' },
      summary: 'استمارة تقييم أداء شفهي لـ 24 طالبة مع عينات من أفضل الأداءات والتغذية الراجعة.'
    },

    // ---------- ملفات المكتبة (library) ----------
    {
      id: 'lb-1', tab: 'library', teacherId: 'jawad', term: '1', status: 'approved',
      title: 'ملخص بوابات المنطق والعد الثنائي',
      subject: 'تقنية رقمية (1-1)', grade: 'الأول الثانوي', date: '2026-11-22', time: '—',
      note: '', attachment: { name: 'Binary_Logic_Summary.pdf', size: '1.5 MB' },
      summary: 'ملف مرجعي منسق لطلاب الأول الثانوي مع أمثلة محلولة وتمارين ذاتية.'
    },
    {
      id: 'lb-2', tab: 'library', teacherId: 'hassan', term: '1', status: 'pending',
      title: 'بنك تمارين المراجعة النهائية — رياضيات',
      subject: 'الرياضيات', grade: 'الثالث الثانوي', date: '2026-12-11', time: '—',
      note: '', attachment: { name: 'Math_Final_Review.pdf', size: '2.4 MB' },
      summary: '45 سؤالًا متنوعًا مع مفاتيح الحل للمراجعة قبل الاختبارات النهائية.'
    },

    // ---------- ملف الإنجاز للمعلم (portfolio) ----------
    {
      id: 'pf-1', tab: 'portfolio', teacherId: 'jawad', term: '1', status: 'approved',
      title: 'ملف الإنجاز الفصلي — الفصل الأول 1448هـ',
      subject: 'تقنية رقمية / الأمن السيبراني', grade: 'المرحلة الثانوية', date: '2026-12-10', time: '—',
      note: 'جهد متميز وموثّق بشكل احترافي ✓',
      rows: [
        { item: 'تحضير الدروس',     count: '24 تحضير', status: 'مكتمل' },
        { item: 'أوراق العمل',      count: '11 ورقة',  status: 'مكتمل' },
        { item: 'الواجبات والاختبارات', count: '9 مهام', status: 'مكتمل' },
        { item: 'ملفات المكتبة',    count: '6 ملفات',  status: 'مكتمل' }
      ]
    }
  ];

  window.TEACHER_ENTRIES_DATA = { ENTRY_TABS, GROUP_LABELS, TEACHERS, QUICK_NOTES, ENTRIES };
})();
