(function () {
  'use strict';

  const core = window.ShareEduCore;
  if (!core) return;

  const bentoGrid = document.querySelector('.bento-actions');
  if (!bentoGrid) return;

  const pendingLessons = [
    { id: 1, title: 'حل المعادلات التربيعية بالقانون العام', teacher: 'عماد الدين صالح عبدالحميد', subject: 'الرياضيات', grade: 'الثاني الثانوي', time: 'منذ 18 دقيقة', approved: false },
    { id: 2, title: 'الروابط الكيميائية والتوزيع الإلكتروني', teacher: 'أحمد ماهر عبدالعال', subject: 'العلوم', grade: 'الثالث المتوسط', time: 'منذ 34 دقيقة', approved: false },
    { id: 3, title: 'الأسلوب اللغوي: التوكيد المعنوي', teacher: 'عاصم عبدالله عبدالمحسن محمد', subject: 'لغتي الخالدة', grade: 'الأول الثانوي', time: 'منذ 52 دقيقة', approved: false },
    { id: 4, title: 'الحركة بتسارع ثابت ومعادلاتها', teacher: 'عاطف علي محمد العمري', subject: 'الفيزياء', grade: 'الثاني الثانوي', time: 'منذ ساعة', approved: false },
    { id: 5, title: 'البرمجة الكائنية باستخدام Python', teacher: 'بندر سالم الحربي', subject: 'الحاسب وتقنية المعلومات', grade: 'الأول الثانوي', time: 'منذ ساعتين', approved: false }
  ];

  function renderPendingLessonsDrawer() {
    const remaining = pendingLessons.filter((l) => !l.approved).length;
    core.openDrawerShell({
      title: 'اعتماد وتمرير الدروس ومشاهداتها',
      subtitle: `${remaining} دروس متبقية للاعتماد والتمرير للطلاب`,
      avatarText: '▶',
      avatarBg: '#ECFDF5',
      avatarColor: '#059669',
      hideFooter: true,
      bodyHtml: `
        <div class="drawer-checks">
          ${pendingLessons.map((l) => `
            <div class="check-row">
              <div>
                <strong>${l.title}</strong>
                <span class="sub">${l.teacher} • ${l.subject} (${l.grade}) • ${l.time}</span>
              </div>
              <button class="mini-approve-btn ${l.approved ? 'done' : ''}" type="button" data-approve-lesson="${l.id}" ${l.approved ? 'disabled' : ''}>
                ${l.approved ? 'تم الاعتماد ✓' : 'اعتماد وتمرير'}
              </button>
            </div>
          `).join('')}
        </div>
        <div class="drawer-score-box" style="background:#ECFDF5; border-color:#A7F3D0;">
          <div class="lbl" style="color:#065F46;">إحصائية مشاهدات القسم هذا الأسبوع</div>
          <div class="val" style="color:#059669; font-size:20px;">1,482 مشاهدة نشطة</div>
        </div>
      `
    });

    document.querySelectorAll('[data-approve-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.approveLesson);
        const lesson = pendingLessons.find((x) => x.id === id);
        if (lesson && !lesson.approved) {
          lesson.approved = true;
          core.showToast(`تم اعتماد وتمرير درس "${lesson.title}" للطلاب بنجاح`);
          renderPendingLessonsDrawer();
        }
      });
    });
  }

  function openToolDrawer(toolKey) {
    if (toolKey === 'lessons') {
      renderPendingLessonsDrawer();
      return;
    }

    const toolConfigs = {
      'preview-inputs': {
        title: 'معاينة إدخالات المعلمين',
        subtitle: 'بوابة الفحص اليومي: التحضير • الواجبات • الخطط • ملف الإنجاز',
        avatarText: '👁',
        avatarBg: '#E0F2FE',
        avatarColor: '#0284C7',
        bodyHtml: `
          <div class="drawer-scores">
            <div class="drawer-score-box"><div class="lbl">تحضير الدروس اليوم</div><div class="val">19 / 21</div></div>
            <div class="drawer-score-box"><div class="lbl">ملفات الإنجاز المكتملة</div><div class="val">88%</div></div>
          </div>
          <div class="drawer-checks">
            <div class="check-row"><div><strong>الواجبات الإلكترونية وأوراق العمل</strong><span class="sub">184 واجباً مُضافاً هذا الأسبوع • 100% مرتبطة بالخطط</span></div><button class="mini-approve-btn" type="button" onclick="showToast('تم فتح سجل الواجبات الإلكترونية')">استعراض</button></div>
            <div class="check-row"><div><strong>الخطط الأسبوعية وتوزيع المنهج</strong><span class="sub">معلمان متأخران عن تحديث الخطة الأسبوعية</span></div><button class="mini-approve-btn" type="button" onclick="showToast('تم إرسال تنبيه متابعة للخطة الأسبوعية')">متابعة</button></div>
            <div class="check-row"><div><strong>سجل متابعة الطالب والأنشطة الاختيارية</strong><span class="sub">توثيق مستمر لجميع صفوف المرحلة الثانوية والمتوسطة</span></div><button class="mini-approve-btn" type="button" onclick="showToast('تم فتح سجل متابعة الطلاب')">عرض</button></div>
          </div>
        `
      },
      'prep-plans': {
        title: 'متابعة التحضير والخطط الأسبوعية',
        subtitle: 'مؤشر الإنجاز العام: 82% (19 من 23 خطة مكتملة)',
        avatarText: '📋',
        avatarBg: '#ECFDF5',
        avatarColor: '#059669',
        bodyHtml: `
          <div class="drawer-scores">
            <div class="drawer-score-box"><div class="lbl">تحضير منجز في الموعد</div><div class="val" style="color:#059669;">19</div></div>
            <div class="drawer-score-box"><div class="lbl">متأخر / قيد الاستكمال</div><div class="val" style="color:#D97706;">4</div></div>
          </div>
          <div class="drawer-checks">
            <div class="check-row"><div><strong>عاصم عبدالله عبدالمحسن محمد</strong><span class="sub">لغتي الخالدة — تأخر في اعتماد تحضير الأسبوع 13</span></div><button class="mini-approve-btn" type="button" onclick="showToast('تم إرسال تذكير تحضير إلى المعلم عاصم')">تنبيه</button></div>
            <div class="check-row"><div><strong>عاطف علي محمد العمري</strong><span class="sub">الفيزياء — بانتظار إرفاق ورقة عمل الفصل الرابع</span></div><button class="mini-approve-btn" type="button" onclick="showToast('تم إرسال تذكير إلى المعلم عاطف')">تنبيه</button></div>
          </div>
        `
      },
      'exams': {
        title: 'الاختبارات الإلكترونية وتقارير الفصول',
        subtitle: 'متوسط درجات الطلاب في التقييمات: 86%',
        avatarText: '📝',
        avatarBg: '#F3E8FF',
        avatarColor: '#7C3AED',
        bodyHtml: `
          <div class="drawer-scores">
            <div class="drawer-score-box"><div class="lbl">اختبارات نشطة حالياً</div><div class="val">14</div></div>
            <div class="drawer-score-box"><div class="lbl">بنك الأسئلة المعتمد</div><div class="val">1,240</div></div>
          </div>
          <div class="drawer-checks">
            <div class="check-row"><div><strong>إحصائيات الاختبارات الإلكترونية للفصول</strong><span class="sub">أعلى متوسط: الثاني الثانوي/أ (92%) • أقل متوسط: الأول/ج (78%)</span></div><button class="mini-approve-btn" type="button" onclick="showToast('جاري تصدير تقرير الفصول PDF')">تقرير</button></div>
            <div class="check-row"><div><strong>مراجعة أسئلة الاختبار النهائي</strong><span class="sub">3 نماذج جاهزة للاعتماد الإشرافي قبل الإتاحة</span></div><button class="mini-approve-btn" type="button" onclick="showToast('تم فتح مراجعة نماذج الاختبار')">مراجعة</button></div>
          </div>
        `
      },
      'workload': {
        title: 'أنصبة المعلمين وتوازن الجدول',
        subtitle: 'متوسط النصاب الفعلي: 18.4 حصة أسبوعياً • تنبيهان للضغط',
        avatarText: '⚖',
        avatarBg: '#ECFDF5',
        avatarColor: '#0D9488',
        bodyHtml: `
          <div class="drawer-checks">
            <div class="check-row"><div><strong>فؤاد عبدالرحمن فالح البوشي</strong><span class="sub">النصاب المسند: 24/24 حصة (وصل للحد الأعلى — يُنصح بعدم إسناد انتظار)</span></div><span class="status-pill warn">الحد الأعلى</span></div>
            <div class="check-row"><div><strong>عماد الدين صالح عبدالحميد</strong><span class="sub">النصاب المسند: 23/24 حصة — ضغط مرتفع يوم الثلاثاء</span></div><span class="status-pill warn">تنبيه ضغط</span></div>
            <div class="check-row"><div><strong>محمد جمال عبدالحليم (الاحتياط المتاح)</strong><span class="sub">النصاب المسند: 14/24 حصة — متاح لتغطية حصص الانتظار</span></div><span class="status-pill ok">متاح</span></div>
          </div>
        `
      },
      'analytics': {
        title: 'التحليل الإحصائي وتفاعل اليوم',
        subtitle: 'مقارنة تفاعل المراحل الدراسية وحضور الفصول',
        avatarText: '📊',
        avatarBg: '#E0F2FE',
        avatarColor: '#0284C7',
        bodyHtml: `
          <div class="drawer-scores">
            <div class="drawer-score-box"><div class="lbl">المرحلة الثانوية</div><div class="val" style="color:#0284C7;">93%</div></div>
            <div class="drawer-score-box"><div class="lbl">المرحلة المتوسطة</div><div class="val" style="color:#059669;">89%</div></div>
          </div>
          <div class="drawer-checks">
            <div class="check-row"><div><strong>تقرير تفاعل اليوم التفصيلي</strong><span class="sub">معدل تسليم الواجبات اليومي ارتفع بنسبة +6.4% عن الأسبوع الماضي</span></div><button class="mini-approve-btn" type="button" onclick="showToast('تم تنزيل تقرير التفاعل اليومي')">تصدير</button></div>
            <div class="check-row"><div><strong>إحصائيات استخدام المكتبة الرقمية</strong><span class="sub">412 ملفاً تعليمياً تم تحميله اليوم بواسطة الطلاب</span></div><button class="mini-approve-btn" type="button" onclick="showToast('تم فتح إحصائيات المكتبة')">فتح</button></div>
          </div>
        `
      },
      'accountability': {
        title: 'الشكاوى الأكاديمية والمساءلات',
        subtitle: 'سجل المتابعة الرسمية وتنبيهات تأخر الإدخال',
        avatarText: '💬',
        avatarBg: '#F1F5F9',
        avatarColor: '#334155',
        bodyHtml: `
          <div class="drawer-scores">
            <div class="drawer-score-box"><div class="lbl">شكاوى أولياء الأمور</div><div class="val" style="color:#059669;">0</div></div>
            <div class="drawer-score-box"><div class="lbl">مساءلات تأخر الإدخال</div><div class="val" style="color:#D97706;">1</div></div>
          </div>
          <div class="drawer-checks">
            <div class="check-row"><div><strong>تنبيه تأخر إدخال تحضير (مساءلة إدارية #104)</strong><span class="sub">بانتظار إغلاق المعلم لملاحظة الأسبوع الماضي</span></div><button class="mini-approve-btn" type="button" onclick="showToast('تم تسجيل متابعة المساءلة #104')">إغلاق</button></div>
          </div>
        `
      }
    };

    const cfg = toolConfigs[toolKey];
    if (!cfg) return;
    core.openDrawerShell({
      title: cfg.title,
      subtitle: cfg.subtitle,
      avatarText: cfg.avatarText,
      avatarBg: cfg.avatarBg,
      avatarColor: cfg.avatarColor,
      hideFooter: true,
      bodyHtml: cfg.bodyHtml
    });
  }

  // Bento Expand / Collapse
  const bentoToggleBtn = document.getElementById('bentoToggleBtn');
  const bentoExtraWrap = document.getElementById('bentoExtraWrap');
  const bentoToggleText = document.getElementById('bentoToggleText');
  const bentoToggleCount = document.getElementById('bentoToggleCount');
  let bentoExpanded = false;

  if (bentoToggleBtn && bentoExtraWrap) {
    bentoToggleBtn.addEventListener('click', () => {
      bentoExpanded = !bentoExpanded;
      bentoExtraWrap.classList.toggle('open', bentoExpanded);
      bentoToggleBtn.setAttribute('aria-expanded', String(bentoExpanded));
      if (bentoToggleText) bentoToggleText.textContent = bentoExpanded ? 'طي الأدوات الإضافية' : 'عرض جميع أدوات الإشراف';
      if (bentoToggleCount) bentoToggleCount.textContent = bentoExpanded ? '9 / 9 معروضة' : '+6 أدوات';

      if (bentoExpanded && window.gsap && !core.reducedMotion) {
        gsap.fromTo(
          '#bentoExtraWrap .bento-card',
          { y: 16, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.4, stagger: 0.055, ease: 'power3.out', delay: 0.06, clearProps: 'transform,opacity' }
        );
      }
    });
  }

  // Inline switches inside Bento cards
  const scheduleCard = document.getElementById('scheduleCard');
  if (scheduleCard) {
    scheduleCard.querySelectorAll('.inline-switch button').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.location.href = `schedule.html?view=${btn.dataset.view}`;
      });
    });
    scheduleCard.addEventListener('click', () => { window.location.href = 'schedule.html'; });
    scheduleCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.location.href = 'schedule.html';
      }
    });
  }

  const evalSwitch = document.getElementById('evalSwitch');
  if (evalSwitch) {
    evalSwitch.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        evalSwitch.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        core.showToast(btn.dataset.eval === 'form' ? 'تم اختيار استمارة الزيارة الصفية الجديدة' : 'تم عرض نتائج التقييمات السابقة');
      });
    });
  }

  // Tool cards click delegation (scoped inside .bento-actions)
  bentoGrid.querySelectorAll('[data-tool]').forEach((el) => {
    el.addEventListener('click', () => openToolDrawer(el.dataset.tool));
  });

  core.bindSpotlight('.bento-card');
  window.ShareEduBento = { openToolDrawer, renderPendingLessonsDrawer };
})();
