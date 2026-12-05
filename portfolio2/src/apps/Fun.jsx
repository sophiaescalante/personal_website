import { useState } from "react";
import { FOODS, QUOTES } from "../data";
import Music from "./Music";
import MiniSophia from "../components/MiniSophia";
import { THEMES } from "../components/MenuBar";

function Food() {
  return (
    <div className="stack">
      <div className="menu-card pat-gingham-red">
        <div className="menu-inner">
          <p className="kicker mono">✿ sophia's café ✿</p>
          <h2 className="h2">Today's menu</h2>
          <ul className="menu-list">
            {FOODS.map((f) => (
              <li key={f.prompt}>
                <span className="menu-emoji" aria-hidden="true">
                  {f.emoji}
                </span>
                <span className="menu-q">{f.prompt}</span>
                <span className="menu-dots" aria-hidden="true" />
                <span className="menu-a">{f.answer}</span>
              </li>
            ))}
          </ul>
        </div>
        <MiniSophia pose="apple" className="menu-me" />
      </div>
    </div>
  );
}

const LOADABLE = [
  { kg: 25, c: "#e64b5b", h: 64, w: 13 },
  { kg: 20, c: "#3f74d8", h: 60, w: 12 },
  { kg: 15, c: "#ffcf3f", h: 54, w: 11 },
  { kg: 10, c: "#43b562", h: 46, w: 10 },
  { kg: 5, c: "#f5f2ec", h: 36, w: 8 },
  { kg: 2.5, c: "#2b2b2e", h: 28, w: 7 },
  { kg: 1.25, c: "#c9cdd3", h: 22, w: 6 },
];

function LoadTheBar() {
  const [plates, setPlates] = useState([]); // per side, inside → out
  const perSide = plates.reduce((s, p) => s + p.kg, 0);
  const total = 20 + perSide * 2;
  const full = plates.length >= 8;
  const Side = ({ flip }) => (
    <span className={`ltb-side ${flip ? "ltb-side--r" : ""}`}>
      {plates.map((p, i) => (
        <span key={i} className="ltb-plate" style={{ height: p.h, width: p.w, background: p.c }} />
      ))}
    </span>
  );
  return (
    <div className="card play-card">
      <p className="kicker mono">PLAY #1</p>
      <h2 className="h3">Load the bar</h2>
      <p className="muted small">Tap plates to load both sides. Can you hit my total?</p>
      <div className="ltb">
        <span className="ltb-shaft" />
        <Side />
        <Side flip />
      </div>
      <p className="ltb-total">
        {total} kg <span className="mono muted small">· {(total * 2.20462).toFixed(1)} lb</span>
        {total >= 200 && <span className="chip chip--hot mono">heavy!!</span>}
      </p>
      <div className="ltb-picks">
        {LOADABLE.map((p) => (
          <button key={p.kg} type="button" disabled={full} className="ltb-pick" style={{ "--c": p.c, color: p.kg === 2.5 ? "#fbf1e3" : undefined }} onClick={() => setPlates((s) => [...s, p])} aria-label={`Add ${p.kg} kilo plates`}>
            {p.kg}
          </button>
        ))}
        <button type="button" className="btn btn--small btn--alt" onClick={() => setPlates((s) => s.slice(0, -1))} disabled={!plates.length}>
          undo
        </button>
        <button type="button" className="btn btn--small btn--alt" onClick={() => setPlates([])} disabled={!plates.length}>
          strip it
        </button>
      </div>
    </div>
  );
}

function Quotes() {
  const [i, setI] = useState(0);
  const next = () => setI((v) => (v + 1 + Math.floor(Math.random() * (QUOTES.length - 1))) % QUOTES.length);
  return (
    <div className="card play-card quotes pat-dots-pink">
      <p className="kicker mono">PLAY #2 · GOOD VIBES CORNER</p>
      <div className="quotes-row">
        <MiniSophia pose="sign" className="quotes-me" />
        <blockquote className="quote" aria-live="polite" key={i}>
          “{QUOTES[i]}”
        </blockquote>
      </div>
      <button type="button" className="btn" onClick={next}>
        another one ✦
      </button>
    </div>
  );
}

function Themes({ theme, setTheme }) {
  return (
    <div className="card play-card">
      <p className="kicker mono">PLAY #3</p>
      <h2 className="h3">Redecorate</h2>
      <p className="muted small">Swap the whole site's color theme (it'll remember).</p>
      <div className="theme-picks">
        {THEMES.map((t) => (
          <button key={t.id} type="button" className={`theme-pick theme-pick--${t.id} ${theme === t.id ? "is-on" : ""}`} onClick={() => setTheme(t.id)} aria-pressed={theme === t.id}>
            <span className="theme-swatch" />
            <span className="mono small">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Fun({ tab, theme, setTheme }) {
  return (
    <div className="tabpanel" key={tab}>
      {tab === "music" && <Music />}
      {tab === "food" && <Food />}
      {tab === "play" && (
        <div className="stack stack--lg">
          <LoadTheBar />
          <div className="split">
            <Quotes />
            <Themes theme={theme} setTheme={setTheme} />
          </div>
        </div>
      )}
    </div>
  );
}
