document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('coach-form');
  const input = document.getElementById('coach-input');
  const response = document.getElementById('coach-response');
  const intro = document.getElementById('coach-intro');
  const grid = document.getElementById('coach-grid');

  function loadProfile() {
    return window.loadWellnessData ? window.loadWellnessData('habitflow-health-profile') || {} : {};
  }

  function buildPlan(message) {
    const profile = loadProfile();
    const weight = profile.weight ? `Your current weight is ${profile.weight} kg.` : '';
    const age = profile.age ? `You are ${profile.age} years old.` : '';
    const activity = profile.activity ? `Your activity level is ${profile.activity}.` : '';
    const firstLine = message.trim() ? `You shared: “${message.trim()}”` : 'You shared a quick wellness check-in.';
    return `${firstLine}\n\n${weight} ${age} ${activity}\n\nSuggested plan: take a 10-minute walk, drink a glass of water, and keep your meals simple today. If your energy feels low, prioritize rest and breathing before adding extra exercise.`;
  }

  function renderCards() {
    grid.innerHTML = `
      <article class="coach-card">
        <h3>Focus for today</h3>
        <ul>
          <li>Hydrate regularly</li>
          <li>Move for 10–15 minutes</li>
          <li>Keep meals balanced</li>
        </ul>
      </article>
      <article class="coach-card">
        <h3>Recovery tips</h3>
        <ul>
          <li>Practice slow breathing</li>
          <li>Get light exposure outdoors</li>
          <li>Protect your sleep window</li>
        </ul>
      </article>
    `;
  }

  const plan = buildPlan('');
  intro.textContent = plan.split('\n\n')[2] || 'Your coach is ready to help.';
  response.innerHTML = '<div class="helper-text">Submit a short note for a personalized suggestion.</div>';
  renderCards();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = input.value.trim();
    const advice = buildPlan(message);
    response.innerHTML = `<div class="glass-card" style="padding:1rem;border-radius:16px;">${advice.replace(/\n/g, '<br>')}</div>`;
    localStorage.setItem('habitflow-ai-plan', advice.split('\n\n')[2] || 'Keep your routine light and steady today.');
    if (window.showToast) {
      window.showToast('AI coach updated', 'Your coach plan is ready.', 'success');
    }
  });
});
