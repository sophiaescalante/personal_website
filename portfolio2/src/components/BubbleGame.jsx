import { useEffect, useRef, useState } from "react";
import Shark from "./Shark";
import { popSound } from "./popSound";

// You vs. the shark: bubbles float up; click to pop them before the shark
// gets there. Positions are driven in one requestAnimationFrame loop (no React
// re-render per frame), and only the scoreboard lives in React state.

const N_BUBBLES = 15;

export default function BubbleGame({ leaving }) {
  const fieldRef = useRef(null);
  const sharkRef = useRef(null);
  const api = useRef(null);
  const [score, setScore] = useState({ you: 0, shark: 0 });
  const [bump, setBump] = useState(null);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);
  mutedRef.current = muted;

  useEffect(() => {
    const field = fieldRef.current;
    const sharkEl = sharkRef.current;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const W = () => field.clientWidth;
    const H = () => field.clientHeight;
    const scale = () => Math.max(0.6, Math.min(1.2, W() / 1280));

    const bubbles = [];
    function place(b, anywhere) {
      b.r = (13 + Math.random() * 25) * (W() < 600 ? 0.85 : 1);
      b.x = b.r + Math.random() * (W() - 2 * b.r);
      b.y = anywhere ? H() * 0.15 + Math.random() * H() * 0.85 : H() + b.r + Math.random() * 140;
      b.vy = (reduced ? 14 : 30) + Math.random() * 38;
      b.ph = Math.random() * Math.PI * 2;
      b.popped = false;
      b.el.style.width = b.el.style.height = `${b.r * 2}px`;
      b.el.classList.remove("is-popped", "by-shark");
    }
    function pop(b, who) {
      if (b.popped) return;
      b.popped = true;
      b.el.classList.add("is-popped");
      if (who === "shark") b.el.classList.add("by-shark");
      if (!mutedRef.current) popSound(who === "you" ? { pitch: 1, volume: 0.32 } : { pitch: 0.55, volume: 0.12 });
      setScore((s) => ({ ...s, [who]: s[who] + 1 }));
      setBump(who + Math.random());
      setTimeout(() => place(b, false), 420);
    }
    for (let i = 0; i < N_BUBBLES; i++) {
      const el = document.createElement("span");
      el.className = "gb";
      const b = { el };
      el.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        e.preventDefault();
        pop(b, "you");
      });
      field.appendChild(el);
      place(b, true);
      bubbles.push(b);
    }

    // the shark
    const shark = { x: -120, y: H() * 0.55, vx: 0, vy: 0, face: 1, rest: 1.2, chomp: 0, leaving: false };

    let raf = 0;
    let prev = performance.now();
    function frame(now) {
      const dt = Math.min(0.04, (now - prev) / 1000);
      prev = now;
      const t = now / 1000;
      for (const b of bubbles) {
        if (!b.popped) {
          b.y -= b.vy * dt;
          b.x += Math.sin(t * 1.3 + b.ph) * 14 * dt;
          if (b.y < -b.r * 2) place(b, false);
        }
        b.el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
      }

      // shark AI: chase the closest on-screen bubble, chomp, rest a beat
      const sp = 150 * scale();
      if (shark.leaving) {
        shark.vx += (sp * 2.2 - shark.vx) * Math.min(1, dt * 3);
        shark.vy += (-20 - shark.vy) * Math.min(1, dt * 3);
      } else if (shark.rest > 0) {
        shark.rest -= dt;
        shark.vx *= 1 - Math.min(1, dt * 2.5);
        shark.vy *= 1 - Math.min(1, dt * 2.5);
        if (shark.x < 40) shark.vx = sp * 0.5; // swim in from the left at the start
      } else {
        let best = null;
        let bd = Infinity;
        for (const b of bubbles) {
          if (b.popped || b.y < 70 || b.y > H() - 20) continue;
          const d = Math.hypot(b.x - shark.x, b.y - shark.y);
          if (d < bd) {
            bd = d;
            best = b;
          }
        }
        if (best) {
          const dx = best.x - shark.x;
          const dy = best.y - shark.y;
          const d = Math.hypot(dx, dy) || 1;
          shark.vx += ((dx / d) * sp - shark.vx) * Math.min(1, dt * 2.6);
          shark.vy += ((dy / d) * sp - shark.vy) * Math.min(1, dt * 2.6);
          if (d < best.r + 26 * scale()) {
            pop(best, "shark");
            shark.chomp = 0.35;
            shark.rest = 0.55 + Math.random() * 0.5;
          }
        }
      }
      shark.x += shark.vx * dt;
      shark.y += shark.vy * dt;
      shark.y = Math.max(50, Math.min(H() - 40, shark.y));
      if (Math.abs(shark.vx) > 8) shark.face = shark.vx > 0 ? 1 : -1;
      shark.chomp = Math.max(0, shark.chomp - dt);
      const tiltDeg = Math.max(-18, Math.min(18, (shark.vy / (sp || 1)) * 18)) * shark.face;
      const wig = Math.sin(t * 9) * 2;
      sharkEl.style.transform = `translate3d(${shark.x - 55 * scale()}px, ${shark.y - 32 * scale()}px, 0) scale(${scale() * shark.face}, ${scale()}) rotate(${tiltDeg + wig}deg)`;
      sharkEl.classList.toggle("is-chomping", shark.chomp > 0);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    api.current = {
      leave() {
        shark.leaving = true;
        bubbles.forEach((b, i) =>
          setTimeout(() => {
            if (!b.popped) {
              b.popped = true;
              b.el.classList.add("is-popped");
            }
          }, i * 25)
        );
      },
    };
    return () => {
      cancelAnimationFrame(raf);
      bubbles.forEach((b) => b.el.remove());
    };
  }, []);

  useEffect(() => {
    if (leaving) api.current?.leave();
  }, [leaving]);

  const lead = score.you === score.shark ? "tied!" : score.you > score.shark ? "you're winning ♡" : "the shark's winning!";

  return (
    <>
      <div ref={fieldRef} className="game-field" aria-hidden="true">
        <div ref={sharkRef} className="game-shark">
          <span className="shark-open">
            <Shark chomping />
          </span>
          <span className="shark-closed">
            <Shark />
          </span>
        </div>
      </div>

      <div className="scoreboard" role="status" aria-live="polite">
        <div className="score-side">
          <span className="score-label mono">YOU</span>
          <span key={"y" + score.you} className={`score-n ${bump?.startsWith("you") ? "is-bump" : ""}`}>
            {score.you}
          </span>
        </div>
        <span className="score-vs mono">vs</span>
        <div className="score-side">
          <span key={"s" + score.shark} className={`score-n ${bump?.startsWith("shark") ? "is-bump" : ""}`}>
            {score.shark}
          </span>
          <span className="score-label mono">SHARK 🦈</span>
        </div>
        <button type="button" className="score-mute" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Turn sound on" : "Turn sound off"} title={muted ? "sound off" : "sound on"}>
          {muted ? "🔇" : "🔊"}
        </button>
      </div>
      <p className="score-sub mono" aria-hidden="true">
        {score.you + score.shark === 0 ? "pop the bubbles before the shark does!" : lead}
      </p>
    </>
  );
}
