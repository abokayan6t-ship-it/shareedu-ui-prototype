/* ============================================================
   ShareEdu — Teacher Entries Preview App (Lightweight Vanilla JS)
   - Event delegation (minimal listeners)
   - Debounced search (150ms)
   - Lazy render: active tab list + active entry detail only
   - Keyboard navigation: J/K (next/prev), A (approve)
   - localStorage state persistence (safe fallback)
   ============================================================ */
(function () {
  'use strict';

  const DATA = window.TEACHER_ENTRIES_DATA;
  const core = window.ShareEduCore;
  if (!DATA) return;

  const STORAGE_KEY = 'shareedu_te_state_v1';
  const showToast = (msg) => (core && typeof core.showToast === 'function' ? core.showToast(msg) : null);

  // Load persisted overrides (status + note only)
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

  // URL params for deep links (e.g. ?teacher=jawad&tab=prep)
  const params = new URLSearchParams(window.location.search);
  const state = {
    teacher: teacherMap[params.get('teacher')] ? params.get('teacher') : 'all',
    term: params.get('term') || 'all',
    status: 'all',
    search: '',
    group: 'all',
    tab: tabMap[params.get('tab')] ? params.get('tab') : 'prep',
    selectedId: null
  };

  // Cached DOM references
  const els = {
    teacherSel: document.getElementById('teTeacher'),
    termSel: document.getElementById('teTerm'),
    statusSel: document.getElementById('teStatus'),
    searchInp: document.getElementById('teSearch'),
    resetBtn: document.getElementById('teReset'),
    kpiRow: document.getElementById('teKpiRow'),
    groupBar: document.getElementById('teGroupBar'),
    tabsTrack: document.getElementById('teTabsTrack'),
    listTitle: document.getElementById('teListTitle'),
    bulkApproveBtn: document.getElementById('teBulkApprove'),
    list: document.getElementById('teList'),
    detail: document.getElementById('teDetail')
  };

  const STATUS_META = {
    pending:  { cls: 'pending',  label: 'لم يتم الاطلاع' },
    approved: { cls: 'approved', label: 'تم الاطلاع ✓' },
    returned: { cls: 'returned', label: 'مُرجع للتعديل' }
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function matchesBaseFilters(e) {
    if (state.teacher !== 'all' && e.teacherId !== state.teacher) return false;
    if (state.term !== 'all' && e.term !== state.term) return false;
    if (state.search) {
      const q = state.search.toLowerCase();
      const tName = (teacherMap[e.teacherId]?.name || '').toLowerCase();
      const hay = `${e.title} ${e.subject} ${e.grade} ${tName}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function getTabEntries(tabId) {
    return entries.filter(e => e.tab === tabId && matchesBaseFilters(e) && (state.status === 'all' || e.status === state.status));
  }

  function populateTeacherSelect() {
    els.teacherSel.innerHTML = `<option value="all">جميع المعلمين (${DATA.TEACHERS.length})</option>` +
      DATA.TEACHERS.map(t => `<option value="${t.id}">${esc(t.name)} — ${esc(t.stage)}</option>`).join('');
    els.teacherSel.value = state.teacher;
    els.termSel.value = state.term;
    els.statusSel.value = state.status;
  }

  function renderKPIs() {
    const scope = entries.filter(matchesBaseFilters);
    const total = scope.length;
    const pending = scope.filter(e => e.status === 'pending').length;
    const approved = scope.filter(e => e.status === 'approved').length;
    const returned = scope.filter(e => e.status === 'returned').length;

    const items = [
      { key: 'all',      label: 'إجمالي الإدخالات', num: total,    cls: '' },
      { key: 'pending',  label: 'لم يتم الاطلاع',  num: pending,  cls: 'warn' },
      { key: 'approved', label: 'تم الاطلاع',      num: approved, cls: 'good' },
      { key: 'returned', label: 'مُرجع للتعديل',    num: returned, cls: 'bad' }
    ];
    els.kpiRow.innerHTML = items.map(i => `
      <button type="button" class="te-kpi-btn ${i.cls} ${state.status === i.key ? 'active' : ''}" data-kpi="${i.key}">
        <span class="te-kpi-label">${i.label}</span>
        <span class="te-kpi-num">${i.num}</span>
      </button>`).join('');
  }

  function renderGroups() {
    els.groupBar.innerHTML = Object.entries(DATA.GROUP_LABELS).map(([k, lbl]) => `
      <button type="button" class="te-group-pill ${state.group === k ? 'active' : ''}" data-group="${k}">${lbl}</button>`
    ).join('');
  }

  function renderTabs() {
    const visibleTabs = state.group === 'all' ? DATA.ENTRY_TABS : DATA.ENTRY_TABS.filter(t => t.group === state.group);
    if (!visibleTabs.some(t => t.id === state.tab) && visibleTabs.length) {
      state.tab = visibleTabs[0].id;
    }
    els.tabsTrack.innerHTML = visibleTabs.map(t => {
      const tabAll = entries.filter(e => e.tab === t.id && matchesBaseFilters(e));
      const pending = tabAll.filter(e => e.status === 'pending').length;
      return `
        <button type="button" class="te-tab ${state.tab === t.id ? 'active' : ''}" data-tab="${t.id}" role="tab" aria-selected="${state.tab === t.id}">
          <span>${esc(t.label)}</span>
          <span class="te-tab-count ${pending ? 'has-pending' : ''}" title="${pending ? pending + ' بانتظار المراجعة' : 'إجمالي الإدخالات'}">${tabAll.length}</span>
        </button>`;
    }).join('');
  }

  function renderList() {
    const list = getTabEntries(state.tab);
    const tabInfo = tabMap[state.tab];
    els.listTitle.textContent = `${tabInfo ? tabInfo.label : ''} (${list.length})`;
    const hasPending = list.some(e => e.status === 'pending');
    els.bulkApproveBtn.disabled = !hasPending;

    if (!list.length) {
      state.selectedId = null;
      els.list.innerHTML = `<div class="te-empty"><strong>لا توجد إدخالات مطابقة</strong>جرّب تغيير المعلم أو الحالة أو التبويب.</div>`;
      return list;
    }
    if (!list.some(e => e.id === state.selectedId)) {
      state.selectedId = list[0].id;
    }

    els.list.innerHTML = list.map(e => {
      const st = STATUS_META[e.status] || STATUS_META.pending;
      const t = teacherMap[e.teacherId];
      return `
        <button type="button" class="te-list-item ${e.id === state.selectedId ? 'active' : ''}" data-id="${e.id}">
          <div class="te-item-top">
            <span class="te-item-title">${esc(e.title)}</span>
            <span class="te-status ${st.cls}">${st.label}</span>
          </div>
          <div class="te-item-meta">
            <span>${esc(t ? t.name : '')}</span>
            <span>•</span>
            <span>${esc(e.grade)}</span>
            <span>•</span>
            <span>${esc(e.date)}</span>
          </div>
        </button>`;
    }).join('');
    return list;
  }

  function renderAttachment(att) {
    if (!att) {
      return `<div class="te-attachment" style="border-color:#CBD5E1;background:#F8FAFC;"><div><strong>لا يوجد مرفق</strong><span>لم يرفع المعلم ملفًا إضافيًا لهذا الإدخال</span></div></div>`;
    }
    return `
      <div class="te-attachment">
        <div><strong>${esc(att.name)}</strong><span>الحجم: ${esc(att.size)} — متاح للمعاينة</span></div>
        <button type="button" class="te-btn ghost" data-action="preview-file" data-file="${esc(att.name)}">معاينة الملف</button>
      </div>`;
  }

  function renderPrepBody(e) {
    const sessionsRows = (e.sessions || []).map(s => `
      <tr>
        <td>${s.num}</td>
        <td>${s.checked ? '✓' : '—'}</td>
        <td>${esc(s.date)}</td>
        <td>${esc(s.period)}</td>
        <td>${esc(s.cls)}</td>
      </tr>`).join('');

    return `
      <div class="te-meta-grid">
        <div class="te-meta-box"><div class="lbl">الأداة</div><div class="val">${esc(e.meta.tool)}</div></div>
        <div class="te-meta-box"><div class="lbl">الإستراتيجية</div><div class="val">${esc(e.meta.strategy)}</div></div>
        <div class="te-meta-box"><div class="lbl">الواجب / ورقة العمل</div><div class="val">${esc(e.linkedWorksheet)}</div></div>
      </div>

      <div class="te-section-card">
        <h3>التعليم القبلي</h3>
        <p>${esc(e.meta.prior)}</p>
      </div>

      <div class="te-section-card">
        <h3>جدول الحصص والتنفيذ</h3>
        <div class="te-table-wrap">
          <table class="te-table">
            <thead><tr><th>#</th><th>تنفيذ</th><th>التاريخ</th><th>الحصة</th><th>الفصل</th></tr></thead>
            <tbody>${sessionsRows}</tbody>
          </table>
        </div>
      </div>

      <div class="te-meta-grid">
        <div class="te-section-card"><h3>مفاتيح التفكير</h3><div class="te-chips">${(e.keys || []).map(x => `<span class="te-chip">${esc(x)}</span>`).join('')}</div></div>
        <div class="te-section-card"><h3>عدسات التفكير</h3><div class="te-chips">${(e.lenses || []).map(x => `<span class="te-chip teal">${esc(x)}</span>`).join('')}</div></div>
        <div class="te-section-card"><h3>عادات العقل</h3><div class="te-chips">${(e.habits || []).map(x => `<span class="te-chip violet">${esc(x)}</span>`).join('')}</div></div>
        <div class="te-section-card"><h3>فلسفة الأطفال</h3><div class="te-chips">${(e.philosophy || []).map(x => `<span class="te-chip gold">${esc(x)}</span>`).join('')}</div></div>
      </div>

      <div class="te-meta-grid">
        <div class="te-section-card"><h3>الأهداف</h3><ol>${(e.objectives || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
        <div class="te-section-card"><h3>الإجراءات والأنشطة</h3><ol>${(e.procedures || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
        <div class="te-section-card"><h3>تقويم تحقق الهدف</h3><ol>${(e.evaluation || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
      </div>

      ${renderAttachment(e.attachment)}`;
  }

  function renderGenericBody(e) {
    let html = '';
    if (e.stats) {
      html += `
        <div class="te-meta-grid">
          <div class="te-meta-box"><div class="lbl">عدد الأسئلة</div><div class="val">${esc(e.stats.questions)}</div></div>
          <div class="te-meta-box"><div class="lbl">الدرجة الكلية</div><div class="val">${esc(e.stats.score)}</div></div>
          <div class="te-meta-box"><div class="lbl">المدة</div><div class="val">${esc(e.stats.duration)}</div></div>
          <div class="te-meta-box"><div class="lbl">نسبة التسليم</div><div class="val">${esc(e.stats.submitted)}</div></div>
          <div class="te-meta-box"><div class="lbl">المتوسط</div><div class="val">${esc(e.stats.avg)}</div></div>
        </div>`;
    }
    if (e.summary) {
      html += `<div class="te-section-card"><h3>ملخص المحتوى</h3><p>${esc(e.summary)}</p></div>`;
    }
    if (e.rows && e.rows.length) {
      const cols = Object.keys(e.rows[0]);
      const labels = { name: 'الطالب', attend: 'الحضور', hw: 'الواجب', note: 'ملاحظة', day: 'اليوم', lesson: 'الدرس', week: 'الأسبوع', unit: 'الوحدة', progress: 'الإنجاز', item: 'البند', count: 'العدد', status: 'الحالة' };
      html += `
        <div class="te-section-card">
          <h3>التفاصيل</h3>
          <div class="te-table-wrap">
            <table class="te-table">
              <thead><tr>${cols.map(c => `<th>${labels[c] || c}</th>`).join('')}</tr></thead>
              <tbody>${e.rows.map(r => `<tr>${cols.map(c => `<td>${esc(r[c])}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        </div>`;
    }
    if (e.attachment !== undefined) {
      html += renderAttachment(e.attachment);
    }
    return html || `<div class="te-section-card"><p>تم تحميل بيانات هذا الإدخال بنجاح للمعاينة.</p></div>`;
  }

  function renderDetail(list) {
    const idx = list.findIndex(e => e.id === state.selectedId);
    if (idx === -1) {
      els.detail.innerHTML = `<div class="te-empty"><strong>اختر إدخالًا للمعاينة</strong>اضغط على أي عنصر من القائمة لعرض تفاصيله وإبداء ملاحظاتك.</div>`;
      return;
    }
    const e = list[idx];
    const t = teacherMap[e.teacherId];
    const st = STATUS_META[e.status] || STATUS_META.pending;

    els.detail.innerHTML = `
      <div class="te-panel-head">
        <strong>${esc(tabMap[e.tab]?.label || '')} — معاينة تفصيلية</strong>
        <div class="te-detail-nav">
          <span style="font-size:12px;color:var(--ink-3);">${idx + 1} / ${list.length}</span>
          <button type="button" class="te-nav-btn" data-action="prev" ${idx <= 0 ? 'disabled' : ''}>السابق</button>
          <button type="button" class="te-nav-btn" data-action="next" ${idx >= list.length - 1 ? 'disabled' : ''}>التالي</button>
        </div>
      </div>

      <div class="te-detail-body">
        <div class="te-detail-hero">
          <div>
            <h2>${esc(e.title)}</h2>
            <div class="te-detail-sub">
              <span>المعلم: <strong>${esc(t ? t.name : '')}</strong></span>
              <span>•</span>
              <span>${esc(e.subject)}</span>
              <span>•</span>
              <span>${esc(e.grade)}</span>
              <span>•</span>
              <span>${esc(e.date)}${e.time && e.time !== '—' ? ' — ' + esc(e.time) : ''}</span>
            </div>
          </div>
          <span class="te-status ${st.cls}">${st.label}</span>
        </div>

        ${e.tab === 'prep' ? renderPrepBody(e) : renderGenericBody(e)}
      </div>

      <div class="te-review-box">
        <div class="te-review-head">
          <strong>ملاحظات المشرف التربوي (أ. أمير محمد حسنين الجمل)</strong>
          <div class="te-quick-chips">
            ${DATA.QUICK_NOTES.map(n => `<button type="button" class="te-quick-chip" data-quick-note="${esc(n)}">${esc(n)}</button>`).join('')}
          </div>
        </div>
        <textarea id="teNoteInput" placeholder="اكتب ملاحظتك أو توجيهك للمعلم هنا...">${esc(e.note)}</textarea>
        <div class="te-review-actions">
          <button type="button" class="te-btn primary" data-action="approve">اعتماد (تم الاطلاع ✓)</button>
          <button type="button" class="te-btn secondary" data-action="save-note">حفظ الملاحظة</button>
          <button type="button" class="te-btn danger" data-action="return">إرجاع للتعديل</button>
          <button type="button" class="te-btn ghost" data-action="print">طباعة المعاينة</button>
        </div>
      </div>`;
  }

  function renderAll() {
    renderKPIs();
    renderGroups();
    renderTabs();
    const list = renderList();
    renderDetail(list);
  }

  function updateEntry(id, patch, toastMsg) {
    const item = entries.find(x => x.id === id);
    if (!item) return;
    Object.assign(item, patch);
    overrides[id] = { status: item.status, note: item.note };
    saveOverrides();
    renderAll();
    if (toastMsg) showToast(toastMsg);
  }

  function stepEntry(delta) {
    const list = getTabEntries(state.tab);
    const idx = list.findIndex(e => e.id === state.selectedId);
    if (idx === -1) return;
    const next = list[idx + delta];
    if (!next) return;
    state.selectedId = next.id;
    renderList();
    renderDetail(list);
  }

  // Event Listeners (delegated — minimal overhead)
  els.teacherSel.addEventListener('change', () => { state.teacher = els.teacherSel.value; renderAll(); });
  els.termSel.addEventListener('change', () => { state.term = els.termSel.value; renderAll(); });
  els.statusSel.addEventListener('change', () => { state.status = els.statusSel.value; renderAll(); });

  let searchTimer = null;
  els.searchInp.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.search = els.searchInp.value.trim(); renderAll(); }, 150);
  });

  els.resetBtn.addEventListener('click', () => {
    state.teacher = 'all'; state.term = 'all'; state.status = 'all'; state.search = ''; state.group = 'all';
    els.teacherSel.value = 'all'; els.termSel.value = 'all'; els.statusSel.value = 'all'; els.searchInp.value = '';
    renderAll();
    showToast('تمت إعادة ضبط الفلاتر');
  });

  els.kpiRow.addEventListener('click', e => {
    const btn = e.target.closest('[data-kpi]');
    if (!btn) return;
    state.status = btn.dataset.kpi;
    els.statusSel.value = state.status;
    renderAll();
  });

  els.groupBar.addEventListener('click', e => {
    const btn = e.target.closest('[data-group]');
    if (!btn) return;
    state.group = btn.dataset.group;
    renderAll();
  });

  els.tabsTrack.addEventListener('click', e => {
    const btn = e.target.closest('[data-tab]');
    if (!btn) return;
    state.tab = btn.dataset.tab;
    state.selectedId = null;
    renderAll();
  });

  els.list.addEventListener('click', e => {
    const btn = e.target.closest('[data-id]');
    if (!btn) return;
    state.selectedId = btn.dataset.id;
    const list = getTabEntries(state.tab);
    renderList();
    renderDetail(list);
  });

  els.bulkApproveBtn.addEventListener('click', () => {
    const list = getTabEntries(state.tab).filter(e => e.status === 'pending');
    if (!list.length) return;
    list.forEach(e => {
      e.status = 'approved';
      overrides[e.id] = { status: 'approved', note: e.note };
    });
    saveOverrides();
    renderAll();
    showToast(`تم اعتماد ${list.length} إدخالات دفعة واحدة ✓`);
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
    if (action === 'approve') return updateEntry(state.selectedId, { status: 'approved', note: noteVal }, 'تم اعتماد الإدخال (تم الاطلاع ✓)');
    if (action === 'save-note') return updateEntry(state.selectedId, { note: noteVal }, 'تم حفظ ملاحظة المشرف بنجاح');
    if (action === 'return') return updateEntry(state.selectedId, { status: 'returned', note: noteVal || 'يرجى المراجعة والتعديل وإعادة الإرسال' }, 'تم إرجاع الإدخال للتعديل');
    if (action === 'print') { window.print(); return; }
    if (action === 'preview-file') return showToast(`معاينة تجريبية للمرفق: ${act.dataset.file}`);
  });

  // Keyboard shortcuts (ignore while typing in inputs/textarea)
  document.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowDown') { e.preventDefault(); stepEntry(1); }
    else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowUp') { e.preventDefault(); stepEntry(-1); }
    else if ((e.key === 'a' || e.key === 'A') && state.selectedId) {
      updateEntry(state.selectedId, { status: 'approved' }, 'تم الاعتماد السريع (تم الاطلاع ✓)');
    }
  });

  populateTeacherSelect();
  renderAll();
})();
