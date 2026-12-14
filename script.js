(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.querySelector('.desktop-nav');
  const progress = document.getElementById('scrollProgress');

  // Theme toggle
  const syncThemeButton = () => {
    const light = root.dataset.theme === 'light';
    if (themeIcon) themeIcon.textContent = light ? '☾' : '☼';
    themeToggle?.setAttribute(
      'aria-label',
      light ? 'Switch to dark theme' : 'Switch to light theme'
    );
  };

  syncThemeButton();

  themeToggle?.addEventListener('click', () => {
    root.dataset.theme =
      root.dataset.theme === 'light' ? 'dark' : 'light';

    localStorage.setItem('ts-theme', root.dataset.theme);
    syncThemeButton();
  });

  // Mobile navigation
  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute(
      'aria-label',
      open ? 'Close navigation' : 'Open navigation'
    );
  });

  nav?.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    })
  );

  // Scroll reveal animations
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }),
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item =>
      item.classList.add('is-visible')
    );
  }

  // Scroll progress indicator
  const updateProgress = () => {
    const max =
      document.documentElement.scrollHeight - window.innerHeight;

    const value =
      max > 0 ? (window.scrollY / max) * 100 : 0;

    if (progress) {
      progress.style.width = `${value}%`;
    }
  };

  window.addEventListener('scroll', updateProgress, {
    passive: true
  });

  updateProgress();

  // Automatic copyright year
  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();