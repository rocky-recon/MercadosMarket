// Small inline icons. Always paired with visible text, so they are decorative (aria-hidden)
// and take their color from the surrounding text.

const PATHS = {
  leaf: <path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14zM5 19l7-7" />,
  bread: <path d="M5 11a7 4 0 0 1 14 0v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM9 9v3M12 8v4M15 9v3" />,
  milk: <path d="M8 3h8M9 3v3l-2 4v10a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V10l-2-4V3M7 12h10" />,
  jar: <path d="M7 4h10M8 4v3a3 3 0 0 0-2 3v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9a3 3 0 0 0-2-3V4M6 13h12" />,
  fish: <path d="M3 12c3-4 7-5 11-4l4-3v14l-4-3c-4 1-8 0-11-4zM14 11h.01" />,
  cup: <path d="M6 7h12l-1.5 13h-9zM8 3l1 4M5 7h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.5-4.5" />
    </>
  ),
  settings: (
    <>
      <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="17" r="2" />
    </>
  ),
  check: <path d="M5 12l5 5 9-10" />,
  alert: <path d="M12 4l9 16H3zM12 10v4M12 17h.01" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  back: <path d="M15 5l-7 7 7 7" />,
  store: <path d="M4 10l1.5-5h13L20 10M4 10h16v10H4zM4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M10 20v-5h4v5" />,
  info: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8h.01" />,
};

export function Icon({ name, size = "1.25em" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name] ?? PATHS.store}
    </svg>
  );
}
