(function () {
  'use strict';

  const core = window.ShareEduCore;
  const urgentCard = document.querySelector('.ops-card');
  if (!urgentCard) return;

  const urgentTeacherTask = document.getElementById('urgentTeacherTask');
  if (urgentTeacherTask) {
    urgentTeacherTask.addEventListener('click', () => {
      window.location.href = 'teacher-entries.html?teacher=asim&tab=prep';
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
