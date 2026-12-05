// Reads the public data files from Sophia's Listening Log repo (updated by a
// GitHub Action from Spotify) and turns them into per-genre stats for the
// gumball machine. No API keys needed: the files are plain JSON on GitHub.
import { LISTENING_LOG } from "../data";

const SKIP = new Set(["unknown", "seen live", ""]);

async function getJSON(url) {
  const r = await fetch(url, { cache: "no-cache" });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

// time of day buckets, by the hour's local (New York) clock
const BUCKETS = [
  { id: "morning", label: "mornings", emoji: "☀️", from: 5, to: 12 },
  { id: "afternoon", label: "afternoons", emoji: "🌤️", from: 12, to: 17 },
  { id: "evening", label: "evenings", emoji: "🌆", from: 17, to: 22 },
  { id: "night", label: "late nights", emoji: "🌙", from: 22, to: 29 }, // 22:00–04:59
];
const bucketOf = (hour) => BUCKETS.find((b) => (hour >= b.from && hour < b.to) || (hour + 24 >= b.from && hour + 24 < b.to)) || BUCKETS[3];

let filesPromise = null;
function loadFiles() {
  if (!filesPromise) {
    const base = LISTENING_LOG.dataUrl.replace(/\/$/, "");
    filesPromise = getJSON(`${base}/index.json`).then(async (index) => {
      const files = await Promise.all((index.months || []).map((m) => getJSON(`${base}/${m}.json`)));
      return { index, files };
    });
    filesPromise.catch(() => (filesPromise = null)); // allow a retry later
  }
  return filesPromise;
}

/**
 * range: "all" (all history) or "month" (the current calendar month).
 * Returns { genres: [{ genre, plays, share, topArtists, topSong, buckets, peak, loops, firstHeard }],
 *           total, updated, from, to }
 */
export async function loadGenreStats(range = "all") {
  const { index, files } = await loadFiles();
  const hours = {};
  const sp = {};
  for (const f of files) {
    Object.assign(hours, f.hours || {});
    Object.assign(sp, f.sp || {});
  }
  let keys = Object.keys(hours).sort();
  if (range === "month") {
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    keys = keys.filter((k) => k.startsWith(ym));
  }
  if (!keys.length) throw new Error("no listening data for this range");

  const g = {}; // genre -> stats being built
  const ensure = (name) =>
    (g[name] = g[name] || { genre: name, plays: 0, artists: {}, songs: {}, buckets: {}, loops: 0, firstHeard: null });
  let total = 0;

  for (const k of keys) {
    const h = hours[k];
    const hour = Number(k.slice(11, 13));
    const b = bucketOf(hour).id;
    const songGenre = {};
    for (const [name, n] of Object.entries(h.g || {})) {
      if (SKIP.has(name)) continue;
      const s = ensure(name);
      s.plays += n;
      s.buckets[b] = (s.buckets[b] || 0) + n;
      if (!s.firstHeard) s.firstHeard = k;
      total += n;
    }
    for (const [title, artist, n, genre] of h.t || []) {
      if (SKIP.has(genre)) continue;
      const s = ensure(genre);
      s.artists[artist] = (s.artists[artist] || 0) + n;
      const id = `${artist}|${title}`.toLowerCase();
      s.songs[id] = s.songs[id] || { title, artist, plays: 0 };
      s.songs[id].plays += n;
      songGenre[id] = genre;
    }
    for (const [title, artist] of h.l || []) {
      const genre = songGenre[`${artist}|${title}`.toLowerCase()];
      if (genre && g[genre]) g[genre].loops += 1;
    }
  }

  const genres = Object.values(g)
    .filter((s) => s.plays > 0)
    .sort((a, b) => b.plays - a.plays)
    .map((s) => {
      const [songKey, song] = Object.entries(s.songs).sort((a, b) => b[1].plays - a[1].plays)[0] || [];
      const bucketList = BUCKETS.map((b) => ({ ...b, plays: s.buckets[b.id] || 0 }));
      const peak = bucketList.slice().sort((a, b) => b.plays - a.plays)[0];
      return {
        genre: s.genre,
        plays: s.plays,
        share: total ? s.plays / total : 0,
        topArtists: Object.entries(s.artists)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([name, plays]) => ({ name, plays })),
        topSong: song ? { ...song, spotifyId: sp[songKey] || null } : null,
        buckets: bucketList,
        peak,
        loops: s.loops,
        firstHeard: s.firstHeard,
      };
    });

  return {
    genres,
    total,
    from: keys[0],
    to: keys[keys.length - 1],
    updated: index.generated_at ? new Date(index.generated_at) : null,
  };
}
