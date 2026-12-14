(function () {
  'use strict';

  const core = window.ShareEduCore;
  if (!core) return;

  const tbody = document.getElementById('teacherTableBody');
  const chartBox = document.getElementById('perfChart');
  const heroOrKpi = document.querySelector('.hero-strip');
  if (!tbody && !chartBox && !heroOrKpi) return;

  const teachers = [
    { name: 'هشام محمد علي الشمراني', subject: 'الرياضيات', prep: 95, sessions: 94, tests: 96, hw: 94, week: 95, month: 92 },
    { name: 'محمد جمال عبدالحليم', subject: 'اللغة الإنجليزية', prep: 92, sessions: 91, tests: 90, hw: 93, week: 92, month: 90 },
    { name: 'عماد الدين صالح عبدالحميد', subject: 'الرياضيات', prep: 90, sessions: 92, tests: 88, hw: 89, week: 90, month: 88 },
    { name: 'فؤاد عبدالرحمن فالح البوشي', subject: 'الأحياء', prep: 86, sessions: 88, tests: 85, hw: 87, week: 87, month: 85 },
    { name: 'أحمد ماهر عبدالعال', subject: 'العلوم', prep: 82, sessions: 84, tests: 80, hw: 83, week: 82, month: 81 },
    { name: 'موسى محمد علي الشهري', subject: 'التربية الإسلامية', prep: 80, sessions: 82, tests: 81, hw: 79, week: 81, month: 80 },
    { name: 'عاطف علي محمد العمري', subject: 'الفيزياء', prep: 75, sessions: 78, tests: 74, hw: 76, week: 76, month: 75 },
    { name: 'عاصم عبدالله عبدالمحسن محمد', subject: 'لغتي الخالدة', prep: 68, sessions: 72, tests: 70, hw: 69, week: 70, month: 72 }
  ];

  let currentRange = 'week';
  let currentSearch = '';
  let currentFilter = 'all';
  let currentSort = 'desc';
  let perfChart = null;
  let activeDrawerTeacher = null;

  function getStatus(score) {
    if (score >= 90) return { key: 'excellent', label: 'ممتاز', cls: 'ok' };
    if (score >= 75) return { key: 'good', label: 'جيد جداً', cls: 'mid' };
    return { key: 'needs', label: 'بحاجة لمتابعة', cls: 'warn' };
  }

  function getFilteredSortedTeachers() {
    const q = currentSearch.trim();
    const list = teachers.filter((t) => {
      const score = t[currentRange];
      const st = getStatus(score).key;
      const matchSearch = !q || t.name.includes(q) || t.subject.includes(q);
      const matchFilter = currentFilter === 'all' || st === currentFilter;
      return matchSearch && matchFilter;
    });
    list.sort((a, b) => {
      if (currentSort === 'desc') return b[currentRange] - a[currentRange];
      if (currentSort === 'asc') return a[currentRange] - b[currentRange];
      return a.name.localeCompare(b.name, 'ar');
    });
    return list;
  }

  function openDrawer(teacherName) {
    const t = teachers.find((x) => x.name === teacherName);
    if (!t) return;
    activeDrawerTeacher = t;
    const score = t[currentRange];
    const st = getStatus(score);

    core.openDrawerShell({
      title: t.name,
      subtitle: `${t.subject} — التقدير العام: ${st.label} (${score}%)`,
      avatarText: t.name.trim()[0],
      hideFooter: false,
      bodyHtml: `
        <div class="drawer-scores">
          <div class="drawer-score-box"><div class="lbl">تحضير الدروس</div><div class="val">${t.prep}%</div><div class="meter-track"><div class="meter-fill" style="width:${t.prep}%;"></div></div></div>
          <div class="drawer-score-box"><div class="lbl">الحصص الافتراضية</div><div class="val">${t.sessions}%</div><div class="meter-track"><div class="meter-fill" style="width:${t.sessions}%;"></div></div></div>
          <div class="drawer-score-box"><div class="lbl">الاختبارات الإلكترونية</div><div class="val">${t.tests}%</div><div class="meter-track"><div class="meter-fill" style="width:${t.tests}%;"></div></div></div>
          <div class="drawer-score-box"><div class="lbl">الواجبات والمهام</div><div class="val">${t.hw}%</div><div class="meter-track"><div class="meter-fill" style="width:${t.hw}%;"></div></div></div>
        </div>
        <div class="drawer-checks">
          <div class="check-row"><div><strong>اعتماد التحضير الأسبوعي</strong><span class="sub">آخر تحديث قبل ساعتين</span></div><span class="status-pill ok">مكتمل</span></div>
          <div class="check-row"><div><strong>سجل متابعة الطلاب والخطط</strong><span class="sub">${score < 75 ? 'يتطلب خطة دعم إشرافية' : 'جميع الصفوف محدثة'}</span></div><span class="status-pill ${st.cls}">${st.label}</span></div>
        </div>
      `
    });
  }

  function renderTable() {
    if (!tbody) return;
    const emptyState = document.getElementById('emptyState');
    const list = getFilteredSortedTeachers();
    if (!list.length) {
      tbody.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }
    if (emptyState) emptyState.style.display = 'none';

    tbody.innerHTML = list.map((t) => {
      const score = t[currentRange];
      const st = getStatus(score);
      const fillBg = st.cls === 'warn' ? 'background: linear-gradient(90deg, #F59E0B, #D97706);' : '';
      return `
        <tr>
          <td><div class="teacher-cell"><span class="teacher-initial">${t.name.trim()[0]}</span><div><strong>${t.name}</strong><small>${t.subject}</small></div></div></td>
          <td><div class="meter-wrap"><span class="meter-val">${t.prep}%</span><div class="meter-track"><div class="meter-fill" style="width:${t.prep}%;"></div></div></div></td>
          <td><div class="meter-wrap"><span class="meter-val">${score}%</span><div class="meter-track"><div class="meter-fill" style="width:${score}%;${fillBg}"></div></div></div></td>
          <td><span class="status-pill ${st.cls}">${st.label}</span></td>
          <td><button class="row-action-btn" type="button" data-teacher="${t.name}">معاينة</button></td>
        </tr>`;
    }).join('');

    tbody.querySelectorAll('[data-teacher]').forEach((btn) => {
      btn.addEventListener('click', () => openDrawer(btn.dataset.teacher));
    });
  }

  function renderApexChart() {
    if (!chartBox || typeof window.ApexCharts === 'undefined') return;
    const list = getFilteredSortedTeachers();
    const chartSubtitle = document.getElementById('chartSubtitle');
    if (chartSubtitle) chartSubtitle.textContent = currentRange === 'week' ? 'متوسط الأسبوع الحالي' : 'متوسط الشهر الحالي';
    const categories = list.map((t) => {
      const parts = t.name.split(' ');
      return parts.length >= 2 ? `${parts[0]} ${parts[1]}` : t.name;
    });
    const values = list.map((t) => t[currentRange]);
    const colors = values.map((v) => v >= 90 ? '#059669' : v >= 75 ? '#0284C7' : '#D97706');

    if (perfChart) {
      perfChart.updateOptions({ xaxis: { categories }, colors, series: [{ name: 'نسبة الإنجاز', data: values }] }, true, !core.reducedMotion);
      return;
    }

    perfChart = new ApexCharts(chartBox, {
      chart: { type: 'bar', height: 295, fontFamily: 'IBM Plex Sans Arabic, Segoe UI, Tahoma, Arial, sans-serif', toolbar: { show: false }, animations: { enabled: !core.reducedMotion, speed: 520 } },
      series: [{ name: 'نسبة الإنجاز', data: values }],
      colors,
      plotOptions: { bar: { horizontal: true, distributed: true, borderRadius: 6, barHeight: '58%' } },
      dataLabels: { enabled: true, formatter: (val) => `${val}%`, style: { fontSize: '12px', fontWeight: 700, colors: ['#FFFFFF'] } },
      xaxis: { categories, max: 100, labels: { formatter: (v) => `${v}%`, style: { colors: '#64748B', fontSize: '11.5px' } } },
      yaxis: { labels: { style: { colors: '#0B253A', fontSize: '12.5px', fontWeight: 600 } } },
      grid: { borderColor: '#E2E8F0', strokeDashArray: 4, xaxis: { lines: { show: true } }, yaxis: { lines: { show: false } } },
      legend: { show: false },
      tooltip: { theme: 'light', y: { formatter: (val) => `${val}% إنجاز` } }
    });
    perfChart.render();
  }

  const drawerApproveBtn = document.getElementById('drawerApproveBtn');
  if (drawerApproveBtn) {
    drawerApproveBtn.addEventListener('click', () => {
      if (activeDrawerTeacher) core.showToast(`تم اعتماد وتوثيق متابعة المعلم: ${activeDrawerTeacher.name}`);
      core.closeDrawer();
    });
  }

  const drawerNoteBtn = document.getElementById('drawerNoteBtn');
  if (drawerNoteBtn) {
    drawerNoteBtn.addEventListener('click', () => {
      if (activeDrawerTeacher) core.showToast(`تم إرسال ملاحظة وتوجيه إشرافي إلى: ${activeDrawerTeacher.name}`);
      core.closeDrawer();
    });
  }

  const tableSearch = document.getElementById('tableSearch');
  const globalSearch = document.getElementById('globalSearch');
  if (tableSearch) {
    tableSearch.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      if (globalSearch) globalSearch.value = currentSearch;
      renderTable();
      renderApexChart();
    });
  }
  if (globalSearch && tbody) {
    globalSearch.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      if (tableSearch) tableSearch.value = currentSearch;
      renderTable();
      renderApexChart();
    });
  }

  const statusFilter = document.getElementById('statusFilter');
  if (statusFilter) {
    statusFilter.addEventListener('change', (e) => {
      currentFilter = e.target.value;
      renderTable();
      renderApexChart();
    });
  }

  const sortOrder = document.getElementById('sortOrder');
  if (sortOrder) {
    sortOrder.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderTable();
      renderApexChart();
    });
  }

  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentRange = btn.dataset.range;
      renderTable();
      renderApexChart();
    });
  });

  renderTable();

  async function bootPerf() {
    await core.ensureGsap();
    if (window.gsap && !core.reducedMotion) {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.sidebar', { x: 26, opacity: 0, duration: 0.45, clearProps: 'transform,opacity' })
        .from('.topbar', { y: -14, opacity: 0, duration: 0.4, clearProps: 'transform,opacity' }, '-=0.28')
        .from('.gs-reveal', { y: 20, opacity: 0, duration: 0.48, stagger: 0.08, clearProps: 'transform,opacity' }, '-=0.22');

      const kpiRateEl = document.getElementById('kpiRate');
      const kpiVisitsEl = document.getElementById('kpiVisits');
      if (kpiRateEl) {
        const kpiRate = { val: 72 };
        gsap.to(kpiRate, { val: 92, duration: 1.0, ease: 'power2.out', onUpdate: () => { kpiRateEl.textContent = `${Math.round(kpiRate.val)}%`; } });
      }
      if (kpiVisitsEl) {
        const kpiVisits = { val: 0 };
        gsap.to(kpiVisits, { val: 14, duration: 0.9, ease: 'power2.out', onUpdate: () => { kpiVisitsEl.textContent = `${Math.round(kpiVisits.val)}`; } });
      }
    }

    try {
      await core.loadScript('vendor/apexcharts.min.js', 'https://cdn.jsdelivr.net/npm/apexcharts@3.49.1/dist/apexcharts.min.js');
      renderApexChart();
    } catch (_) {}
  }

  bootPerf();
  window.ShareEduPerf = { openDrawer, renderTable, renderApexChart };
})();
