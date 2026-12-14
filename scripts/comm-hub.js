(function () {
  'use strict';

  const core = window.ShareEduCore;
  const quickItems = document.querySelectorAll('.quick-item');
  if (!quickItems.length) return;

  if (core) core.bindSpotlight('.quick-item');
})();
