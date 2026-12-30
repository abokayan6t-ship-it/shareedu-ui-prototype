/* ============================================================
   ShareEdu — Teacher Entries Preview App v2 (On-Demand, Calm)
   - Step 1: Lightweight Teacher Picker (zero entries rendered)
   - Step 2: Single Teacher + Single Tab (lazy + paginated)
   - Adaptive Priority+ Tab Bar (auto-fits width, pending first)
   - Summary-First Detail + Collapsible <details> Full Info
   - Event Delegation + 150ms Debounce + localStorage + J/K/A
   ============================================================ */
(function () {
  'use strict';

  const DATA = window.TEACHER_ENTRIES_DATA;
  const core = window.ShareEduCore;
  if (!DATA) return;

  const STORAGE_KEY = 'shareedu_te_state_v1';
  const PAGE_SIZE = 10;
  const PRIORITY_ORDER = [
    'prep', 'worksheets', 'weekly', 'exams', 'hw',
    'finals', 'curriculum', 'followup', 'activities', 'general',
    'projects', 'assessments', 'library', 'portfolio', 'cv'
  ];
  const PRIORITY_RANK = Object.fromEntries(PRIORITY_ORDER.map((id, i) => [id, i]));

  const showToast = (msg) => (core && typeof core.showToast === 'function' ? core.showToast(msg) : null);

  function loadOverrides() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch { return {}; }
  }
  function saveOverrides() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides)); }
    catch { /* ignore quota/private mode */ }
  }

  const overrides = loadOverrides();
  const entries = DATA.ENTRIES.map(e => ({
    ...e,
    status: overrides[e.id]?.status || e.status,
    note: overrides[e.id]?.note !== undefined ? overrides[e.id].note : (e.note || '')
  }));

  const teacherMap = Object.fromEntries(DATA.TEACHERS.map(t => [t.id, t]));
  const tabMap = Object.fromEntries(DATA.ENTRY_TABS.map(t => [t.id, t]));

  const STATUS_META = {
    pending:  { cls: 'pending',  label: 'جديد' },
    approved: { cls: 'approved', label: 'تم الاطلاع ✓' },
    returned: { cls: 'returned', label: 'مُرجع' }
  };

  const params = new URLSearchParams(window.location.search);
  const initTeacher = params.get('teacher');

  const state = {
    teacherId: teacherMap[initTeacher] ? initTeacher : null,
    teacherSearch: '',
    pickerFilter: 'all', // all | pending | done
    term: params.get('term') || 'all',
    statusFilter: 'all', // all | pending
    tab: tabMap[params.get('tab')] ? params.get('tab') : 'prep',
    selectedId: null,
    pageLimit: PAGE_SIZE,
    moreOpen: false
  };

  const els = {
    pickerView: document.getElementById('tePickerView'),
    reviewView: document.getElementById('teReviewView'),
    teacherSearch: document.getElementById('teTeacherSearch'),
    pickerFilter: document.getElementById('tePickerFilter'),
    teacherGrid: document.getElementById('teTeacherGrid'),
    changeTeacher: document.getElementById('teChangeTeacher'),
    activeAvatar: document.getElementById('teActiveAvatar'),
    activeName: document.getElementById('teActiveName'),
    activeMeta: document.getElementById('teActiveMeta'),
    termSel: document.getElementById('teTerm'),
    tabbar: document.querySelector('.te-tabbar'),
    primaryTabs: document.getElementById('tePrimaryTabs'),
    moreWrap: document.querySelector('.te-more-wrap'),
    moreBtn: document.getElementById('teMoreBtn'),
    moreLabel: document.getElementById('teMoreLabel'),
    moreMenu: document.getElementById('teMoreMenu'),
    listTitle: document.getElementById('teListTitle'),
    listFilter: document.getElementById('teListFilter'),
    list: document.getElementById('teList'),
    listFoot: document.getElementById('teListFoot'),
    loadMore: document.getElementById('teLoadMore'),
    detail: document.getElementById('teDetail')
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function teacherStats(teacherId) {
    const mine = entries.filter(e => e.teacherId === teacherId);
    const pending = mine.filter(e => e.status === 'pending').length;
    return { total: mine.length, pending };
  }

  function getFilteredTabEntries(tabId) {
    return entries.filter(e =>
      e.teacherId === state.teacherId &&
      e.tab === tabId &&
      (state.term === 'all' || e.term === state.term) &&
      (state.statusFilter === 'all' || e.status === state.statusFilter)
    );
  }

  function toggleViews() {
    const inReview = Boolean(state.teacherId);
    els.pickerView.hidden = inReview;
    els.reviewView.hidden = !inReview;
    if (inReview) {
      els.termSel.value = state.term;
      renderReview();
    } else {
      renderPicker();
    }
  }

  /* ---------- STEP 1: Picker ---------- */
  function renderPicker() {
    const q = state.teacherSearch.toLowerCase();
    const list = DATA.TEACHERS.filter(t => {
      if (q && !`${t.name} ${t.subject} ${t.stage}`.toLowerCase().includes(q)) return false;
      const st = teacherStats(t.id);
      if (state.pickerFilter === 'pending') return st.pending > 0;
      if (state.pickerFilter === 'done') return st.pending === 0;
      return true;
    });

    if (!list.length) {
      els.teacherGrid.innerHTML = `<div class="te-empty" style="grid-column:1/-1;"><strong>لا توجد نتائج</strong>جرّب كلمة بحث أخرى أو غيّر الفلتر.</div>`;
      return;
    }

    els.teacherGrid.innerHTML = list.map(t => {
      const st = teacherStats(t.id);
      const badge = st.pending > 0
        ? `<span class="te-status pending">${st.pending} للمراجعة</span>`
        : `<span class="te-status approved">مكتمل ✓</span>`;
      return `
        <button type="button" class="te-teacher-card" data-pick-teacher="${t.id}">
          <div class="te-tc-top">
            <span class="te-avatar">${esc(t.name.trim()[0] || 'م')}</span>
            <div class="te-tc-info">
              <strong>${esc(t.name)}</strong>
              <span>${esc(t.subject)}</span>
            </div>
          </div>
          <div class="te-tc-foot">
            <span>المرحلة ${esc(t.stage)} • ${st.total} إدخال</span>
            ${badge}
          </div>
        </button>`;
    }).join('');
  }

  /* ---------- STEP 2: Focus Review ---------- */
  function renderHeader() {
    const t = teacherMap[state.teacherId];
    if (!t) return;
    els.activeAvatar.textContent = t.name.trim()[0] || 'م';
    els.activeName.textContent = t.name;
    els.activeMeta.textContent = `${t.subject} • ${t.stage}`;
  }

  function getTabButtonHtml(tab, count, pending) {
    const isActive = state.tab === tab.id;
    return `
      <button type="button" class="te-tab ${isActive ? 'active' : ''}" data-tab="${tab.id}" role="tab" aria-selected="${isActive}">
        <span>${esc(tab.label)}</span>
        <span class="te-tab-dot ${pending ? 'pending' : ''}">${count}</span>
      </button>`;
  }

  function renderTabs() {
    if (!state.teacherId) return;

    const counts = {};
    DATA.ENTRY_TABS.forEach(t => { counts[t.id] = { total: 0, pending: 0 }; });
    entries.forEach(e => {
      if (e.teacherId !== state.teacherId) return;
      if (state.term !== 'all' && e.term !== state.term) return;
      const bucket = counts[e.tab];
      if (!bucket) return;
      bucket.total += 1;
      if (e.status === 'pending') bucket.pending += 1;
    });

    // Priority+: pending tabs first, then tabs with entries, then default order
    const ordered = [...DATA.ENTRY_TABS].sort((a, b) => {
      const ca = counts[a.id];
      const cb = counts[b.id];
      const pa = ca.pending > 0 ? 1 : 0;
      const pb = cb.pending > 0 ? 1 : 0;
      if (pa !== pb) return pb - pa;
      const ha = ca.total > 0 ? 1 : 0;
      const hb = cb.total > 0 ? 1 : 0;
      if (ha !== hb) return hb - ha;
      return (PRIORITY_RANK[a.id] ?? 99) - (PRIORITY_RANK[b.id] ?? 99);
    });

    // Render all tabs once to measure their real widths against available space
    els.primaryTabs.innerHTML = ordered.map(t => getTabButtonHtml(t, counts[t.id].total, counts[t.id].pending)).join('');
    if (els.moreWrap) els.moreWrap.hidden = false;
    els.moreLabel.textContent = `المزيد (${ordered.length})`;
    els.moreBtn.classList.remove('active-extra');

    const tabbarWidth = els.tabbar ? els.tabbar.clientWidth : els.primaryTabs.clientWidth;
    const gap = 6;
    const btnNodes = Array.from(els.primaryTabs.children);
    const totalAllWidth = btnNodes.reduce((sum, el, i) => sum + el.offsetWidth + (i > 0 ? gap : 0), 0);

    let fitCount = ordered.length;
    if (tabbarWidth > 0 && totalAllWidth > tabbarWidth) {
      const moreWidth = (els.moreWrap ? els.moreWrap.offsetWidth : 108) + 12;
      const available = Math.max(0, tabbarWidth - moreWidth);
      let used = 0;
      fitCount = 0;
      for (let i = 0; i < btnNodes.length; i++) {
        const w = btnNodes[i].offsetWidth + (i > 0 ? gap : 0);
        if (used + w <= available || fitCount === 0) {
          used += w;
          fitCount += 1;
        } else {
          break;
        }
      }
    }

    const extras = ordered.slice(fitCount);
    // Remove overflowing buttons from the primary bar (keep already-rendered DOM)
    for (let i = btnNodes.length - 1; i >= fitCount; i--) {
      btnNodes[i].remove();
    }

    if (!extras.length) {
      if (els.moreWrap) els.moreWrap.hidden = true;
      els.moreMenu.innerHTML = '';
      setMoreOpen(false);
      return;
    }

    if (els.moreWrap) els.moreWrap.hidden = false;
    const activeExtra = extras.find(t => t.id === state.tab);
    els.moreBtn.classList.toggle('active-extra', Boolean(activeExtra));
    els.moreLabel.textContent = activeExtra ? activeExtra.label : `المزيد (${extras.length})`;

    const groups = [
      { key: 'tasks', title: 'المهام والتقييم' },
      { key: 'plans', title: 'الخطط والمتابعة' },
      { key: 'docs',  title: 'الملفات والتوثيق' }
    ];
    els.moreMenu.innerHTML = groups.map(g => {
      const items = extras.filter(t => t.group === g.key);
      if (!items.length) return '';
      return `<div class="te-more-group">${g.title}</div>` + items.map(t => {
        const c = counts[t.id];
        return `<button type="button" class="te-more-item ${state.tab === t.id ? 'active' : ''}" data-tab="${t.id}" role="menuitem"><span>${esc(t.label)}</span><span class="te-tab-dot ${c.pending ? 'pending' : ''}">${c.total}</span></button>`;
      }).join('');
    }).join('');
  }

  function renderList() {
    const full = getFilteredTabEntries(state.tab);
    const visible = full.slice(0, state.pageLimit);
    els.listTitle.textContent = `${tabMap[state.tab]?.label || ''} (${full.length})`;

    els.listFoot.hidden = full.length <= state.pageLimit;
    if (!els.listFoot.hidden) {
      els.loadMore.textContent = `عرض المزيد (${full.length - visible.length} متبقي)`;
    }

    if (!full.length) {
      state.selectedId = null;
      els.list.innerHTML = `<div class="te-empty"><strong>لا توجد إدخالات</strong>هذا التبويب فارغ لهذا المعلم حاليًا.</div>`;
      return full;
    }

    if (!full.some(e => e.id === state.selectedId)) {
      state.selectedId = full[0].id;
    }

    els.list.innerHTML = visible.map(e => {
      const st = STATUS_META[e.status] || STATUS_META.pending;
      return `
        <button type="button" class="te-list-item ${e.id === state.selectedId ? 'active' : ''}" data-id="${e.id}">
          <span class="te-item-title">${esc(e.title)}</span>
          <span class="te-item-sub">
            <span>${esc(e.grade)} • ${esc(e.date)}</span>
            <span class="te-status ${st.cls}">${st.label}</span>
          </span>
        </button>`;
    }).join('');
    return full;
  }

  function renderAttachment(att) {
    if (!att) {
      return `<div class="te-attachment" style="border-color:#CBD5E1;background:#F8FAFC;"><div><strong>لا يوجد مرفق</strong><span>لم يُرفق ملف إضافي لهذا الإدخال</span></div></div>`;
    }
    return `
      <div class="te-attachment">
        <div><strong>${esc(att.name)}</strong><span>الحجم: ${esc(att.size)}</span></div>
        <button type="button" class="te-btn ghost" data-action="preview-file" data-file="${esc(att.name)}">معاينة الملف</button>
      </div>`;
  }

  function renderPrepSummary(e) {
    const activeSessions = (e.sessions || []).filter(s => s.checked);
    const sessionsRows = (e.sessions || []).map(s => `
      <tr><td>${s.num}</td><td>${s.checked ? '✓' : '—'}</td><td>${esc(s.date)}</td><td>${esc(s.period)}</td><td>${esc(s.cls)}</td></tr>`
    ).join('');

    return `
      <div class="te-meta-row">
        <div class="te-meta-box"><div class="lbl">الأداة</div><div class="val">${esc(e.meta.tool)}</div></div>
        <div class="te-meta-box"><div class="lbl">الإستراتيجية</div><div class="val">${esc(e.meta.strategy)}</div></div>
        <div class="te-meta-box"><div class="lbl">الحصص المحددة</div><div class="val">${activeSessions.length} حصص</div></div>
      </div>

      <div class="te-block">
        <h3>الأهداف</h3>
        <ol>${(e.objectives || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      </div>

      ${renderAttachment(e.attachment)}

      <details class="te-details-toggle">
        <summary>
          <span>عرض التفاصيل الكاملة (مفاتيح وعدسات التفكير، عادات العقل، جدول الحصص، الإجراءات والتقويم)</span>
          <span>▾</span>
        </summary>
        <div class="te-details-inner">
          <div class="te-block"><h3>التعليم القبلي</h3><p>${esc(e.meta.prior)}</p></div>
          <div class="te-block"><h3>الواجب / ورقة العمل المرتبطة</h3><p>${esc(e.linkedWorksheet)}</p></div>

          <div class="te-block">
            <h3>جدول الحصص والتنفيذ</h3>
            <div class="te-table-wrap">
              <table class="te-table">
                <thead><tr><th>#</th><th>تنفيذ</th><th>التاريخ</th><th>الحصة</th><th>الفصل</th></tr></thead>
                <tbody>${sessionsRows}</tbody>
              </table>
            </div>
          </div>

          <div class="te-meta-row">
            <div class="te-block"><h3>مفاتيح التفكير</h3><div class="te-chips">${(e.keys || []).map(x => `<span class="te-chip">${esc(x)}</span>`).join('')}</div></div>
            <div class="te-block"><h3>عدسات التفكير</h3><div class="te-chips">${(e.lenses || []).map(x => `<span class="te-chip teal">${esc(x)}</span>`).join('')}</div></div>
            <div class="te-block"><h3>عادات العقل</h3><div class="te-chips">${(e.habits || []).map(x => `<span class="te-chip violet">${esc(x)}</span>`).join('')}</div></div>
            <div class="te-block"><h3>فلسفة الأطفال</h3><div class="te-chips">${(e.philosophy || []).map(x => `<span class="te-chip gold">${esc(x)}</span>`).join('')}</div></div>
          </div>

          <div class="te-block"><h3>الإجراءات والأنشطة</h3><ol>${(e.procedures || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
          <div class="te-block"><h3>تقويم تحقق الهدف</h3><ol>${(e.evaluation || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
        </div>
      </details>`;
  }

  function renderGenericSummary(e) {
    let html = '';
    if (e.stats) {
      html += `
        <div class="te-meta-row">
          <div class="te-meta-box"><div class="lbl">الأسئلة</div><div class="val">${esc(e.stats.questions)}</div></div>
          <div class="te-meta-box"><div class="lbl">الدرجة</div><div class="val">${esc(e.stats.score)}</div></div>
          <div class="te-meta-box"><div class="lbl">المدة</div><div class="val">${esc(e.stats.duration)}</div></div>
          <div class="te-meta-box"><div class="lbl">التسليم</div><div class="val">${esc(e.stats.submitted)}</div></div>
          <div class="te-meta-box"><div class="lbl">المتوسط</div><div class="val">${esc(e.stats.avg)}</div></div>
        </div>`;
    }
    if (e.summary) {
      html += `<div class="te-block"><h3>ملخص المحتوى</h3><p>${esc(e.summary)}</p></div>`;
    }
    if (e.rows && e.rows.length) {
      const cols = Object.keys(e.rows[0]);
      const labels = { name: 'الطالب', attend: 'الحضور', hw: 'الواجب', note: 'ملاحظة', day: 'اليوم', lesson: 'الدرس', week: 'الأسبوع', unit: 'الوحدة', progress: 'الإنجاز', item: 'البند', count: 'العدد', status: 'الحالة' };
      html += `
        <div class="te-table-wrap">
          <table class="te-table">
            <thead><tr>${cols.map(c => `<th>${labels[c] || c}</th>`).join('')}</tr></thead>
            <tbody>${e.rows.map(r => `<tr>${cols.map(c => `<td>${esc(r[c])}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>`;
    }
    if (e.attachment !== undefined) {
      html += renderAttachment(e.attachment);
    }
    return html || `<div class="te-block"><p>تم تحميل بيانات الإدخال بنجاح للمعاينة.</p></div>`;
  }

  function renderDetail(full) {
    const idx = full.findIndex(e => e.id === state.selectedId);
    if (idx === -1) {
      els.detail.innerHTML = `<div class="te-empty"><strong>لا يوجد إدخال محدد</strong>اختر عنصرًا من القائمة أو انتقل إلى تبويب آخر.</div>`;
      return;
    }
    const e = full[idx];
    const st = STATUS_META[e.status] || STATUS_META.pending;

    els.detail.innerHTML = `
      <div class="te-panel-head">
        <strong>${esc(tabMap[e.tab]?.label || '')}</strong>
        <div style="display:flex;align-items:center;gap:6px;">
          <span style="font-size:12px;color:var(--ink-3);">${idx + 1} / ${full.length}</span>
          <button type="button" class="te-nav-btn" data-action="prev" ${idx <= 0 ? 'disabled' : ''}>السابق</button>
          <button type="button" class="te-nav-btn" data-action="next" ${idx >= full.length - 1 ? 'disabled' : ''}>التالي</button>
        </div>
      </div>

      <div class="te-detail-body">
        <div class="te-detail-hero">
          <div>
            <h2>${esc(e.title)}</h2>
            <div class="te-detail-sub">
              <span>${esc(e.subject)}</span>
              <span>•</span>
              <span>${esc(e.grade)}</span>
              <span>•</span>
              <span>${esc(e.date)}${e.time && e.time !== '—' ? ' — ' + esc(e.time) : ''}</span>
            </div>
          </div>
          <span class="te-status ${st.cls}">${st.label}</span>
        </div>

        ${e.tab === 'prep' ? renderPrepSummary(e) : renderGenericSummary(e)}
      </div>

      <div class="te-review-box">
        <div class="te-review-head">
          <strong>ملاحظات المشرف التربوي</strong>
          <div class="te-quick-chips">
            ${DATA.QUICK_NOTES.map(n => `<button type="button" class="te-quick-chip" data-quick-note="${esc(n)}">${esc(n)}</button>`).join('')}
          </div>
        </div>
        <textarea id="teNoteInput" placeholder="اكتب ملاحظتك أو توجيهك للمعلم...">${esc(e.note)}</textarea>
        <div class="te-review-actions">
          <button type="button" class="te-btn primary" data-action="approve">اعتماد (تم الاطلاع ✓)</button>
          <button type="button" class="te-btn secondary" data-action="save-note">حفظ الملاحظة</button>
          <button type="button" class="te-btn danger" data-action="return">إرجاع للتعديل</button>
          <button type="button" class="te-btn ghost" data-action="print">طباعة</button>
        </div>
      </div>`;
  }

  function renderReview() {
    renderHeader();
    renderTabs();
    const full = renderList();
    renderDetail(full);
  }

  function updateEntry(id, patch, toastMsg) {
    const item = entries.find(x => x.id === id);
    if (!item) return;
    Object.assign(item, patch);
    overrides[id] = { status: item.status, note: item.note };
    saveOverrides();
    renderReview();
    if (toastMsg) showToast(toastMsg);
  }

  function stepEntry(delta) {
    const full = getFilteredTabEntries(state.tab);
    const idx = full.findIndex(e => e.id === state.selectedId);
    if (idx === -1 || !full[idx + delta]) return;
    state.selectedId = full[idx + delta].id;
    renderList();
    renderDetail(full);
  }

  function setMoreOpen(open) {
    state.moreOpen = open;
    els.moreMenu.hidden = !open;
    els.moreBtn.setAttribute('aria-expanded', String(open));
  }

  /* ---------- Event Delegation ---------- */
  let searchTimer = null;
  els.teacherSearch.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.teacherSearch = els.teacherSearch.value.trim(); renderPicker(); }, 150);
  });

  els.pickerFilter.addEventListener('click', e => {
    const btn = e.target.closest('[data-pfilter]');
    if (!btn) return;
    state.pickerFilter = btn.dataset.pfilter;
    els.pickerFilter.querySelectorAll('.te-seg-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderPicker();
  });

  els.teacherGrid.addEventListener('click', e => {
    const card = e.target.closest('[data-pick-teacher]');
    if (!card) return;
    state.teacherId = card.dataset.pickTeacher;
    state.selectedId = null;
    state.pageLimit = PAGE_SIZE;
    state.statusFilter = 'all';
    els.listFilter.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.sfilter === 'all'));
    let resizeRaf = null;
  function scheduleTabReflow() {
    if (!state.teacherId || resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = null;
      renderTabs();
    });
  }
  if (typeof ResizeObserver === 'function' && els.tabbar) {
    new ResizeObserver(scheduleTabReflow).observe(els.tabbar);
  } else {
    window.addEventListener('resize', scheduleTabReflow);
  }

  toggleViews();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  els.changeTeacher.addEventListener('click', () => {
    state.teacherId = null;
    setMoreOpen(false);
    let resizeRaf = null;
  function scheduleTabReflow() {
    if (!state.teacherId || resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = null;
      renderTabs();
    });
  }
  if (typeof ResizeObserver === 'function' && els.tabbar) {
    new ResizeObserver(scheduleTabReflow).observe(els.tabbar);
  } else {
    window.addEventListener('resize', scheduleTabReflow);
  }

  toggleViews();
  });

  els.termSel.addEventListener('change', () => {
    state.term = els.termSel.value;
    state.selectedId = null;
    state.pageLimit = PAGE_SIZE;
    renderReview();
  });

  function handleTabClick(e) {
    const btn = e.target.closest('[data-tab]');
    if (!btn) return;
    state.tab = btn.dataset.tab;
    state.selectedId = null;
    state.pageLimit = PAGE_SIZE;
    setMoreOpen(false);
    renderReview();
  }
  els.primaryTabs.addEventListener('click', handleTabClick);
  els.moreMenu.addEventListener('click', handleTabClick);

  els.moreBtn.addEventListener('click', e => {
    e.stopPropagation();
    setMoreOpen(!state.moreOpen);
  });
  document.addEventListener('click', e => {
    if (state.moreOpen && !e.target.closest('.te-more-wrap')) setMoreOpen(false);
  });

  els.listFilter.addEventListener('click', e => {
    const btn = e.target.closest('[data-sfilter]');
    if (!btn) return;
    state.statusFilter = btn.dataset.sfilter;
    state.pageLimit = PAGE_SIZE;
    els.listFilter.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === btn));
    const full = renderList();
    renderDetail(full);
  });

  els.loadMore.addEventListener('click', () => {
    state.pageLimit += PAGE_SIZE;
    renderList();
  });

  els.list.addEventListener('click', e => {
    const btn = e.target.closest('[data-id]');
    if (!btn) return;
    state.selectedId = btn.dataset.id;
    const full = renderList();
    renderDetail(full);
  });

  els.detail.addEventListener('click', e => {
    const quick = e.target.closest('[data-quick-note]');
    if (quick) {
      const box = document.getElementById('teNoteInput');
      if (box) { box.value = quick.dataset.quickNote; box.focus(); }
      return;
    }
    const act = e.target.closest('[data-action]');
    if (!act) return;
    const action = act.dataset.action;
    const noteVal = (document.getElementById('teNoteInput')?.value || '').trim();

    if (action === 'prev') return stepEntry(-1);
    if (action === 'next') return stepEntry(1);
    if (action === 'approve') return updateEntry(state.selectedId, { status: 'approved', note: noteVal }, 'تم اعتماد الإدخال ✓');
    if (action === 'save-note') return updateEntry(state.selectedId, { note: noteVal }, 'تم حفظ الملاحظة');
    if (action === 'return') return updateEntry(state.selectedId, { status: 'returned', note: noteVal || 'يرجى المراجعة والتعديل' }, 'تم إرجاع الإدخال للتعديل');
    if (action === 'print') { window.print(); return; }
    if (action === 'preview-file') return showToast(`معاينة تجريبية للمرفق: ${act.dataset.file}`);
  });

  document.addEventListener('keydown', e => {
    if (!state.teacherId || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowDown') { e.preventDefault(); stepEntry(1); }
    else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowUp') { e.preventDefault(); stepEntry(-1); }
    else if ((e.key === 'a' || e.key === 'A') && state.selectedId) {
      updateEntry(state.selectedId, { status: 'approved' }, 'تم الاعتماد السريع ✓');
    } else if (e.key === 'Escape' && state.moreOpen) {
      setMoreOpen(false);
    }
  });

  let resizeRaf = null;
  function scheduleTabReflow() {
    if (!state.teacherId || resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = null;
      renderTabs();
    });
  }
  if (typeof ResizeObserver === 'function' && els.tabbar) {
    new ResizeObserver(scheduleTabReflow).observe(els.tabbar);
  } else {
    window.addEventListener('resize', scheduleTabReflow);
  }

  toggleViews();
})();
