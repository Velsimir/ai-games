const SR = 44100;
const db = (v) => 10 ** (v / 20);

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function toolkit(ac, out, seed) {
  const rnd = seeded(seed);
  const nb = ac.createBuffer(1, SR * 2, SR), nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = rnd() * 2 - 1;
  const env = (at, dur, vol, attack = 0.003, hold = 0) => {
    const g = ac.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vol, at + attack);
    if (hold > 0) g.gain.setValueAtTime(vol, at + attack + hold);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * 0.002), at + dur);
    g.gain.linearRampToValueAtTime(0, at + dur + 0.008);
    return g;
  };
  const filt = (type, f, q = 0.7) => {
    const n = ac.createBiquadFilter();
    n.type = type;
    n.frequency.value = f;
    n.Q.value = q;
    return n;
  };
  const tone = (type, f0, f1, at, dur, vol, o = {}) => {
    const s = ac.createOscillator(), g = env(at, dur, vol, o.attack, o.hold);
    s.type = type;
    s.frequency.setValueAtTime(f0, at);
    if (f1 !== f0) s.frequency.exponentialRampToValueAtTime(Math.max(20, f1), at + (o.glide ?? dur));
    if (o.detune) s.detune.value = o.detune;
    let node = s;
    if (o.lp) { const f = filt('lowpass', o.lp, o.q ?? 0.8); node.connect(f); node = f; }
    node.connect(g).connect(o.to ?? out);
    s.start(at);
    s.stop(at + dur + 0.02);
  };
  const noise = (at, dur, vol, type, f0, f1 = f0, o = {}) => {
    const s = ac.createBufferSource(), f = filt(type, f0, o.q ?? 0.8), g = env(at, dur, vol, o.attack, o.hold);
    s.buffer = nb;
    s.loop = true;
    f.frequency.setValueAtTime(f0, at);
    if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, at + dur);
    s.connect(f).connect(g).connect(o.to ?? out);
    s.start(at, rnd() * 1.5);
    s.stop(at + dur + 0.02);
  };
  const shaper = (amount, to = out) => {
    const w = ac.createWaveShaper(), n = 1024, c = new Float32Array(n);
    for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; c[i] = Math.tanh(x * amount) / Math.tanh(amount); }
    w.curve = c;
    w.connect(to);
    return w;
  };
  return { tone, noise, shaper, filt, rnd };
}

const S = (dur, peak, play, o = {}) => ({ dur, peak, play, vary: 0.04, gap: 0.035, voices: 3, ...o });

export const SOUNDS = {
  shot: S(0.14, -11, (k) => { k.tone('square', 620, 120, 0, 0.09, 0.5, { lp: 3200 }); k.noise(0, 0.05, 0.45, 'highpass', 2400); k.tone('sine', 180, 60, 0, 0.1, 0.7); }, { vary: 0.09 }),
  clank: S(0.14, -10, (k) => { k.tone('square', 640, 420, 0, 0.06, 0.35, { lp: 4000 }); k.tone('sine', 1720, 1690, 0, 0.11, 0.25); k.tone('sine', 2630, 2600, 0, 0.08, 0.16); k.noise(0, 0.035, 0.4, 'highpass', 3000); }, { vary: 0.08 }),
  reject: S(0.22, -10, (k) => { k.tone('square', 180, 150, 0, 0.09, 0.5, { lp: 1400 }); k.tone('square', 150, 120, 0.09, 0.11, 0.5, { lp: 1200 }); k.noise(0, 0.04, 0.25, 'bandpass', 1500); }),
  swap: S(0.12, -12, (k) => { k.tone('square', 1900, 1100, 0, 0.03, 0.4, { lp: 5000 }); k.tone('square', 1300, 800, 0.055, 0.04, 0.35, { lp: 4000 }); }),
  pop: S(0.24, -6, (k) => { k.tone('triangle', 392, 784, 0, 0.12, 0.9, { glide: 0.07 }); k.tone('sine', 784, 1568, 0.015, 0.14, 0.35, { glide: 0.08 }); k.noise(0, 0.05, 0.5, 'bandpass', 2200, 4200); k.tone('sine', 1175, 1175, 0.07, 0.15, 0.22); }, { vary: 0, voices: 4 }),
  zap: S(0.24, -7, (k) => { k.tone('sawtooth', 2100, 260, 0, 0.16, 0.45, { lp: 6000 }); k.tone('square', 1450, 190, 0.02, 0.15, 0.25, { lp: 5000 }); k.noise(0, 0.12, 0.5, 'highpass', 3600); k.noise(0.1, 0.07, 0.35, 'bandpass', 5200); }, { vary: 0.06, gap: 0.06 }),
  boom: S(0.9, -2.5, (k) => { const d = k.shaper(2.4); k.tone('sine', 140, 30, 0, 0.62, 1.0, { to: d }); k.tone('sawtooth', 90, 28, 0, 0.45, 0.45, { lp: 700, to: d }); k.noise(0, 0.6, 0.9, 'lowpass', 2600, 160, { to: d }); k.noise(0, 0.07, 0.7, 'highpass', 1800); k.noise(0.18, 0.55, 0.22, 'bandpass', 900, 300); }, { gap: 0.09, voices: 2 }),
  rope: S(0.2, -8, (k) => { k.noise(0, 0.11, 0.5, 'bandpass', 1200, 5200); k.tone('sawtooth', 380, 1700, 0, 0.11, 0.3, { lp: 4500 }); k.tone('sine', 900, 2400, 0.03, 0.12, 0.2); }),
  taut: S(0.24, -8, (k) => { k.tone('square', 1500, 620, 0, 0.06, 0.45, { lp: 4000 }); k.tone('triangle', 240, 236, 0, 0.2, 0.7); k.tone('triangle', 363, 360, 0, 0.14, 0.4); k.noise(0, 0.03, 0.5, 'highpass', 2600); }),
  fly: S(0.55, -7, (k) => { k.noise(0, 0.5, 0.9, 'bandpass', 420, 2600, { attack: 0.18, q: 1.2 }); k.tone('sawtooth', 150, 660, 0, 0.45, 0.22, { lp: 1800, attack: 0.08 }); }),
  wind: S(0.34, -10, (k) => { k.tone('triangle', 200, 660, 0, 0.3, 0.6, { attack: 0.05 }); k.noise(0, 0.26, 0.3, 'bandpass', 600, 1900, { attack: 0.14 }); }),
  punch: S(0.5, -1.5, (k) => { const d = k.shaper(2.2); k.tone('sine', 190, 38, 0, 0.3, 1.0, { to: d }); k.tone('square', 240, 50, 0, 0.16, 0.45, { lp: 900, to: d }); k.noise(0, 0.15, 0.9, 'lowpass', 2400, 300, { to: d }); k.noise(0, 0.035, 0.85, 'bandpass', 2600); k.tone('square', 2300, 520, 0, 0.05, 0.2, { lp: 5000 }); k.tone('sine', 72, 40, 0.03, 0.4, 0.55); }, { voices: 2 }),
  rip: S(0.7, -3, (k) => { const d = k.shaper(1.8); k.tone('sawtooth', 170, 40, 0, 0.34, 0.5, { lp: 900, to: d }); k.noise(0, 0.3, 0.6, 'bandpass', 1800, 420, { to: d }); [[0, 1180], [0.07, 830], [0.13, 1420], [0.21, 650], [0.3, 1010]].forEach(([at, f], i) => { k.tone('triangle', f, f * 0.93, at, 0.14 - i * 0.012, 0.4); k.noise(at, 0.03, 0.35, 'highpass', 3000); }); }, { voices: 2 }),
  kill: S(0.45, -4, (k) => { k.noise(0, 0.24, 0.85, 'lowpass', 3200, 420); k.tone('sine', 150, 46, 0, 0.2, 0.9); [[0.02, 920], [0.08, 610], [0.16, 1240], [0.23, 740]].forEach(([at, f]) => { k.tone('triangle', f, f * 0.95, at, 0.1, 0.35); }); }, { vary: 0.1, gap: 0.06 }),
  pick: S(0.14, -12, (k) => { k.tone('sine', 740, 1480, 0, 0.08, 0.8); k.tone('triangle', 1110, 2220, 0.04, 0.08, 0.3); }, { vary: 0.08, gap: 0.05 }),
  jump: S(0.18, -13, (k) => { k.tone('sine', 250, 520, 0, 0.11, 0.8); k.noise(0, 0.09, 0.3, 'bandpass', 700, 1600, { attack: 0.02 }); }, { vary: 0.07 }),
  jump2: S(0.2, -12, (k) => { k.tone('sine', 390, 820, 0, 0.12, 0.7); k.noise(0, 0.13, 0.5, 'bandpass', 1200, 3400, { attack: 0.02 }); }, { vary: 0.07 }),
  land: S(0.24, -9, (k) => { k.tone('sine', 140, 55, 0, 0.12, 0.9); k.noise(0, 0.13, 0.7, 'lowpass', 900, 240); k.noise(0, 0.03, 0.2, 'bandpass', 2000); }, { vary: 0.08 }),
  step: S(0.09, -21, (k) => { k.noise(0, 0.05, 0.8, 'lowpass', 1100, 420); k.tone('sine', 120, 70, 0, 0.05, 0.5); }, { vary: 0.18, gap: 0.12, voices: 2 }),
  dash: S(0.32, -8, (k) => { k.noise(0, 0.24, 0.9, 'bandpass', 600, 4200, { attack: 0.02, q: 1.1 }); k.tone('sawtooth', 220, 760, 0, 0.17, 0.2, { lp: 2400 }); }, { vary: 0.07 }),
  bounce: S(0.34, -9, (k) => { k.tone('sine', 150, 640, 0, 0.26, 0.9, { glide: 0.16 }); k.tone('triangle', 300, 1280, 0, 0.18, 0.25, { glide: 0.14 }); }),
  hurt: S(0.55, -2, (k) => { const d = k.shaper(2.6); k.tone('sawtooth', 220, 62, 0, 0.34, 0.8, { lp: 1600, to: d }); k.tone('square', 311, 92, 0, 0.3, 0.5, { lp: 2000, to: d }); k.tone('sine', 98, 44, 0, 0.42, 0.9, { to: d }); k.noise(0, 0.12, 0.6, 'lowpass', 3000, 500, { to: d }); }, { gap: 0.1, voices: 2, vary: 0.02 }),
  stun: S(0.34, -11, (k) => { [0, 0.08, 0.16].forEach((at, i) => k.tone('square', 980 - i * 120, 620 - i * 110, at, 0.09, 0.4, { lp: 3200 })); k.tone('sine', 1960, 900, 0, 0.3, 0.2); }, { gap: 0.08 }),
  warn: S(0.52, -6, (k) => { [0, 0.17, 0.34].forEach((at) => { k.tone('square', 1100, 1100, at, 0.11, 0.55, { lp: 3400, hold: 0.07 }); k.tone('square', 740, 740, at, 0.11, 0.3, { lp: 3000, hold: 0.07 }); }); }, { vary: 0, gap: 0.3, voices: 2 }),
  drone: S(0.5, -17, (k) => { k.tone('sawtooth', 178, 186, 0, 0.46, 0.45, { lp: 1500, attack: 0.12, hold: 0.2 }); k.tone('sawtooth', 193, 184, 0, 0.46, 0.45, { lp: 1500, attack: 0.12, hold: 0.2 }); k.noise(0, 0.44, 0.2, 'bandpass', 2600, 2900, { attack: 0.15 }); }, { vary: 0.05, gap: 0.2, voices: 2 }),
  dive: S(0.55, -7, (k) => { k.tone('sawtooth', 960, 220, 0, 0.48, 0.5, { lp: 3400 }); k.tone('sawtooth', 985, 232, 0, 0.48, 0.3, { lp: 3400 }); k.noise(0, 0.42, 0.45, 'bandpass', 3000, 800, { attack: 0.1 }); }, { gap: 0.2 }),
  throw: S(0.3, -10, (k) => { k.tone('triangle', 320, 140, 0, 0.2, 0.8); k.noise(0, 0.2, 0.5, 'bandpass', 1800, 500, { attack: 0.03 }); }, { vary: 0.08 }),
  catch: S(0.4, -6, (k) => { k.tone('triangle', 660, 1320, 0, 0.11, 0.8, { glide: 0.05 }); k.tone('triangle', 990, 1980, 0.07, 0.18, 0.6, { glide: 0.05 }); k.tone('sine', 2640, 2640, 0.12, 0.24, 0.25); k.noise(0, 0.04, 0.4, 'highpass', 4000); }),
  heal: S(0.55, -8, (k) => { [523, 659, 784, 1047].forEach((f, i) => { k.tone('sine', f, f, i * 0.07, 0.24, 0.55); k.tone('triangle', f * 2, f * 2, i * 0.07, 0.14, 0.12); }); }, { vary: 0 }),
  power: S(0.75, -5, (k) => { [392, 494, 587, 784, 988].forEach((f, i) => k.tone('square', f, f * 1.01, i * 0.06, 0.22, 0.35, { lp: 3600 })); k.tone('sawtooth', 98, 392, 0, 0.5, 0.4, { lp: 1200 }); k.noise(0.1, 0.55, 0.3, 'highpass', 1500, 6000, { attack: 0.2 }); }, { vary: 0 }),
  tier: S(0.42, -7, (k) => { [587, 740, 880].forEach((f, i) => { k.tone('square', f, f, i * 0.07, 0.16, 0.4, { lp: 4200 }); k.tone('square', f * 1.5, f * 1.5, i * 0.07, 0.12, 0.16, { lp: 5000 }); }); }, { vary: 0 }),
  spawn: S(0.4, -13, (k) => { k.noise(0, 0.3, 0.5, 'lowpass', 300, 1800, { attack: 0.12 }); k.tone('square', 90, 210, 0, 0.28, 0.4, { lp: 900, attack: 0.05 }); }, { gap: 0.15, voices: 2 }),
  slam: S(0.6, -3, (k) => { const d = k.shaper(2); k.tone('sine', 120, 34, 0, 0.42, 1.0, { to: d }); k.noise(0, 0.36, 0.8, 'lowpass', 1800, 180, { to: d }); k.tone('triangle', 420, 390, 0.02, 0.2, 0.25); k.noise(0, 0.05, 0.5, 'bandpass', 2200); }, { gap: 0.08, voices: 2 }),
  break: S(0.8, -2.5, (k) => { const d = k.shaper(2.4); k.tone('sine', 160, 36, 0, 0.45, 0.9, { to: d }); k.noise(0, 0.4, 0.8, 'bandpass', 2400, 300, { to: d }); [[0, 520], [0.09, 1330], [0.17, 410], [0.28, 960], [0.4, 700]].forEach(([at, f]) => { k.tone('square', f, f * 0.9, at, 0.16, 0.28, { lp: 3800 }); k.noise(at, 0.035, 0.35, 'highpass', 2600); }); }, { gap: 0.15, voices: 2 }),
  pit: S(0.6, -6, (k) => { k.tone('sine', 520, 70, 0, 0.45, 0.8); k.noise(0.12, 0.4, 0.7, 'lowpass', 1200, 200, { attack: 0.04 }); k.tone('sine', 90, 140, 0.22, 0.14, 0.5); }, { vary: 0.02 }),
  wave: S(0.75, -7, (k) => { [[0, 392], [0.14, 523], [0.28, 784]].forEach(([at, f]) => { k.tone('sawtooth', f, f, at, at === 0.28 ? 0.42 : 0.14, 0.35, { lp: 2600, hold: 0.06 }); k.tone('sawtooth', f * 1.005, f * 1.005, at, at === 0.28 ? 0.42 : 0.14, 0.25, { lp: 2600, hold: 0.06 }); }); k.noise(0.28, 0.3, 0.25, 'highpass', 5000); }, { vary: 0, gap: 0.5, voices: 1 }),
  win: S(1.5, -5, (k) => { [[0, 523], [0.13, 659], [0.26, 784], [0.42, 1047]].forEach(([at, f], i) => { k.tone('square', f, f, at, i === 3 ? 0.9 : 0.16, 0.3, { lp: 3800, hold: i === 3 ? 0.4 : 0.05 }); k.tone('triangle', f / 2, f / 2, at, i === 3 ? 0.9 : 0.16, 0.45, { hold: i === 3 ? 0.4 : 0.05 }); }); [659, 784].forEach((f) => k.tone('square', f, f, 0.42, 0.9, 0.16, { lp: 3400, hold: 0.4 })); k.noise(0.42, 0.7, 0.25, 'highpass', 5500); }, { vary: 0, gap: 1, voices: 1 }),
  lose: S(1.2, -6, (k) => { [[0, 392], [0.2, 330], [0.4, 262], [0.62, 196]].forEach(([at, f], i) => k.tone('sawtooth', f, f * 0.96, at, i === 3 ? 0.55 : 0.22, 0.45, { lp: 1500, hold: 0.08 })); k.tone('sine', 98, 49, 0.62, 0.55, 0.6); }, { vary: 0, gap: 1, voices: 1 }),
  ui: S(0.08, -14, (k) => { k.tone('square', 880, 1320, 0, 0.05, 0.4, { lp: 4000 }); }, { vary: 0.03 }),
};

function fades(d, a = 64, r = 441) {
  for (let i = 0; i < a && i < d.length; i++) d[i] *= i / a;
  for (let i = 0; i < r && i < d.length; i++) d[d.length - 1 - i] *= i / r;
}

export function peakOf(d) {
  let p = 0;
  for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > p) p = v; }
  return p;
}

export async function renderSound(name) {
  const def = SOUNDS[name];
  const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ac = new Ctx(1, Math.ceil(def.dur * SR), SR);
  const seed = [...name].reduce((n, c) => n * 31 + c.charCodeAt(0), 7);
  def.play(toolkit(ac, ac.destination, seed));
  const buf = await ac.startRendering();
  const d = buf.getChannelData(0);
  const k = db(def.peak) / (peakOf(d) || 1);
  for (let i = 0; i < d.length; i++) d[i] *= k;
  fades(d);
  return buf;
}

const midi = (n) => 440 * 2 ** ((n - 69) / 12);
export const LAYERS = ['base', 'drive', 'lead', 'frenzy'];

const TRACKS = {
  main: {
    bpm: 150, bars: 8,     roots: [45, 45, 41, 41, 48, 48, 43, 43],
    chords: [[57, 60, 64], [57, 60, 64], [53, 57, 60], [53, 57, 60], [55, 60, 64], [55, 60, 64], [55, 59, 62], [55, 59, 62]],
    melody: [[76, 0, 1.5], [74, 1.5, 0.5], [72, 2, 1], [69, 3, 1], [72, 4, 0.75], [74, 4.75, 0.75], [76, 5.5, 2], [77, 8, 1.5], [76, 9.5, 0.5], [72, 10, 1], [69, 11, 1], [72, 12, 0.75], [69, 12.75, 0.75], [65, 13.5, 2],
      [79, 16, 1.5], [76, 17.5, 0.5], [72, 18, 1], [76, 19, 1], [79, 20, 0.75], [81, 20.75, 0.75], [79, 21.5, 2], [74, 24, 1.5], [71, 25.5, 0.5], [74, 26, 1], [79, 27, 1], [81, 28, 1], [79, 29, 1], [76, 30, 1], [74, 31, 1]],
  },
  boss: {
    bpm: 160, bars: 8,     roots: [40, 40, 41, 40, 40, 40, 43, 41],
    chords: [[52, 55, 59], [52, 55, 59], [53, 57, 60], [52, 55, 59], [52, 55, 59], [52, 55, 59], [55, 58, 62], [53, 57, 60]],
    melody: [[64, 0, 0.5], [64, 0.75, 0.5], [65, 1.5, 0.5], [64, 2, 2], [71, 4, 1], [70, 5, 1], [67, 6, 2], [65, 8, 0.5], [65, 8.75, 0.5], [67, 9.5, 0.5], [65, 10, 2], [64, 12, 3],
      [76, 16, 0.5], [76, 16.75, 0.5], [77, 17.5, 0.5], [76, 18, 2], [71, 20, 1], [72, 21, 1], [74, 22, 2], [79, 24, 1.5], [77, 25.5, 1.5], [76, 27, 1], [77, 28, 1], [76, 29, 1], [71, 30, 2]],
  },
};

function score(k, track, layer, boss) {
  const spb = 60 / track.bpm;
  const at = (beat) => beat * spb;
  const kick = (t, v = 1) => { k.tone('sine', 160, 42, t, 0.2, v, { glide: 0.11 }); k.noise(t, 0.015, v * 0.3, 'highpass', 1500); };
  const hat = (t, v, open = false) => k.noise(t, open ? 0.14 : 0.04, v, 'highpass', 7600);
  const clap = (t, v) => { k.noise(t, 0.13, v, 'bandpass', 1900); k.noise(t + 0.012, 0.09, v * 0.6, 'bandpass', 1400); k.tone('triangle', 210, 160, t, 0.08, v * 0.5); };
  for (let bar = 0; bar < track.bars; bar++) {
    const b = bar * 4, root = track.roots[bar], chord = track.chords[bar];
    if (layer === 'base') {
      for (let i = 0; i < 4; i++) { kick(at(b + i), 0.9); hat(at(b + i + 0.5), 0.2); }
      if (boss) { kick(at(b + 1.75), 0.5); kick(at(b + 3.5), 0.6); }
      for (let i = 0; i < 8; i++) {
        const n = root + (i % 4 === 3 ? 12 : 0) + (boss && i === 6 ? 1 : 0);
        const t = at(b + i * 0.5), v = i % 2 ? 0.42 : 0.26;
        k.tone('sawtooth', midi(n), midi(n), t, spb * 0.46, v, { lp: boss ? 640 : 820, q: 3, hold: spb * 0.2 });
        k.tone('square', midi(n - 12), midi(n - 12), t, spb * 0.4, v * 0.45, { lp: 420, hold: spb * 0.15 });
      }
    } else if (layer === 'drive') {
      clap(at(b + 1), 0.5); clap(at(b + 3), 0.55);
      for (let i = 0; i < 16; i++) hat(at(b + i * 0.25), i % 4 === 2 ? 0.2 : 0.1, i % 8 === 6);
      for (let i = 0; i < 16; i++) {
        const n = chord[[0, 1, 2, 1][i % 4]] + (i % 8 >= 4 ? 12 : 0);
        k.tone('triangle', midi(n + 12), midi(n + 12), at(b + i * 0.25), spb * 0.22, i % 4 === 0 ? 0.34 : 0.22);
      }
    } else if (layer === 'frenzy') {
      for (let i = 0; i < 4; i++) { k.noise(at(b + i), 0.22, 0.14, 'highpass', 5200); hat(at(b + i + 0.75), 0.18); }
      [0.5, 1.5, 2.5, 3.5].forEach((o) => chord.forEach((n) => k.tone('square', midi(n + 12), midi(n + 12), at(b + o), spb * 0.2, 0.11, { lp: 3800 })));
      if (bar % 4 === 3) for (let i = 0; i < 8; i++) { k.tone('sine', 260 - i * 18, 90, at(b + 2 + i * 0.25), 0.14, 0.5); clap(at(b + 2 + i * 0.25), 0.1 + i * 0.03); }
      if (bar % 2 === 1) k.noise(at(b + 2), spb * 2, 0.18, 'bandpass', 500, 6000, { attack: spb * 1.6 });
    }
  }
  if (layer === 'lead') {
    for (const [n, beat, len] of track.melody) {
      const t = at(beat), d = len * spb * 0.95;
      k.tone('square', midi(n), midi(n), t, d, 0.2, { lp: boss ? 2400 : 3400, hold: d * 0.6 });
      k.tone('sawtooth', midi(n), midi(n), t, d, 0.13, { detune: 9, lp: 3000, hold: d * 0.6 });
      k.tone('square', midi(n), midi(n), t + spb * 0.75, d * 0.7, 0.05, { lp: 2000 });
    }
  }
}

export const trackLength = (name) => (TRACKS[name].bars * 4 * 60) / TRACKS[name].bpm;

const MASTER = { base: [0.89, 0.371], drive: [0.927, 0.222], lead: [1.112, 0.193], frenzy: [0.999, 0.178] };

export async function renderStem(trackName, layer, rate = SR) {
  const track = TRACKS[trackName];
  const len = Math.round(trackLength(trackName) * rate), tail = Math.round(rate * 1.2);
  const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ac = new Ctx(1, len + tail, rate);
  const k = toolkit(ac, ac.destination, 1000 + LAYERS.indexOf(layer));
  score(k, track, layer, trackName === 'boss');
  const full = (await ac.startRendering()).getChannelData(0);
  const out = ac.createBuffer(1, len, rate), d = out.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = full[i];
  for (let i = 0; i < tail; i++) d[i] += full[len + i];
  const [g, c] = MASTER[layer];
  for (let i = 0; i < len; i++) d[i] = c * Math.tanh((d[i] * g) / c);
  return out;
}
