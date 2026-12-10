import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { applySettings, loadSettings } from "./lib/settings.js";

// Apply saved display settings before first paint (no inline <script>, so CSP can stay strict).
applySettings(loadSettings());

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
