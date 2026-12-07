import { useEffect, useState } from "react";
import WindowBar from "./WindowBar";
import Connect from "./Connect";
import LiftHome from "./LiftHome";
import Experience from "../apps/Experience";
import Academics from "../apps/Academics";
import About from "../apps/About";
import Hobbies from "../apps/Hobbies";

const CONTENT = {
  experience: { kicker: "✧ Experience ✧", title: "Where I've been building", C: Experience },
  academics: { kicker: "✧ Academics ✧", title: "Projects, classes & campus", tabs: ["projects", "classes", "campus"], C: Academics },
  about: { kicker: "✧ About me ✧", title: "The longer story", C: About },
  hobbies: { kicker: "✧ Hobbies ✧", title: "Things I love", tabs: ["lifting", "music", "travel", "food", "play"], C: Hobbies },
};

function readTab(tabs) {
  const seg = window.location.hash.replace(/^#\/?/, "").split("/")[1];
  return tabs?.includes(seg) ? seg : tabs?.[0];
}

function HouseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M3 11 L12 3.5 L21 11 M6 9.5 V20 H18 V9.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 20 v-5 h4 v5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

export default function AppWindow({ app, goHome, theme, setTheme }) {
  const meta = CONTENT[app.id];
  const [tab, setTabState] = useState(() => readTab(meta.tabs));
  const [lift, setLift] = useState(0);
  const [leaving, setLeaving] = useState(false);

  // follow the URL if it changes while this app is open (e.g. a link to #/hobbies/music)
  useEffect(() => {
    const onHash = () => setTabState(readTab(meta.tabs));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [meta.tabs]);

  const setTab = (t) => {
    setTabState(t);
    window.history.replaceState(null, "", `#/${app.id}/${t}`);
  };

  const home = () => {
    setLeaving(true);
    setTimeout(goHome, 260);
  };

  // Enter = home (unless you're typing in a field or pressing a button)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Enter" || e.metaKey || e.ctrlKey) return;
      const tag = e.target?.tagName;
      if (["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(tag)) return;
      home();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { C } = meta;
  return (
    <main className="appview">
      <section
        className={`win appwin ${leaving ? "appwin--leaving" : ""}`}
        style={{ transform: leaving ? undefined : `translateY(${-lift * 24}px)` }}
        aria-labelledby="app-title"
      >
        <WindowBar
          title={app.file}
          icon={app.icon}
          left={
            <button type="button" className="house" onClick={home} aria-label="Go home">
              <HouseIcon />
            </button>
          }
          right={
            meta.tabs && (
              <span className="tabs" role="tablist" aria-label={`${app.name} sections`}>
                {meta.tabs.map((t) => (
                  <button key={t} type="button" role="tab" aria-selected={tab === t} className={`tab mono ${tab === t ? "tab--on" : ""}`} onClick={() => setTab(t)}>
                    {t}
                  </button>
                ))}
              </span>
            )
          }
        />
        <div className="appbody">
          <p className="kicker mono">{meta.kicker}</p>
          <h1 id="app-title" className="app-h1">
            {meta.title}
          </h1>
          <C tab={tab} setTab={setTab} theme={theme} setTheme={setTheme} />
          {app.id !== "about" && <Connect />}
        </div>
      </section>
      <LiftHome onProgress={setLift} onHome={home} />
    </main>
  );
}
