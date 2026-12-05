import { useId } from "react";

// Mini Sophia v3: lofi, drawn from the meet photos.
// Long wavy dark-brown hair with blonde money pieces, silver hoops + necklace,
// black tank, camo lever belt, black shorts, tall black socks, white shoes,
// and black wrist wraps with red stripes.
//
//   <MiniSophia pose="lift" t={0..1} />   t drives setup → pull → lockout → press → overhead
//   <MiniSophia pose="wave" | "sign" | "travel" | "apple" />

const INK = "#3a2219";
const SKIN = "#e6b08a";
const HAIR = "#2e1d14";
const HAIR2 = "#4a2e1e";
const BLONDE = "#e8c17a";
const PLATES = [
  ["#e64b5b", 38, 5.5],
  ["#3f74d8", 35, 5],
  ["#ffcf3f", 32, 4.5],
  ["#43b562", 28, 4],
  ["#f5f2ec", 23, 3.5],
  ["#2b2b2e", 18, 3],
  ["#c9cdd3", 13, 2.6],
];
const lerp = (a, b, t) => a + (b - a) * t;
const c01 = (v) => Math.max(0, Math.min(1, v));
const R = { strokeLinecap: "round", strokeLinejoin: "round" };

function Barbell({ y }) {
  let x = 34;
  const ps = PLATES.map(([c, h, w]) => {
    x -= w + 0.4;
    return { c, h, w, x };
  });
  return (
    <g>
      <line x1="1" y1={y} x2="139" y2={y} stroke={INK} strokeWidth="4.4" {...R} />
      <line x1="1" y1={y} x2="139" y2={y} stroke="#b9bec6" strokeWidth="2.2" {...R} />
      {[0, 1].map((m) =>
        ps.map((p, i) => (
          <rect key={`${m}${i}`} x={m ? 140 - p.x - p.w : p.x} y={y - p.h / 2} width={p.w} height={p.h} rx="1.6" fill={p.c} stroke={INK} strokeWidth="1.1" />
        ))
      )}
    </g>
  );
}

function Arm({ sh, hand, side }) {
  const c = [sh[0] + side * 9, (sh[1] + hand[1]) / 2];
  const d = `M ${sh[0]} ${sh[1]} Q ${c[0]} ${c[1]} ${hand[0]} ${hand[1]}`;
  const w = [lerp(hand[0], c[0], 0.22), lerp(hand[1], c[1], 0.22)];
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth="6.4" {...R} />
      <path d={d} fill="none" stroke={SKIN} strokeWidth="4.2" {...R} />
      <circle cx={w[0]} cy={w[1]} r="3.5" fill="#1d1a1b" stroke={INK} strokeWidth="1" />
      <path d={`M ${w[0] - 2.4} ${w[1] - 1} L ${w[0] + 2.4} ${w[1] - 1} M ${w[0] - 2.4} ${w[1] + 1} L ${w[0] + 2.4} ${w[1] + 1}`} stroke="#e64b5b" strokeWidth="0.9" {...R} />
      <circle cx={hand[0]} cy={hand[1]} r="3.9" fill={SKIN} stroke={INK} strokeWidth="1.5" />
    </g>
  );
}

function Face({ mood }) {
  return (
    <g>
      <path d="M59.5 52.6 Q63 50.4 66.5 52.4 M73.5 52.4 Q77 50.4 80.5 52.6" fill="none" stroke="#24160f" strokeWidth="1.9" {...R} />
      {mood === "normal" && (
        <g>
          <ellipse cx="63" cy="59" rx="2.9" ry="3.8" fill={INK} />
          <ellipse cx="77" cy="59" rx="2.9" ry="3.8" fill={INK} />
          <circle cx="64" cy="57.5" r="1.1" fill="#fff" />
          <circle cx="78" cy="57.5" r="1.1" fill="#fff" />
          <path d="M60.3 56.2 L58.3 54.9 M79.7 56.2 L81.7 54.9" stroke={INK} strokeWidth="1" {...R} />
        </g>
      )}
      {mood === "effort" && <path d="M60.5 56.5 L65.2 59 L60.5 61.5 M79.5 56.5 L74.8 59 L79.5 61.5" fill="none" stroke={INK} strokeWidth="1.8" {...R} />}
      {mood === "happy" && <path d="M60 60.5 Q63 55.5 66 60.5 M74 60.5 Q77 55.5 80 60.5" fill="none" stroke={INK} strokeWidth="1.8" {...R} />}
      <ellipse cx="58.3" cy="65.4" rx="3.2" ry="2" fill="#ff7f9f" opacity="0.6" />
      <ellipse cx="81.7" cy="65.4" rx="3.2" ry="2" fill="#ff7f9f" opacity="0.6" />
      {mood === "effort" && (
        <g>
          <rect x="65.6" y="66.2" width="8.8" height="4" rx="1.8" fill="#fff" stroke={INK} strokeWidth="1.1" />
          <line x1="66" y1="68.2" x2="74" y2="68.2" stroke={INK} strokeWidth="0.6" />
        </g>
      )}
      {mood === "normal" && <path d="M65.4 66.6 Q70 71.6 74.6 66.6 Q70 68.2 65.4 66.6 Z" fill="#8f2433" stroke={INK} strokeWidth="1.1" {...R} />}
      {mood === "happy" && (
        <g>
          <path d="M64 66 Q70 75.5 76 66 Z" fill="#8f2433" stroke={INK} strokeWidth="1.2" {...R} />
          <path d="M64.8 66.3 Q70 68.2 75.2 66.3 L74.6 67.8 Q70 69.2 65.4 67.8 Z" fill="#fff" />
        </g>
      )}
    </g>
  );
}

function HairBack({ g }) {
  return (
    <g>
      <path
        d="M46 58 C44 34 58 29 70 29 C82 29 96 34 94 58 C95 66 99 72 98 80 C97 86 101 92 99 98 C97 104 91 105 88 100 C86 106 79 106 78 100 L62 100 C61 106 54 106 52 100 C49 105 43 104 41 98 C39 92 43 86 42 80 C41 72 45 66 46 58 Z"
        fill={`url(#${g})`}
        stroke={INK}
        strokeWidth="1.4"
        {...R}
      />
      <path d="M45 70 C43 77 46 82 44 89 C43 94 45 98 47 101 M50 78 C49 84 51 90 50 97" fill="none" stroke={BLONDE} strokeWidth="1.7" opacity="0.9" {...R} />
      <path d="M95 70 C97 77 94 82 96 89 C97 94 95 98 93 101 M90 78 C91 84 89 90 90 97" fill="none" stroke={BLONDE} strokeWidth="1.7" opacity="0.9" {...R} />
      <path d="M43.5 84 q2.5 3 0 6 M96.5 84 q-2.5 3 0 6" fill="none" stroke="#24160f" strokeWidth="1" opacity="0.6" {...R} />
    </g>
  );
}

function HairFront() {
  return (
    <g>
      <path d="M70 32.5 C57 32.5 48.5 40 48.5 55 C50 50 54 44 60 41 C64 39 67.5 38.5 70 38.5 Z" fill={HAIR2} stroke={INK} strokeWidth="1.4" {...R} />
      <path d="M70 32.5 C83 32.5 91.5 40 91.5 55 C90 50 86 44 80 41 C76 39 72.5 38.5 70 38.5 Z" fill={HAIR2} stroke={INK} strokeWidth="1.4" {...R} />
      <path d="M66.5 38 C60 42 55.8 50 55 60 C54.4 67 55.2 73 53.2 79 C56.6 75 57.9 68 58 61 C58.5 52 61.8 45 68 40 Z" fill={BLONDE} stroke={INK} strokeWidth="1.2" {...R} />
      <path d="M73.5 38 C80 42 84.2 50 85 60 C85.6 67 84.8 73 86.8 79 C83.4 75 82.1 68 82 61 C81.5 52 78.2 45 72 40 Z" fill={BLONDE} stroke={INK} strokeWidth="1.2" {...R} />
      <path d="M77 34 q6 -5 10 -2 M62 34 q-5 -4 -9 -1" fill="none" stroke={HAIR} strokeWidth="1.2" {...R} />
      {[49.6, 90.4].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="71" r="3.3" fill="none" stroke={INK} strokeWidth="3" />
          <circle cx={cx} cy="71" r="3.3" fill="none" stroke="#d5dae0" strokeWidth="1.5" />
        </g>
      ))}
    </g>
  );
}

function Body() {
  return (
    <g>
      <rect x="66" y="76" width="8" height="10" fill={SKIN} stroke={INK} strokeWidth="1.5" />
      <path d="M58.5 92 C58.5 86.5 62 84.5 65 84.5 L75 84.5 C78 84.5 81.5 86.5 81.5 92 C81.5 99 79.5 103 80 107 L60 107 C60.5 103 58.5 99 58.5 92 Z" fill="#1f1b1d" stroke={INK} strokeWidth="1.6" {...R} />
      <path d="M63.5 85.5 Q70 91 76.5 85.5" fill="none" stroke="#c9cdd3" strokeWidth="0.9" {...R} />
      <path d="M70 89.6 l-1.2 -1.2 a0.9 0.9 0 0 1 1.2 -1.2 a0.9 0.9 0 0 1 1.2 1.2 z" fill="#c9cdd3" />
      <path d="M57.5 112 C57.5 110.5 58.5 110 60 110 L80 110 C81.5 110 82.5 110.5 82.5 112 L84 121 C79 123.5 74 122.5 70 120 C66 122.5 61 123.5 56 121 Z" fill="#1f1b1d" stroke={INK} strokeWidth="1.5" {...R} />
      <rect x="56.5" y="104" width="27" height="8.5" rx="4" fill="#8a8478" stroke={INK} strokeWidth="1.5" />
      <path d="M59 106.5 q3 -1 5 1 q-2 2.5 -5 1 Z M67 109 q3 -1.5 5 0.5 q-2.5 2 -5 -0.5 Z M77 106 q3 0 4 2 q-3 1.5 -4.5 0 Z" fill="#3a3632" />
      <path d="M62 110 q2 -1.6 3.6 0 q-1.8 1.6 -3.6 0 Z M73.5 106.2 q1.8 -1 3 0.8 q-1.8 1 -3 -0.8 Z" fill="#d8d1c2" />
      <rect x="65" y="105.3" width="10" height="5.8" rx="2" fill="#1d1a1b" stroke={INK} strokeWidth="1" />
    </g>
  );
}

function Legs({ hipY, dip }) {
  return (
    <g>
      {[
        [64, 61, -1],
        [76, 79, 1],
      ].map(([hx, fx, side]) => {
        const d = `M ${hx} ${hipY} Q ${hx + side * (3 + dip)} ${(hipY + 156) / 2} ${fx} 156`;
        const sx = fx + side * 3;
        return (
          <g key={hx}>
            <path d={d} fill="none" stroke={INK} strokeWidth="7.2" {...R} />
            <path d={d} fill="none" stroke={SKIN} strokeWidth="5" {...R} />
            <line x1={fx + side * 0.8} y1="137" x2={fx} y2="154" stroke={INK} strokeWidth="8.2" {...R} />
            <line x1={fx + side * 0.8} y1="137" x2={fx} y2="154" stroke="#1d1a1b" strokeWidth="5.4" {...R} />
            <path d={`M ${sx - 8.5} 158 Q ${sx} 151.5 ${sx + 8.5} 158 Q ${sx} 161.5 ${sx - 8.5} 158 Z`} fill="#fbfbf8" stroke={INK} strokeWidth="1.7" {...R} />
            <line x1={sx - 3} y1="155.4" x2={sx + 3} y2="155.4" stroke="#c9cdd3" strokeWidth="1.3" {...R} />
          </g>
        );
      })}
    </g>
  );
}

const POSE_HANDS = {
  wave: [
    [50, 114],
    [102, 38],
  ],
  sign: [
    [41, 93],
    [99, 93],
  ],
  travel: [
    [46, 128],
    [100, 46],
  ],
  apple: [
    [52, 110],
    [86, 76],
  ],
};

export function liftMood(t) {
  const pull = c01(t / 0.4);
  const press = c01((t - 0.55) / 0.4);
  if (press >= 0.95) return "happy";
  if ((pull > 0.05 && pull < 0.95) || (press > 0.05 && press < 0.95)) return "effort";
  return "normal";
}

export default function MiniSophia({ pose = "lift", t = 0, mood, className, style, signText = "you got this!" }) {
  const uid = useId().replace(/:/g, "");
  const g = `hair-${uid}`;
  let dip = 0;
  let bar = null;
  let hands;
  if (pose === "lift") {
    const pull = c01(t / 0.4);
    const press = c01((t - 0.55) / 0.4);
    dip = (1 - pull) * 12;
    bar = press > 0 ? lerp(112, 21, press) : lerp(141, 112, pull);
    const sp = lerp(16, 26, press);
    hands = [
      [70 - sp, bar],
      [70 + sp, bar],
    ];
    mood = mood || liftMood(t);
  } else {
    hands = POSE_HANDS[pose] || POSE_HANDS.wave;
    mood = mood || "happy";
  }
  return (
    <svg viewBox="0 0 140 170" className={className} style={{ overflow: "visible", ...style }} aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="30" x2="0" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={HAIR} />
          <stop offset="0.55" stopColor="#4a2e1e" />
          <stop offset="0.85" stopColor="#7a5233" />
          <stop offset="1" stopColor="#946540" />
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="164" rx="44" ry="3.5" fill="rgba(58,34,25,0.18)" />
      <g transform={`translate(0 ${dip})`}>
        <HairBack g={g} />
      </g>
      {bar !== null && bar <= 95 && <Barbell y={bar} />}
      <Legs hipY={120 + dip} dip={dip} />
      <g transform={`translate(0 ${dip})`}>
        <Body />
        <circle cx="70" cy="56" r="21" fill={SKIN} stroke={INK} strokeWidth="1.6" />
        <Face mood={mood} />
        <HairFront />
      </g>
      {bar !== null && bar > 95 && <Barbell y={bar} />}
      {pose === "sign" && (
        <g>
          <rect x="34" y="84" width="72" height="27" rx="4" fill="#fffaf4" stroke={INK} strokeWidth="1.8" />
          <text x="70" y="101.5" fill="#b92761" textAnchor="middle" style={{ font: "800 8px Montserrat, sans-serif" }}>
            {signText}
          </text>
        </g>
      )}
      {pose === "travel" && (
        <g>
          <rect x="32" y="128" width="28" height="23" rx="4" fill="#ff8fb1" stroke={INK} strokeWidth="1.8" />
          <path d="M41 128 V123.5 H51 V128" fill="none" stroke={INK} strokeWidth="1.8" />
          <line x1="38" y1="128" x2="38" y2="151" stroke="#e0607f" strokeWidth="1.4" />
          <line x1="54" y1="128" x2="54" y2="151" stroke="#e0607f" strokeWidth="1.4" />
          <circle cx="46" cy="139" r="3.2" fill="#ffd56b" stroke={INK} strokeWidth="0.8" />
          <rect x="96" y="26" width="15" height="20" rx="2" fill="#24407a" stroke={INK} strokeWidth="1.5" />
          <circle cx="103.5" cy="34" r="3.2" fill="none" stroke="#e8c17a" strokeWidth="1.1" />
          <line x1="99.5" y1="41" x2="107.5" y2="41" stroke="#e8c17a" strokeWidth="1" />
        </g>
      )}
      {pose === "apple" && (
        <g>
          <path d="M86 77 C78 77 76 68 79 63 C81 59 85 59 86.5 61 C88 59 92 59 94 63 C97 68 94 77 86 77 Z" fill="#e64b5b" stroke={INK} strokeWidth="1.6" {...R} />
          <path d="M86.5 61 Q86 57 88 55" fill="none" stroke="#6b4429" strokeWidth="1.4" {...R} />
          <path d="M88 57 Q92 53 95 56 Q91 59 88 57 Z" fill="#43b562" stroke={INK} strokeWidth="1" {...R} />
          <path d="M81.5 65 q-1 3 0 5" fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.8" {...R} />
        </g>
      )}
      <Arm sh={[59.5, 90 + dip]} hand={hands[0]} side={-1} />
      <Arm sh={[80.5, 90 + dip]} hand={hands[1]} side={1} />
    </svg>
  );
}
