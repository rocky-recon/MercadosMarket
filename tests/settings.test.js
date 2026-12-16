import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULTS, STORAGE_KEY, loadSettings, sanitizeSettings, saveSettings } from "../src/lib/settings.js";

const storage = (text) => ({ getItem: () => text });

test("saved settings are untrusted: only known keys and values survive", () => {
  assert.deepEqual(sanitizeSettings({ theme: "dark", textSize: "huge", reduceMotion: "yes", extra: 1 }), {
    ...DEFAULTS,
    theme: "dark",
  });
  for (const bad of [null, "dark", [], 7, undefined]) assert.deepEqual(sanitizeSettings(bad), DEFAULTS);
});

test("missing, broken or oversized saved text falls back to the defaults", () => {
  for (const text of [null, "", "{not json", "x".repeat(1001)]) assert.deepEqual(loadSettings(storage(text)), DEFAULTS);
});

test("blocked storage never breaks the page", () => {
  const blocked = {
    getItem: () => { throw new Error("blocked"); },
    setItem: () => { throw new Error("blocked"); },
  };
  assert.deepEqual(loadSettings(blocked), DEFAULTS);
  assert.doesNotThrow(() => saveSettings(DEFAULTS, blocked));
});

test("saving writes cleaned settings under the app's own key", () => {
  let saved;
  saveSettings({ theme: "light", junk: true }, { setItem: (k, v) => (saved = [k, JSON.parse(v)]) });
  assert.deepEqual(saved, [STORAGE_KEY, { ...DEFAULTS, theme: "light" }]);
});
