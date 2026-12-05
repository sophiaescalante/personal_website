import { useEffect, useMemo, useRef, useState } from "react";
import { MUSIC, PLAYLIST_QUIZ, LISTENING_LOG } from "../data";
import { loadGenreStats } from "./listeningLog";
import { popSound } from "../components/popSound";

// Turn a Spotify share link (or a bare id) into an embed URL.
//   https://open.spotify.com/track/ABC123?si=xyz → https://open.spotify.com/embed/track/ABC123
function spotifyEmbed(link, kind = "track") {
  if (!link) return null;
  const m = link.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|playlist|album)\/([A-Za-z0-9]+)/);
  if (m) return `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator`;
  if (/^[A-Za-z0-9]{22}$/.test(link)) return `https://open.spotify.com/embed/${kind}/${link}?utm_source=generator`;
  return null;
}

// Spotify players come in fixed sizes: 80 (compact track) and 352 (full / playlist).
function SpotifyPlayer({ link, kind, height = 80, title }) {
  const src = spotifyEmbed(link, kind);
  if (!src) {
    return (
      <div className="sp-empty" style={{ minHeight: height }}>
        <span className="sp-logo" aria-hidden="true">
          ♫
        </span>
        <span className="mono small">paste a Spotify link in data.js</span>
      </div>
    );
  }
  return (
    <div className="sp-wrap" style={{ height: height + 5 }}>
    <iframe
      className="sp-frame"
      title={title || "Spotify player"}
      src={src}
      width="100%"
      height={height}
      frameBorder="0"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
    />
    </div>
  );
}

/* ── which of my playlists do you match? ── */
function PlaylistQuiz() {
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState([]);
  const done = step >= PLAYLIST_QUIZ.length;

  const answer = (p) => {
    setPicks((x) => [...x, p]);
    setStep((s) => s + 1);
  };
  const restart = () => {
    setPicks([]);
    setStep(0);
  };

  let result = null;
  if (done) {
    const tally = {};
    picks.forEach((p) => (tally[p] = (tally[p] || 0) + 1));
    // most votes wins; ties go to whichever came up first in your answers
    const best = Object.keys(tally).sort((a, b) => tally[b] - tally[a] || picks.indexOf(a) - picks.indexOf(b))[0];
    result = MUSIC.playlists.find((p) => p.id === best) || MUSIC.playlists[0];
  }

  return (
    <section className="card quiz pat-dots-pink" aria-labelledby="quiz-h">
      <div className="quiz-in">
        <p className="kicker mono">5-QUESTION QUIZ</p>
        <h2 id="quiz-h" className="h2">
          Which of my playlists do you match?
        </h2>

        {!done && (
          <div key={step} className="quiz-q">
            <div className="quiz-progress" aria-hidden="true">
              {PLAYLIST_QUIZ.map((_, k) => (
                <span key={k} className={k < step ? "is-done" : k === step ? "is-now" : ""} />
              ))}
            </div>
            <p className="quiz-question">
              <span className="mono small">
                Q{step + 1}/{PLAYLIST_QUIZ.length}
              </span>
              {PLAYLIST_QUIZ[step].q}
            </p>
            <div className="quiz-answers">
              {PLAYLIST_QUIZ[step].a.map((a) => (
                <button key={a.t} type="button" className="quiz-a" onClick={() => answer(a.p)}>
                  {a.t}
                </button>
              ))}
            </div>
          </div>
        )}

        {done && (
          <div className="quiz-result" aria-live="polite">
            <p className="mono small">YOU MATCH…</p>
            <p className="quiz-match">{result.name}</p>
            <p className="muted">{result.vibe}</p>
            <SpotifyPlayer link={result.spotify} kind="playlist" height={352} title={`${result.name} on Spotify`} />
            <button type="button" className="btn btn--small btn--alt" onClick={restart}>
              ↺ take it again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── recommendations board (hand-picked) ── */
function RecsBoard() {
  return (
    <section aria-labelledby="recs-h">
      <p className="kicker mono">HAND-PICKED, BY GENRE</p>
      <h2 id="recs-h" className="h2">
        My recs board
      </h2>
      <div className="recs-board">
        {MUSIC.recs.map((col, i) => (
          <div key={i} className={`recs-note tint-${col.color}`} style={{ "--rot": `${[-1.2, 0.8, -0.6, 1.1][i % 4]}deg` }}>
            <span className="recs-pin" aria-hidden="true" />
            <h3 className="recs-genre">{col.genre}</h3>
            <ul className="recs-list">
              {col.songs.map((song, k) => (
                <li key={k}>
                  {song.spotify ? (
                    <SpotifyPlayer link={song.spotify} title={`${col.genre} recommendation`} />
                  ) : (
                    <div className="recs-empty mono small">♫ song coming soon</div>
                  )}
                  {song.note && <p className="recs-why">{song.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── gumball machine (live from the Listening Log) ── */
const BALL_COLORS = ["#ff8fb1", "#fff3a3", "#b9e3ff", "#c9f2d9", "#e3d0ff", "#ffc9a8", "#ff6fa8", "#a8f0e8", "#ffd1e6", "#f3c6ff", "#ffe08a", "#cfe0ff", "#ffb3ae", "#d6f5b8"];
const GLOBE = { cx: 200, cy: 182, r: 150 };

// Drop the gumballs into the globe, biggest first, each settling as low as it fits.
function packGumballs(genres) {
  const inner = GLOBE.r - 7;
  const totalShare = genres.reduce((t, g) => t + g.share, 0) || 1;
  const k = inner * Math.sqrt(0.62 / totalShare);
  const balls = genres.map((g, i) => ({ ...g, color: BALL_COLORS[i % BALL_COLORS.length], r: Math.max(12, Math.min(62, k * Math.sqrt(g.share))) }));
  let seed = 7;
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const placed = [];
  for (const b of balls) {
    const target = GLOBE.cx + (rand() - 0.5) * inner;
    let best = null;
    for (let y = GLOBE.cy + inner - b.r; y >= GLOBE.cy - inner + b.r && !best; y -= 3) {
      const xs = [];
      for (let x = GLOBE.cx - inner + b.r; x <= GLOBE.cx + inner - b.r; x += 3) xs.push(x);
      xs.sort((p, q) => Math.abs(p - target) - Math.abs(q - target));
      for (const x of xs) {
        if (Math.hypot(x - GLOBE.cx, y - GLOBE.cy) + b.r > inner) continue;
        if (placed.some((o) => Math.hypot(x - o.x, y - o.y) < b.r + o.r + 1.5)) continue;
        best = { x, y };
        break;
      }
    }
    if (best) placed.push({ ...b, ...best });
  }
  return placed;
}

function pickWeighted(list) {
  let t = Math.random() * list.reduce((s, g) => s + g.plays, 0);
  for (const g of list) if ((t -= g.plays) <= 0) return g;
  return list[0];
}

const fmtPct = (x) => (x >= 0.1 ? Math.round(x * 100) : (x * 100).toFixed(1)) + "%";
function fmtDay(key) {
  if (!key) return "";
  return new Date(key.slice(0, 10) + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function GenreCard({ g, onAgain }) {
  const maxB = Math.max(...g.buckets.map((b) => b.plays), 1);
  return (
    <div className="gb-card" style={{ "--ball": g.color }} aria-live="polite">
      <div className="gb-card-top">
        <span className="mono small">YOU GOT…</span>
        <h3 className="gb-card-genre">{g.genre}</h3>
        <p className="gb-card-big">
          <b>{fmtPct(g.share)}</b> of my listening · {g.plays} plays
        </p>
      </div>
      <div className="gb-card-body">
        <div className="gb-stat">
          <span className="mono small">WHEN I PLAY IT</span>
          <p>
            mostly {g.peak.label} {g.peak.emoji}
          </p>
          <div className="gb-bars" aria-hidden="true">
            {g.buckets.map((b) => (
              <span key={b.id} title={`${b.label}: ${b.plays}`}>
                <i style={{ height: `${Math.max(6, (b.plays / maxB) * 100)}%` }} className={b.id === g.peak.id ? "is-peak" : ""} />
                <em>{b.emoji}</em>
              </span>
            ))}
          </div>
        </div>
        {g.topArtists.length > 0 && (
          <div className="gb-stat">
            <span className="mono small">TOP ARTISTS</span>
            <ol className="gb-artists">
              {g.topArtists.map((a) => (
                <li key={a.name}>
                  {a.name} <span className="muted small">· {a.plays}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
        <div className="gb-facts mono small">
          {g.loops > 0 && <span className="chip chip--small">🔁 looped {g.loops}×</span>}
          {g.firstHeard && <span className="chip chip--small">first played {fmtDay(g.firstHeard)}</span>}
        </div>
      </div>
      {g.topSong && (
        <div className="gb-song">
          <span className="mono small">
            MOST-PLAYED: {g.topSong.title} · {g.topSong.artist} ({g.topSong.plays}×)
          </span>
          {g.topSong.spotifyId && <SpotifyPlayer link={g.topSong.spotifyId} title={`${g.topSong.title} on Spotify`} />}
        </div>
      )}
      <button type="button" className="btn btn--small" onClick={onAgain}>
        ↻ turn it again
      </button>
    </div>
  );
}

function GumballMachine() {
  const [range, setRange] = useState("all");
  const [data, setData] = useState({ status: "loading" });
  const [phase, setPhase] = useState("idle"); // idle → turning → dropped
  const [picked, setPicked] = useState(null);
  const timers = useRef([]);

  useEffect(() => {
    let alive = true;
    setData({ status: "loading" });
    setPicked(null);
    setPhase("idle");
    loadGenreStats(range)
      .then((d) => alive && setData({ status: "ok", ...d }))
      .catch((e) => {
        console.warn("Listening Log unavailable:", String(e));
        if (alive) setData({ status: "error" });
      });
    return () => {
      alive = false;
    };
  }, [range]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const balls = useMemo(() => (data.status === "ok" ? packGumballs(data.genres.slice(0, LISTENING_LOG.gumballs)) : []), [data]);

  const dispense = (g) => {
    if (phase === "turning" || !g) return;
    timers.current.forEach(clearTimeout);
    setPicked(g);
    setPhase("turning");
    popSound({ pitch: 0.6, volume: 0.15 });
    timers.current = [
      setTimeout(() => {
        setPhase("dropped");
        popSound({ pitch: 1.2, volume: 0.25 });
      }, 900),
    ];
  };
  const turn = () => dispense(pickWeighted(balls));

  const out = phase === "dropped" && picked;
  return (
    <section aria-labelledby="gum-h" className="gum-section">
      <div className="row-between">
        <div>
          <p className="kicker mono">
            <span className="live-dot" aria-hidden="true" /> LIVE FROM MY LISTENING LOG
            {data.status === "ok" && ` · ${data.total} PLAYS SINCE ${fmtDay(data.from).toUpperCase()}`}
          </p>
          <h2 id="gum-h" className="h2">
            The genre gumball machine
          </h2>
          <p className="muted">Turn the crank for a random genre (bigger gumball = more of my listening), or tap any gumball.</p>
        </div>
        <div className="seg" role="group" aria-label="Time range">
          {[
            ["all", "all time"],
            ["month", "this month"],
          ].map(([id, label]) => (
            <button key={id} type="button" className={`seg-btn mono ${range === id ? "is-on" : ""}`} aria-pressed={range === id} onClick={() => setRange(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className={`gum-wrap ${out ? "has-card" : ""}`}>
        <div className={`gum-machine is-${phase}`}>
          <svg viewBox="0 0 400 520" role="img" aria-label="Gumball machine filled with genre gumballs">
            <defs>
              <radialGradient id="glass" cx="35%" cy="30%" r="75%">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="0.5" stopColor="#fff0f6" stopOpacity="0.7" />
                <stop offset="1" stopColor="#f8c6da" stopOpacity="0.75" />
              </radialGradient>
            </defs>
            {/* cap */}
            <rect x="168" y="12" width="64" height="26" rx="10" fill="var(--pink-600)" stroke="var(--ink)" strokeWidth="4" />
            <rect x="186" y="4" width="28" height="14" rx="6" fill="var(--pink-300)" stroke="var(--ink)" strokeWidth="4" />
            {/* globe */}
            <circle cx={GLOBE.cx} cy={GLOBE.cy} r={GLOBE.r} fill="url(#glass)" stroke="var(--ink)" strokeWidth="5" />
            <g className="gum-balls">
              {balls.map((b, i) => (
                <g
                  key={b.genre}
                  className={`gum-ball ${picked?.genre === b.genre && phase !== "idle" ? "is-picked" : ""}`}
                  style={{ "--d": `${(i % 5) * 0.05}s` }}
                  transform={`translate(${b.x} ${b.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${b.genre}: ${fmtPct(b.share)} of my listening`}
                  onClick={() => dispense(b)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), dispense(b))}
                >
                  <g className="gum-ball-inner">
                    <circle r={b.r} fill={b.color} stroke="var(--ink)" strokeWidth="2.6" />
                    <circle r={b.r * 0.32} cx={-b.r * 0.38} cy={-b.r * 0.4} fill="#fff" opacity="0.75" />
                    {b.r >= 24 && (
                      <text textAnchor="middle" dy="0.35em" className="gum-label" style={{ fontSize: Math.min(15, b.r / 2.9) }}>
                        {b.genre.length > 12 ? b.genre.slice(0, 11) + "…" : b.genre}
                      </text>
                    )}
                  </g>
                </g>
              ))}
            </g>
            {/* shine */}
            <path d="M92 120 A120 120 0 0 1 160 52" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.8" />
            {/* neck + body */}
            <rect x="122" y="322" width="156" height="22" rx="8" fill="var(--pink-700)" stroke="var(--ink)" strokeWidth="4" />
            <path d="M104 344 H296 L312 470 H88 Z" fill="var(--pink-500)" stroke="var(--ink)" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M118 360 H282" stroke="#fff" strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round" />
            {/* coin plate + crank */}
            <rect x="154" y="368" width="92" height="56" rx="12" fill="var(--beige)" stroke="var(--ink)" strokeWidth="4" />
            <rect x="196" y="376" width="8" height="18" rx="3" fill="var(--ink)" />
            <text x="223" y="414" textAnchor="middle" className="gum-price">25¢</text>
            <g className="gum-crank" onClick={turn} role="presentation">
              <circle cx="182" cy="404" r="14" fill="var(--pink-300)" stroke="var(--ink)" strokeWidth="3.5" />
              <rect x="179" y="384" width="6" height="22" rx="3" fill="var(--ink)" />
              <circle cx="182" cy="386" r="6" fill="var(--butter)" stroke="var(--ink)" strokeWidth="3" />
            </g>
            {/* chute */}
            <rect x="166" y="432" width="68" height="32" rx="10" fill="#3a2219" stroke="var(--ink)" strokeWidth="4" />
            <path className="gum-flap" d="M170 436 H230 V452 Q200 460 170 452 Z" fill="var(--pink-700)" stroke="var(--ink)" strokeWidth="3" />
            {/* feet */}
            <rect x="96" y="470" width="208" height="20" rx="8" fill="var(--pink-800)" stroke="var(--ink)" strokeWidth="4" />
            <rect x="110" y="490" width="34" height="14" rx="5" fill="var(--ink)" />
            <rect x="256" y="490" width="34" height="14" rx="5" fill="var(--ink)" />
            {/* the dispensed gumball */}
            {picked && phase !== "idle" && (
              <g className="gum-out" style={{ "--ball": picked.color }}>
                <circle cx="200" cy="452" r="15" fill={picked.color} stroke="var(--ink)" strokeWidth="3" />
                <circle cx="195" cy="447" r="5" fill="#fff" opacity="0.8" />
              </g>
            )}
          </svg>
          {data.status === "loading" && <p className="gum-status mono small">filling the machine…</p>}
          {data.status === "error" && <p className="gum-status mono small">the machine's out of gumballs right now, try again later ♡</p>}
          <button type="button" className="btn gum-turn" onClick={turn} disabled={data.status !== "ok" || phase === "turning"}>
            {phase === "turning" ? "turning…" : "↻ turn the crank"}
          </button>
        </div>

        {out && <GenreCard g={picked} onAgain={turn} />}
      </div>

      {data.status === "ok" && (
        <p className="mono small muted wk-source">
          updates on its own from my{" "}
          <a href={LISTENING_LOG.appUrl || LISTENING_LOG.repoUrl} target="_blank" rel="noreferrer">
            Listening Log →
          </a>
        </p>
      )}
    </section>
  );
}

export default function Music() {
  return (
    <div className="stack stack--lg">
      <RecsBoard />
      <GumballMachine />
      <PlaylistQuiz />
    </div>
  );
}
