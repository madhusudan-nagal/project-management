// read a saved LIST; if it's missing or broken, use the fallback
export function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    localStorage.removeItem(key);
    return fallback;
  }
}

// read a saved OBJECT (like preferences); if missing or broken, use the fallback
export function loadObject(key, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed
      : fallback;
  } catch {
    return fallback;
  }
}

// save any value in LocalStorage
export function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
