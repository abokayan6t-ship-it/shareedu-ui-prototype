(function () {
  'use strict';

  const core = window.ShareEduCore;
  if (!core) return;

  const tbody = document.getElementById('perfTableBody');
  const apexContainer = document.getElementById('apexPerfChart');
  const kpiVals = document.querySelectorAll('.kpi-val[data-count]');
  if (!tbody && !apexContainer && !kpiVals.length) return;

  const { reducedMotion, showToast } = core;
    const teachers = [
      { id: 1, name: 'مشعل يحيى محمد مفرج', short: 'مشعل مفرج', subject: 'الرياضيات', grade: 92, evalScore: 88, preps: '12 / 12 درس', plan: 'مكتملة', hw: '6 واجبات', portfolio: 'محدّث', officialQuota: 18, actualQuota: 18 },
      { id: 2, name: 'سعيد محمد سعيد القحطاني', short: 'سعيد القحطاني', subject: 'اللغة العربية', grade: 96, evalScore: 94, preps: '14 / 14 درس', plan: 'مكتملة', hw: '8 واجبات', portfolio: 'مكتمل', officialQuota: 20, actualQuota: 20 },
      { id: 3, name: 'باسل مصلح عطاالله الحربي', short: 'باسل الحربي', subject: 'العلوم', grade: 84, evalScore: 79, preps: '9 / 11 درس', plan: 'مكتملة', hw: '4 واجبات', portfolio: 'قيد التحديث', officialQuota: 18, actualQuota: 16 },
      { id: 4, name: 'عبدالعزيز عباس موسى العلوي', short: 'عبدالعزيز العلوي', subject: 'اللغة الإنجليزية', grade: 78, evalScore: 74, preps: '7 / 10 دروس', plan: 'ناقصة', hw: '3 واجبات', portfolio: 'غير مكتمل', officialQuota: 20, actualQuota: 20 },
      { id: 5, name: 'عبدالعزيز عادل صديق صديق', short: 'عبدالعزيز صديق', subject: 'الحاسب الآلي', grade: 94, evalScore: 91, preps: '10 / 10 دروس', plan: 'مكتملة', hw: '5 واجبات', portfolio: 'مكتمل', officialQuota: 16, actualQuota: 16 },
      { id: 6, name: 'عواد ماجد أحمد الحداد', short: 'عواد الحداد', subject: 'الاجتماعيات', grade: 87, evalScore: 83, preps: '8 / 9 دروس', plan: 'مكتملة', hw: '4 واجبات', portfolio: 'محدّث', officialQuota: 18, actualQuota: 18 },
      { id: 7, name: 'عاصم عبدالله عبدالمحسن محمد', short: 'عاصم محمد', subject: 'الفيزياء', grade: 72, evalScore: 68, preps: '4 / 10 دروس', plan: 'متأخرة', hw: '2 واجب', portfolio: 'فارغ', officialQuota: 18, actualQuota: 14 },
      { id: 8, name: 'عبدالعزيز نافع حبيب السلمي', short: 'عبدالعزيز السلمي', subject: 'الكيمياء', grade: 89, evalScore: 85, preps: '11 / 12 درس', plan: 'مكتملة', hw: '5 واجبات', portfolio: 'محدّث', officialQuota: 18, actualQuota: 18 }
    ];


  let selectedTeacherId = null;
  let chartMode = 'both';
  let apexChart = null;

  const emptyState = document.getElementById('emptyState');
  const tableSearch = document.getElementById('tableSearch');
  const globalSearch = document.getElementById('globalSearch');
  const statusFilter = document.getElementById('statusFilter');
  const sortOrder = document.getElementById('sortOrder');

  function getStatus(avg) {
    if (avg >= 90) return { key: 'excellent', label: 'ممتاز' };
    if (avg >= 75) return { key: 'good', label: 'جيد جداً' };
    return { key: 'needs', label: 'متابعة' };
  }

  function getFilteredSortedTeachers() {
    const q = ((tableSearch && tableSearch.value) || (globalSearch && globalSearch.value) || '').trim();
    const statusVal = statusFilter ? statusFilter.value : 'all';
    const sortVal = sortOrder ? sortOrder.value : 'desc';
    const list = teachers.filter(t => {
      const avg = (t.grade + t.evalScore) / 2, st = getStatus(avg).key;
      return (!q || t.name.includes(q)) && (statusVal === 'all' || st === statusVal);
    });
    list.sort((a, b) => {
      const avgA = (a.grade + a.evalScore) / 2, avgB = (b.grade + b.evalScore) / 2;
      if (sortVal === 'desc') return avgB - avgA;
      if (sortVal === 'asc') return avgA - avgB;
      return a.name.localeCompare(b.name, 'ar');
    });
    return list;
  }

  function openDrawer(teacherId) {
    const t = teachers.find(x => x.id === teacherId);
    if (!t) return;
    selectedTeacherId = t.id;
    renderTable(false);
    const st = getStatus((t.grade + t.evalScore) / 2);
    core.openDrawerShell({
      avatarText: t.name.charAt(0),
      title: t.name,
      subtitle: `التخصص: ${t.subject} • التقدير: ${st.label}`,
      notifyText: 'إرسال تنبيه للمعلم',
      evalText: 'فتح استمارة التقييم',
      onNotify: () => showToast(`تم تجهيز إشعار سريع للمعلم: ${t.name}`),
      onEval: () => showToast(`فتح استمارة تقييم الزيارة الصفية: ${t.name}`),
      bodyHtml: `
        <div class="drawer-scores">
          <div class="drawer-score-box"><div class="lbl">الدرجات</div><div class="val">${t.grade}%</div><div class="meter-track"><div class="meter-fill" style="width:${t.grade}%"></div></div></div>
          <div class="drawer-score-box"><div class="lbl">التقييمات</div><div class="val">${t.evalScore}%</div><div class="meter-track"><div class="meter-fill teal" style="width:${t.evalScore}%"></div></div></div>
        </div>
        <div class="drawer-checks">
          <div class="check-row"><div><strong>تحضير الدروس</strong><span class="sub">الحصص المرفوعة هذا الفصل</span></div><span class="status-pill good">${t.preps}</span></div>
          <div class="check-row"><div><strong>الخطة الأسبوعية</strong><span class="sub">حالة التسليم الأسبوعي</span></div><span class="status-pill ${t.plan === 'مكتملة' ? 'excellent' : 'needs'}">${t.plan}</span></div>
          <div class="check-row"><div><strong>الواجبات الإلكترونية</strong><span class="sub">المسندة للطلاب</span></div><span class="status-pill good">${t.hw}</span></div>
          <div class="check-row"><div><strong>ملف الإنجاز للمعلم</strong><span class="sub">الشهادات والتوثيق</span></div><span class="status-pill ${t.portfolio === 'فارغ' || t.portfolio === 'غير مكتمل' ? 'needs' : 'excellent'}">${t.portfolio}</span></div>
        </div>`
    });
  }

    function renderTable(animate = true) {
      if (!tbody) return;
      const state = (animate && window.Flip && !reducedMotion) ? Flip.getState('#perfTableBody tr') : null;
      const list = getFilteredSortedTeachers();
      tbody.innerHTML = '';
      if (!list.length) { emptyState.style.display = 'block'; return; }
      emptyState.style.display = 'none';
      list.forEach(t => {
        const avg = (t.grade + t.evalScore) / 2, st = getStatus(avg), tr = document.createElement('tr');
        tr.dataset.flipId = 'teacher-' + t.id;
        if (selectedTeacherId === t.id) tr.classList.add('selected');
        tr.innerHTML = `
          <td><div class="teacher-cell"><span class="teacher-initial">${t.name.charAt(0)}</span><span>${t.name}</span></div></td>
          <td><div class="meter-wrap"><div class="meter-track"><div class="meter-fill" style="width:${t.grade}%"></div></div><span class="meter-val">${t.grade}%</span></div></td>
          <td><div class="meter-wrap"><div class="meter-track"><div class="meter-fill teal" style="width:${t.evalScore}%"></div></div><span class="meter-val">${t.evalScore}%</span></div></td>
          <td><span class="status-pill ${st.key}">${st.label}</span></td>
          <td><button class="row-action-btn" type="button"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>معاينة</span></button></td>`;
        tr.addEventListener('click', e => {
          if (e.target.closest('.row-action-btn')) { e.stopPropagation(); openDrawer(t.id); return; }
          selectedTeacherId = selectedTeacherId === t.id ? null : t.id;
          renderTable(false);
        });
        tbody.appendChild(tr);
      });
      if (state) {
        Flip.from(state, { duration: 0.35, ease: 'power2.out', absolute: false, stagger: 0.02 });
      }
    }


    function renderApexChart() {
      if (!apexContainer || !window.ApexCharts) return;
      if (!window.ApexCharts) return;
      const list = getFilteredSortedTeachers();
      const data = list.length ? list : teachers;
      const categories = data.map(t => t.short);
      let series = [], colors = [];
      if (chartMode === 'both') {
        series = [
          { name: 'الدرجات', data: data.map(t => t.grade) },
          { name: 'التقييمات', data: data.map(t => t.evalScore) }
        ];
        colors = ['#0284C7', '#0D9488'];
      } else if (chartMode === 'grades') {
        series = [{ name: 'الدرجات', data: data.map(t => t.grade) }];
        colors = ['#0284C7'];
      } else {
        series = [{ name: 'التقييمات', data: data.map(t => t.evalScore) }];
        colors = ['#0D9488'];
      }

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const options = {
        chart: {
          type: 'bar', height: 380, fontFamily: 'IBM Plex Sans Arabic, sans-serif',
          toolbar: { show: false },
          animations: { enabled: !reducedMotion, easing: 'easeinout', speed: 480, animateGradually: { enabled: true, delay: 40 } },
          events: {
            dataPointSelection: (event, chartContext, config) => {
              const t = data[config.dataPointIndex];
              if (t) openDrawer(t.id);
            }
          }
        },
        series, colors,
        plotOptions: {
          bar: {
            horizontal: true,
            borderRadius: 5,
            barHeight: chartMode === 'both' ? '72%' : '54%',
            borderRadiusApplication: 'end'
          }
        },
        fill: { type: 'gradient', gradient: { shade: 'light', type: 'horizontal', shadeIntensity: 0.16, opacityFrom: 0.96, opacityTo: 0.85, stops: [0, 100] } },
        dataLabels: { enabled: false },
        stroke: { show: true, width: 2, colors: ['transparent'] },
        xaxis: {
          min: 0, max: 100, tickAmount: 4, categories,
          labels: { style: { colors: isDark ? '#94A3B8' : '#475569', fontSize: '12px' }, formatter: v => v + '%' },
          axisBorder: { show: false }, axisTicks: { show: false }
        },
        yaxis: {
          labels: { style: { colors: isDark ? '#E2E8F0' : '#0F172A', fontSize: '12.5px', fontWeight: 600 }, maxWidth: 120 }
        },
        grid: { borderColor: isDark ? '#1F344C' : '#E2E8F0', strokeDashArray: 4, xaxis: { lines: { show: true } }, yaxis: { lines: { show: false } } },
        tooltip: { theme: isDark ? 'dark' : 'light', y: { formatter: val => val + '%' } },
        legend: { position: 'bottom', fontSize: '13px', fontWeight: 600, labels: { colors: isDark ? '#CBD5E1' : '#334155' }, markers: { radius: 4 } }
      };

      if (apexChart) {
        apexChart.updateOptions({
          colors,
          xaxis: { min: 0, max: 100, tickAmount: 4, categories, labels: options.xaxis.labels },
          yaxis: options.yaxis,
          grid: options.grid,
          tooltip: options.tooltip,
          legend: options.legend,
          plotOptions: options.plotOptions
        });
        apexChart.updateSeries(series);
      } else {
        apexChart = new ApexCharts(document.querySelector('#apexPerfChart'), options);
        apexChart.render();
      }
    }

  window.addEventListener('shareedu:themechange', () => {
    if (apexChart) renderApexChart();
  });



  if (tableSearch) tableSearch.addEventListener('input', () => { if (globalSearch) globalSearch.value = tableSearch.value; renderTable(true); renderApexChart(); });
  if (globalSearch && tbody) globalSearch.addEventListener('input', () => { if (tableSearch) tableSearch.value = globalSearch.value; renderTable(true); renderApexChart(); });
  if (statusFilter) statusFilter.addEventListener('change', () => { renderTable(true); renderApexChart(); });
  if (sortOrder) sortOrder.addEventListener('change', () => { renderTable(true); renderApexChart(); });

  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      chartMode = btn.dataset.mode;
      renderApexChart();
    });
  });

  renderTable(false);

  (async function boot() {
    await core.ensureGsap();
    if (apexContainer) {
      await core.loadScript('vendor/apexcharts.min.js', 'https://cdn.jsdelivr.net/npm/apexcharts@3.49.2/dist/apexcharts.min.js');
      renderApexChart();
    }

    if (!reducedMotion && window.gsap) {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (document.querySelector('.hero-strip')) {
        tl.fromTo('.hero-strip', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, clearProps: 'transform,opacity' });
      }
      if (document.querySelector('.gs-card')) {
        tl.fromTo('.gs-card', { y: 18, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, stagger: 0.06, duration: 0.42, clearProps: 'transform,opacity' }, '-=0.22');
      }
      if (document.querySelector('.ops-row, .data-card')) {
        tl.fromTo('.ops-row, .data-card', { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.42, clearProps: 'transform,opacity' }, '-=0.24');
      }

      kpiVals.forEach(el => {
        const target = Number(el.dataset.count), suffix = el.dataset.suffix || '';
        const obj = { val: 0 };
        gsap.to(obj, { val: target, duration: 0.85, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(obj.val) + suffix; } });
      });
    } else {
      kpiVals.forEach(el => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
    }
  })();

  window.ShareEduPerf = { openDrawer, renderTable, renderApexChart };
})();
