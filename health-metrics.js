document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('health-form');
  const bmiValue = document.getElementById('bmi-value');
  const bmiRange = document.getElementById('bmi-range');
  const activityValue = document.getElementById('activity-value');
  const summary = document.getElementById('health-summary');

  function getProfile() {
    const stored = window.loadWellnessData ? window.loadWellnessData('habitflow-health-profile') : null;
    return {
      age: '',
      height: '',
      weight: '',
      goalWeight: '',
      activity: 'moderate',
      notes: '',
      ...(stored || {})
    };
  }

  function setForm(profile) {
    document.getElementById('age').value = profile.age || '';
    document.getElementById('height').value = profile.height || '';
    document.getElementById('weight').value = profile.weight || '';
    document.getElementById('goalWeight').value = profile.goalWeight || '';
    document.getElementById('activity').value = profile.activity || 'moderate';
    document.getElementById('notes').value = profile.notes || '';
  }

  function calculateBmi(weight, height) {
    const h = Number(height) / 100;
    if (!weight || !height || h <= 0) return null;
    return Number((weight / (h * h)).toFixed(1));
  }

  function getBmiStatus(bmi) {
    if (bmi === null) return 'Add your measurements to view BMI.';
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Healthy range';
    if (bmi < 30) return 'Overweight';
    return 'High BMI';
  }

  function renderProfile(profile) {
    const bmi = calculateBmi(profile.weight, profile.height);
    bmiValue.textContent = bmi ? `${bmi}` : '—';
    bmiRange.textContent = bmi ? `${getBmiStatus(bmi)} • 18.5–24.9` : '—';
    activityValue.textContent = profile.activity ? profile.activity.replace(/(^|\s)(\w)/g, m => m.toUpperCase()) : '—';

    const suggestion = bmi !== null
      ? bmi < 18.5
        ? 'Aim for a small nutrition boost and consistent strength training.'
        : bmi < 25
          ? 'Keep up the balanced routine and hydration habits.'
          : 'Focus on gradual movement, portion control, and sleep quality.'
      : 'Add height and weight to unlock tailored guidance.';

    summary.innerHTML = `
      <div class="stats-grid">
        <article class="stat-card">
          <h3>Current goal</h3>
          <div class="stat-number">${profile.goalWeight ? `${profile.goalWeight} kg` : 'Set goal'}</div>
          <div class="stat-highlight">${profile.notes ? profile.notes : 'Add a note to track progress.'}</div>
        </article>
        <article class="stat-card">
          <h3>Suggested focus</h3>
          <div class="stat-number">${profile.activity ? profile.activity.replace(/(^|\s)(\w)/g, m => m.toUpperCase()) : 'Balanced'}</div>
          <div class="stat-highlight">${suggestion}</div>
        </article>
        <article class="stat-card">
          <h3>Firebase ready</h3>
          <div class="stat-number">On</div>
          <div class="stat-highlight">Your profile is stored locally and can sync when Firebase is connected.</div>
        </article>
      </div>
    `;
  }

  const profile = getProfile();
  setForm(profile);
  renderProfile(profile);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nextProfile = {
      age: document.getElementById('age').value,
      height: document.getElementById('height').value,
      weight: document.getElementById('weight').value,
      goalWeight: document.getElementById('goalWeight').value,
      activity: document.getElementById('activity').value,
      notes: document.getElementById('notes').value
    };

    if (window.saveWellnessData) {
      window.saveWellnessData('habitflow-health-profile', nextProfile);
    }
    if (window.syncWellnessData) {
      window.syncWellnessData('habitflow-health-profile', nextProfile).catch(() => {});
    }

    renderProfile(nextProfile);
    if (window.showToast) {
      window.showToast('Health profile updated', 'Your wellness plan is ready to use.', 'success');
    }
  });
});
