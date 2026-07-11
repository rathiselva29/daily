document.addEventListener('DOMContentLoaded', () => {
  const appShell = document.getElementById('app-shell');
  const pageTarget = document.getElementById('page-target');

  function renderPage(page) {
    const pages = {
      home: '/src/pages/home/home-page.html',
      habits: '/src/pages/habits/habits-page.html',
      statistics: '/src/pages/statistics/statistics-page.html',
      ai: '/src/pages/ai/ai-page.html',
      profile: '/src/pages/profile/profile-page.html',
      notifications: '/src/pages/notifications/notifications-page.html',
      achievements: '/src/pages/achievements/achievements-page.html'
    };

    const path = pages[page] || pages.home;
    fetch(path)
      .then((response) => response.text())
      .then((html) => {
        if (pageTarget) pageTarget.innerHTML = html;
        document.dispatchEvent(new CustomEvent('app:page-rendered', { detail: { page } }));
      })
      .catch(() => {
        if (pageTarget) pageTarget.innerHTML = '<div class="glass-card card--padded">Unable to load this section.</div>';
      });
  }

  const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
  const pageMap = {
    index: 'home',
    habits: 'habits',
    progress: 'statistics',
    'ai-coach': 'ai',
    dashboard: 'profile',
    'mood-tracker': 'notifications'
  };

  renderPage(pageMap[currentPage] || 'home');
  if (appShell) appShell.innerHTML += '<div class="bottom-nav-placeholder"></div>';
});
