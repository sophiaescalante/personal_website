import { useEffect, useMemo, useRef, useState } from "react";
import BubbleGame from "./BubbleGame";

// The hello screen. Plays on every page load.
// Big 3D "hola!!" + "I'm Sophia" balloon letters (three.js, lazy-loaded):
// tap a letter and a ripple rolls through the word. Meanwhile it's you vs.
// the shark in a bubble-popping game. "come in →" (or Enter) opens the site.

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Intro({ onDone }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const leavingRef = useRef(false);
  const ringId = useRef(0);
  const [phase, setPhase] = useState("in"); // in → leaving → gone
  const [mode3d, setMode3d] = useState("loading"); // loading | on | off
  const [rings, setRings] = useState([]);

  const reduced = useMemo(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches, []);

  useEffect(() => {
    if (!hasWebGL()) {
      setMode3d("off");
      return;
    }
    let alive = true;
    import("../intro/hello3d.js")
      .then(({ startHello }) => {
        if (!alive || !canvasRef.current) return;
        const s = startHello(canvasRef.current, { reducedMotion: reduced });
        // a soft ring spreads out from wherever you tap a letter
        s.onGrab = (x, y) => {
          const id = ringId.current++;
          setRings((r) => [...r.slice(-3), { id, x, y }]);
          setTimeout(() => setRings((r) => r.filter((k) => k.id !== id)), 900);
        };
        sceneRef.current = s;
        setMode3d("on");
      })
      .catch(() => alive && setMode3d("off"));
    return () => {
      alive = false;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [reduced]);

  const enter = () => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setPhase("leaving");
    sceneRef.current?.leave(reduced ? 200 : 600);
    setTimeout(() => {
      setPhase("gone");
      onDone?.();
    }, reduced ? 250 : 950);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Enter" || e.key === "Escape") {
        e.preventDefault();
        enter();
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "gone") return null;

  return (
    <div className={`intro intro--${phase}`} role="dialog" aria-label="Hello! I'm Sophia">
      <canvas ref={canvasRef} className={`intro-canvas ${mode3d === "on" ? "is-on" : ""}`} aria-hidden="true" />
      {mode3d === "off" && (
        <div className="intro-fallback" aria-hidden="true">
          <span className="fb-hola">hola!!</span>
          <span className="fb-name">I'm Sophia</span>
        </div>
      )}
      <h1 className="sr-only">hola!! I'm Sophia</h1>

      {rings.map((r) => (
        <span key={r.id} className="tap-ring" style={{ left: r.x, top: r.y }} aria-hidden="true" />
      ))}

      <BubbleGame leaving={phase === "leaving"} />

      <div className="intro-door">
        <button type="button" className="enter-btn" onClick={enter}>
          come in <span aria-hidden="true">→</span>
        </button>
        <span className="intro-hint mono" aria-hidden="true">
          psst… tap the letters ✦
        </span>
      </div>
    </div>
  );
}
