import { useRef, useState } from "react";

// A little loaded barbell pinned to the bottom of every app.
// Grab it and drag it up to "lift" the window home; let go early and it
// drops back down. Click / Enter works too, for anyone who'd rather not lift.
const LIFT_PX = 70;

export default function LiftHome({ onProgress, onHome }) {
  const [p, setP] = useState(0);
  const [dragging, setDragging] = useState(false);
  const y0 = useRef(null);
  const moved = useRef(false);

  const update = (v) => {
    setP(v);
    onProgress?.(v);
  };

  const start = (e) => {
    y0.current = e.clientY;
    moved.current = false;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const move = (e) => {
    if (y0.current === null) return;
    const v = Math.max(0, Math.min(1, (y0.current - e.clientY) / LIFT_PX));
    if (Math.abs(y0.current - e.clientY) > 4) moved.current = true;
    update(v);
  };
  const end = () => {
    if (y0.current === null) return;
    y0.current = null;
    setDragging(false);
    if (p >= 1) {
      setTimeout(onHome, 120);
    } else {
      update(0);
    }
  };
  const click = () => {
    if (moved.current) return; // that was a drag, not a click
    onHome();
  };

  return (
    <div className="lifthome">
      <button
        type="button"
        className={`lifthome-btn ${dragging ? "is-dragging" : ""} ${p >= 1 ? "is-locked" : ""}`}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onClick={click}
        aria-label="Go home: drag the barbell up, click it, or press Enter"
        style={{ transform: `translateY(${-p * LIFT_PX}px)` }}
      >
        <span className="lifthome-hint mono" style={{ opacity: 1 - p }}>
          ↑ lift to go home
        </span>
        <svg viewBox="0 0 140 28" width="140" height="28" aria-hidden="true">
          <line x1="4" y1="14" x2="136" y2="14" stroke="#3a2219" strokeWidth="3.6" strokeLinecap="round" />
          <line x1="4" y1="14" x2="136" y2="14" stroke="#c9cdd3" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="24" y="2" width="6" height="24" rx="1.5" fill="#e64b5b" stroke="#3a2219" strokeWidth="1.3" />
          <rect x="17.5" y="5" width="5.5" height="18" rx="1.5" fill="#3f74d8" stroke="#3a2219" strokeWidth="1.3" />
          <rect x="11.5" y="8" width="5" height="12" rx="1.5" fill="#ffcf3f" stroke="#3a2219" strokeWidth="1.3" />
          <rect x="110" y="2" width="6" height="24" rx="1.5" fill="#e64b5b" stroke="#3a2219" strokeWidth="1.3" />
          <rect x="117" y="5" width="5.5" height="18" rx="1.5" fill="#3f74d8" stroke="#3a2219" strokeWidth="1.3" />
          <rect x="123.5" y="8" width="5" height="12" rx="1.5" fill="#ffcf3f" stroke="#3a2219" strokeWidth="1.3" />
        </svg>
        {p >= 1 && <span className="lifthome-good mono">good lift!</span>}
      </button>
    </div>
  );
}
