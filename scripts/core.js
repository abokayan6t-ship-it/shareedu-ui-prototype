(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let toastTimer = null;
  let gsapPromise = null;

  function ensureGsap() {
    if (gsapPromise) return gsapPromise;
    gsapPromise = loadScript('vendor/gsap.min.js', 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js')
      .then(() => loadScript('vendor/Flip.min.js', 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/Flip.min.js'))
      .then(() => {
        if (window.gsap && window.Flip) gsap.registerPlugin(Flip);
      })
      .catch(() => {});
    return gsapPromise;
  }

  function loadScript(localSrc, cdnSrc) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = localSrc;
      s.onload = resolve;
      s.onerror = () => {
        if (!cdnSrc) { reject(new Error('Failed to load ' + localSrc)); return; }
        const fallback = document.createElement('script');
        fallback.src = cdnSrc;
        fallback.onload = resolve;
        fallback.onerror = reject;
        document.head.appendChild(fallback);
      };
      document.head.appendChild(s);
    });
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function bindSpotlight(selector) {
    if (reducedMotion) return;
    document.querySelectorAll(selector).forEach((el) => {
      if (el.dataset.spotlightBound) return;
      el.dataset.spotlightBound = '1';
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

  function closeDrawer() {
    const drawer = document.getElementById('teacherDrawer') || document.getElementById('lessonDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    if (drawer) {
      if (drawer.contains(document.activeElement) && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (backdrop) backdrop.classList.remove('open');
  }

  function openDrawerShell(opts) {
    const drawer = document.getElementById('teacherDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const body = document.getElementById('drawerBody');
    const footer = document.getElementById('drawerFooter');
    if (!drawer || !backdrop || !body) return;

    const avatar = document.getElementById('drawerAvatar');
    const nameEl = document.getElementById('drawerName');
    const metaEl = document.getElementById('drawerMeta');

    if (avatar) {
      avatar.textContent = opts.avatarText || 'ش';
      avatar.style.background = opts.avatarBg || 'var(--ocean-900)';
      avatar.style.color = opts.avatarColor || '#7DD3FC';
    }
    if (nameEl) nameEl.textContent = opts.title || '';
    if (metaEl) metaEl.textContent = opts.subtitle || '';
    body.innerHTML = opts.bodyHtml || '';

    if (footer) {
      footer.style.display = opts.hideFooter ? 'none' : 'grid';
    }

    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');

    if (window.gsap && !reducedMotion) {
      gsap.fromTo(
        '#drawerBody > *',
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  function initSidebarAndTopbar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const dockCollapseBtn = document.getElementById('dockCollapseBtn');
    const profileBtn = document.getElementById('profileBtn');
    const profileDropdown = document.getElementById('profileDropdown');
    const notifToggle = document.getElementById('notifToggle');
    const notifBadge = document.getElementById('notifBadge');

    if (sidebar && sidebarBackdrop) {
      const syncMobileSidebar = () => {
        if (window.innerWidth <= 860 && !sidebar.classList.contains('collapsed')) {
          sidebarBackdrop.classList.add('open');
        } else {
          sidebarBackdrop.classList.remove('open');
        }
      };

      const toggleSidebarState = () => {
        sidebar.classList.toggle('collapsed');
        syncMobileSidebar();
      };

      if (window.innerWidth <= 860) sidebar.classList.add('collapsed');
      if (sidebarToggle) sidebarToggle.addEventListener('click', toggleSidebarState);
      if (dockCollapseBtn) dockCollapseBtn.addEventListener('click', toggleSidebarState);
      sidebarBackdrop.addEventListener('click', () => {
        sidebar.classList.add('collapsed');
        sidebarBackdrop.classList.remove('open');
      });
      window.addEventListener('resize', () => {
        if (window.innerWidth > 860) sidebarBackdrop.classList.remove('open');
      });
    }

    if (profileBtn && profileDropdown) {
      profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = profileDropdown.classList.toggle('open');
        profileBtn.setAttribute('aria-expanded', String(isOpen));
      });
      document.addEventListener('click', () => {
        profileDropdown.classList.remove('open');
        profileBtn.setAttribute('aria-expanded', 'false');
      });
    }

    if (notifToggle && notifBadge) {
      notifToggle.addEventListener('click', () => {
        const active = notifToggle.getAttribute('aria-pressed') === 'true';
        notifToggle.setAttribute('aria-pressed', String(!active));
        notifBadge.textContent = !active ? 'مفعّلة' : 'متوقفة';
        showToast(!active ? 'تم تفعيل الإشعارات الفورية' : 'تم إيقاف الإشعارات الفورية');
      });
    }

    const drawerClose = document.getElementById('drawerClose');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  window.ShareEduCore = {
    reducedMotion,
    loadScript,
    ensureGsap,
    showToast,
    bindSpotlight,
    openDrawerShell,
    closeDrawer,
    initSidebarAndTopbar
  };
  window.showToast = showToast;
  window.closeDrawer = closeDrawer;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSidebarAndTopbar);
  } else {
    initSidebarAndTopbar();
  }
})();
