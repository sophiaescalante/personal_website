// A little pastel shark (faces right). Placeholder until Sophia's drawing!
export default function Shark({ chomping }) {
  const INK = "#3a2219";
  return (
    <svg viewBox="0 0 110 64" width="110" height="64" aria-hidden="true" style={{ overflow: "visible" }}>
      {/* tail */}
      <path d="M20 32 C12 22 6 16 1 15 C4 24 5 28 9 32 C5 36 4 40 1 49 C6 48 12 42 20 34 Z" fill="#8fa9c4" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* dorsal fin */}
      <path d="M50 14 C52 6 58 2 64 1 C62 7 62 11 64 15 Z" fill="#8fa9c4" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      {/* body */}
      <path d="M17 33 C20 18 40 12 62 13 C84 14 101 23 104 32 C101 43 84 51 62 51 C40 51 20 46 17 33 Z" fill="#a9c2dc" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      {/* belly */}
      <path d="M36 42 C52 50 82 50 100 38 C96 45 82 51 62 51 C48 51 40 47 36 42 Z" fill="#fbf1e3" />
      {/* pectoral fin */}
      <path d="M56 42 C58 50 54 57 47 60 C48 53 47 48 50 43 Z" fill="#8fa9c4" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* gills */}
      <path d="M72 26 q-2 5 0 10 M77 25 q-2 5 0 10" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
      {/* eye + blush */}
      <circle cx="88" cy="26" r="3.6" fill={INK} />
      <circle cx="89.3" cy="24.8" r="1.2" fill="#fff" />
      <ellipse cx="85" cy="34" rx="4" ry="2.2" fill="#ff8fb1" opacity="0.7" />
      {/* mouth */}
      {chomping ? (
        <g>
          <path d="M92 34 C96 31 103 32 105 34 C103 40 96 41 92 37 Z" fill="#c2405f" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M94 34 l1.5 2 l1.5 -2 l1.5 2 l1.5 -2 l1.5 2" fill="none" stroke="#fff" strokeWidth="1.2" />
        </g>
      ) : (
        <path d="M93 35 q5 4 10 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}
