import { useCallback, useEffect, useState } from "react";
import Intro from "./components/Intro";
import MenuBar from "./components/MenuBar";
import Desktop from "./components/Desktop";
import AppWindow from "./components/AppWindow";
import Buddy from "./components/Buddy";
import { APPS } from "./data";
import "./App.css";

// Routes live in the URL hash so every app has its own shareable link
// without any server setup: /#/hobbies, /#/hobbies/music, ...
// Old links to the Fun app (#/fun/music) now open the same tab inside Hobbies.
const MOVED = { fun: "hobbies" };

function readRoute() {
  const parts = window.location.hash.replace(/^#\/?/, "").split(/[/?]/);
  if (MOVED[parts[0]]) {
    window.history.replaceState(null, "", `#/${[MOVED[parts[0]], ...parts.slice(1)].join("/")}`);
    parts[0] = MOVED[parts[0]];
  }
  const id = parts[0];
  return APPS.some((a) => a.id === id) ? id : "home";
}

function readTheme() {
  try {
    return localStorage.getItem("sophia-theme") || "pink";
  } catch {
    return "pink";
  }
}

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [introDone, setIntroDone] = useState(false);
  const [theme, setThemeState] = useState(readTheme);

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("sophia-theme", theme);
    } catch {
      /* private mode: theme just won't be remembered */
    }
  }, [theme]);

  const app = APPS.find((a) => a.id === route);
  useEffect(() => {
    document.title = app ? `${app.name} ✦ Sophia Escalante` : "Sophia Escalante ✦ sophia.os";
  }, [app]);

  const goHome = useCallback(() => {
    if (window.location.hash && window.location.hash !== "#/") window.location.hash = "/";
  }, []);

  return (
    <div className="os">
      <MenuBar app={app} theme={theme} setTheme={setThemeState} />
      {app ? <AppWindow key={app.id} app={app} goHome={goHome} setTheme={setThemeState} theme={theme} /> : <Desktop />}
      {introDone && <Buddy route={route} />}
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
    </div>
  );
}
