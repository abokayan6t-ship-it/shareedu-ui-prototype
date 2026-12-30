(function () {
  'use strict';

  const core = window.ShareEduCore;
  if (!core) return;

  const bentoGrid = document.getElementById('bentoPrimaryGrid') || document.querySelector('.bento-actions');
  if (!bentoGrid) return;

  const { reducedMotion, showToast } = core;
  let bentoExpanded = false;
  let scheduleView = 'day';

    const pendingLessons = [
      { id: 101, title: 'التشفير في الأمن السيبراني', teacher: 'جواد ماجد أحمد الحداد', cls: 'الثالث الثانوي/4', approved: false },
      { id: 102, title: 'هياكل البيانات والقوائم المترابطة', teacher: 'عبدالعزيز عادل صديق', cls: 'الثاني الثانوي/2', approved: false },
      { id: 103, title: 'قوانين نيوتن للحركة الدائرية', teacher: 'عاصم عبدالله محمد', cls: 'الأول الثانوي/3', approved: false },
      { id: 104, title: 'الاتزان الكيميائي وتطبيقاته', teacher: 'عبدالعزيز نافع السلمي', cls: 'الثالث الثانوي/1', approved: false },
      { id: 105, title: 'التفاضل وتطبيقات القيم القصوى', teacher: 'مشعل يحيى مفرج', cls: 'الثالث الثانوي/2', approved: false }
    ];


  function openToolDrawer(toolKey) {
    const drawer = document.getElementById('teacherDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const drawerAvatar = document.getElementById('drawerAvatar');
    const drawerName = document.getElementById('drawerName');
    const drawerSub = document.getElementById('drawerSub');
    const drawerBody = document.getElementById('drawerBody');
    const drawerNotifyBtn = document.getElementById('drawerNotifyBtn');
    const drawerEvalBtn = document.getElementById('drawerEvalBtn');
    if (!drawer || !backdrop || !drawerBody) return;
    function showDrawerShell() {
      const footer = drawer.querySelector('.drawer-footer');
      if (footer) footer.style.display = 'grid';
      drawer.classList.add('open');
      backdrop.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      if (window.gsap && !reducedMotion) {
        gsap.fromTo('#drawerBody > *', { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' });
      }
    }
      if (toolKey === 'exams') {
        drawerAvatar.textContent = 'خ';
        drawerName.textContent = 'الاختبارات الإلكترونية وتقارير الفصول';
        drawerSub.textContent = 'ملخص نتائج اختبارات الأسبوع 14 وبنك الأسئلة';
        drawerNotifyBtn.textContent = 'تصدير تقرير الفصول';
        drawerEvalBtn.textContent = 'مراجعة بنك الأسئلة';
        drawerNotifyBtn.onclick = () => showToast('جاري تصدير تقرير نتائج الاختبارات للفصول التابعة...');
        drawerEvalBtn.onclick = () => showToast('تم فتح بنك الأسئلة المعتمد للقسم');
        drawerBody.innerHTML = `
          <div class="drawer-scores">
            <div class="drawer-score-box"><div class="lbl">متوسط الفصول العام</div><div class="val">86%</div><div class="meter-track"><div class="meter-fill" style="width:86%"></div></div></div>
            <div class="drawer-score-box"><div class="lbl">اختبارات نشطة هذا الأسبوع</div><div class="val">14</div><div class="meter-track"><div class="meter-fill teal" style="width:90%"></div></div></div>
          </div>
          <div class="drawer-checks">
            <div class="check-row"><div><strong>الرياضيات — الثالث الثانوي/2</strong><span class="sub">أ. مشعل مفرج • 28 طالباً أدوا الاختبار</span></div><span class="status-pill excellent">متوسط 91%</span></div>
            <div class="check-row"><div><strong>الأمن السيبراني — الثالث الثانوي/4</strong><span class="sub">أ. عبد العزيز صديق • 26 طالباً</span></div><span class="status-pill excellent">متوسط 93%</span></div>
            <div class="check-row"><div><strong>العلوم — الثاني المتوسط/1</strong><span class="sub">أ. باسل الحربي • 24 طالباً</span></div><span class="status-pill good">متوسط 81%</span></div>
            <div class="check-row"><div><strong>الفيزياء — الأول الثانوي/3</strong><span class="sub">أ. عاصم محمد • يحتاج مراجعة الفقرة 4</span></div><span class="status-pill needs">متوسط 69%</span></div>
          </div>`;
        showDrawerShell();
      } else if (toolKey === 'quotas') {
        drawerAvatar.textContent = 'ن';
        drawerName.textContent = 'أنصبة المعلمين وتوازن الجدول';
        drawerSub.textContent = 'مقارنة النصاب المعتمد بالحصص المسندة فعلياً (TskID=100)';
        drawerNotifyBtn.textContent = 'فتح الجدول التفاعلي';
        drawerEvalBtn.textContent = 'إشعار شؤون المعلمين';
        drawerNotifyBtn.onclick = () => { window.location.href = 'schedule.html?view=week'; };
        drawerEvalBtn.onclick = () => showToast('تم إرسال ملاحظة فروقات النصاب لشؤون المعلمين');
        drawerBody.innerHTML = `
          <div class="drawer-scores">
            <div class="drawer-score-box"><div class="lbl">معلمون بنصاب متطابق</div><div class="val">6 / 8</div><div class="meter-track"><div class="meter-fill teal" style="width:75%"></div></div></div>
            <div class="drawer-score-box"><div class="lbl">فروقات تحتاج مراجعة</div><div class="val" style="color:var(--gold-600);">2</div><div class="meter-track"><div class="meter-fill" style="width:25%"></div></div></div>
          </div>
          <div class="drawer-checks">
            ${teachers.slice(0, 6).map(t => {
              const diff = t.actualQuota - t.officialQuota;
              const cls = diff === 0 ? 'excellent' : 'needs';
              const txt = diff === 0 ? `${t.actualQuota} حصة ✓` : `فعلي ${t.actualQuota} / معتمد ${t.officialQuota}`;
              return `<div class="check-row"><div><strong>${t.name}</strong><span class="sub">${t.subject}</span></div><span class="status-pill ${cls}">${txt}</span></div>`;
            }).join('')}
          </div>`;
        showDrawerShell();
      } else if (toolKey === 'lessons') {
        renderPendingLessonsDrawer();
        showDrawerShell();
      } else if (window.ShareEduPerf && typeof window.ShareEduPerf.openDrawer === 'function') {
        window.ShareEduPerf.openDrawer(2);
      }
    }

    function renderPendingLessonsDrawer() {
      const remaining = pendingLessons.filter(l => !l.approved).length;
      const badge = document.getElementById('pendingLessonsBadge');
      if (badge) {
        badge.textContent = remaining ? `${remaining} للاعتماد` : 'مكتمل ✓';
        badge.className = 'bento-badge ' + (remaining ? '' : 'good');
      }
      drawerAvatar.textContent = 'د';
      drawerName.textContent = 'اعتماد وتمرير الدروس المرفوعة';
      drawerSub.textContent = remaining ? `يوجد ${remaining} دروس بانتظار مراجعة المشرف` : 'تم اعتماد جميع الدروس المرفوعة اليوم!';
      drawerNotifyBtn.textContent = 'اعتماد الكل دفعة واحدة';
      drawerEvalBtn.textContent = 'إغلاق';
      drawerNotifyBtn.onclick = () => {
        pendingLessons.forEach(l => { l.approved = true; });
        renderPendingLessonsDrawer();
        showToast('تم اعتماد وتمرير جميع الدروس المرفوعة بنجاح ✓');
      };
      drawerEvalBtn.onclick = closeDrawer;
      drawerBody.innerHTML = `<div class="drawer-checks">${pendingLessons.map(l => `
        <div class="check-row">
          <div><strong>${l.title}</strong><span class="sub">${l.teacher} • ${l.cls}</span></div>
          <button type="button" class="mini-approve-btn ${l.approved ? 'done' : ''}" data-lid="${l.id}">${l.approved ? 'تم الاعتماد ✓' : 'اعتماد ✓'}</button>
        </div>`).join('')}</div>`;
      drawerBody.querySelectorAll('.mini-approve-btn:not(.done)').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = pendingLessons.find(x => x.id === Number(btn.dataset.lid));
          if (item) { item.approved = true; renderPendingLessonsDrawer(); showToast(`تم اعتماد وتمرير درس: ${item.title}`); }
        });
      });
    }


  const bentoToggleBtn = document.getElementById('bentoToggleBtn');
  const bentoExtraWrap = document.getElementById('bentoExtraWrap');
  const bentoToggleText = document.getElementById('bentoToggleText');
  const bentoToggleCount = document.getElementById('bentoToggleCount');

  if (bentoToggleBtn && bentoExtraWrap) {
    bentoToggleBtn.addEventListener('click', () => {
      bentoExpanded = !bentoExpanded;
      bentoExtraWrap.classList.toggle('expanded', bentoExpanded);
      bentoToggleBtn.classList.toggle('expanded', bentoExpanded);
      bentoToggleBtn.setAttribute('aria-expanded', String(bentoExpanded));
      bentoExtraWrap.setAttribute('aria-hidden', String(!bentoExpanded));
      if (bentoToggleText) bentoToggleText.textContent = bentoExpanded ? 'طي الأدوات الإضافية' : 'عرض جميع أدوات الإشراف';
      if (bentoToggleCount) bentoToggleCount.textContent = bentoExpanded ? '9 / 9 معروضة' : '+6 أدوات';

      if (bentoExpanded && window.gsap && !reducedMotion) {
        gsap.fromTo('#bentoExtraGrid .bento-card',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.045, duration: 0.34, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    });
  }

  document.querySelectorAll('[data-supervisor-action]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const action = btn.getAttribute('data-supervisor-action');
      if (action === 'preview-asim') {
        window.location.href = 'teacher-entries.html?teacher=asim&tab=prep';
      } else if (action === 'assign-sub') {
        window.location.href = 'schedule.html?view=day';
      } else if (action === 'open-week') {
        window.location.href = 'schedule.html?view=week';
      }
    });
  });

  document.querySelectorAll('.bento-actions [data-tool]').forEach(el => {
    el.addEventListener('click', e => {
      if (e.target.closest('.inline-switch') || e.target.closest('[data-supervisor-action]')) return;
      if (el.dataset.tool === 'inputs') {
        window.location.href = 'teacher-entries.html';
        return;
      }
      if (el.dataset.tool === 'plans') {
        window.location.href = 'teacher-entries.html?tab=weekly';
        return;
      }
      openToolDrawer(el.dataset.tool);
    });
  });

  const scheduleCard = document.getElementById('scheduleCard');
  const scheduleMeta = document.getElementById('scheduleMeta');
  if (scheduleCard) {
    scheduleCard.addEventListener('click', e => {
      if (e.target.closest('.inline-switch') || e.target.closest('[data-supervisor-action]')) return;
      window.location.href = `schedule.html?view=${scheduleView}`;
    });
    document.querySelectorAll('[data-sched]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        scheduleView = btn.dataset.sched;
        document.querySelectorAll('[data-sched]').forEach(b => b.classList.toggle('active', b.dataset.sched === scheduleView));
        if (scheduleMeta) {
          scheduleMeta.textContent = scheduleView === 'day'
            ? 'فتح جدول حصص اليوم وإسناد البدلاء — اضغط للعرض'
            : 'فتح الجدول الأسبوعي الشامل — اضغط للعرض';
        }
        if (btn.closest('.card-reveal-layer')) {
          window.location.href = `schedule.html?view=${scheduleView}`;
        }
      });
    });
  }

  const evalMeta = document.getElementById('evalMeta');
  document.querySelectorAll('[data-eval]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const mode = btn.dataset.eval;
      document.querySelectorAll('[data-eval]').forEach(b => b.classList.toggle('active', b.dataset.eval === mode));
      if (evalMeta) {
        evalMeta.textContent = mode === 'form'
          ? 'تعبئة استمارة زيارة صفية جديدة للمعلم'
          : 'تحليل ومقارنة نتائج التقييمات';
      }
      if (btn.closest('.card-reveal-layer')) {
        openToolDrawer('eval');
      }
    });
  });

  core.bindSpotlight('.bento-card');
  window.ShareEduBento = { openToolDrawer };
})();
