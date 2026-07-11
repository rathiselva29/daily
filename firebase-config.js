window.saveWellnessData = function (key, value) {
  localStorage.setItem(key, JSON.stringify(value));
};

window.loadWellnessData = function (key) {
  const stored = localStorage.getItem(key);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch (error) {
    return null;
  }
};

window.syncWellnessData = async function (key, value) {
  const data = { key, value, updatedAt: new Date().toISOString() };
  try {
    if (window.firebase && window.firebase.database) {
      await window.firebase.database().ref('habitflow').child(key).set(data);
    }
  } catch (error) {
    console.warn('Firebase sync skipped:', error);
  }
};
