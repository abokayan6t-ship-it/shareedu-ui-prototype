(function () {
  'use strict';

  const core = window.ShareEduCore;
  if (!core) return;

  const { reducedMotion, loadScript, ensureGsap, showToast, bindSpotlight, openDrawerShell, closeDrawer } = core;

  const todayPeriods = [
    { period: 1, subject: 'ركيزة اللغة العربية', teacher: 'محمد احمد احمد حسين', mode: 'حضوري', time: '07:15 - 08:00', status: 'مكتملة' },
    { period: 2, subject: 'القرآن الكريم والدراسات الإسلامية', teacher: 'محمد احمد احمد حسين', mode: 'حضوري', time: '08:05 - 08:50', status: 'مكتملة' },
    { period: 3, subject: 'ركيزة اللغة الإنجليزية', teacher: 'عبدالصمد عبدالحميد حاجي ملا بابه', mode: 'حضوري', time: '08:55 - 09:40', status: 'جارية الآن' },
    { period: 5, subject: 'مهارات حياتية', teacher: 'محمد احمد احمد حسين', mode: 'حضوري', time: '10:05 - 10:50', status: 'قادمة' },
    { period: 6, subject: 'ركيزة الرياضيات', teacher: 'محمد احمد احمد حسين', mode: 'حضوري', time: '10:55 - 11:40', status: 'قادمة' },
    { period: 7, subject: 'Math', teacher: 'محمد السيد محمد محمود', mode: 'حضوري', time: '11:45 - 12:30', status: 'قادمة' },
    { period: 8, subject: 'ركيزة القرآن الكريم', teacher: 'محمد احمد احمد حسين', mode: 'حضوري', time: '12:35 - 01:20', status: 'قادمة' }
  ];

  const subjects = [
    { name: 'ركيزة اللغة العربية', teacher: 'محمد احمد احمد حسين', sheets: 3, hw: 1, progress: 92, status: 'pending' },
    { name: 'القرآن الكريم والدراسات الإسلامية', teacher: 'محمد احمد احمد حسين', sheets: 1, hw: 0, progress: 96, status: 'done' },
    { name: 'ركيزة اللغة الإنجليزية', teacher: 'عبدالصمد عبدالحميد حاجي ملا بابه', sheets: 2, hw: 1, progress: 88, status: 'pending' },
    { name: 'مهارات حياتية', teacher: 'محمد احمد احمد حسين', sheets: 0, hw: 0, progress: 100, status: 'done' },
    { name: 'ركيزة الرياضيات', teacher: 'محمد احمد احمد حسين', sheets: 1, hw: 0, progress: 90, status: 'pending' },
    { name: 'Math', teacher: 'محمد السيد محمد محمود', sheets: 1, hw: 0, progress: 94, status: 'pending' }
  ];

  const toolDetails = {
    homework: {
      avatar: 'و',
      title: 'الواجبات الإلكترونية',
      sub: '2 واجب نشط متاح للحل والتسليم',
      notifyText: 'بدء حل الواجب الأول',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-scores">
          <div class="drawer-score-box"><div class="lbl">واجبات نشطة</div><div class="val" style="color:var(--gold-600);">2</div><div class="meter-track"><div class="meter-fill" style="width:40%"></div></div></div>
          <div class="drawer-score-box"><div class="lbl">نسبة تسليم الطالب</div><div class="val">94%</div><div class="meter-track"><div class="meter-fill teal" style="width:94%"></div></div></div>
        </div>
        <div class="drawer-checks">
          <div class="check-row"><div><strong>واجب الحروف الهجائية والتدريب الصوتي</strong><span class="sub">ركيزة اللغة العربية • أ. محمد احمد احمد حسين</span></div><span class="status-pill good">متاح للحل</span></div>
          <div class="check-row"><div><strong>Vocabulary & Phonics Practice</strong><span class="sub">ركيزة اللغة الإنجليزية • أ. عبدالصمد بابه</span></div><span class="status-pill good">متاح للحل</span></div>
        </div>`
    },
    worksheets: {
      avatar: 'أ',
      title: 'أوراق العمل والمهام الأدائية',
      sub: '8 أوراق عمل متاحة • 0 مهام أدائية حالياً',
      notifyText: 'تحميل جميع الأوراق',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-scores">
          <div class="drawer-score-box"><div class="lbl">أوراق العمل</div><div class="val">8</div><div class="meter-track"><div class="meter-fill teal" style="width:80%"></div></div></div>
          <div class="drawer-score-box"><div class="lbl">المهام الأدائية</div><div class="val">0</div><div class="meter-track"><div class="meter-fill" style="width:10%"></div></div></div>
        </div>
        <div class="drawer-checks">
          <div class="check-row"><div><strong>ورقة عمل: قراءة الكلمات الثلاثية (3 أوراق)</strong><span class="sub">ركيزة اللغة العربية</span></div><span class="status-pill excellent">مرفوعة</span></div>
          <div class="check-row"><div><strong>ورقة عمل: Letters A–F Tracing (ورقتان)</strong><span class="sub">ركيزة اللغة الإنجليزية</span></div><span class="status-pill excellent">مرفوعة</span></div>
          <div class="check-row"><div><strong>ورقة عمل: الجمع حتى 10</strong><span class="sub">ركيزة الرياضيات و Math</span></div><span class="status-pill good">متاحة</span></div>
          <div class="check-row"><div><strong>ورقة عمل: سورة الفاتحة والإخلاص</strong><span class="sub">القرآن الكريم والدراسات الإسلامية</span></div><span class="status-pill excellent">مرفوعة</span></div>
        </div>`
    },
    virtual: {
      avatar: 'ف',
      title: 'الفصول الافتراضية',
      sub: 'متابعة الحصص المباشرة والدروس المسجلة',
      notifyText: 'دخول الفصل الافتراضي',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-checks">
          <div class="check-row"><div><strong>ركيزة اللغة العربية — البث التفاعلي</strong><span class="sub">أ. محمد احمد احمد حسين • الأول الإبتدائي / 3</span></div><span class="status-pill excellent">جاهز</span></div>
          <div class="check-row"><div><strong>Math — Numbers & Counting</strong><span class="sub">أ. محمد السيد محمد محمود • مسجل</span></div><span class="status-pill good">تسجيل متاح</span></div>
        </div>`
    },
    exams: {
      avatar: 'خ',
      title: 'الاختبارات الإلكترونية والقياس',
      sub: '0 اختبار نشط حالياً — قائمة الاختبارات واختبارات القياس والتقويم',
      notifyText: 'تحديث القائمة',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-scores">
          <div class="drawer-score-box"><div class="lbl">الاختبارات النشطة اليوم</div><div class="val">0</div><div class="meter-track"><div class="meter-fill" style="width:0%"></div></div></div>
          <div class="drawer-score-box"><div class="lbl">الاختبارات المكتملة</div><div class="val">4</div><div class="meter-track"><div class="meter-fill teal" style="width:100%"></div></div></div>
        </div>
        <div class="drawer-checks">
          <div class="check-row"><div><strong>لا توجد اختبارات إلكترونية مفتوحة الآن</strong><span class="sub">سيظهر أي اختبار جديد فور جدولته من المعلم</span></div><span class="status-pill good">مكتمل</span></div>
        </div>`
    },
    plans: {
      avatar: 'ت',
      title: 'توزيع المنهج والخطط الأسبوعية',
      sub: 'الأسبوع الدراسي 14 — الصف الأول الإبتدائي / 3',
      notifyText: 'عرض خطة الأسبوع',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-checks">
          ${subjects.map((s) => `<div class="check-row"><div><strong>${s.name}</strong><span class="sub">${s.teacher}</span></div><span class="status-pill excellent">الأسبوع 14 ✓</span></div>`).join('')}
        </div>`
    },
    homeSchool: {
      avatar: 'م',
      title: 'مدرستي في بيتي والمكتبة الإلكترونية',
      sub: 'مصادر التعلم الذاتي والملفات الإثرائية للطالب',
      notifyText: 'فتح المكتبة الإلكترونية',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-checks">
          <div class="check-row"><div><strong>مدرستي في بيتي</strong><span class="sub">ملفات مراجعة مصورة وتمارين تفاعلية للصف الأول</span></div><span class="status-pill excellent">متاح</span></div>
          <div class="check-row"><div><strong>المكتبة الإلكترونية</strong><span class="sub">قصص تعليمية ومصادر صوتية معتمدة</span></div><span class="status-pill excellent">متاح</span></div>
        </div>`
    },
    grades: {
      avatar: 'د',
      title: 'الدرجات وتقرير أداء الطالب',
      sub: 'درجات الاختبارات، تقرير الأداء، وشهادة مواد موهبة',
      notifyText: 'طباعة تقرير الأداء',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-scores">
          <div class="drawer-score-box"><div class="lbl">التقدير العام</div><div class="val">95%</div><div class="meter-track"><div class="meter-fill teal" style="width:95%"></div></div></div>
          <div class="drawer-score-box"><div class="lbl">مواد موهبة</div><div class="val">متفوق</div><div class="meter-track"><div class="meter-fill" style="width:92%"></div></div></div>
        </div>
        <div class="drawer-checks">
          <div class="check-row"><div><strong>تقرير أداء الطلاب</strong><span class="sub">متابعة أسبوعية لمستوى الإنجاز في المواد</span></div><span class="status-pill excellent">ممتاز</span></div>
          <div class="check-row"><div><strong>درجات الاختبارات والتقويم</strong><span class="sub">كشف درجات الفترات والاختبارات</span></div><span class="status-pill excellent">محدث</span></div>
          <div class="check-row"><div><strong>شهادة مواد موهبة</strong><span class="sub">استعراض وطباعة شهادة موهبة المعتمدة</span></div><span class="status-pill good">جاهزة</span></div>
        </div>`
    },
    attendance: {
      avatar: 'ح',
      title: 'أرشيف الغياب والتأخر والسلوك',
      sub: 'سجل الانضباط المدرسي والمخالفات السلوكية العامة',
      notifyText: 'تصدير السجل',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-scores">
          <div class="drawer-score-box"><div class="lbl">نسبة الحضور</div><div class="val">98%</div><div class="meter-track"><div class="meter-fill teal" style="width:98%"></div></div></div>
          <div class="drawer-score-box"><div class="lbl">المخالفات السلوكية</div><div class="val">0</div><div class="meter-track"><div class="meter-fill" style="width:100%"></div></div></div>
        </div>
        <div class="drawer-checks">
          <div class="check-row"><div><strong>أرشيف الغياب والتأخر</strong><span class="sub">سجل الحضور اليومي خلال الفصل الدراسي</span></div><span class="status-pill excellent">منضبط</span></div>
          <div class="check-row"><div><strong>المخالفات السلوكية العامة</strong><span class="sub">لا توجد أي ملاحظات سلوكية مسجلة</span></div><span class="status-pill excellent">سجل نظيف</span></div>
        </div>`
    },
    surveys: {
      avatar: 'ن',
      title: 'التأهيل المهني واستمارات التقييم',
      sub: 'الخدمات المتاحة واستمارات التقييم المخصصة للطالب',
      notifyText: 'فتح الاستمارات',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-checks">
          <div class="check-row"><div><strong>التسجيل في التأهيل المهني</strong><span class="sub">إدارة بيانات التسجيل والاختبار المهني</span></div><span class="status-pill good">متاح</span></div>
          <div class="check-row"><div><strong>استمارات التقييم</strong><span class="sub">استمارات التقييم المخصصة للطالب وولي الأمر</span></div><span class="status-pill good">متاح</span></div>
        </div>`
    },
    schedule: {
      avatar: 'ج',
      title: 'جدول الحصص — الخميس',
      sub: 'الأول الإبتدائي / 3 — مدارس دار الذكر',
      notifyText: 'عرض الجدول الأسبوعي',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-checks">
          ${todayPeriods.map((p) => `<div class="check-row"><div><strong>الحصة ${p.period}: ${p.subject}</strong><span class="sub">${p.teacher} • ${p.mode} (${p.time})</span></div><span class="status-pill ${p.status === 'جارية الآن' ? 'good' : 'excellent'}">${p.status}</span></div>`).join('')}
        </div>`
    },
    messages: {
      avatar: 'ر',
      title: 'صندوق الرسائل والإشعارات',
      sub: 'بريدي ورسائلي • التواصل المباشر مع المعلمين',
      notifyText: 'رسالة جديدة للمعلم',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-checks">
          <div class="check-row"><div><strong>صندوق الرسائل</strong><span class="sub">مراسلة معلمي الصف الأول الإبتدائي / 3</span></div><span class="status-pill excellent">نشط</span></div>
          <div class="check-row"><div><strong>جميع الإشعارات</strong><span class="sub">لا توجد إشعارات غير مقروءة حالياً</span></div><span class="status-pill good">0 غير مقروء</span></div>
        </div>`
    },
    profile: {
      avatar: 'إ',
      title: 'إبراهيم سراج حسن داملاخان',
      sub: 'طالب — الصف الأول الإبتدائي / 3',
      notifyText: 'تبديل لحساب مشرف',
      evalText: 'إغلاق',
      body: `
        <div class="drawer-checks">
          <div class="check-row"><div><strong>الاسم الكامل</strong><span class="sub">إبراهيم سراج حسن داملاخان</span></div><span class="status-pill excellent">نشط</span></div>
          <div class="check-row"><div><strong>المرحلة والصف</strong><span class="sub">الأول الإبتدائي / الفصل 3</span></div><span class="status-pill good">صباحي</span></div>
        </div>`
    }
  };

  function openStudentTool(key) {
    const item = toolDetails[key];
    if (!item) return;
    openDrawerShell({
      avatarText: item.avatar,
      title: item.title,
      subtitle: item.sub,
      bodyHtml: item.body,
      notifyText: item.notifyText,
      evalText: item.evalText,
      onNotify: () => {
        if (key === 'profile') {
          window.location.href = 'index.html';
          return;
        }
        showToast(`تم فتح: ${item.title}`);
      },
      onEval: closeDrawer
    });
  }

  function renderTodaySchedule() {
    const list = document.getElementById('todayScheduleList');
    if (!list) return;
    list.innerHTML = todayPeriods.slice(0, 4).map((p) => {
      const urgentCls = p.status === 'جارية الآن' ? 'task-card urgent' : 'task-card';
      return `
        <button class="${urgentCls}" type="button" data-period="${p.period}">
          <div>
            <div class="task-title">الحصة ${p.period} — ${p.subject}</div>
            <div class="task-sub">${p.teacher} • ${p.mode} (${p.time})</div>
          </div>
          <span class="task-pill">${p.status}</span>
        </button>`;
    }).join('');

    list.querySelectorAll('[data-period]').forEach((btn) => {
      btn.addEventListener('click', () => openStudentTool('schedule'));
    });
  }

  function renderSubjectsTable() {
    const tbody = document.getElementById('studentSubjectsBody');
    const empty = document.getElementById('emptySubjectState');
    const searchInput = document.getElementById('subjectSearch');
    const filterSelect = document.getElementById('subjectFilter');
    if (!tbody) return;

    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const statusFilter = filterSelect ? filterSelect.value : 'all';

    const filtered = subjects.filter((s) => {
      const matchText = !q || s.name.toLowerCase().includes(q) || s.teacher.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'all' || s.status === statusFilter;
      return matchText && matchStatus;
    });

    if (!filtered.length) {
      tbody.innerHTML = '';
      if (empty) empty.style.display = 'block';
      return;
    }
    if (empty) empty.style.display = 'none';

    tbody.innerHTML = filtered.map((s) => {
      const pillCls = s.status === 'done' ? 'excellent' : 'good';
      const pillText = s.status === 'done' ? 'مكتملة' : `${s.sheets} أوراق • ${s.hw} واجب`;
      return `
        <tr>
          <td><strong>${s.name}</strong></td>
          <td>${s.teacher}</td>
          <td>${s.sheets}</td>
          <td><span class="status-pill ${pillCls}">${pillText}</span></td>
          <td><button class="table-action" type="button" data-sub-preview="${s.name}">معاينة</button></td>
        </tr>`;
    }).join('');

    tbody.querySelectorAll('[data-sub-preview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subName = btn.getAttribute('data-sub-preview');
        const sub = subjects.find((x) => x.name === subName);
        if (!sub) return;
        openDrawerShell({
          avatarText: sub.name.charAt(0),
          title: sub.name,
          subtitle: `المعلم: ${sub.teacher}`,
          bodyHtml: `
            <div class="drawer-scores">
              <div class="drawer-score-box"><div class="lbl">نسبة الإنجاز</div><div class="val">${sub.progress}%</div><div class="meter-track"><div class="meter-fill teal" style="width:${sub.progress}%"></div></div></div>
              <div class="drawer-score-box"><div class="lbl">أوراق العمل</div><div class="val">${sub.sheets}</div><div class="meter-track"><div class="meter-fill" style="width:${Math.min(sub.sheets * 25, 100)}%"></div></div></div>
            </div>
            <div class="drawer-checks">
              <div class="check-row"><div><strong>الواجبات النشطة</strong><span class="sub">الواجبات الإلكترونية الحالية للمادة</span></div><span class="status-pill good">${sub.hw}</span></div>
              <div class="check-row"><div><strong>توزيع المنهج</strong><span class="sub">محدّث حتى الأسبوع 14</span></div><span class="status-pill excellent">مطابق</span></div>
            </div>`,
          notifyText: 'فتح أوراق العمل',
          evalText: 'إغلاق',
          onNotify: () => showToast(`جاري فتح محتوى مادة: ${sub.name}`),
          onEval: closeDrawer
        });
      });
    });
  }

  function initBentoExpander() {
    const toggleBtn = document.getElementById('bentoToggleBtn');
    const extraWrap = document.getElementById('bentoExtraWrap');
    const toggleText = document.getElementById('bentoToggleText');
    const toggleCount = document.getElementById('bentoToggleCount');
    if (!toggleBtn || !extraWrap) return;

    let expanded = false;
    toggleBtn.addEventListener('click', () => {
      expanded = !expanded;
      toggleBtn.classList.toggle('expanded', expanded);
      toggleBtn.setAttribute('aria-expanded', String(expanded));
      extraWrap.classList.toggle('expanded', expanded);
      extraWrap.setAttribute('aria-hidden', String(!expanded));
      if (toggleText) toggleText.textContent = expanded ? 'إخفاء الخدمات الإضافية' : 'عرض جميع خدمات الطالب';
      if (toggleCount) toggleCount.textContent = expanded ? 'عرض أقل' : '+6 خدمات';
      if (expanded && window.gsap && !reducedMotion) {
        gsap.fromTo('#bentoExtraGrid .bento-card',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.045, duration: 0.34, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    });
  }

  function initChart() {
    const el = document.getElementById('studentApexChart');
    if (!el) return;

    let chart = null;
    let mode = 'both';

    function render() {
      if (!window.ApexCharts) return;
      const labels = subjects.map((s) => s.name.replace('ركيزة ', ''));
      const series = [];
      if (mode === 'both' || mode === 'progress') {
        series.push({ name: 'الإنجاز (%)', data: subjects.map((s) => s.progress) });
      }
      if (mode === 'both' || mode === 'sheets') {
        series.push({ name: 'أوراق العمل', data: subjects.map((s) => s.sheets * 20) });
      }

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const opts = {
        chart: { type: 'bar', height: 260, toolbar: { show: false }, fontFamily: 'IBM Plex Sans Arabic, sans-serif' },
        series,
        colors: ['#0284C7', '#0D9488'],
        plotOptions: { bar: { borderRadius: 6, columnWidth: '48%' } },
        dataLabels: { enabled: false },
        xaxis: { categories: labels, labels: { style: { fontSize: '11px', colors: isDark ? '#CBD5E1' : '#334155' } } },
        yaxis: { max: 100, labels: { style: { colors: isDark ? '#94A3B8' : '#475569' } } },
        tooltip: { theme: isDark ? 'dark' : 'light' },
        legend: { position: 'top', horizontalAlign: 'right', labels: { colors: isDark ? '#CBD5E1' : '#334155' } },
        grid: { borderColor: isDark ? '#1F344C' : '#E2E8F0', strokeDashArray: 4 }
      };

      if (chart) {
        chart.updateOptions(opts);
      } else {
        chart = new window.ApexCharts(el, opts);
        chart.render();
      }
    }

    window.addEventListener('shareedu:themechange', () => { if (chart) render(); });

    loadScript('vendor/apexcharts.min.js', 'https://cdn.jsdelivr.net/npm/apexcharts@3.49.1/dist/apexcharts.min.js')
      .then(render)
      .catch(() => {});

    document.querySelectorAll('[data-chart-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-chart-mode]').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        mode = btn.getAttribute('data-chart-mode') || 'both';
        render();
      });
    });
  }

  function initStudentPortal() {
    renderTodaySchedule();
    renderSubjectsTable();
    initBentoExpander();
    initChart();
    bindSpotlight('.bento-card');

    document.querySelectorAll('[data-direct-join]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const clsName = btn.getAttribute('data-direct-join') || 'الحصة الحالية';
        showToast(`جاري الدخول مباشرة إلى الفصل الافتراضي: ${clsName}...`);
      });
    });

    document.querySelectorAll('[data-student-tool]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.inline-switch') || e.target.closest('[data-direct-join]')) return;
        const key = el.getAttribute('data-student-tool');
        if (key === 'homework') { window.location.href = 'student-homework.html'; return; }
        if (key === 'worksheets') { window.location.href = 'student-worksheets.html'; return; }
        if (key === 'exams') { window.location.href = 'student-exams.html'; return; }
        openStudentTool(key);
      });
    });

    const virtualSwitch = document.getElementById('virtualSwitch');
    const virtualMeta = document.getElementById('virtualMeta');
    if (virtualSwitch && virtualMeta) {
      virtualSwitch.querySelectorAll('[data-virtual]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          virtualSwitch.querySelectorAll('.inline-switch-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          const mode = btn.getAttribute('data-virtual');
          virtualMeta.textContent = mode === 'recorded'
            ? 'استعراض تسجيلات الدروس والمراجعات السابقة'
            : 'دخول الحصص المباشرة ومتابعة الدروس التفاعلية';
        });
      });
    }

    document.querySelectorAll('[data-student-announcement]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-student-announcement');
        const date = id === '1' ? '6/12/2026' : '3/12/2026';
        openDrawerShell({
          avatarText: 'إ',
          title: `شتوية دار الذكر بتاريخ ${date}`,
          subtitle: 'الإعلانات الهامة — بوابة الطالب',
          bodyHtml: `<div class="drawer-checks"><div class="check-row"><div><strong>تفاصيل الفعالية المدرسية</strong><span class="sub">ندعو أبناءنا الطلاب وأولياء الأمور للمشاركة في فعاليات شتوية دار الذكر المقامة بتاريخ ${date}.</span></div><span class="status-pill excellent">إعلان نشط</span></div></div>`,
          notifyText: 'عرض جميع الإعلانات',
          evalText: 'إغلاق',
          onNotify: () => showToast('تم فتح أرشيف الإعلانات الهامة'),
          onEval: closeDrawer
        });
      });
    });

    const refreshHandler = () => showToast('تم تحديث المواد الدراسية والجدول بنجاح');
    const refreshBtn = document.getElementById('refreshCoursesBtn');
    const dropRefreshBtn = document.getElementById('dropdownRefreshBtn');
    if (refreshBtn) refreshBtn.addEventListener('click', refreshHandler);
    if (dropRefreshBtn) dropRefreshBtn.addEventListener('click', refreshHandler);

    const subjectSearch = document.getElementById('subjectSearch');
    const subjectFilter = document.getElementById('subjectFilter');
    const globalSearch = document.getElementById('globalSearch');
    if (subjectSearch) subjectSearch.addEventListener('input', renderSubjectsTable);
    if (subjectFilter) subjectFilter.addEventListener('change', renderSubjectsTable);
    if (globalSearch && subjectSearch) {
      globalSearch.addEventListener('input', () => {
        subjectSearch.value = globalSearch.value;
        renderSubjectsTable();
      });
    }

    if (!reducedMotion) {
      ensureGsap().then(() => {
        if (!window.gsap) return;
        gsap.from('.gs-reveal', { y: 14, opacity: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' });
        gsap.from('.gs-card', { y: 12, opacity: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStudentPortal);
  } else {
    initStudentPortal();
  }
})();
