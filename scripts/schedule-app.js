(function () {
  'use strict';

  const core = window.ShareEduCore;
  if (!core) return;
  if (!document.getElementById('matrixTable')) return;

  const { reducedMotion, showToast, bindSpotlight } = core;
const weekDays = [
  { key: '2026-11-29', name: 'الأحد', short: '29/11' },
  { key: '2026-11-30', name: 'الإثنين', short: '30/11' },
  { key: '2026-12-01', name: 'الثلاثاء', short: '01/12' },
  { key: '2026-12-02', name: 'الأربعاء', short: '02/12' },
  { key: '2026-12-03', name: 'الخميس', short: '03/12' }
];

const schoolTeachersPool = [
  { name: 'جواد ماجد أحمد الحداد', short: 'أ. جواد الحداد', specialty: 'تقنية رقمية', baseLoad: 4 },
  { name: 'حسن عبدالدايم حسن محمد', short: 'أ. حسن عبدالدايم', specialty: 'ICT', baseLoad: 5 },
  { name: 'رانيا مصلح عطاالله الحربي', short: 'أ. رانيا الحربي', specialty: 'الحاسب الآلي', baseLoad: 3 },
  { name: 'سعيد محمد سعيد القحطاني', short: 'أ. سعيد القحطاني', specialty: 'الحاسب الآلي', baseLoad: 5 },
  { name: 'خالد فهد العتيبي', short: 'أ. خالد العتيبي', specialty: 'الحاسب الآلي', baseLoad: 2 },
  { name: 'عبدالرحمن ناصر الشهري', short: 'أ. عبدالرحمن الشهري', specialty: 'تقنية رقمية', baseLoad: 2 },
  { name: 'فهد سلطان الدوسري', short: 'أ. فهد الدوسري', specialty: 'الأمن السيبراني', baseLoad: 3 },
  { name: 'نورة سعد الغامدي', short: 'أ. نورة الغامدي', specialty: 'الحاسب الآلي', baseLoad: 1 }
];

// Rich Subject & Class Pulse Data
const subjectPulseBySubj = {
  'الأمن السيبراني': {
    progress: 86, currentLesson: 'التشفير في الأمن السيبراني', nextLesson: 'البروتوكولات الآمنة (HTTPS / TLS)',
    avgGrade: '91%', hwCount: 6, hwSubmitRate: '94%', quizzes: 3, qBank: 48,
    alert: 'طالبان بحاجة لمتابعة في الواجب الخامس (مقارنة التشفير المتماثل وغير المتماثل).'
  },
  'تقنية رقمية (1-1)': {
    progress: 82, currentLesson: 'أساسيات البرمجة بلغة Python', nextLesson: 'الحلقات التكرارية والدوال',
    avgGrade: '88%', hwCount: 8, hwSubmitRate: '89%', quizzes: 4, qBank: 62,
    alert: 'جميع الواجبات مصححة وموثقة ضمن الخطة الأسبوعية.'
  },
  'ICT': {
    progress: 78, currentLesson: 'Spreadsheet Formulas & Data Charts', nextLesson: 'Database Queries & Reports',
    avgGrade: '85%', hwCount: 5, hwSubmitRate: '84%', quizzes: 2, qBank: 35,
    alert: 'معدل تفاعل الطلاب منخفض نسبياً اليوم — يُنصح بإضافة نشاط تفاعلي قصير.'
  },
  'الحاسب الآلي': {
    progress: 90, currentLesson: 'تصميم العروض التفاعلية والوسائط المتعددة', nextLesson: 'التنسيق المتقدم وإدراج الجداول',
    avgGrade: '93%', hwCount: 7, hwSubmitRate: '96%', quizzes: 3, qBank: 54,
    alert: 'أداء متميز للفصل مع التزام كامل بتسليم أوراق العمل.'
  }
};

// Rich Lesson Preparation Data (Matches Legacy ShareEdu Structure from Screenshot 3)
const lessonPrepBySubj = {
  'الأمن السيبراني': {
    title: 'التشفير في الأمن السيبراني',
    scheduleRows: [
      { fasl: 'الثالث الثانوي/4', date1: '11/29/2026', p1: 2, date2: '11/30/2026', p2: 3 },
      { fasl: 'الثالث الثانوي/5', date1: '12/01/2026', p1: 2, date2: '12/02/2026', p2: 5 }
    ],
    tool: 'عرض تقديمي تفاعلي، شاشة عرض ذكية، وبيئة بايثون (Python) لتنفيذ خوارزميات التشفير.',
    strategy: 'التعلم القائم على الاستقصاء، حل المشكلات، والتطبيق العملي للخوارزميات.',
    priorLearning: 'استرجاع مفاهيم أمن المعلومات وأهمية حماية البيانات أثناء التخزين والنقل عبر الشبكات غير الآمنة.',
    thinking: { keys: 'الدمج', lenses: 'عدسة القرار', habits: '', philosophy: '' },
    objectives: [
      {
        obj: 'أن يوضح الطالب مفهوم علم التشفير وعمليتي التشفير وفك التشفير ودوره في تحقيق السرية والمصادقة والسلامة وعدم الإنكار.',
        proc: 'النشاط الاستهلالي: طرح تساؤل حول كيفية إرسال بيانات حساسة عبر شبكة عامة دون إمكانية قراءتها أو التلاعب بها للوصول إلى مفهوم التشفير.',
        eval: 'تقويم الهدف الأول: سؤال مباشر لتوضيح الفرق بين التشفير وفك التشفير وذكر خاصية واحدة من خصائص أمن البيانات التي يدعمها التشفير.'
      },
      {
        obj: 'أن يميز الطالب بين تشفير المفتاح المتماثل وتشفير المفتاح غير المتماثل ودوال الاختزال من حيث الآلية والمزايا والقيود.',
        proc: 'نشاط العرض والمناقشة الموجهة: استخدام إطار التدفق والعمليات لشرح دورة التشفير وتطبيقاته (المراسلة الآمنة، البريد الإلكتروني، HTTPS).',
        eval: 'تقويم الهدف الثاني: جدول أو أسئلة صواب وخطأ للمقارنة بين تشفير المفتاح المتماثل، المفتاح غير المتماثل، ودوال الاختزال.'
      }
    ],
    homework: 'ورقة عمل (5): تطبيق عملي لتشفير نص باستخدام مفتاح متماثل في Python.',
    optionalActivity: 'بحث مختصر حول استخدام التشفير في التطبيقات البنكية بالمملكة.',
    attachment: 'CyberSecurity_Encryption_Lesson5.pdf',
    notes: [
      { author: 'مشرف تربوي: أ. أنور محمد حسين الجمل', date: '29/11/2026', text: 'تحضير متميز وربط رائع بالتطبيق العملي في بيئة Python.', seen: true }
    ]
  },
  'تقنية رقمية (1-1)': {
    title: 'أساسيات البرمجة والمتغيرات في Python',
    scheduleRows: [
      { fasl: 'الأول الثانوي/3', date1: '11/30/2026', p1: 2, date2: '12/01/2026', p2: 1 },
      { fasl: 'الأول الثانوي/5', date1: '11/30/2026', p1: 5, date2: '12/02/2026', p2: 4 }
    ],
    tool: 'معمل الحاسب، محرر Python IDLE، وعرض شرائح تفاعلي.',
    strategy: 'التعلم التعاوني والتعلم بالمشاريع المصغرة.',
    priorLearning: 'مراجعة الخوارزميات والمخططات الانسيابية للمسائل الحسابية البسيطة.',
    thinking: { keys: 'التحليل', lenses: 'عدسة الخطوات', habits: 'التفكير بمرونة', philosophy: '' },
    objectives: [
      {
        obj: 'أن ينشئ الطالب المتغيرات بأنواع البيانات الأساسية (نصي، عددي، منطقي) بطريقة صحيحة.',
        proc: 'تطبيق عملي موجه لكتابة برنامج يحسب متوسط درجات الطالب باستخدام متغيرات واضحة.',
        eval: 'اختبار قصير عملي: تصحيح 3 أخطاء شائعة في تسمية المتغيرات.'
      },
      {
        obj: 'أن يستخدم الطالب جمل الإدخال والإخراج للتفاعل مع المستخدم.',
        proc: 'تكليف ثنائي لبناء برنامج ترحيبي يستقبل اسم الطالب وعمره ويطبع بطاقة تعريفية.',
        eval: 'مراجعة مخرجات البرنامج على أجهزة الطلاب داخل المعمل.'
      }
    ],
    homework: 'حل تمرين الكتاب ص 74 ورفع الكود عبر المنصة.',
    optionalActivity: 'إضافة تنسيق ألوان لمخرجات البرنامج.',
    attachment: 'DigitalTech_Python_Vars.pptx',
    notes: [
      { author: 'مشرف تربوي: أ. أنور محمد حسين الجمل', date: '30/11/2026', text: 'أحسنت في تفعيل التطبيق الثنائي داخل المعمل.', seen: true }
    ]
  },
  'ICT': {
    title: 'Spreadsheet Formulas & Data Visualization',
    scheduleRows: [
      { fasl: 'Grade 8/A', date1: '11/30/2026', p1: 1, date2: '12/01/2026', p2: 5 },
      { fasl: 'Grade 8/B', date1: '11/30/2026', p1: 2, date2: '12/03/2026', p2: 6 }
    ],
    tool: 'Smartboard, Microsoft Excel / Google Sheets Lab Workstations.',
    strategy: 'Guided Discovery & Hands-on Lab Practice.',
    priorLearning: 'Reviewing cell references (A1, B2) and basic data entry formatting.',
    thinking: { keys: 'التصنيف', lenses: 'عدسة البيانات', habits: '', philosophy: '' },
    objectives: [
      {
        obj: 'Apply SUM, AVERAGE, and MAX functions accurately on a real student dataset.',
        proc: 'Live demonstration followed by individual lab exercise on a sample sales table.',
        eval: 'Inspecting formula bar accuracy on 5 random student workstations.'
      }
    ],
    homework: 'Create a 5-row budget sheet with SUM and a Pie Chart.',
    optionalActivity: 'Apply conditional formatting to highlight values above average.',
    attachment: 'ICT_Grade8_Excel_Lab.xlsx',
    notes: []
  },
  'الحاسب الآلي': {
    title: 'تصميم العروض التقديمية وإدراج الوسائط',
    scheduleRows: [
      { fasl: 'الخامس الابتدائي/1', date1: '11/30/2026', p1: 1, date2: '12/02/2026', p2: 3 },
      { fasl: 'السادس الابتدائي/4', date1: '11/30/2026', p1: 7, date2: '12/03/2026', p2: 2 }
    ],
    tool: 'برنامج العروض التقديمية (PowerPoint)، جهاز العرض، وبطاقات النشاط.',
    strategy: 'العصف الذهني والتعلم بالنمذجة.',
    priorLearning: 'فتح ملف جديد وتنسيق النصوص والألوان في الشريحة الأولى.',
    thinking: { keys: 'الإبداع', lenses: 'عدسة التصميم', habits: '', philosophy: '' },
    objectives: [
      {
        obj: 'أن يدرج الطالب صوراً وأشكالاً توضيحية متناسقة داخل الشرائح.',
        proc: 'عرض نموذج لشريحة مرتبة وأخرى مزدحمة واستنتاج معايير التصميم الجيد.',
        eval: 'تقييم شريحة الطالب وفق بطاقة الملاحظة (3 معايير).'
      }
    ],
    homework: 'إعداد عرض من 3 شرائح عن "مدرستي" ورفعه في قسم الواجبات.',
    optionalActivity: 'إضافة حركة انتقالية ناعمة بين الشرائح.',
    attachment: 'Computer_Slides_Activity.pdf',
    notes: [
      { author: 'مشرف تربوي: أ. أنور محمد حسين الجمل', date: '29/11/2026', text: 'توزيع ممتاز للوقت وتوظيف واضح لمعايير التصميم.', seen: true }
    ]
  }
};

const scheduleByDay = {
  '2026-11-29': {
    label: 'الأحد 29/11/2026',
    kpis: { quota: 28, prep: 26, admin: 12, absence: 33, hw: 1, interact: 79 },
    rows: [
      { teacher: 'جواد ماجد أحمد الحداد', lessons: { 1: { time: '07:30 - 08:10', subj: 'تقنية رقمية (1-1)', cls: 'الأول الثانوي/1', prep: 'مكتمل', verified: true, abs: 1, inter: 14 }, 4: { time: '09:45 - 10:25', subj: 'الأمن السيبراني', cls: 'الثالث الثانوي/2', prep: 'مكتمل', verified: true, abs: 2, inter: 11 } } },
      { teacher: 'حسن عبدالدايم حسن محمد', lessons: { 3: { time: '09:00 - 09:40', subj: 'ICT', cls: 'Grade 7/B', prep: 'مكتمل', verified: true, abs: 0, inter: 8 }, 6: { time: '11:40 - 12:20', subj: 'ICT', cls: 'Grade 8/A', prep: 'مكتمل', verified: true, abs: 2, inter: 5 } } },
      { teacher: 'رانيا مصلح عطاالله الحربي', lessons: { 2: { time: '08:15 - 08:55', subj: 'الحاسب الآلي', cls: 'الرابع الابتدائي بنات/1', prep: 'مكتمل', verified: true, abs: 3, inter: 15 }, 5: { time: '10:55 - 11:35', subj: 'الحاسب الآلي', cls: 'الخامس الابتدائي/2', prep: 'مكتمل', verified: true, abs: 1, inter: 17 } } },
      { teacher: 'سعيد محمد سعيد القحطاني', lessons: { 4: { time: '09:45 - 10:25', subj: 'الحاسب الآلي', cls: 'السادس الابتدائي/3', prep: 'مكتمل', verified: true, abs: 2, inter: 24 }, 6: { time: '11:40 - 12:20', subj: 'الحاسب الآلي', cls: 'الخامس الابتدائي/3', prep: 'مكتمل', verified: true, abs: 0, inter: 23 } } }
    ]
  },
  '2026-11-30': {
    label: 'الإثنين 30/11/2026',
    kpis: { quota: 35, prep: 30, admin: 16, absence: 64, hw: 0, interact: 93 },
    rows: [
      {
        teacher: 'جواد ماجد أحمد الحداد',
        lessons: {
          2: { time: '08:15 - 08:55', subj: 'تقنية رقمية (1-1)', cls: 'الأول الثانوي/3', prep: 'مكتمل', verified: true, abs: 1, inter: 13 },
          3: { time: '09:00 - 09:40', subj: 'الأمن السيبراني', cls: 'الثالث الثانوي/4', prep: 'مكتمل', verified: true, abs: 14, inter: 6 },
          5: { time: '10:55 - 11:35', subj: 'تقنية رقمية (1-1)', cls: 'الأول الثانوي/5', prep: 'مكتمل', verified: true, abs: 0, inter: 19 },
          7: { time: '12:25 - 13:05', subj: 'تقنية رقمية (1-1)', cls: 'الأول الثانوي/2', prep: 'مكتمل', verified: true, abs: 4, inter: 11, teacherAbsent: 'period', absReason: 'استئذان حصة (شؤون الموظفين)' }
        }
      },
      {
        teacher: 'حسن عبدالدايم حسن محمد',
        lessons: {
          1: { time: '07:30 - 08:10', subj: 'ICT', cls: 'Grade 8/A', prep: 'مكتمل', verified: true, abs: 1, inter: 0 },
          2: { time: '08:15 - 08:55', subj: 'ICT', cls: 'Grade 8/B', prep: 'مكتمل', verified: true, abs: 1, inter: 0 },
          3: { time: '09:00 - 09:40', subj: 'ICT', cls: 'Grade 9/A', prep: 'مكتمل', verified: true, abs: 1, inter: 0 },
          7: { time: '12:25 - 13:05', subj: 'ICT', cls: 'Grade 5/B', prep: 'مكتمل', verified: true, abs: 1, inter: 0 },
          8: { time: '13:10 - 13:45', subj: 'ICT', cls: 'Grade 6/B', prep: 'مكتمل', verified: true, abs: 1, inter: 0 }
        }
      },
      {
        teacher: 'رانيا مصلح عطاالله الحربي',
        dayAbsent: true,
        lessons: {
          1: { time: '07:30 - 08:10', subj: 'الحاسب الآلي', cls: 'الخامس الابتدائي/1', prep: 'مكتمل', verified: true, abs: 5, inter: 12, teacherAbsent: 'full', absReason: 'غياب يوم كامل (البصمة / HR)', substitute: { name: 'نورة سعد الغامدي', short: 'أ. نورة الغامدي', note: 'استكمال نشاط الوحدة الثالثة' } },
          3: { time: '09:00 - 09:40', subj: 'الحاسب الآلي', cls: 'الثاني الابتدائي بنات/1', prep: 'مكتمل', verified: true, abs: 4, inter: 8, teacherAbsent: 'full', absReason: 'غياب يوم كامل (البصمة / HR)' },
          4: { time: '09:45 - 10:25', subj: 'الحاسب الآلي', cls: 'الثالث الابتدائي بنات/1', prep: 'مكتمل', verified: true, abs: 2, inter: 14, teacherAbsent: 'full', absReason: 'غياب يوم كامل (البصمة / HR)' }
        }
      },
      {
        teacher: 'سعيد محمد سعيد القحطاني',
        lessons: {
          2: { time: '07:55 - 08:34', subj: 'الحاسب الآلي', cls: 'الرابع الابتدائي/1', prep: 'مكتمل', verified: true, abs: 3, inter: 10 },
          3: { time: '08:35 - 09:14', subj: 'الحاسب الآلي', cls: 'الخامس الابتدائي/4', prep: 'مكتمل', verified: true, abs: 2, inter: 9 },
          6: { time: '10:58 - 11:33', subj: 'الحاسب الآلي', cls: 'الخامس الابتدائي/2', prep: 'مكتمل', verified: true, abs: 6, inter: 7 },
          7: { time: '11:34 - 12:09', subj: 'الحاسب الآلي', cls: 'السادس الابتدائي/4', prep: 'مكتمل', verified: true, abs: 4, inter: 8 },
          9: { time: '13:10 - 13:45', subj: 'الحاسب الآلي', cls: 'الخامس الابتدائي/1', prep: 'مكتمل', verified: true, abs: 4, inter: 6 }
        }
      }
    ]
  },
  '2026-12-01': {
    label: 'الثلاثاء 01/12/2026',
    kpis: { quota: 32, prep: 29, admin: 14, absence: 41, hw: 2, interact: 108 },
    rows: [
      { teacher: 'جواد ماجد أحمد الحداد', lessons: { 1: { time: '07:30 - 08:10', subj: 'تقنية رقمية (1-1)', cls: 'الأول الثانوي/1', prep: 'مكتمل', verified: true, abs: 2, inter: 16 }, 4: { time: '09:45 - 10:25', subj: 'الأمن السيبراني', cls: 'الثالث الثانوي/2', prep: 'مكتمل', verified: true, abs: 3, inter: 14 }, 6: { time: '11:40 - 12:20', subj: 'تقنية رقمية (1-1)', cls: 'الأول الثانوي/4', prep: 'مكتمل', verified: true, abs: 1, inter: 18 } } },
      { teacher: 'حسن عبدالدايم حسن محمد', lessons: { 2: { time: '08:15 - 08:55', subj: 'ICT', cls: 'Grade 7/A', prep: 'مكتمل', verified: true, abs: 0, inter: 9 }, 5: { time: '10:55 - 11:35', subj: 'ICT', cls: 'Grade 8/A', prep: 'مكتمل', verified: true, abs: 2, inter: 11, teacherAbsent: 'period', absReason: 'استئذان حصة (شؤون الموظفين)', substitute: { name: 'فهد سلطان الدوسري', short: 'أ. فهد الدوسري', note: 'مراجعة عملية' } } } },
      { teacher: 'رانيا مصلح عطاالله الحربي', lessons: { 3: { time: '09:00 - 09:40', subj: 'الحاسب الآلي', cls: 'الخامس الابتدائي/2', prep: 'مكتمل', verified: true, abs: 2, inter: 14 } } },
      { teacher: 'سعيد محمد سعيد القحطاني', lessons: { 1: { time: '07:30 - 08:10', subj: 'الحاسب الآلي', cls: 'الرابع الابتدائي/2', prep: 'مكتمل', verified: true, abs: 1, inter: 20 }, 3: { time: '09:00 - 09:40', subj: 'الحاسب الآلي', cls: 'السادس الابتدائي/1', prep: 'مكتمل', verified: true, abs: 2, inter: 20 } } }
    ]
  },
  '2026-12-02': {
    label: 'الأربعاء 02/12/2026',
    kpis: { quota: 30, prep: 28, admin: 15, absence: 29, hw: 0, interact: 84 },
    rows: [
      { teacher: 'جواد ماجد أحمد الحداد', lessons: { 2: { time: '08:15 - 08:55', subj: 'تقنية رقمية (1-1)', cls: 'الأول الثانوي/2', prep: 'مكتمل', verified: true, abs: 1, inter: 12 }, 5: { time: '10:55 - 11:35', subj: 'الأمن السيبراني', cls: 'الثالث الثانوي/1', prep: 'مكتمل', verified: true, abs: 2, inter: 15 } } },
      { teacher: 'حسن عبدالدايم حسن محمد', lessons: { 1: { time: '07:30 - 08:10', subj: 'ICT', cls: 'Grade 6/A', prep: 'مكتمل', verified: true, abs: 0, inter: 7 }, 4: { time: '09:45 - 10:25', subj: 'ICT', cls: 'Grade 9/B', prep: 'مكتمل', verified: true, abs: 1, inter: 9 } } },
      { teacher: 'رانيا مصلح عطاالله الحربي', lessons: { 1: { time: '07:30 - 08:10', subj: 'الحاسب الآلي', cls: 'الثالث الابتدائي بنات/2', prep: 'مكتمل', verified: true, abs: 2, inter: 11 }, 6: { time: '11:40 - 12:20', subj: 'الحاسب الآلي', cls: 'الرابع الابتدائي بنات/1', prep: 'مكتمل', verified: true, abs: 1, inter: 13 } } },
      { teacher: 'سعيد محمد سعيد القحطاني', lessons: { 3: { time: '09:00 - 09:40', subj: 'الحاسب الآلي', cls: 'الخامس الابتدائي/3', prep: 'مكتمل', verified: true, abs: 2, inter: 17, teacherAbsent: 'period', absReason: 'استئذان حصة (شؤون الموظفين)' } } }
    ]
  },
  '2026-12-03': {
    label: 'الخميس 03/12/2026',
    kpis: { quota: 26, prep: 25, admin: 13, absence: 22, hw: 0, interact: 71 },
    rows: [
      { teacher: 'جواد ماجد أحمد الحداد', lessons: { 3: { time: '09:00 - 09:40', subj: 'تقنية رقمية (1-1)', cls: 'الأول الثانوي/4', prep: 'مكتمل', verified: true, abs: 1, inter: 14 } } },
      { teacher: 'حسن عبدالدايم حسن محمد', lessons: { 2: { time: '08:15 - 08:55', subj: 'ICT', cls: 'Grade 5/A', prep: 'مكتمل', verified: true, abs: 0, inter: 10 }, 6: { time: '11:40 - 12:20', subj: 'ICT', cls: 'Grade 8/B', prep: 'مكتمل', verified: true, abs: 1, inter: 8 } } },
      { teacher: 'رانيا مصلح عطاالله الحربي', lessons: { 4: { time: '09:45 - 10:25', subj: 'الحاسب الآلي', cls: 'الثاني الابتدائي بنات/2', prep: 'مكتمل', verified: true, abs: 2, inter: 15 } } },
      { teacher: 'سعيد محمد سعيد القحطاني', lessons: { 2: { time: '08:15 - 08:55', subj: 'الحاسب الآلي', cls: 'السادس الابتدائي/2', prep: 'مكتمل', verified: true, abs: 1, inter: 24 } } }
    ]
  }
};

const teacherNames = ['جواد ماجد أحمد الحداد', 'حسن عبدالدايم حسن محمد', 'رانيا مصلح عطاالله الحربي', 'سعيد محمد سعيد القحطاني'];
const urlParams = new URLSearchParams(window.location.search);
let currentView = urlParams.get('view') === 'week' ? 'week' : 'day';
let onlyNeedsSub = false;
let activeCtx = null;

const daySel = document.getElementById('daySel');
const periodSel = document.getElementById('periodSel');
const teacherFilter = document.getElementById('teacherFilter');
const dayLabel = document.getElementById('dayLabel');
const pageTitle = document.getElementById('pageTitle');
const matrixTable = document.getElementById('matrixTable');
const matrixHead = document.getElementById('matrixHead');
const matrixBody = document.getElementById('matrixBody');
const needsSubFilterBtn = document.getElementById('needsSubFilterBtn');
const needsSubHint = document.getElementById('needsSubHint');
const toast = document.getElementById('toast');

function animateKpi(elId, targetVal) {
  const el = document.getElementById(elId);
  if (!el) return;
  if (window.gsap && !reducedMotion) {
    const startVal = Number(el.textContent) || 0;
    const obj = { v: startVal };
    gsap.to(obj, { v: targetVal, duration: 0.5, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(obj.v); } });
  } else {
    el.textContent = targetVal;
  }
}


function countUnassignedAbsences(scopeDayKey = null) {
  const keys = scopeDayKey ? [scopeDayKey] : weekDays.map(d => d.key);
  let count = 0;
  keys.forEach(k => {
    scheduleByDay[k].rows.forEach(r => {
      Object.values(r.lessons).forEach(l => {
        if (l.teacherAbsent && !l.substitute) count++;
      });
    });
  });
  return count;
}

function getSmartSubstitutes(dayKey, period, originalTeacher, subj) {
  const dayData = scheduleByDay[dayKey];
  const busyTeachers = new Set();
  dayData.rows.forEach(r => {
    if (r.dayAbsent) busyTeachers.add(r.teacher);
    const l = r.lessons[period];
    if (l) {
      if (!l.teacherAbsent) busyTeachers.add(r.teacher);
      if (l.substitute) busyTeachers.add(l.substitute.name);
    }
  });

  const subjKey = subj.includes('حاسب') || subj.includes('الحاسب') ? 'الحاسب الآلي'
    : subj.includes('تقنية') ? 'تقنية رقمية'
    : subj.includes('سيبراني') ? 'الأمن السيبراني' : 'ICT';

  return schoolTeachersPool
    .filter(t => t.name !== originalTeacher)
    .map(t => {
      const row = dayData.rows.find(r => r.teacher === t.name);
      const isAbsentToday = row && row.dayAbsent;
      const isBusy = busyTeachers.has(t.name) || isAbsentToday;
      const sameSpec = t.specialty === subjKey;
      const dailyLoad = row ? Object.keys(row.lessons).length : t.baseLoad;
      return { ...t, isBusy, isAbsentToday, sameSpec, dailyLoad };
    })
    .sort((a, b) => {
      if (a.isBusy !== b.isBusy) return a.isBusy ? 1 : -1;
      if (a.sameSpec !== b.sameSpec) return a.sameSpec ? -1 : 1;
      return a.dailyLoad - b.dailyLoad;
    });
}

// ==================== MODAL 1: SUBJECT & CLASS PULSE HUB ====================
const subjectModal = document.getElementById('subjectModal');
function openSubjectModal(dayKey, teacher, period) {
  const dayData = scheduleByDay[dayKey];
  const row = dayData.rows.find(r => r.teacher === teacher);
  if (!row || !row.lessons[period]) return;
  const lesson = row.lessons[period];
  activeCtx = { dayKey, teacher, period };

  const pulse = subjectPulseBySubj[lesson.subj] || subjectPulseBySubj['الحاسب الآلي'];
  document.getElementById('subjModalTitle').textContent = `${lesson.subj} — ${lesson.cls}`;
  document.getElementById('subjModalSub').textContent = `المعلم: ${teacher} • الحصة ${period} (${lesson.time})`;

  document.getElementById('subjModalBody').innerHTML = `
    <div class="pulse-progress-card">
      <div class="pulse-progress-top">
        <strong>تقدم المنهج والخطة الأسبوعية (الأسبوع الثالث عشر)</strong>
        <span>${pulse.progress}%</span>
      </div>
      <div class="progress-rail"><div class="progress-fill" style="width:${pulse.progress}%"></div></div>
    </div>

    <div class="pulse-kpi-grid">
      <div class="pulse-kpi"><div class="pk-l">متوسط درجات الفصل</div><div class="pk-v">${pulse.avgGrade}</div><div class="pk-s">ممتاز</div></div>
      <div class="pulse-kpi"><div class="pk-l">تسليم الواجبات</div><div class="pk-v">${pulse.hwSubmitRate}</div><div class="pk-s">${pulse.hwCount} واجبات مسندة</div></div>
      <div class="pulse-kpi"><div class="pk-l">تفاعل اليوم</div><div class="pk-v">${lesson.inter}</div><div class="pk-s">مشاركة طلابية</div></div>
      <div class="pulse-kpi"><div class="pk-l">بنك الأسئلة</div><div class="pk-v">${pulse.qBank}</div><div class="pk-s">${pulse.quizzes} اختبارات قصيرة</div></div>
    </div>

    <div class="pulse-two-col">
      <div class="pulse-box">
        <h4>مسار الدروس في الخطة</h4>
        <div class="pulse-row"><span>الدرس الحالي</span><strong style="color:var(--ocean-900);">${pulse.currentLesson}</strong></div>
        <div class="pulse-row"><span>الدرس القادم</span><strong style="color:var(--sky-600);">${pulse.nextLesson}</strong></div>
      </div>
      <div class="pulse-box">
        <h4>حالة الحصة الحالية</h4>
        <div class="pulse-row"><span>تحضير الدرس</span><strong style="color:var(--emerald-600);">${lesson.prep} ✓</strong></div>
        <div class="pulse-row"><span>غياب طلاب الفصل</span><strong style="color:${lesson.abs > 3 ? 'var(--crimson-600)' : 'var(--ocean-900)'};">${lesson.abs} طلاب</strong></div>
      </div>
    </div>

    <div class="pulse-alert-strip">
      <span>مؤشر الإشراف السريع: ${pulse.alert}</span>
    </div>
  `;

  subjectModal.classList.add('open');
  if (window.gsap && !reducedMotion) {
    gsap.fromTo('#subjectModal .modal-dialog', { y: 18, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' });
  }
}
function closeSubjectModal() { subjectModal.classList.remove('open'); }
document.getElementById('subjModalClose').addEventListener('click', closeSubjectModal);
document.getElementById('subjModalClose2').addEventListener('click', closeSubjectModal);
subjectModal.addEventListener('click', e => { if (e.target === subjectModal) closeSubjectModal(); });
document.getElementById('subjToPrepBtn').addEventListener('click', () => {
  closeSubjectModal();
  if (activeCtx) openPrepModal(activeCtx.dayKey, activeCtx.teacher, activeCtx.period);
});
document.getElementById('subjPlanBtn').addEventListener('click', () => {
  showToast('تم فتح ملخص الخطة الأسبوعية للمادة بنجاح');
});

// ==================== MODAL 2: FULL LESSON PREPARATION VIEWER ====================
const prepModal = document.getElementById('prepModal');
function openPrepModal(dayKey, teacher, period) {
  const dayData = scheduleByDay[dayKey];
  const row = dayData.rows.find(r => r.teacher === teacher);
  if (!row || !row.lessons[period]) return;
  const lesson = row.lessons[period];
  activeCtx = { dayKey, teacher, period };

  const prep = lessonPrepBySubj[lesson.subj] || lessonPrepBySubj['الحاسب الآلي'];
  document.getElementById('prepModalTitle').textContent = `تحضير الدرس: ${prep.title}`;
  document.getElementById('prepModalSub').textContent = `${lesson.subj} • ${lesson.cls} • المعلم: ${teacher}`;

  const schedRowsHtml = prep.scheduleRows.map(sr => `
    <tr>
      <td><strong>${sr.fasl}</strong></td>
      <td>${sr.date1}</td>
      <td>الحصة ${sr.p1}</td>
      <td>${sr.date2}</td>
      <td>الحصة ${sr.p2}</td>
    </tr>`).join('');

  const thinkingItems = [
    { k: 'مفاتيح التفكير', v: prep.thinking.keys },
    { k: 'عدسات التفكير', v: prep.thinking.lenses },
    { k: 'عادات العقل', v: prep.thinking.habits },
    { k: 'فلسفة الأطفال', v: prep.thinking.philosophy }
  ].filter(x => x.v);

  const thinkingHtml = thinkingItems.length
    ? `<div class="thinking-tags">${thinkingItems.map(t => `<span class="thinking-chip"><span>${t.k}:</span>${t.v}</span>`).join('')}</div>`
    : '';

  const objRowsHtml = prep.objectives.map(o => `
    <tr>
      <td>${o.obj}</td>
      <td>${o.proc}</td>
      <td>${o.eval}</td>
    </tr>`).join('');

  const notesHtml = prep.notes.length
    ? prep.notes.map(n => `
        <div class="prep-note-item">
          <div>
            <strong>${n.author} • <span style="font-weight:500; color:var(--ink-3);">${n.date}</span></strong>
            <p>${n.text}</p>
          </div>
          <span class="seen-badge">${n.seen ? 'تم الاطلاع ✓' : 'جديدة'}</span>
        </div>`).join('')
    : '<div style="font-size:12px; color:var(--ink-3);">لا توجد ملاحظات مسجلة سابقاً على هذا التحضير.</div>';

  document.getElementById('prepModalBody').innerHTML = `
    <div class="modal-table-scroll">
      <table class="prep-meta-table">
        <thead><tr><th>الفصل</th><th>التاريخ (1)</th><th>الحصة</th><th>التاريخ (2)</th><th>الحصة</th></tr></thead>
        <tbody>${schedRowsHtml}</tbody>
      </table>
    </div>

    <div class="prep-cards-grid">
      <div class="prep-info-card"><label>الأداة</label><p>${prep.tool}</p></div>
      <div class="prep-info-card"><label>الإستراتيجية</label><p>${prep.strategy}</p></div>
      <div class="prep-info-card"><label>التعليم القبلي</label><p>${prep.priorLearning}</p></div>
    </div>

    ${thinkingHtml}

    <div class="modal-table-scroll">
      <table class="prep-obj-table">
        <thead><tr><th style="width:32%;">الأهداف</th><th style="width:36%;">الإجراءات والأنشطة</th><th style="width:32%;">تقويم تحقق الهدف</th></tr></thead>
        <tbody>${objRowsHtml}</tbody>
      </table>
    </div>

    <div class="pulse-two-col">
      <div class="prep-info-card">
        <label>الواجب / ورقة العمل</label>
        <p>${prep.homework}</p>
      </div>
      <div class="prep-info-card" style="display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
        <div><label>النشاط الاختياري</label><p>${prep.optionalActivity}</p></div>
        <div><button class="btn-sim" type="button" id="downloadPrepFileBtn">تحميل الملف المرفق (${prep.attachment})</button></div>
      </div>
    </div>

    <div class="prep-notes-box">
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <strong style="font-size:13.5px; color:var(--ocean-900);">ملاحظات الإشراف والإدارة</strong>
        <span style="font-size:11px; color:var(--sky-600); font-weight:600;">${prep.notes.length} ملاحظات مسجلة</span>
      </div>
      <div id="prepNotesList" style="display:flex; flex-direction:column; gap:8px;">${notesHtml}</div>
      <div class="note-compose">
        <input type="text" id="newPrepNoteInput" placeholder="اكتب ملاحظة إشرافية جديدة للمعلم على هذا التحضير..." />
        <button class="btn-assign" style="height:38px; padding:0 16px;" type="button" id="savePrepNoteBtn">تسجيل ملاحظة</button>
      </div>
    </div>
  `;

  document.getElementById('downloadPrepFileBtn').addEventListener('click', () => {
    showToast(`جاري تنزيل المرفق: ${prep.attachment}`);
  });

  document.getElementById('savePrepNoteBtn').addEventListener('click', () => {
    const inp = document.getElementById('newPrepNoteInput');
    const val = inp.value.trim();
    if (!val) { showToast('يرجى كتابة نص الملاحظة أولاً'); return; }
    prep.notes.unshift({
      author: 'مشرف تربوي: أ. أنور محمد حسين الجمل',
      date: '01/12/2026',
      text: val,
      seen: false
    });
    openPrepModal(dayKey, teacher, period);
    showToast('تم تسجيل الملاحظة الإشرافية وإرسالها للمعلم بنجاح');
  });

  prepModal.classList.add('open');
  if (window.gsap && !reducedMotion) {
    gsap.fromTo('#prepModal .modal-dialog', { y: 18, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' });
  }
}
function closePrepModal() { prepModal.classList.remove('open'); }
document.getElementById('prepModalClose').addEventListener('click', closePrepModal);
document.getElementById('prepModalClose2').addEventListener('click', closePrepModal);
prepModal.addEventListener('click', e => { if (e.target === prepModal) closePrepModal(); });
document.getElementById('printPrepBtn').addEventListener('click', () => {
  showToast('جاري تجهيز نسخة الطباعة لتحضير الدرس...');
  setTimeout(() => window.print(), 250);
});

// ==================== DRAWER: LESSON DETAILS & SMART SUBSTITUTE PICKER ====================
const drawer = document.getElementById('lessonDrawer');
const backdrop = document.getElementById('drawerBackdrop');

function openLessonDrawer(dayKey, teacher, period) {
  const dayData = scheduleByDay[dayKey];
  const row = dayData.rows.find(r => r.teacher === teacher);
  if (!row || !row.lessons[period]) return;
  const lesson = row.lessons[period];
  activeCtx = { dayKey, teacher, period };

  document.getElementById('dTeacher').textContent = teacher;
  document.getElementById('dMeta').textContent = `${dayData.label} • الحصة ${period} (${lesson.time})`;

  let statusBanner = '';
  if (lesson.teacherAbsent && !lesson.substitute) {
    statusBanner = `
      <div class="drawer-alert absent">
        <div>
          <strong>المعلم غائب — الحصة بحاجة لمعلم بديل</strong>
          <span>المصدر: ${lesson.absReason || 'شؤون الموظفين / البصمة'}</span>
        </div>
      </div>`;
  } else if (lesson.teacherAbsent && lesson.substitute) {
    statusBanner = `
      <div class="drawer-alert subbed">
        <div>
          <strong>تم إسناد المعلم البديل: ${lesson.substitute.name}</strong>
          <span>${lesson.substitute.note ? 'ملاحظة: ' + lesson.substitute.note : 'تم التغطية بنجاح'}</span>
        </div>
        <button class="btn-outline-danger" type="button" id="removeSubBtn">إلغاء البديل</button>
      </div>`;
  }

  let subPickerHtml = '';
  if (lesson.teacherAbsent) {
    const candidates = getSmartSubstitutes(dayKey, period, teacher, lesson.subj);
    const listHtml = candidates.map((c, idx) => `
      <div class="sub-candidate ${!c.isBusy && c.sameSpec ? 'recommended' : ''} ${c.isBusy ? 'busy' : ''}">
        <div class="sub-cand-info">
          <strong>${c.name}</strong>
          <div class="sub-cand-meta">
            ${!c.isBusy ? '<span class="tag-pill free">متاح الآن</span>' : `<span class="tag-pill busy">${c.isAbsentToday ? 'غائب اليوم' : 'مشغول بالحصة'}</span>`}
            ${c.sameSpec ? '<span class="tag-pill match">نفس التخصص</span>' : `<span>${c.specialty}</span>`}
            <span>• النصاب: ${c.dailyLoad} حصص</span>
          </div>
        </div>
        <button class="btn-assign" type="button" data-sub-idx="${idx}" ${c.isBusy ? 'disabled' : ''}>
          ${lesson.substitute && lesson.substitute.name === c.name ? 'مُسنَد ✓' : 'إسناد بديل'}
        </button>
      </div>
    `).join('');

    subPickerHtml = `
      <div class="sub-section">
        <div class="sub-sec-head">
          <h3>${lesson.substitute ? 'تغيير المعلم البديل' : 'اختيار المعلم البديل (حصة الانتظار)'}</h3>
          <span>مرتب حسب التفرغ والتخصص</span>
        </div>
        <input type="text" id="subNoteInput" class="sub-note-input" placeholder="ملاحظة اختيارية للمعلم البديل (مثلاً: استكمال درس ص 42)..." value="${lesson.substitute ? (lesson.substitute.note || '') : ''}" />
        <div class="sub-list">${listHtml}</div>
      </div>`;
  } else {
    subPickerHtml = `
      <div class="sim-box">
        <span>لتجربة ميزة الغياب والبديل على هذه الحصة:</span>
        <button class="btn-sim" type="button" id="simAbsentBtn">محاكاة غياب المعلم</button>
      </div>`;
  }

  document.getElementById('drawerBody').innerHTML = `
    ${statusBanner}
    <div class="detail-grid">
      <div class="detail-box"><strong>المادة الدراسية</strong><span>${lesson.subj}</span></div>
      <div class="detail-box"><strong>الفصل / الصف</strong><span>${lesson.cls}</span></div>
      <div class="detail-box"><strong>حالة التحضير</strong><span style="color:var(--emerald-600);">${lesson.prep}</span></div>
      <div class="detail-box"><strong>الإدارة الإلكترونية</strong><span style="color:var(--emerald-600);">${lesson.verified ? 'موثقة ✓' : 'غير موثقة'}</span></div>
      <div class="detail-box"><strong>غياب الطلاب</strong><span style="color:${lesson.abs > 3 ? 'var(--crimson-600)' : 'var(--ocean-900)'};">${lesson.abs} طلاب</span></div>
      <div class="detail-box"><strong>تفاعلات الطلاب</strong><span style="color:var(--sky-600);">${lesson.inter} تفاعل</span></div>
    </div>
    ${subPickerHtml}
  `;

  const removeSubBtn = document.getElementById('removeSubBtn');
  if (removeSubBtn) {
    removeSubBtn.addEventListener('click', () => {
      delete lesson.substitute;
      render(false);
      openLessonDrawer(dayKey, teacher, period);
      showToast('تم إلغاء المعلم البديل — عادت الحصة بحاجة لبديل');
    });
  }

  const simAbsentBtn = document.getElementById('simAbsentBtn');
  if (simAbsentBtn) {
    simAbsentBtn.addEventListener('click', () => {
      lesson.teacherAbsent = 'period';
      lesson.absReason = 'استئذان حصة (محاكاة تجريبية)';
      render(false);
      openLessonDrawer(dayKey, teacher, period);
      showToast(`تم تسجيل حالة غياب للحصة ${period} — يمكنك الآن اختيار البديل`);
    });
  }

  if (lesson.teacherAbsent) {
    const candidates = getSmartSubstitutes(dayKey, period, teacher, lesson.subj);
    document.querySelectorAll('#lessonDrawer .btn-assign').forEach(btn => {
      btn.addEventListener('click', () => {
        const cand = candidates[Number(btn.dataset.subIdx)];
        if (!cand || cand.isBusy) return;
        const noteVal = (document.getElementById('subNoteInput')?.value || '').trim();
        lesson.substitute = { name: cand.name, short: cand.short, note: noteVal };
        render(false);
        openLessonDrawer(dayKey, teacher, period);
        showToast(`تم إسناد الحصة ${period} للمعلم البديل: ${cand.short}`);
      });
    });
  }

  drawer.classList.add('open'); backdrop.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');
  if (window.gsap && !reducedMotion) {
    gsap.fromTo('#drawerBody > *', { y: 10, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04, duration: 0.25, ease: 'power2.out', clearProps: 'transform,opacity' });
  }
}


document.getElementById('drawerClose').addEventListener('click', closeDrawer);
document.getElementById('drawerCancelBtn').addEventListener('click', closeDrawer);
backdrop.addEventListener('click', closeDrawer);
document.getElementById('drawerOpenPrepBtn').addEventListener('click', () => {
  closeDrawer();
  if (activeCtx) openPrepModal(activeCtx.dayKey, activeCtx.teacher, activeCtx.period);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeDrawer(); closeSubjectModal(); closePrepModal(); }
});

// ==================== PRINT SCHEDULE (A4 LANDSCAPE) ====================
document.getElementById('printScheduleBtn').addEventListener('click', () => {
  const now = new Date();
  document.getElementById('printDateStamp').textContent = now.toLocaleDateString('ar-SA') + ' — ' + now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
  document.getElementById('printTitle').textContent = currentView === 'day'
    ? `ShareEdu — الجدول التفاعلي ليوم ${scheduleByDay[daySel.value].label}`
    : 'ShareEdu — الجدول التفاعلي الأسبوعي للمعلمين (الأسبوع الثالث عشر)';
  window.print();
});

function updateViewButtons() {
  document.querySelectorAll('.view-btn').forEach(b => {
    const active = b.dataset.view === currentView;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  daySel.disabled = currentView === 'week';
  periodSel.disabled = currentView === 'week';
  try {
    const u = new URL(window.location.href);
    u.searchParams.set('view', currentView);
    window.history.replaceState({}, '', u);
  } catch (_) {}
}

function updateNeedsSubIndicator(count) {
  animateKpi('kpiNeedsSub', count);
  needsSubFilterBtn.classList.toggle('all-covered', count === 0);
  needsSubFilterBtn.classList.toggle('filter-active', onlyNeedsSub);
  needsSubFilterBtn.setAttribute('aria-pressed', String(onlyNeedsSub));
  needsSubHint.textContent = onlyNeedsSub ? 'تصفية مفعّلة (اضغط للإلغاء)' : (count === 0 ? 'جميع الحصص مغطاة ✓' : 'اضغط للتصفية فوراً');
}

function animateSlots() {
  if (window.gsap && !reducedMotion) {
    const slots = matrixBody.querySelectorAll('.lesson-slot, .week-slot');
    if (slots.length) {
      gsap.fromTo(slots, { y: 14, opacity: 0, scale: 0.96 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.36,
        stagger: { amount: 0.24, from: 'start' },
        ease: 'power2.out', clearProps: 'transform,opacity'
      });
    }
  }
}

function render(shouldAnimate = true) {
  updateViewButtons();
  const q = teacherFilter.value.trim();

  if (currentView === 'day') {
    matrixTable.classList.remove('weekly');
    const dayKey = daySel.value;
    const dayData = scheduleByDay[dayKey];
    const pFilter = periodSel.value;
    const unassignedCount = countUnassignedAbsences(dayKey);

    pageTitle.textContent = 'الجدول التفاعلي للمعلمين التابعين في يوم';
    dayLabel.textContent = `يوم: ${dayData.label}`;
    updateNeedsSubIndicator(unassignedCount);
    animateKpi('kpiQuota', dayData.kpis.quota);
    animateKpi('kpiPrep', dayData.kpis.prep);
    animateKpi('kpiAdmin', dayData.kpis.admin);
    animateKpi('kpiAbsence', dayData.kpis.absence);
    animateKpi('kpiHw', dayData.kpis.hw);
    animateKpi('kpiInteract', dayData.kpis.interact);

    let thHtml = '<tr><th class="teacher-col">المعلم</th>';
    for (let p = 1; p <= 9; p++) {
      thHtml += `<th class="${pFilter === String(p) ? 'period-active' : ''}">الحصة ${p}</th>`;
    }
    matrixHead.innerHTML = thHtml + '</tr>';

    matrixBody.innerHTML = '';
    dayData.rows
      .filter(r => !q || r.teacher.includes(q))
      .filter(r => !onlyNeedsSub || Object.values(r.lessons).some(l => l.teacherAbsent && !l.substitute))
      .forEach(r => {
        const tr = document.createElement('tr');
        const absTag = r.dayAbsent ? '<span class="teacher-abs-tag">غائب اليوم (HR)</span>' : '';
        let html = `<td class="teacher-cell"><div class="teacher-badge-row"><span class="teacher-initial ${r.dayAbsent ? 'abs-init' : ''}">${r.teacher.charAt(0)}</span><div>${r.teacher}<span class="teacher-sub">${Object.keys(r.lessons).length} حصص اليوم</span>${absTag}</div></div></td>`;
        for (let p = 1; p <= 9; p++) {
          const lesson = r.lessons[p];
          const needsSub = lesson && lesson.teacherAbsent && !lesson.substitute;
          const dimmed = (pFilter !== 'all' && Number(pFilter) !== p) || (onlyNeedsSub && !needsSub) ? 'period-dim' : '';

          if (lesson) {
            let slotStateClass = lesson.abs >= 5 ? 'warn-slot' : (lesson.subj === 'ICT' || lesson.subj === 'الأمن السيبراني' ? 'teal-slot' : '');
            let ribbonHtml = '';
            const prepBtnHtml = `<button class="slot-prep-btn" type="button" data-prep="${p}" title="معاينة تحضير الدرس">تحضير ✓</button>`;
            const metricsHtml = `<span class="slot-metrics-mini"><span class="slot-inter" title="تفاعلات الطلاب">ت:${lesson.inter}</span><span class="${lesson.abs > 3 ? 'slot-abs-warn' : ''}" title="غياب الطلاب">غ:${lesson.abs}</span></span>`;
            let subBarHtml = '';

            if (lesson.teacherAbsent && !lesson.substitute) {
              slotStateClass = 'is-absent';
              ribbonHtml = '<span class="corner-ribbon absent">غائب</span>';
              subBarHtml = '<div class="slot-assign-cta">+ إسناد معلم بديل</div>';
            } else if (lesson.teacherAbsent && lesson.substitute) {
              slotStateClass = 'has-sub';
              ribbonHtml = '<span class="corner-ribbon subbed">بديل ✓</span>';
              subBarHtml = `<div class="slot-sub-name" title="البديل: ${lesson.substitute.name}">البديل: ${lesson.substitute.short}</div>`;
            }

            html += `<td class="${dimmed}">
              <div class="lesson-slot ${slotStateClass}" role="button" tabindex="0" data-p="${p}">
                ${ribbonHtml}
                <div class="slot-time">${lesson.time}</div>
                <button class="slot-subj-link" type="button" data-subj="${p}" title="اضغط لعرض نبض المادة والفصل">
                  <span>${lesson.subj}</span>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m15 18-6-6 6-6"/></svg>
                </button>
                <div class="slot-class">${lesson.cls}</div>
                <div>
                  <div class="slot-foot">${prepBtnHtml}${metricsHtml}</div>
                  ${subBarHtml}
                </div>
              </div>
            </td>`;
          } else {
            html += `<td class="${dimmed}"><div class="empty-slot">—</div></td>`;
          }
        }
        tr.innerHTML = html;

        // Bind 3 independent interactive zones per cell
        tr.querySelectorAll('.lesson-slot').forEach(card => {
          const p = Number(card.dataset.p);
          card.addEventListener('click', () => openLessonDrawer(dayKey, r.teacher, p));
          card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLessonDrawer(dayKey, r.teacher, p); } });
        });
        tr.querySelectorAll('.slot-subj-link').forEach(btn => {
          btn.addEventListener('click', e => {
            e.stopPropagation();
            openSubjectModal(dayKey, r.teacher, Number(btn.dataset.subj));
          });
        });
        tr.querySelectorAll('.slot-prep-btn').forEach(btn => {
          btn.addEventListener('click', e => {
            e.stopPropagation();
            openPrepModal(dayKey, r.teacher, Number(btn.dataset.prep));
          });
        });

        matrixBody.appendChild(tr);
      });
    bindSpotlight('.lesson-slot');
  } else {
    // Weekly View
    matrixTable.classList.add('weekly');
    pageTitle.textContent = 'الجدول التفاعلي الأسبوعي للمعلمين';
    dayLabel.textContent = 'الأسبوع الثالث عشر (الأحد — الخميس)';
    updateNeedsSubIndicator(countUnassignedAbsences(null));

    const tot = weekDays.reduce((acc, d) => {
      const k = scheduleByDay[d.key].kpis;
      acc.quota += k.quota; acc.prep += k.prep; acc.admin += k.admin;
      acc.absence += k.absence; acc.hw += k.hw; acc.interact += k.interact;
      return acc;
    }, { quota: 0, prep: 0, admin: 0, absence: 0, hw: 0, interact: 0 });
    animateKpi('kpiQuota', tot.quota);
    animateKpi('kpiPrep', tot.prep);
    animateKpi('kpiAdmin', tot.admin);
    animateKpi('kpiAbsence', tot.absence);
    animateKpi('kpiHw', tot.hw);
    animateKpi('kpiInteract', tot.interact);

    let thHtml = '<tr><th class="teacher-col">المعلم</th>';
    weekDays.forEach(d => { thHtml += `<th>${d.name} (${d.short})</th>`; });
    matrixHead.innerHTML = thHtml + '</tr>';

    matrixBody.innerHTML = '';
    teacherNames.filter(name => !q || name.includes(q)).forEach(name => {
      const tr = document.createElement('tr');
      let weekLessons = 0, teacherHasUnassigned = false;
      weekDays.forEach(d => {
        const row = scheduleByDay[d.key].rows.find(x => x.teacher === name);
        if (row) {
          const vals = Object.values(row.lessons);
          weekLessons += vals.length;
          if (vals.some(l => l.teacherAbsent && !l.substitute)) teacherHasUnassigned = true;
        }
      });
      if (onlyNeedsSub && !teacherHasUnassigned) return;

      let html = `<td class="teacher-cell"><div class="teacher-badge-row"><span class="teacher-initial">${name.charAt(0)}</span><div>${name}<span class="teacher-sub">${weekLessons} حصص بالأسبوع</span></div></div></td>`;
      weekDays.forEach(d => {
        const row = scheduleByDay[d.key].rows.find(x => x.teacher === name);
        const lessons = row ? Object.values(row.lessons) : [];
        const missingSubCount = lessons.filter(l => l.teacherAbsent && !l.substitute).length;
        const coveredSubCount = lessons.filter(l => l.teacherAbsent && l.substitute).length;
        const dimmed = onlyNeedsSub && missingSubCount === 0 ? 'period-dim' : '';

        if (lessons.length) {
          const absSum = lessons.reduce((s, l) => s + l.abs, 0);
          let stateClass = '', ribbonHtml = '', statusText = `<span class="week-prep-pill">تحضير ${lessons.length}/${lessons.length}</span>`;
          if (missingSubCount > 0) {
            stateClass = 'is-absent';
            ribbonHtml = '<span class="corner-ribbon absent">غائب</span>';
            statusText = `<span class="slot-abs-warn">${missingSubCount} بلا بديل</span>`;
          } else if (coveredSubCount > 0) {
            stateClass = 'has-sub';
            ribbonHtml = '<span class="corner-ribbon subbed">بديل ✓</span>';
            statusText = `<span class="week-prep-pill">بديل (${coveredSubCount}) ✓</span>`;
          }
          html += `<td class="${dimmed}">
            <button class="week-slot ${stateClass}" type="button" data-day="${d.key}">
              ${ribbonHtml}
              <div class="week-slot-top">
                <span>${lessons.length} حصص</span>
                ${statusText}
              </div>
              <div class="week-slot-meta">
                <span class="${absSum > 6 ? 'slot-abs-warn' : ''}">غياب طلاب: ${absSum}</span>
                <span class="week-jump">إدارة اليوم ←</span>
              </div>
            </button>
          </td>`;
        } else {
          html += `<td class="${dimmed}"><div class="empty-slot">—</div></td>`;
        }
      });
      tr.innerHTML = html;
      tr.querySelectorAll('.week-slot').forEach(btn => {
        btn.addEventListener('click', () => {
          daySel.value = btn.dataset.day;
          currentView = 'day';
          render(true);
        });
      });
      matrixBody.appendChild(tr);
    });
    bindSpotlight('.week-slot');
  }

  syncUniformSlotSize();
  if (shouldAnimate) animateSlots();
}

function syncUniformSlotSize() {
  if (!matrixTable) return;
  const isWeekly = currentView === 'week';
  const selector = isWeekly ? '.week-slot' : '.lesson-slot';
  const slots = Array.from(matrixTable.querySelectorAll(selector));
  if (!slots.length) return;

  const colVar = isWeekly ? '--week-col-w' : '--slot-col-w';
  const rowVar = isWeekly ? '--week-row-h' : '--slot-row-h';
  const minW = isWeekly ? 224 : 220;
  const minH = isWeekly ? 118 : 168;

  // Reset to measure natural largest content size
  matrixTable.style.removeProperty(colVar);
  matrixTable.style.removeProperty(rowVar);

  let maxW = minW;
  slots.forEach(slot => {
    const foot = slot.querySelector('.slot-foot');
    const prepBtn = slot.querySelector('.slot-prep-btn');
    const metrics = slot.querySelector('.slot-metrics-mini');
    const subj = slot.querySelector('.slot-subj-link');
    const subName = slot.querySelector('.slot-sub-name, .slot-assign-cta');
    const footNeeded = (prepBtn && metrics) ? (prepBtn.offsetWidth + metrics.offsetWidth + 10) : (foot ? foot.scrollWidth : 0);
    const neededInnerW = Math.max(
      slot.scrollWidth,
      foot ? foot.scrollWidth : 0,
      footNeeded,
      subj ? subj.scrollWidth : 0,
      subName ? subName.scrollWidth : 0
    );
    const contentW = neededInnerW + 46; // td padding (14) + slot padding (18) + border (4.5) + breathing room (9.5)
    if (contentW > maxW) maxW = contentW;
  });
  matrixTable.style.setProperty(colVar, `${Math.ceil(maxW)}px`);

  // After uniform width is applied, match every row/slot to the tallest row in the table
  let maxH = minH;
  matrixTable.querySelectorAll('tbody tr').forEach(tr => {
    const rowH = tr.getBoundingClientRect().height;
    if (rowH > maxH) maxH = rowH;
  });
  slots.forEach(slot => {
    const prevH = slot.style.height;
    slot.style.height = 'auto';
    const contentH = slot.scrollHeight + 16;
    slot.style.height = prevH;
    if (contentH > maxH) maxH = contentH;
  });
  matrixTable.style.setProperty(rowVar, `${Math.ceil(maxH)}px`);
  syncTopHorizontalScrollbar();
}

const matrixScrollEl = document.getElementById('matrixScroll');
const matrixTopScrollEl = document.getElementById('matrixTopScroll');
const matrixTopScrollInnerEl = document.getElementById('matrixTopScrollInner');
let syncingScroll = false;

function syncTopHorizontalScrollbar() {
  if (!matrixScrollEl || !matrixTopScrollEl || !matrixTopScrollInnerEl || !matrixTable) return;
  const needsScroll = matrixTable.scrollWidth > matrixScrollEl.clientWidth + 2;
  matrixTopScrollEl.style.display = needsScroll ? 'block' : 'none';
  matrixTopScrollInnerEl.style.width = `${matrixTable.scrollWidth}px`;
  matrixTopScrollEl.scrollLeft = matrixScrollEl.scrollLeft;
}

if (matrixScrollEl && matrixTopScrollEl) {
  matrixTopScrollEl.addEventListener('scroll', () => {
    if (syncingScroll) return;
    syncingScroll = true;
    matrixScrollEl.scrollLeft = matrixTopScrollEl.scrollLeft;
    syncingScroll = false;
  }, { passive: true });
  matrixScrollEl.addEventListener('scroll', () => {
    if (syncingScroll) return;
    syncingScroll = true;
    matrixTopScrollEl.scrollLeft = matrixScrollEl.scrollLeft;
    syncingScroll = false;
  }, { passive: true });
  window.addEventListener('resize', syncTopHorizontalScrollbar);
}

needsSubFilterBtn.addEventListener('click', () => { onlyNeedsSub = !onlyNeedsSub; render(true); });
document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => { if (currentView !== btn.dataset.view) { currentView = btn.dataset.view; render(true); } });
});
document.getElementById('applyBtn').addEventListener('click', () => render(true));
daySel.addEventListener('change', () => render(true));
periodSel.addEventListener('change', () => render(true));
teacherFilter.addEventListener('input', () => render(false));

  render(false);

  (async function boot() {
    await core.ensureGsap();
    if (window.gsap && !reducedMotion) {
      gsap.fromTo('.gs-reveal', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.42, ease: 'power3.out', clearProps: 'transform,opacity' });
      animateSlots();
    }
  })();
})();
