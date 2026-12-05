import { useEffect, useRef, useState } from "react";
import { LIFTING } from "../data";

const KG_TO_LB = 2.20462;
const PLATE_CHART = [
  { kg: 25, c: "#e64b5b", h: 88 },
  { kg: 20, c: "#3f74d8", h: 84 },
  { kg: 15, c: "#ffcf3f", h: 76 },
  { kg: 10, c: "#43b562", h: 66 },
  { kg: 5, c: "#f5f2ec", h: 52 },
  { kg: 2.5, c: "#2b2b2e", h: 40 },
  { kg: 1.25, c: "#c9cdd3", h: 30 },
];
const SBD = [
  { k: "S", label: "SQUAT", c: "#e64b5b", dark: "#b83445", tc: "#fff" },
  { k: "B", label: "BENCH", c: "#3f74d8", dark: "#2c56a8", tc: "#fff" },
  { k: "D", label: "DEADLIFT", c: "#ffcf3f", dark: "#d9a521", tc: "#3a2219" },
  { k: "T", label: "TOTAL", c: "#43b562", dark: "#2f8a48", tc: "#fff" },
];
// timeline plates: 5 kg white → 25 kg red
const YEAR_PLATES = ["#f5f2ec", "#43b562", "#ffcf3f", "#3f74d8", "#e64b5b"];

const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

function useInView(ref) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, seen]);
  return seen;
}

function Ticker() {
  const items = [...LIFTING.meets, ...LIFTING.meets];
  return (
    <div className="ticker-wrap" aria-label="Competitions">
      <div className="ticker mono">
        {items.map((m, i) => (
          <span key={i} aria-hidden={i >= LIFTING.meets.length}>
            <b>★</b> {m}
          </span>
        ))}
      </div>
    </div>
  );
}

function Carousel() {
  const photos = LIFTING.photos;
  const [i, setI] = useState(0);
  const n = photos.length;
  const shown = [0, 1, 2].map((k) => ({ ...photos[(i + k) % n], rot: [-2, 1, -1][k] }));
  return (
    <div>
      <div className="row-between">
        <h2 className="h2">Meet day</h2>
        <div className="carousel-ctrl">
          <span className="mono muted small">
            {(i % n) + 1}–{((i + 2) % n) + 1} of {n}
          </span>
          <button type="button" className="round-btn" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous photos">
            ←
          </button>
          <button type="button" className="round-btn round-btn--pink" onClick={() => setI((i + 1) % n)} aria-label="Next photos">
            →
          </button>
        </div>
      </div>
      <div className="carousel">
        {shown.map((p, k) => (
          <figure key={p.src + k} className="polaroid polaroid--carousel" style={{ "--rot": `${p.rot}deg` }}>
            <img src={p.src} alt={p.alt} loading="lazy" width="600" height="800" />
            <figcaption>{p.cap}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function Lights() {
  const [lights, setLights] = useState([true, true, false]);
  const good = lights.filter(Boolean).length >= 2;
  return (
    <section className="lights-band" aria-labelledby="lights-h">
      <div className="lights-copy">
        <p className="kicker mono">YOU'RE THE JUDGE</p>
        <h2 id="lights-h" className="h2">
          Three lights
        </h2>
        <p>Every attempt gets three judges. White light = good lift, red = no lift. Two or more whites and it counts. Tap the lights to judge.</p>
      </div>
      <div className="lights-box">
        <div className="lights">
          {lights.map((on, k) => (
            <button
              key={k}
              type="button"
              className={`light ${on ? "light--white" : "light--red"}`}
              aria-label={`Judge ${k + 1}: ${on ? "white, good lift" : "red, no lift"}`}
              aria-pressed={on}
              onClick={() => setLights((l) => l.map((v, j) => (j === k ? !v : v)))}
            />
          ))}
        </div>
        <p className={`verdict ${good ? "" : "verdict--no"}`} aria-live="polite">
          {good ? "GOOD LIFT!" : "NO LIFT"}
        </p>
      </div>
    </section>
  );
}

function BestLifts() {
  const { S, B, D } = LIFTING.prs;
  const total = S && B && D ? S + B + D : null;
  const vals = { S, B, D, T: total };
  const ref = useRef(null);
  const seen = useInView(ref);
  return (
    <div ref={ref}>
      <h2 className="h2">Best lifts</h2>
      <div className={`sbd ${seen ? "is-in" : ""}`}>
        {SBD.map((p, i) => (
          <div key={p.k} className="sbd-plate" style={{ "--c": p.c, "--dark": p.dark, "--tc": p.tc, "--i": i }}>
            <span className="mono sbd-label">{p.label}</span>
            <span className="sbd-letter">{p.k}</span>
            <span className="sbd-hub" aria-hidden="true" />
            <span className="sbd-kg">{vals[p.k] ? `${fmt(vals[p.k])} kg` : "[__] kg"}</span>
            <span className="sbd-lb mono">{vals[p.k] ? `${fmt(vals[p.k] * KG_TO_LB)} lb` : "[__] lb"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PlatesToPounds() {
  const [kg, setKg] = useState("100");
  const n = parseFloat(kg) || 0;
  return (
    <div className="split split--2-1">
      <div className="card">
        <h2 className="h3">Kilo plates → pounds</h2>
        <p className="muted">Meets load in kilos, and every color means a weight.</p>
        <div className="plate-chart">
          {PLATE_CHART.map((p) => (
            <div key={p.kg} className="plate-col">
              <span className="plate-bar" style={{ height: p.h, background: p.c }} />
              <b>{p.kg} kg</b>
              <span className="mono muted small">{(p.kg * KG_TO_LB).toFixed(1)} lb</span>
            </div>
          ))}
        </div>
        <p className="mono muted small">+ the bar is 20 kg (44.1 lb) and each collar 2.5 kg (5.5 lb)</p>
      </div>
      <div className="card tint-pink converter">
        <h2 className="h3">Quick convert</h2>
        <label htmlFor="kg-in" className="mono small">
          kilos
        </label>
        <input id="kg-in" type="number" inputMode="decimal" min="0" value={kg} onChange={(e) => setKg(e.target.value)} />
        <p className="converter-out">= {(n * KG_TO_LB).toFixed(1)} lb</p>
      </div>
    </div>
  );
}

function Dots() {
  return (
    <div className="split split--2-1">
      <div className="card">
        <p className="kicker mono">WAIT, WHAT'S A DOTS?</p>
        <h2 className="h3">DOTS = strength, adjusted for size</h2>
        <p className="muted">
          DOTS stands for Dynamic Objective Team Scoring. It turns a meet total into one bodyweight-adjusted number, so a 52 kg lifter and a 100 kg lifter can be compared fairly. It was
          introduced in 2019 by the German powerlifting federation to replace the older Wilks formula.
        </p>
        <p className="formula mono">total (kg) × coefficient (bodyweight, sex) = DOTS</p>
        <p className="muted">USAPL uses DOTS to decide best-lifter awards. The IPF uses its own formula called GL points.</p>
      </div>
      <div className="card bigstat pat-checker-pink">
        <div className="bigstat-in">
          <p className="mono small">MY BEST DOTS</p>
          <p className="bigstat-n">{LIFTING.bestDots}</p>
          <p className="small">{LIFTING.bestDotsNote}</p>
        </div>
      </div>
    </div>
  );
}

function Federations() {
  return (
    <div className="card">
      <p className="kicker mono">FEDERATION 101</p>
      <h2 className="h3">USAPL vs. IPF / Powerlifting America</h2>
      <div className="grid-3">
        <div className="mini tint-pink">
          <h3 className="h4">
            USAPL <span className="chip chip--hot mono">where I compete</span>
          </h3>
          <p className="muted small">
            USA Powerlifting started out as the American Drug-Free Powerlifting Association and drug-tests at every level, local meets included. It runs its own national and international
            competitions.
          </p>
        </div>
        <div className="mini tint-beige">
          <h3 className="h4">The 2021 split</h3>
          <p className="muted small">
            USAPL was the IPF's US member from 1997. In 2021 the IPF required drug testing under the WADA code; USAPL kept running its own testing, and the IPF suspended it that August and
            removed it in November.
          </p>
        </div>
        <div className="mini tint-sky">
          <h3 className="h4">Powerlifting America</h3>
          <p className="muted small">Approved as the IPF's new US affiliate in November 2021. It's the route for American lifters who want to compete at IPF World Championships.</p>
        </div>
      </div>
    </div>
  );
}

function Timeline() {
  const ref = useRef(null);
  const seen = useInView(ref);
  return (
    <div ref={ref}>
      <h2 className="h2">Loading the bar · 2022 → now</h2>
      <div className={`tl ${seen ? "is-in" : ""}`}>
        <div className="tl-bar" aria-hidden="true" />
        <ol className="tl-years">
          {LIFTING.timeline.map((y, i) => (
            <li key={y.year} style={{ "--i": i }}>
              <span className="tl-plate" style={{ background: YEAR_PLATES[i] || "#e64b5b", height: 56 + i * 10 }} aria-hidden="true" />
              <span className={`tl-year ${y.now ? "tl-year--now" : ""}`}>{y.year}</span>
              <span className="tl-note">{y.note}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Brands() {
  const tints = ["beige", "pink", "beige", "butter", "beige", "sky"];
  return (
    <div>
      <h2 className="h2">Gear I love</h2>
      <p className="muted">My go-to brands on and off the platform.</p>
      <div className="brands">
        {LIFTING.brands.map((b, i) => (
          <div key={b.cat} className={`card brand tint-${tints[i % tints.length]}`} style={{ "--rot": `${[-1, 1, -0.5, 1.2, -1.2, 0.8][i % 6]}deg` }}>
            <p className="kicker mono">{b.cat}</p>
            <p className="h4">{b.name}</p>
            <p className="muted small">{b.why}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Lifting() {
  return (
    <div className="stack stack--lg">
      <Ticker />
      <Carousel />
      <Lights />
      <BestLifts />
      <PlatesToPounds />
      <Dots />
      <Federations />
      <Timeline />
      <Brands />
    </div>
  );
}
