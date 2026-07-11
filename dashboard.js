document.addEventListener('DOMContentLoaded', () => {
  const summary = document.getElementById('dashboard-summary');
  const grid = document.getElementById('dashboard-grid');

  function loadProfile() {
    return window.loadWellnessData ? window.loadWellnessData('habitflow-health-profile') || {} : {};
  }

  function loadMoodEntries() {
    return JSON.parse(localStorage.getItem('habitflow-mood-log') || '[]');
  }

  function getLatestMood() {
    const entries = loadMoodEntries();
    return entries[entries.length - 1] || null;
  }

  function getBmi(profile) {
    const h = Number(profile.height) / 100;
    if (!profile.weight || !profile.height || h <= 0) return null;
    return Number((profile.weight / (h * h)).toFixed(1));
  }

  function render() {
    const profile = loadProfile();
    const streak = typeof window.getCurrentStreak === 'function' ? window.getCurrentStreak() : Number(localStorage.getItem('currentStreak') || 0);
    const completedToday = Object.values(JSON.parse(localStorage.getItem('habitCompletions') || '{}')).flat().length;
    const latestMood = getLatestMood();
    const bmi = getBmi(profile);
    const coachTip = localStorage.getItem('habitflow-ai-plan') || 'Keep your routine light and steady today.';

    summary.innerHTML = `
      <div class="stats-grid">
        <article class="stat-card">
          <h3>Current streak</h3>
          <div class="stat-number">${streak}</div>
          <div class="stat-highlight">Days of consistency</div>
        </article>
        <article class="stat-card">
          <h3>Habits completed</h3>
          <div class="stat-number">${completedToday}</div>
          <div class="stat-highlight">Tracked today</div>
        </article>
        <article class="stat-card">
          <h3>BMI snapshot</h3>
          <div class="stat-number">${bmi ? bmi : '—'}</div>
          <div class="stat-highlight">${profile.weight && profile.height ? 'Based on your latest profile' : 'Add your health metrics'}</div>
        </article>
      </div>
    `;

    grid.innerHTML = `
      <article class="dash-card">
        <h3>Latest mood</h3>
        <strong>${latestMood ? latestMood.mood : 'No check-in yet'}</strong>
        <p>${latestMood ? latestMood.note || 'You logged your mood successfully.' : 'Track your mood to build better awareness.'}</p>
      </article>
      <article class="dash-card">
        <h3>AI coach tip</h3>
        <strong>${coachTip.slice(0, 42)}${coachTip.length > 42 ? '…' : ''}</strong>
        <p>Fresh guidance based on your current goals and wellness profile.</p>
      </article>
      <article class="dash-card">
        <h3>Health profile</h3>
        <strong>${profile.age ? `${profile.age} years` : 'Set your age'}</strong>
        <p>${profile.weight ? `${profile.weight} kg • ${profile.height} cm` : 'Add your height and weight to unlock deeper insights.'}</p>
      </article>
      <article class="dash-card">
        <h3>Wellness focus</h3>
        <strong>${profile.goalWeight ? `Goal ${profile.goalWeight} kg` : 'Create a goal'}</strong>
        <p>${profile.notes ? profile.notes : 'A small note can keep motivation strong.'}</p>
      </article>
    `;
  }

  render();
});
