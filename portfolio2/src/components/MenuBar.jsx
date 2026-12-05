import { useEffect, useState } from "react";
import { PROFILE } from "../data";

export const THEMES = [
  { id: "pink", label: "pink", swatch: "#E871A0" },
  { id: "retro", label: "retro magic", swatch: "#FF49C1" },
  { id: "cocoa", label: "cocoa", swatch: "#3a2219" },
];

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  return <span className="menubar-clock">{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</span>;
}

export default function MenuBar({ app, theme, setTheme }) {
  const i = THEMES.findIndex((t) => t.id === theme);
  const next = THEMES[(i + 1) % THEMES.length];
  return (
    <header className="menubar mono">
      <a href="#/" className="menubar-logo">
        ♡ sophia.os
      </a>
      <span className="menubar-crumb">{app ? `/ ${app.file}` : "/ home"}</span>
      <span className="menubar-right">
        <span className="menubar-where">
          {PROFILE.location} → {PROFILE.nextStop}
        </span>
        <button type="button" className="menubar-theme" onClick={() => setTheme(next.id)} aria-label={`Switch theme to ${next.label}`} title={`theme: ${theme}`}>
          <span style={{ background: THEMES[i]?.swatch }} />
        </button>
        <Clock />
      </span>
    </header>
  );
}
