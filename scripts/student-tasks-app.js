/* ============================================================
   ShareEdu — Student Tasks App (Lightweight, Zero Heavy Libs)
   Tabs: worksheets | activities | homework | exams | measurements
   Supports deep-links (?tab=...) + Dark Mode + localStorage drafts
   ============================================================ */
(function () {
  'use strict';

  const DATA = window.STUDENT_TASKS_DATA;
  const core = window.ShareEduCore;
  if (!DATA) return;

  const DRAFT_KEY = 'shareedu_student_drafts_v1';
  const showToast = (msg) => (core && typeof core.showToast === 'function' ? core.showToast(msg) : null);

  function loadDrafts() {
    try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}'); }
    catch { return {}; }
  }
  function saveDrafts() {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts)); }
    catch { /* ignore */ }
  }

  const drafts = loadDrafts();
  const params = new URLSearchParams(window.location.search);
  const pageMode = document.body.dataset.page || 'worksheets';
  const PAGE_TABS = {
    worksheets: ['worksheets', 'activities'],
    homework:   ['homework'],
    exams:      ['exams', 'measurements']
  };
  const visibleTabIds = PAGE_TABS[pageMode] || ['worksheets'];
  const visibleTabs = DATA.TABS.filter(t => visibleTabIds.includes(t.id));

  const state = {
    tab: visibleTabIds.includes(params.get('tab')) ? params.get('tab') : visibleTabIds[0],
    scope: params.get('scope') === 'archive' ? 'archive' : 'active',
    term: 'all',
    subject: 'all',
    search: '',
    selectedId: null
  };

  const els = {
    kpiRow: document.getElementById('stKpiRow'),
    tabs: document.getElementById('stTabs'),
    search: document.getElementById('stSearch'),
    subject: document.getElementById('stSubject'),
    term: document.getElementById('stTerm'),
    workspace: document.getElementById('stWorkspace'),
    listTitle: document.getElementById('stListTitle'),
    scopeFilter: document.getElementById('stScopeFilter'),
    list: document.getElementById('stList'),
    detail: document.getElementById('stDetail'),
    measureView: document.getElementById('stMeasureView')
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTabDataset(tabId) {
    if (tabId === 'worksheets') return DATA.WORKSHEETS;
    if (tabId === 'activities') return DATA.ACTIVITIES;
    if (tabId === 'homework') return DATA.HOMEWORK;
    if (tabId === 'exams') return DATA.EXAMS;
    return [];
  }

  function populateSubjects() {
    const set = new Set();
    getTabDataset(state.tab).forEach(item => set.add(item.subject));
    const opts = ['<option value="all">كل المواد</option>'];
    Array.from(set).sort((a, b) => a.localeCompare(b, 'ar')).forEach(sub => {
      opts.push(`<option value="${esc(sub)}" ${state.subject === sub ? 'selected' : ''}>${esc(sub)}</option>`);
    });
    els.subject.innerHTML = opts.join('');
    if (!set.has(state.subject)) state.subject = 'all';
  }

  function renderKpis() {
    if (pageMode === 'worksheets') {
      const wsActive = DATA.WORKSHEETS.filter(x => x.scope === 'active').length;
      const wsArch = DATA.WORKSHEETS.filter(x => x.scope === 'archive').length;
      const actActive = DATA.ACTIVITIES.filter(x => x.scope === 'active').length;
      const actArch = DATA.ACTIVITIES.filter(x => x.scope === 'archive').length;
      els.kpiRow.innerHTML = `
        <div class="st-kpi teal"><span>أوراق عمل نشطة</span><strong>${wsActive}</strong></div>
        <div class="st-kpi sky"><span>أوراق عمل مؤرشفة</span><strong>${wsArch}</strong></div>
        <div class="st-kpi gold"><span>مهام وأنشطة نشطة</span><strong>${actActive}</strong></div>
        <div class="st-kpi violet"><span>مهام مؤرشفة</span><strong>${actArch}</strong></div>`;
      return;
    }
    if (pageMode === 'homework') {
      const hwActive = DATA.HOMEWORK.filter(x => x.scope === 'active');
      const hwArch = DATA.HOMEWORK.filter(x => x.scope === 'archive');
      const totalCorrect = DATA.HOMEWORK.reduce((s, x) => s + (x.correct || 0), 0);
      const totalQ = DATA.HOMEWORK.reduce((s, x) => s + (x.total || 0), 0);
      const pct = totalQ ? Math.round((totalCorrect / totalQ) * 100) : 0;
      els.kpiRow.innerHTML = `
        <div class="st-kpi sky"><span>واجبات اليوم</span><strong>${hwActive.length}</strong></div>
        <div class="st-kpi teal"><span>الواجبات المؤرشفة</span><strong>${hwArch.length}</strong></div>
        <div class="st-kpi gold"><span>نسبة الدقة</span><strong>${pct}%</strong></div>
        <div class="st-kpi violet"><span>إجابات صحيحة</span><strong>${totalCorrect}</strong></div>`;
      return;
    }
    const exActive = DATA.EXAMS.filter(x => x.scope === 'active').length;
    const exArch = DATA.EXAMS.filter(x => x.scope === 'archive').length;
    const withRep = DATA.EXAMS.filter(x => x.hasReport).length;
    const measCount = DATA.MEASUREMENTS.today.length + DATA.MEASUREMENTS.archive.length;
    els.kpiRow.innerHTML = `
      <div class="st-kpi violet"><span>اختبارات اليوم</span><strong>${exActive}</strong></div>
      <div class="st-kpi sky"><span>الاختبارات المنتهية</span><strong>${exArch}</strong></div>
      <div class="st-kpi teal"><span>بتقرير تفصيلي</span><strong>${withRep}</strong></div>
      <div class="st-kpi gold"><span>القياس والتقويم</span><strong>${measCount}</strong></div>`;
  }

  function renderTabs() {
    if (visibleTabs.length <= 1) {
      els.tabs.innerHTML = '';
      return;
    }
    els.tabs.innerHTML = visibleTabs.map(t => {
      const count = t.id === 'measurements'
        ? DATA.MEASUREMENTS.today.length
        : getTabDataset(t.id).filter(x => x.scope === 'active').length;
      const active = state.tab === t.id;
      return `
        <button type="button" class="te-tab ${active ? 'active' : ''}" data-st-tab="${t.id}" role="tab" aria-selected="${active}">
          <span>${esc(t.label)}</span>
          <span class="te-tab-dot ${count ? 'pending' : ''}">${count}</span>
        </button>`;
    }).join('');
  }

  function getFilteredItems() {
    const q = state.search.toLowerCase();
    return getTabDataset(state.tab).filter(item => {
      if (item.scope !== state.scope) return false;
      if (state.term !== 'all' && item.term !== state.term) return false;
      if (state.subject !== 'all' && item.subject !== state.subject) return false;
      if (q && !`${item.title} ${item.subject}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderAttachment(att) {
    if (!att) {
      return `<div class="te-attachment"><div><strong>لا يوجد مرفق</strong><span>لم يُرفق ملف إضافي</span></div></div>`;
    }
    return `
      <div class="te-attachment">
        <div><strong>${esc(att.name)}</strong><span>الحجم: ${esc(att.size)}</span></div>
        <button type="button" class="te-btn ghost" data-action="download" data-file="${esc(att.name)}">تحميل / معاينة الملف</button>
      </div>`;
  }

  function renderWorksheetOrActivityDetail(item) {
    const isArchive = item.scope === 'archive';
    const draftVal = drafts[item.id] || '';
    return `
      <div class="te-panel-head">
        <strong>${state.tab === 'worksheets' ? 'تفاصيل ورقة العمل' : 'تفاصيل المهمة / النشاط'}</strong>
        <span class="te-status ${isArchive ? 'approved' : 'pending'}">${isArchive ? 'مؤرشف (للمراجعة)' : 'نشط'}</span>
      </div>
      <div class="te-detail-body">
        <div class="te-detail-hero">
          <div>
            <h2>${esc(item.title)}</h2>
            <div class="te-detail-sub">
              <span>${esc(item.subject)}</span>
              <span>•</span>
              <span>تاريخ الإسناد: ${esc(item.assignedDate)}</span>
              <span>•</span>
              <span>موعد التسليم: ${esc(item.dueDate)}</span>
            </div>
          </div>
        </div>

        <div class="te-meta-row">
          <div class="te-meta-box"><div class="lbl">المادة</div><div class="val">${esc(item.subject)}</div></div>
          <div class="te-meta-box"><div class="lbl">تاريخ النشر</div><div class="val">${esc(item.assignedDate)}</div></div>
          <div class="te-meta-box"><div class="lbl">آخر موعد للتسليم</div><div class="val">${esc(item.dueDate)}</div></div>
        </div>

        ${item.details ? `<div class="te-block"><h3>التفاصيل</h3><p>${esc(item.details)}</p></div>` : ''}
        ${renderAttachment(item.attachment)}
      </div>

      ${isArchive ? '' : `
      <div class="te-review-box">
        <div class="te-review-head">
          <strong>رد نصي (مسودة تجريبية)</strong>
        </div>
        <textarea id="stReplyInput" placeholder="اكتب ردك أو إجابتك النصية للمعلم...">${esc(draftVal)}</textarea>
        <div class="te-review-actions">
          <button type="button" class="te-btn primary" data-action="save-draft">حفظ المسودة ✓</button>
          <button type="button" class="te-btn ghost" data-action="print">طباعة</button>
        </div>
      </div>`}`;
  }

  function renderHomeworkDetail(item) {
    const qHtml = (item.questions || []).length
      ? `<div class="st-q-list">${item.questions.map(q => `
          <div class="st-q-card ${q.studentIdx === q.correctIdx ? 'correct' : 'wrong'}">
            <div class="st-q-head">
              <strong>${q.num}. ${esc(q.text)}</strong>
              <span class="st-q-meta">${q.studentIdx === q.correctIdx ? '<span class="st-ans-right">✓ صحيح</span>' : '<span class="st-ans-wrong">✗ خطأ</span>'}</span>
            </div>
            <div class="st-options-list">
              ${q.options.map((opt, idx) => {
                const cls = idx === q.correctIdx ? 'is-correct' : (idx === q.studentIdx ? 'is-wrong' : '');
                const mark = idx === q.correctIdx ? ' ✓' : (idx === q.studentIdx ? ' (إجابتك)' : '');
                return `<div class="st-option ${cls}"><span>${esc(opt)}${mark}</span></div>`;
              }).join('')}
            </div>
          </div>`).join('')}</div>`
      : `<div class="te-empty"><strong>لا توجد أسئلة مفصلة</strong>تظهر فقط النتيجة الإجمالية لهذا الواجب المؤرشف.</div>`;

    return `
      <div class="te-panel-head">
        <strong>تقرير الإجابة — ${esc(item.subject)}</strong>
        <button type="button" class="te-nav-btn" data-action="print">طباعة التقرير</button>
      </div>
      <div class="te-detail-body">
        <div class="te-detail-hero">
          <div>
            <h2>${esc(item.title)}</h2>
            <div class="te-detail-sub">
              <span>${esc(item.subject)}</span>
              <span>•</span>
              <span>${esc(item.teacher)}</span>
              <span>•</span>
              <span>${esc(item.startDate)} إلى ${esc(item.endDate)}</span>
            </div>
          </div>
          <span class="te-status approved">تمت الإجابة</span>
        </div>

        <div class="te-meta-row">
          <div class="te-meta-box"><div class="lbl">الدرجة</div><div class="val">${item.score} من ${item.total}</div></div>
          <div class="te-meta-box"><div class="lbl">إجابات صحيحة</div><div class="val" style="color:var(--emerald-600);">${item.correct}</div></div>
          <div class="te-meta-box"><div class="lbl">إجابات خاطئة</div><div class="val" style="color:var(--crimson-600);">${item.wrong}</div></div>
        </div>

        <div class="te-block">
          <h3>نموذج الأسئلة وتقرير الإجابات</h3>
          ${qHtml}
        </div>
      </div>`;
  }

  function renderExamDetail(item) {
    const qHtml = item.hasReport && (item.questions || []).length
      ? `<div class="st-q-list">${item.questions.map(q => `
          <div class="st-q-card ${q.isCorrect ? 'correct' : 'wrong'}">
            <div class="st-q-head">
              <strong>${q.num}. ${esc(q.text)}</strong>
              <span class="st-q-meta">
                <span>(${q.weight} درجة)</span>
                ${q.isCorrect ? '<span class="st-ans-right">✓ صحيح</span>' : '<span class="st-ans-wrong">✗ خطأ</span>'}
              </span>
            </div>
            ${!q.isCorrect ? `
            <div class="st-q-answers">
              <span class="st-ans-wrong">إجابتك: ${esc(q.studentAnswer)}</span>
              <span class="st-ans-right">الإجابة الصحيحة: ${esc(q.correctAnswer)}</span>
            </div>` : ''}
          </div>`).join('')}</div>`
      : `<div class="te-empty"><strong>لا يتوفر تقرير تفصيلي</strong>هذا الاختبار يعرض النتيجة/التاريخ فقط في النظام الأصلي.</div>`;

    return `
      <div class="te-panel-head">
        <strong>التقرير التفصيلي للاختبار الإلكتروني</strong>
        <button type="button" class="te-nav-btn" data-action="print">طباعة التقرير</button>
      </div>
      <div class="te-detail-body">
        <div class="te-detail-hero">
          <div>
            <h2>${esc(item.title)}</h2>
            <div class="te-detail-sub">
              <span>${esc(item.subject)}</span>
              <span>•</span>
              <span>${esc(item.gradeLabel)}</span>
              <span>•</span>
              <span>تاريخ الاختبار: ${esc(item.date)}</span>
            </div>
          </div>
          ${item.score !== null ? `<span class="te-status approved">${item.score} / ${item.total}</span>` : `<span class="te-status">منتهي</span>`}
        </div>

        ${item.score !== null ? `
        <div class="te-meta-row">
          <div class="te-meta-box"><div class="lbl">الدرجة النهائية</div><div class="val">${item.score} من ${item.total}</div></div>
          <div class="te-meta-box"><div class="lbl">إجابات صحيحة</div><div class="val" style="color:var(--emerald-600);">${item.correct}</div></div>
          <div class="te-meta-box"><div class="lbl">إجابات خاطئة</div><div class="val" style="color:var(--crimson-600);">${item.wrong}</div></div>
        </div>` : ''}

        <div class="te-block">
          <h3>مراجعة الأسئلة</h3>
          ${qHtml}
        </div>
      </div>`;
  }

  function renderMeasurements() {
    els.workspace.hidden = true;
    els.measureView.hidden = false;
    const rows = state.scope === 'archive' ? DATA.MEASUREMENTS.archive : DATA.MEASUREMENTS.today;
    const cols = state.scope === 'archive'
      ? ['كود الاختبار', 'عنوان الاختبار', 'المادة', 'تاريخ الاختبار', 'الدرجة', 'إجابات صحيحة', 'إجابات خاطئة']
      : ['كود الاختبار', 'عنوان الاختبار', 'المادة', 'البدء', 'حالة الاختبار', 'موعد الاختبار'];

    els.measureView.innerHTML = `
      <div class="st-measure-head">
        <strong>${state.scope === 'archive' ? 'اختبارات القياس والتقويم المنتهية' : 'اختبارات القياس والتقويم لليوم'}</strong>
        <div class="te-mini-seg" id="stMeasureScope">
          <button type="button" class="${state.scope === 'active' ? 'active' : ''}" data-mscope="active">اليوم (${DATA.MEASUREMENTS.today.length})</button>
          <button type="button" class="${state.scope === 'archive' ? 'active' : ''}" data-mscope="archive">المنتهية (${DATA.MEASUREMENTS.archive.length})</button>
        </div>
      </div>
      <div class="st-measure-body">
        <div class="te-table-wrap">
          <table class="te-table">
            <thead><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr></thead>
            <tbody>
              ${rows.length
                ? rows.map(r => `<tr>${cols.map(() => '<td>—</td>').join('')}</tr>`).join('')
                : `<tr><td colspan="${cols.length}" style="text-align:center;padding:28px;color:var(--ink-3);">لا توجد اختبارات قياس وتقويم مسجلة في هذا العرض حاليًا.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function render() {
    renderKpis();
    renderTabs();

    if (state.tab === 'measurements') {
      renderMeasurements();
      return;
    }

    if (els.workspace) els.workspace.hidden = false;
    if (els.measureView) els.measureView.hidden = true;
    els.scopeFilter.querySelectorAll('button').forEach(b => {
      b.classList.toggle('active', b.dataset.scope === state.scope);
    });

    const items = getFilteredItems();
    const tabLabel = DATA.TABS.find(t => t.id === state.tab)?.label || '';
    els.listTitle.textContent = `${tabLabel} (${items.length})`;

    if (!items.length) {
      state.selectedId = null;
      els.list.innerHTML = `<div class="te-empty"><strong>لا توجد عناصر</strong>${state.scope === 'active' ? 'جرّب التبديل إلى «الأرشيف» لمراجعة العناصر السابقة.' : 'لا توجد عناصر مؤرشفة مطابقة للفلاتر الحالية.'}</div>`;
      els.detail.innerHTML = `<div class="te-empty"><strong>لا يوجد عنصر محدد</strong>اختر تبويبًا آخر أو غيّر حالة الفلتر.</div>`;
      return;
    }

    if (!items.some(i => i.id === state.selectedId)) {
      state.selectedId = items[0].id;
    }

    els.list.innerHTML = items.map(item => {
      const dateStr = item.dueDate || item.endDate || item.date || '';
      let badge = '';
      if (state.tab === 'homework' || (state.tab === 'exams' && item.score !== null)) {
        badge = `<span class="te-status approved">${item.score}/${item.total}</span>`;
      } else if (item.scope === 'archive') {
        badge = `<span class="te-status">أرشيف</span>`;
      } else {
        badge = `<span class="te-status pending">نشط</span>`;
      }
      return `
        <button type="button" class="te-list-item ${item.id === state.selectedId ? 'active' : ''}" data-item-id="${item.id}">
          <span class="te-item-title">${esc(item.title)}</span>
          <span class="te-item-sub">
            <span>${esc(item.subject)} • ${esc(dateStr)}</span>
            ${badge}
          </span>
        </button>`;
    }).join('');

    const current = items.find(i => i.id === state.selectedId);
    if (!current) return;
    if (state.tab === 'worksheets' || state.tab === 'activities') {
      els.detail.innerHTML = renderWorksheetOrActivityDetail(current);
    } else if (state.tab === 'homework') {
      els.detail.innerHTML = renderHomeworkDetail(current);
    } else if (state.tab === 'exams') {
      els.detail.innerHTML = renderExamDetail(current);
    }
  }

  /* ---------- Event Delegation ---------- */
  function switchTab(tabId) {
    if (!visibleTabIds.includes(tabId)) return;
    state.tab = tabId;
    state.selectedId = null;
    if (tabId === 'exams') {
      state.scope = DATA.EXAMS.some(x => x.scope === 'active') ? 'active' : 'archive';
    } else {
      state.scope = 'active';
    }
    populateSubjects();
    render();
  }

  els.tabs.addEventListener('click', e => {
    const btn = e.target.closest('[data-st-tab]');
    if (btn) switchTab(btn.dataset.stTab);
  });
  document.querySelectorAll('[data-nav-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.navTab));
  });

  els.scopeFilter.addEventListener('click', e => {
    const btn = e.target.closest('[data-scope]');
    if (!btn) return;
    state.scope = btn.dataset.scope;
    state.selectedId = null;
    render();
  });

  if (els.measureView) {
    els.measureView.addEventListener('click', e => {
      const btn = e.target.closest('[data-mscope]');
      if (!btn) return;
      state.scope = btn.dataset.mscope;
      renderMeasurements();
    });
  }

  let searchTimer = null;
  els.search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.search = els.search.value.trim(); render(); }, 150);
  });

  els.subject.addEventListener('change', () => {
    state.subject = els.subject.value;
    state.selectedId = null;
    render();
  });

  els.term.addEventListener('change', () => {
    state.term = els.term.value;
    state.selectedId = null;
    render();
  });

  els.list.addEventListener('click', e => {
    const btn = e.target.closest('[data-item-id]');
    if (!btn) return;
    state.selectedId = btn.dataset.itemId;
    render();
  });

  els.detail.addEventListener('click', e => {
    const act = e.target.closest('[data-action]');
    if (!act) return;
    const action = act.dataset.action;
    if (action === 'download') return showToast(`معاينة تجريبية للمرفق: ${act.dataset.file}`);
    if (action === 'print') { window.print(); return; }
    if (action === 'save-draft' && state.selectedId) {
      const box = document.getElementById('stReplyInput');
      drafts[state.selectedId] = (box?.value || '').trim();
      saveDrafts();
      showToast('تم حفظ المسودة محليًا ✓');
    }
  });

  if (state.tab === 'exams' && !params.get('scope') && !DATA.EXAMS.some(x => x.scope === 'active')) {
    state.scope = 'archive';
  }
  populateSubjects();
  render();
})();
