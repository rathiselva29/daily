document.addEventListener('DOMContentLoaded', () => {
  const shell = document.getElementById('app-shell');
  if (!shell) return;
  fetch('/src/components/bottom-nav.html')
    .then((response) => response.text())
    .then((html) => {
      shell.innerHTML = html;
      if (window.HabitFlowApp) window.HabitFlowApp.initBottomNav();
    });
});
