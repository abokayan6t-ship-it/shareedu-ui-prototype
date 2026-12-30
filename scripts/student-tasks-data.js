/* ============================================================
   ShareEdu — Student Tasks Dataset (Read-Only Prototype)
   Inspired by real Dar Al-Thikr student views:
   - TskID=23  (Worksheets & Optional Activities + Archive)
   - TskID=976 (Electronic Homework + Answer Report + Archive)
   - TskID=975 (Electronic Exams + Detailed Report + Archive)
   - TskID=780 (Measurements & Evaluation Exams)
   ============================================================ */
(function () {
  'use strict';

  const TABS = [
    { id: 'worksheets',   label: 'أوراق العمل' },
    { id: 'activities',   label: 'المهام والأنشطة' },
    { id: 'homework',     label: 'الواجبات الإلكترونية' },
    { id: 'exams',        label: 'الاختبارات الإلكترونية' },
    { id: 'measurements', label: 'القياس والتقويم' }
  ];

  // ---------- Worksheets (TskID=23: WorkSheetNotFinish / WorkSheetsIndex / WorkSheetFinished) ----------
  const WORKSHEETS = [
    {
      id: 'ws-1151', scope: 'active', term: '1', subject: 'اللغة الإنجليزية',
      title: 'Team Together 5 - Unit 3 - Periodic Test 2 Revision - Reading Comprehension',
      assignedDate: '2026-12-07', dueDate: '2027-01-07',
      attachment: { name: 'WorkSheet3420_Reading_Revision.pdf', size: '1.1 MB' },
      details: 'مراجعة شاملة لمهارة الفهم القرائي للوحدة الثالثة استعدادًا للاختبار الدوري الثاني.'
    },
    {
      id: 'ws-1152', scope: 'active', term: '1', subject: 'اللغة الإنجليزية',
      title: 'Book 5 Unit 3 Grammar Relative pronouns worksheet (Week 15)',
      assignedDate: '2026-12-09', dueDate: '2027-01-12',
      attachment: { name: 'Relative_Pronouns_Week15.pdf', size: '840 KB' },
      details: 'تدريبات قواعد الضمائر الموصولة (who / which / where) مع أمثلة تطبيقية.'
    },
    {
      id: 'ws-1153', scope: 'active', term: '1', subject: 'اللغة الإنجليزية',
      title: 'Team Together 5 FINAL TEST REVISION WORKSHEET',
      assignedDate: '2026-12-12', dueDate: '2027-01-31',
      attachment: { name: 'Final_Test_Revision_G5.pdf', size: '2.3 MB' },
      details: 'أوراق مراجعة الاختبار النهائي للفصل الدراسي الأول.'
    },
    {
      id: 'ws-1154', scope: 'active', term: '1', subject: 'اللغة الإنجليزية',
      title: 'Unit 3 Vocabulary & Writing Check',
      assignedDate: '2026-12-14', dueDate: '2027-01-10',
      attachment: { name: 'Unit3_Vocab_Writing.pdf', size: '690 KB' },
      details: 'مفردات الوحدة الثالثة وتدريب كتابة فقرة قصيرة.'
    },
    {
      id: 'ws-1155', scope: 'active', term: '1', subject: 'علوم',
      title: 'مراجعة تصنيف المخلوقات الحية وأجهزة الجسم',
      assignedDate: '2026-12-10', dueDate: '2027-01-05',
      attachment: { name: 'Science_Review_Ch2.pdf', size: '1.5 MB' },
      details: 'أسئلة متنوعة على خصائص المخلوقات الحية ووظائف الأجهزة.'
    },
    {
      id: 'ws-1156', scope: 'active', term: '1', subject: 'الرياضيات',
      title: 'ورقة عمل: ترتيب العمليات الحسابية والمعادلات',
      assignedDate: '2026-12-11', dueDate: '2027-01-06',
      attachment: { name: 'Math_Operations_Sheet.pdf', size: '510 KB' },
      details: 'تمارين متدرجة على أولويات العمليات داخل الأقواس.'
    },
    // Archive worksheets (now clickable in prototype for student review!)
    {
      id: 'ws-arc-1', scope: 'archive', term: '1', subject: 'لغتي الجميلة',
      title: 'مراجعة على المكتسبات السابقة',
      assignedDate: '2026-09-10', dueDate: '2026-09-20',
      attachment: { name: 'Lughati_Prev_Skills.pdf', size: '780 KB' },
      details: 'نسخة مؤرشفة متاحة للمراجعة قبل الاختبارات.'
    },
    {
      id: 'ws-arc-2', scope: 'archive', term: '1', subject: 'لغتي الجميلة',
      title: 'الأسلوب اللغوي واسم التفضيل',
      assignedDate: '2026-10-15', dueDate: '2026-10-25',
      attachment: { name: 'Lughati_Tafdeel.pdf', size: '620 KB' },
      details: 'نسخة مؤرشفة لدرس اسم التفضيل مع الحلول النموذجية.'
    },
    {
      id: 'ws-arc-3', scope: 'archive', term: '1', subject: 'لغتي الجميلة',
      title: 'رفع المبتدأ والخبر بالعلامات الفرعية',
      assignedDate: '2026-11-08', dueDate: '2026-11-18',
      attachment: { name: 'Lughati_Mubtada_Khabar.pdf', size: '910 KB' },
      details: 'تدريب نحوي على علامات الرفع (الواو والألف).'
    }
  ];

  // ---------- Optional Activities / Performance Tasks (TskID=23: HomeworkNotFinish / HomeWorkIndex) ----------
  const ACTIVITIES = [
    {
      id: 'act-22', scope: 'active', term: '1', subject: 'ركيزة القرآن الكريم',
      title: 'خطة منهج القرآن الكريم للفصل الدراسي الأول 1448هـ',
      assignedDate: '2026-09-04', dueDate: '2026-12-30',
      attachment: { name: 'Quran_Plan_1448_T1.pdf', size: '430 KB' },
      details: 'مرفق لكم خطة منهج القرآن الكريم للفصل الدراسي الأول 1448هـ لمراجعة السور المقررة وتوقيت التسميع.'
    },
    {
      id: 'act-arc-1', scope: 'archive', term: '1', subject: 'الرياضيات',
      title: 'مهمة أدائية: تطبيق القياس والتقدير',
      assignedDate: '2026-10-01', dueDate: '2026-10-18',
      attachment: { name: 'Math_Perf_Task_1.pdf', size: '560 KB' },
      details: 'نشاط تطبيقي مكتمل وتم تسليمه في موعده.'
    }
  ];

  // ---------- Electronic Homework (TskID=976: EExamFinalHW / ExamQAP1Tech / EExamFinalHWArc) ----------
  const HOMEWORK = [
    {
      id: 'hw-1', scope: 'active', term: '1', subject: 'لغتي الجميلة',
      title: '1 - الاختبار القصير الأول - الفترة الثانية (الفصل الدراسي الأول)',
      startDate: '2026-11-19', endDate: '2026-12-30',
      status: 'answered', score: 4, total: 5, correct: 4, wrong: 1,
      teacher: 'أ. مشعل دغريري',
      questions: [
        { num: 1, text: 'علامة رفع المبتدأ إذا كان جمع مذكر سالم هي:', options: ['الضمة', 'الواو', 'الألف', 'الكسرة'], correctIdx: 1, studentIdx: 1 },
        { num: 2, text: 'أي من الجمل التالية تحتوي على اسم تفضيل؟', options: ['العلمُ نورٌ', 'الشمسُ أكبرُ من الأرضِ', 'حضرَ الطالبُ مبكرًا', 'اقرأ الدرسَ'], correctIdx: 1, studentIdx: 1 },
        { num: 3, text: 'جمع التكسير يُرفع بـ:', options: ['الواو', 'الألف', 'الضمة', 'النون'], correctIdx: 2, studentIdx: 0 }
      ]
    },
    {
      id: 'hw-2', scope: 'active', term: '1', subject: 'علوم',
      title: '3 - مراجعة على الفصل الدراسي الأول (الأسبوع 17)',
      startDate: '2026-12-26', endDate: '2027-01-01',
      status: 'answered', score: 5, total: 5, correct: 5, wrong: 0,
      teacher: 'أ. سعيد القحطاني',
      questions: [
        { num: 1, text: 'تُعد الفقاريات حيوانات تمتلك:', options: ['عمودًا فقريًا', 'جدارًا خلويًا', 'أبواغًا', 'أشواكًا خارجية فقط'], correctIdx: 0, studentIdx: 0 },
        { num: 2, text: 'الجزء المسؤول عن صنع الغذاء في النبات هو:', options: ['الجذر', 'الساق', 'الورقة', 'الزهرة'], correctIdx: 2, studentIdx: 2 }
      ]
    },
    {
      id: 'hw-3', scope: 'active', term: '1', subject: 'الرياضيات',
      title: '5 - ترتيب العمليات الحسابية',
      startDate: '2026-12-08', endDate: '2027-01-09',
      status: 'answered', score: 1, total: 3, correct: 1, wrong: 2,
      teacher: 'أ. حسن عبدالدايم',
      questions: [
        { num: 1, text: 'ناتج: 3 + 4 × 2 =', options: ['14', '11', '10', '9'], correctIdx: 1, studentIdx: 0 },
        { num: 2, text: 'ناتج: (10 − 4) ÷ 2 =', options: ['3', '8', '4', '6'], correctIdx: 0, studentIdx: 0 },
        { num: 3, text: 'نبدأ أولًا في ترتيب العمليات بـ:', options: ['الجمع', 'الطرح', 'ما داخل الأقواس', 'الضرب فقط'], correctIdx: 2, studentIdx: 3 }
      ]
    },
    {
      id: 'hw-arc-1', scope: 'archive', term: '1', subject: 'علوم',
      title: '1 - تصنيف المخلوقات الحية',
      startDate: '2026-09-10', endDate: '2026-09-16',
      status: 'answered', score: 5, total: 5, correct: 5, wrong: 0,
      teacher: 'أ. سعيد القحطاني',
      questions: [
        { num: 1, text: 'أصغر وحدة في بناء المخلوق الحي هي:', options: ['النسيج', 'الخلية', 'العضو', 'الجهاز'], correctIdx: 1, studentIdx: 1 }
      ]
    },
    {
      id: 'hw-arc-2', scope: 'archive', term: '1', subject: 'الرياضيات',
      title: '1 - تدريب الكتاب صفحة 37',
      startDate: '2026-09-22', endDate: '2026-09-28',
      status: 'answered', score: 3, total: 3, correct: 3, wrong: 0,
      teacher: 'أ. حسن عبدالدايم',
      questions: []
    },
    {
      id: 'hw-arc-3', scope: 'archive', term: '1', subject: 'ركيزة القرآن الكريم',
      title: '1 - سورة المعارج 1 - 28',
      startDate: '2026-09-05', endDate: '2026-09-10',
      status: 'answered', score: 3, total: 4, correct: 3, wrong: 1,
      teacher: 'أ. محمد أحمد حسين',
      questions: []
    }
  ];

  // ---------- Electronic Exams (TskID=975: EExamFinal / EExamFinalarc / ExamPrepRep1_1) ----------
  const EXAMS = [
    {
      id: 'ex-88', scope: 'archive', term: '1', subject: 'علوم',
      title: '2 - اختبار قصير (2) — الفصل الدراسي الأول',
      date: '2026-11-17', score: 8, total: 10, correct: 8, wrong: 2, hasReport: true,
      gradeLabel: 'الخامس الإبتدائي - 3',
      questions: [
        { num: 1, weight: 1, text: 'تتنفس الأسماك الأكسجين الذائب في الماء بواسطة:', isCorrect: true },
        { num: 2, weight: 1, text: 'تُعد الضفادع من طائفة البرمائيات:', isCorrect: true },
        { num: 3, weight: 1, text: 'أي التكيفات التالية يساعد الحيوان في التخفي داخل البيئة الصحراوية؟', isCorrect: false, studentAnswer: 'اللون الأخضر الداكن', correctAnswer: 'لون الفراء الرملي الفاتح' },
        { num: 4, weight: 1, text: 'تسمى عملية انتقال حبوب اللقاح من المتك إلى الميسم:', isCorrect: true },
        { num: 5, weight: 1, text: 'الجهاز المسؤول عن ضخ الدم لجميع أجزاء الجسم هو:', isCorrect: false, studentAnswer: 'الجهاز التنفسي', correctAnswer: 'الجهاز الدوري (القلب)' }
      ]
    },
    {
      id: 'ex-87', scope: 'archive', term: '1', subject: 'علوم',
      title: '2 - اختبار قصير (1) — الفصل الدراسي الأول',
      date: '2026-11-17', score: 8, total: 10, correct: 8, wrong: 2, hasReport: true,
      gradeLabel: 'الخامس الإبتدائي - 3',
      questions: [
        { num: 1, weight: 1, text: 'النباتات التي تنتج البذور داخل المخاريط تسمى معراة البذور:', isCorrect: true },
        { num: 2, weight: 1, text: 'من أمثلة اللافقاريات:', isCorrect: true },
        { num: 3, weight: 1, text: 'ما الجزء الذي يمتص الماء والأملاح من التربة؟', isCorrect: false, studentAnswer: 'الورقة', correctAnswer: 'الجذور' }
      ]
    },
    {
      id: 'ex-86', scope: 'archive', term: '1', subject: 'الدراسات الاجتماعية والمواطنة',
      title: '1 - اختبار قصير للوحدة الأولى — الفصل الدراسي الأول',
      date: '2026-10-01', score: null, total: null, correct: null, wrong: null, hasReport: false,
      gradeLabel: 'الخامس الإبتدائي - 3',
      questions: []
    },
    {
      id: 'ex-89', scope: 'archive', term: '1', subject: 'علوم',
      title: '3 - اختبار قصير (2) — الفصل الدراسي الأول',
      date: '2026-12-23', score: null, total: null, correct: null, wrong: null, hasReport: false,
      gradeLabel: 'الخامس الإبتدائي - 3',
      questions: []
    }
  ];

  // ---------- Measurement & Evaluation Exams (TskID=780) ----------
  const MEASUREMENTS = {
    today: [],
    archive: []
  };

  window.STUDENT_TASKS_DATA = { TABS, WORKSHEETS, ACTIVITIES, HOMEWORK, EXAMS, MEASUREMENTS };
})();
