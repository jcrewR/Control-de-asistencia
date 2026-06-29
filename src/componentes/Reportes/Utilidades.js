// =========================
// Funciones de utilidad globales
// =========================

// Formatea fecha/hora ISO a formato local
export function formatDateTime(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return iso;
  }
}

// Genera un ID único
export function uid() {
  return Date.now() + "-" + Math.random().toString(16).slice(2);
}

// Obtiene datos del localStorage
export function getData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// Guarda datos en localStorage
export function setData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
