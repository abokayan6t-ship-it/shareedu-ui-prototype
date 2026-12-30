(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let toastTimer = null;
  let gsapPromise = null;

  function loadScript(localSrc, cdnSrc) {
    return new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = localSrc;
      s.onload = resolve;
      s.onerror = () => {
        if (!cdnSrc) { resolve(); return; }
        const fb = document.createElement('script');
        fb.src = cdnSrc;
        fb.onload = resolve;
        fb.onerror = resolve;
        document.head.appendChild(fb);
      };
      document.head.appendChild(s);
    });
  }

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
    const footer = drawer ? drawer.querySelector('.drawer-footer') : null;
    if (!drawer || !backdrop || !body) return;

    const avatar = document.getElementById('drawerAvatar');
    const nameEl = document.getElementById('drawerName');
    const subEl = document.getElementById('drawerSub') || document.getElementById('drawerMeta');
    const notifyBtn = document.getElementById('drawerNotifyBtn');
    const evalBtn = document.getElementById('drawerEvalBtn');

    if (avatar) avatar.textContent = opts.avatarText || 'ش';
    if (nameEl) nameEl.textContent = opts.title || '';
    if (subEl) subEl.textContent = opts.subtitle || '';
    body.innerHTML = opts.bodyHtml || '';

    if (notifyBtn) {
      if (opts.notifyText) notifyBtn.textContent = opts.notifyText;
      notifyBtn.onclick = opts.onNotify || null;
    }
    if (evalBtn) {
      if (opts.evalText) evalBtn.textContent = opts.evalText;
      evalBtn.onclick = opts.onEval || null;
    }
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
        { y: 0, opacity: 1, stagger: 0.05, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  const THEME_KEY = 'shareedu_theme';

  function getTheme() {
    try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; }
    catch { return 'light'; }
  }

  function applyTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* ignore */ }
    document.querySelectorAll('.theme-toggle-btn').forEach((btn) => {
      const isDark = next === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('title', isDark ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن');
      btn.setAttribute('aria-label', isDark ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن');
    });
    window.dispatchEvent(new CustomEvent('shareedu:themechange', { detail: { theme: next } }));
    return next;
  }

  function toggleTheme(event) {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    const supportsVT = typeof document.startViewTransition === 'function' && !reducedMotion;
    if (!supportsVT) return applyTheme(next);

    let x = window.innerWidth / 2;
    let y = 36;
    const trigger = event && event.currentTarget ? event.currentTarget : document.querySelector('.theme-toggle-btn');
    if (trigger && typeof trigger.getBoundingClientRect === 'function') {
      const rect = trigger.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      applyTheme(next);
    });
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 520,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)'
        }
      );
    }).catch(() => {});
    return next;
  }

  function injectThemeToggle() {
    const topbarEnd = document.querySelector('.topbar-end');
    if (!topbarEnd || topbarEnd.querySelector('.theme-toggle-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle-btn';
    btn.innerHTML =
      '<span class="icon-moon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></span>' +
      '<span class="icon-sun" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></span>';
    btn.addEventListener('click', toggleTheme);
    topbarEnd.insertBefore(btn, topbarEnd.firstChild);
    applyTheme(getTheme());
  }

  function initSidebarAndTopbar() {
    injectThemeToggle();
    const sidebar = document.getElementById('sidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const dockCollapseBtn = document.getElementById('dockCollapseBtn');
    const profileBtn = document.getElementById('profileBtn');
    const profileMenu = document.getElementById('profileMenu') || document.getElementById('profileDropdown');
    const notifToggle = document.getElementById('notifToggle');

    if (sidebar && sidebarBackdrop) {
      const isMobileView = () => window.innerWidth <= 860;
      const syncMobileSidebar = () => {
        if (isMobileView()) {
          sidebar.classList.add('collapsed');
          if (sidebarToggle) sidebarToggle.setAttribute('aria-expanded', 'false');
          sidebarBackdrop.classList.remove('open');
        } else {
          sidebarBackdrop.classList.remove('open');
        }
      };

      const toggleSidebarState = () => {
        const collapsed = sidebar.classList.toggle('collapsed');
        if (sidebarToggle) sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
        if (isMobileView()) sidebarBackdrop.classList.toggle('open', !collapsed);
      };

      syncMobileSidebar();
      if (sidebarToggle) sidebarToggle.addEventListener('click', toggleSidebarState);
      if (dockCollapseBtn) dockCollapseBtn.addEventListener('click', toggleSidebarState);
      sidebarBackdrop.addEventListener('click', () => {
        sidebar.classList.add('collapsed');
        if (sidebarToggle) sidebarToggle.setAttribute('aria-expanded', 'false');
        sidebarBackdrop.classList.remove('open');
      });
      window.addEventListener('resize', () => {
        if (!isMobileView()) sidebarBackdrop.classList.remove('open');
      });
    }

    if (profileBtn && profileMenu) {
      profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = profileMenu.classList.toggle('open');
        profileBtn.setAttribute('aria-expanded', String(isOpen));
      });
      document.addEventListener('click', (e) => {
        if (!profileMenu.contains(e.target) && e.target !== profileBtn) {
          profileMenu.classList.remove('open');
          profileBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    if (notifToggle) {
      notifToggle.addEventListener('click', () => {
        const curr = notifToggle.getAttribute('aria-pressed') === 'true';
        notifToggle.setAttribute('aria-pressed', String(!curr));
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
    initSidebarAndTopbar,
    getTheme,
    applyTheme,
    toggleTheme
  };
  window.showToast = showToast;
  window.closeDrawer = closeDrawer;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSidebarAndTopbar);
  } else {
    initSidebarAndTopbar();
  }
})();
