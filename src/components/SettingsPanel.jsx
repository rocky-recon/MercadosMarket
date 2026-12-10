import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./Icons.jsx";
import { LABELS, OPTIONS } from "../lib/settings.js";

// Display settings behind a disclosure button. Escape or a click outside closes it.
export default function SettingsPanel({ settings, onChange }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (!wrapRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div className="settings" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        className="pill-btn"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="settings" />
        <span>Display</span>
      </button>

      <section id={panelId} className="settings-panel" hidden={!open} aria-label="Display settings">
        <Choice legend="Colors" name="theme" value={settings.theme} onChange={(v) => onChange("theme", v)} />
        <Choice legend="Text size" name="textSize" value={settings.textSize} onChange={(v) => onChange("textSize", v)} />
        <label className="switch">
          <input
            type="checkbox"
            checked={settings.reduceMotion}
            onChange={(e) => onChange("reduceMotion", e.target.checked)}
          />
          <span>
            Reduce motion
            <small>Your device setting is always respected too</small>
          </span>
        </label>
        <p className="muted small">Saved in this browser only. Nothing is sent anywhere.</p>
      </section>
    </div>
  );
}

function Choice({ legend, name, value, onChange }) {
  return (
    <fieldset className="choice">
      <legend>{legend}</legend>
      <div className="choice-row">
        {OPTIONS[name].map((option) => (
          <label key={option}>
            <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} />
            <span>{LABELS[name][option]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
