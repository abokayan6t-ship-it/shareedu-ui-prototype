(function () {
  'use strict';

  const core = window.ShareEduCore;
  const urgentCard = document.querySelector('.ops-card');
  if (!urgentCard) return;

  const urgentTeacherTask = document.getElementById('urgentTeacherTask');
  if (urgentTeacherTask) {
    urgentTeacherTask.addEventListener('click', () => {
      if (window.ShareEduPerf && typeof window.ShareEduPerf.openDrawer === 'function') {
        window.ShareEduPerf.openDrawer('عاصم عبدالله عبدالمحسن محمد');
      } else if (core) {
        core.openDrawerShell({
          title: 'عاصم عبدالله عبدالمحسن محمد',
          subtitle: 'لغتي الخالدة — بحاجة لدعم عاجل (المتوسط 70% — تحضير متأخر)',
          avatarText: 'ع',
          hideFooter: true,
          bodyHtml: `
            <div class="drawer-scores">
              <div class="drawer-score-box"><div class="lbl">التحضير</div><div class="val">68%</div></div>
              <div class="drawer-score-box"><div class="lbl">الحصص</div><div class="val">72%</div></div>
            </div>
            <div class="drawer-checks">
              <div class="check-row"><div><strong>إجراء متابعة عاجل</strong><span class="sub">مراجعة التحضير المتأخر وتنسيق زيارة صفية</span></div><button class="mini-approve-btn" type="button" onclick="showToast('تم إرسال إشعار متابعة عاجل للمعلم')">متابعة</button></div>
            </div>
          `
        });
      }
    });
  }

  // Fallback if bento-tools.js is not loaded on a school page that includes urgent-tasks only
  document.querySelectorAll('.ops-card [data-tool="lessons"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (window.ShareEduBento && typeof window.ShareEduBento.openToolDrawer === 'function') {
        window.ShareEduBento.openToolDrawer('lessons');
      } else if (core) {
        core.showToast('تم فتح قائمة الدروس المرئية المرفوعة للمراجعة (5 دروس)');
      }
    });
  });

  if (core) core.bindSpotlight('.task-card');
})();
