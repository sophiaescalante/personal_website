// A tiny synthesized "pop" (no audio files needed). The AudioContext is
// created on the first click, since browsers only allow sound after a gesture.
let ctx = null;

export function popSound({ pitch = 1, volume = 0.3 } = {}) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    const t = ctx.currentTime;
    const p = pitch * (0.85 + Math.random() * 0.3);

    // the "blip": a quick downward sweep
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1100 * p, t);
    osc.frequency.exponentialRampToValueAtTime(240 * p, t + 0.06);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(volume, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);

    // the "snap": a few ms of filtered noise
    const len = Math.floor(ctx.sampleRate * 0.025);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const n = ctx.createBufferSource();
    const f = ctx.createBiquadFilter();
    const ng = ctx.createGain();
    n.buffer = buf;
    f.type = "highpass";
    f.frequency.value = 1800;
    ng.gain.value = volume * 0.6;
    n.connect(f).connect(ng).connect(ctx.destination);
    n.start(t);
  } catch {
    /* no audio available: stay silent */
  }
}
