document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric' });
  const todayLabel = document.getElementById('today-label');
  if (todayLabel) todayLabel.textContent = today;

  const progressCircle = document.querySelector('[data-progress-ring]');
  if (progressCircle) {
    progressCircle.style.setProperty('--progress', '72%');
  }

  const quote = document.getElementById('motivation-quote');
  if (quote) {
    quote.textContent = 'Small steps every day create lasting change.';
  }

  if (window.HabitFlowApp) window.HabitFlowApp.initBottomNav();
});
