// Display settings, saved in this browser only (localStorage). Nothing is sent anywhere.
// Saved values are untrusted input: anything not on the allow-list falls back to the default.

export const STORAGE_KEY = "mercados.settings.v1";

export const OPTIONS = {
  theme: ["system", "dark", "light", "contrast"],
  textSize: ["normal", "large", "xlarge"],
  reduceMotion: [false, true],
};

export const DEFAULTS = Object.fromEntries(Object.entries(OPTIONS).map(([k, v]) => [k, v[0]]));

export const LABELS = {
  theme: { system: "Match device", dark: "Dark", light: "Light", contrast: "High contrast" },
  textSize: { normal: "Default", large: "Large", xlarge: "Extra large" },
};

export function sanitizeSettings(raw) {
  const safe = { ...DEFAULTS };
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return safe;
  for (const key of Object.keys(OPTIONS)) {
    if (Object.hasOwn(raw, key) && OPTIONS[key].includes(raw[key])) safe[key] = raw[key];
  }
  return safe;
}

export function loadSettings(storage = globalThis.localStorage) {
  try {
    const text = storage?.getItem(STORAGE_KEY);
    if (!text || text.length > 1000) return { ...DEFAULTS };
    return sanitizeSettings(JSON.parse(text));
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(settings, storage = globalThis.localStorage) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(sanitizeSettings(settings)));
  } catch {
    // Storage blocked or full: settings just won't persist.
  }
}

export function applySettings(settings, root = globalThis.document?.documentElement) {
  if (!root) return;
  const s = sanitizeSettings(settings);
  if (s.theme === "system") delete root.dataset.theme;
  else root.dataset.theme = s.theme;
  root.dataset.text = s.textSize;
  root.dataset.motion = s.reduceMotion ? "reduce" : "full";
}
