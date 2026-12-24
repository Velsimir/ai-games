const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const hz = (n) => 523.25 * Math.pow(2, n / 12);

const DIR = new URL('../art/snd/', import.meta.url);
const FILES = { land: 1, caphit: 1, capnote: 1, shatter: 1, count: 1, countlast: 1, warn: 1, shot: 1, bosshit: 1, hurt: 1, stand: 1, swipe: 1, edge: 1, strike: 1, slam: 1, ui: 1, crown: 1, lesson: 1, lessonOpen: 1, lessonDone: 1, lessonWrong: 1, gold: 1, empty: 1, blocked: 1, bump: 1, hole: 1, shieldUp: 1, shieldBreak: 1, crack: 1, rage: 1, bossdie: 1, swap: 1, bossIn: 1, uncrown: 1, die: 1, rumble: 1, music: 6 };
const LOOPS = { music: 23.2258, rumble: 2.7 };
const COMBO = [0, 3, 5, 7, 10, 12, 15, 17];
const SHOT = [0, 0, 3, 3, 5, 5, 7, 7];
const COUNT = { 2: [7, 1.5], 3: [3, 1.25], 4: [0, 1] };
const DIP = { warn: [0.65, 0.6], strike: [0.5, 0.5], slam: [0.4, 0.7], hurt: [0.45, 0.6], topple: [0.4, 0.8], crown: [0.5, 0.8], rage: [0.45, 1], crack: [0.55, 0.6], bossIn: [0.5, 0.9], bossDie: [0.18, 2.2] };
const PER_NAME = 4, VOICES = 20;
const semi = (n) => Math.pow(2, n / 12);

const bytes = async (name) => {
  for (let k = 0; ; k++) {
    try {
      const r = await fetch(new URL(name, DIR), { signal: AbortSignal.timeout(8000 + k * 8000) });
      if (!r.ok) throw new Error(`${name} ${r.status}`);
      return await r.arrayBuffer();
    } catch (e) { if (k > 1) throw e; }
  }
};

export class Sound {
  constructor() {
    this.on = true;
    try { this.on = localStorage.getItem('damka.sound') !== '0'; } catch { this.on = true; }
    this.ctx = null;
    this.step = 0;
    this.log = [];
    this.buf = {};
    this.voices = [];
    this.last = {};
    this.base = 1;
    this.dipEnd = 0;
    this.dipDepth = 1;
    this.peakVoices = 0;
    this.load();
  }
  async load() {
    const A = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!A) return;
    const queue = Object.keys(FILES);
    const one = async (name) => {
      const parts = await Promise.all(Array.from({ length: FILES[name] }, (_, i) => bytes(`${name}.${i}.mp3`)));
      const data = await new Blob(parts).arrayBuffer();
      const b = await new Promise((ok, fail) => new A(1, 1, 44100).decodeAudioData(data, ok, fail));
      const d = b.getChannelData(0), limit = Math.min(d.length, b.sampleRate * 0.08);
      let i = 0;
      while (i < limit && Math.abs(d[i]) < 0.004) i++;
      this.buf[name] = { b, at: Math.max(0, i / b.sampleRate - 0.001) };
      this.loops();
    };
    const worker = async () => {
      while (queue.length) {
        const name = queue.shift();
        try { await one(name); } catch (e) { console.warn('sound', name, e.message); }
      }
    };
    await Promise.all([worker(), worker(), worker()]);
  }
  loops() {
    if (!this.ctx) return;
    const start = (name, to) => {
      const s = this.ctx.createBufferSource();
      s.buffer = this.buf[name].b;
      s.loop = true;
      s.loopStart = 0.1;
      s.loopEnd = 0.1 + LOOPS[name];
      s.connect(to);
      s.start(0, 0.1);
      return s;
    };
    if (this.buf.music && !this.music) this.music = start('music', this.duck);
    if (this.buf.rumble && !this.crumble) this.crumble = start('rumble', this.crumbleGain);
  }
  unlock() {
    if (!this.ctx) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return;
      const c = (this.ctx = new A());
      const gain = (v, to) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g; };
      const comp = (this.comp = c.createDynamicsCompressor());
      comp.threshold.value = -10;
      comp.ratio.value = 12;
      comp.attack.value = 0.002;
      const shaper = (this.limit = c.createWaveShaper());
      shaper.curve = Float32Array.from({ length: 2049 }, (_, i) => {
        const x = i / 1024 - 1, a = Math.abs(x);
        return a < 0.7 ? x : Math.sign(x) * (0.7 + 0.27 * Math.tanh((a - 0.7) / 0.27));
      });
      shaper.connect(c.destination);
      const trim = gain(0.85, shaper);
      comp.connect(trim);
      this.out = gain(this.on ? 1 : 0, comp);
      this.synth = gain(0.55, this.out);
      this.fx = gain(0.62, this.out);
      this.musicGain = gain(0.34, this.out);
      this.duck = gain(this.base, this.musicGain);
      this.crumbleGain = gain(0, this.fx);
      const n = c.createBuffer(1, c.sampleRate, c.sampleRate), d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.noise = n;
      const src = c.createBufferSource(), f = c.createBiquadFilter();
      src.buffer = n;
      src.loop = true;
      f.type = 'lowpass';
      f.frequency.value = 130;
      this.rumble = c.createGain();
      this.rumble.gain.value = 0;
      src.connect(f);
      f.connect(this.rumble);
      this.rumble.connect(this.synth);
      src.start();
      this.loops();
    }
    if (this.ctx.state === 'suspended' && !document.hidden) this.ctx.resume();
  }
  toggle() {
    this.on = !this.on;
    try { localStorage.setItem('damka.sound', this.on ? '1' : '0'); } catch { this.log.length = 0; }
    this.unlock();
    if (this.ctx) this.out.gain.setTargetAtTime(this.on ? 1 : 0, this.ctx.currentTime, 0.02);
  }
  sleep(v) { if (this.ctx) { if (v) this.ctx.suspend(); else this.ctx.resume(); } }
  tone(f, len, vol, { type = 'sine', to = f, at = 0, attack = 0.002 } = {}) {
    const c = this.ctx, t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (to !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g);
    g.connect(this.synth);
    o.start(t);
    o.stop(t + len + 0.02);
  }
  hiss(len, vol, freq, { type = 'bandpass', q = 1, to = freq, at = 0 } = {}) {
    const c = this.ctx, t = c.currentTime + at, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise;
    s.playbackRate.value = 0.85 + Math.random() * 0.3;
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, t);
    if (to !== freq) f.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(f);
    f.connect(g);
    g.connect(this.synth);
    s.start(t, Math.random() * 0.5);
    s.stop(t + len + 0.02);
  }
  china(f, vol, at = 0) {
    this.tone(f, 0.38, vol, { at });
    this.tone(f * 2.76, 0.16, vol * 0.45, { at });
    this.tone(f * 5.4, 0.07, vol * 0.3, { at });
  }
  setRumble(v) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.rumble.gain.setTargetAtTime(this.crumble ? v * 0.3 : v, t, 0.05);
    this.crumbleGain.gain.setTargetAtTime(v * 1.1, t, 0.05);
  }
  mood(e) {
    const k = e.k;
    if (k === 'start' || k === 'lessonRep' || k === 'lessonDone') this.base = 1;
    else if (k === 'lesson') this.base = 0.5;
    else if (k === 'die') this.base = 0.12;
    else if (!DIP[k]) return;
    if (!this.ctx) return;
    const t = this.ctx.currentTime, g = this.duck.gain, dip = DIP[k];
    if (dip && t < this.dipEnd && dip[0] > this.dipDepth) return;
    this.dipDepth = dip ? dip[0] : 1;
    this.dipEnd = dip ? t + dip[1] : 0;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(dip ? Math.min(dip[0], this.base) : this.base, t, dip ? 0.03 : 0.15);
    if (dip) g.setTargetAtTime(this.base, t + dip[1], 0.25);
  }
  cue(e) {
    const k = e.k, j = 0.97 + Math.random() * 0.06;
    if (k === 'land') return [['land', j, e.king ? 1.5 : 1]];
    if (k === 'capture') return [['caphit', 1, 1], ['capnote', semi(COMBO[Math.min(COMBO.length - 1, e.combo - 1)]), 1]];
    if (k === 'shatter') return [['shatter', j, 0.75]];
    if (k === 'stand') return e.gold ? [['stand', 1, 1], ['gold', 1, 1]] : [['stand', 1, 1]];
    if (k === 'shot') return e.gold ? [['shot', semi(SHOT[e.n % 8]), 1], ['gold', 1, 0.5]] : [['shot', semi(SHOT[e.n % 8]), 1]];
    if (k === 'bossHit') return e.n > 1 ? [['bosshit', 1, 1], ['capnote', 0.5, 0.8]] : [['bosshit', j, 0.85]];
    if (k === 'lessonRep') return [['lessonOpen', 1, 1]];
    if (k === 'wobble') return [['countlast', semi(e.n * 3 - 3), 1.1], ['edge', 0.8, 1]];
    if (k === 'topple') return [['hurt', 0.9, 0.9], ['shatter', 0.75, 1.2], ['bump', 0.8, 1]];
    if (k === 'goldMove') return [['gold', 1, 0.3]];
    if (k === 'count') {
      if (e.left <= 1) return [['countlast', 1, 1.2]];
      const [n, v] = COUNT[Math.min(4, e.left)];
      return [['count', semi(n), v]];
    }
    const name = k === 'bossDie' ? 'bossdie' : k;
    return FILES[name] && name !== 'music' && name !== 'rumble' ? [[name, 1, 1]] : null;
  }
  voice(name, rate, gain) {
    const c = this.ctx, t = c.currentTime, { b, at } = this.buf[name];
    if (t - (this.last[name] ?? -1) < 0.035) return;
    this.last[name] = t;
    const same = this.voices.filter((v) => v.name === name);
    if (same.length >= PER_NAME) this.cut(same[0]);
    if (this.voices.length >= VOICES) this.cut(this.voices[0]);
    const s = c.createBufferSource(), g = c.createGain(), v = { name, s, g };
    s.buffer = b;
    s.playbackRate.value = rate;
    g.gain.value = gain;
    s.connect(g);
    g.connect(this.fx);
    s.onended = () => { const i = this.voices.indexOf(v); if (i >= 0) this.voices.splice(i, 1); g.disconnect(); };
    s.start(t, at);
    this.voices.push(v);
    this.peakVoices = Math.max(this.peakVoices, this.voices.length);
  }
  cut(v) {
    const t = this.ctx.currentTime;
    this.voices.splice(this.voices.indexOf(v), 1);
    v.g.gain.setTargetAtTime(0, t, 0.008);
    v.s.stop(t + 0.04);
  }
  play(e) {
    this.mood(e);
    if (!this.ctx || !this.on || this.ctx.state !== 'running') return;
    const cue = this.cue(e);
    if (cue && cue.every(([name]) => this.buf[name])) {
      for (const c of cue) this.voice(...c);
      return;
    }
    const j = 0.97 + Math.random() * 0.06, k = e.k;
    const map = {
      hop: () => 0,
      land: () => { const s = [0, 4, 2, 5, 1, 4, 3, 6][this.step++ % 8]; this.tone(hz(SCALE[s] - 24), 0.12, e.king ? 0.16 : 0.1, { type: 'triangle' }); this.tone(104 * j, 0.12, e.king ? 0.5 : 0.34, { to: 44 }); this.hiss(0.05, 0.13, 1500 * j); },
      swipe: () => { this.hiss(0.1, 0.22, 900, { to: 3200, q: 2 }); this.tone(e.d > 0 ? 660 : 590, 0.05, 0.08, { type: 'triangle' }); },
      edge: () => this.tone(300, 0.06, 0.08, { type: 'triangle' }),
      capture: () => { const n = SCALE[Math.min(10, e.combo - 1)]; this.china(hz(n), 0.3); this.hiss(0.09, 0.4, 5200 * j, { type: 'highpass' }); this.tone(150 * j, 0.16, 0.55, { to: 48 }); if (e.combo > 3) this.china(hz(n + 7), 0.12, 0.05); },
      shatter: () => { this.hiss(0.1, 0.18, 4300 * j, { type: 'highpass' }); this.china(hz(Math.floor(Math.random() * 10)), 0.08); },
      stand: () => { this.tone(120, 0.12, 0.3, { to: 80 }); if (e.gold) { this.china(hz(12), 0.2); this.china(hz(19), 0.2, 0.06); } },
      shot: () => { this.tone(420 + e.n * 34, 0.1, 0.26, { type: 'square', to: 900 + e.n * 40 }); this.hiss(0.06, 0.26, 1800); if (e.gold) this.china(hz(12 + e.n % 5), 0.12); },
      empty: () => this.tone(140, 0.07, 0.2, { type: 'square', to: 110 }),
      blocked: () => { this.tone(230, 0.16, 0.24, { type: 'triangle', to: 150 }); this.hiss(0.08, 0.12, 900); },
      bossHit: () => { this.tone(e.n > 1 ? 130 : 165, 0.16, 0.45, { to: 52 }); this.hiss(0.1, 0.26, 2600 * j, { type: 'highpass' }); if (e.n > 1) this.china(hz(7), 0.14); },
      gold: () => { this.china(hz(7), 0.16); this.china(hz(12), 0.16, 0.08); },
      warn: () => { for (const a of [0, 0.16]) this.tone(e.type === 'stamp' ? 150 : 330, 0.12, 0.2, { type: 'sawtooth', to: e.type === 'stamp' ? 190 : 392, at: a }); },
      count: () => this.tone([0, 520, 440, 370, 330][e.left] || 330, 0.07, 0.16, { type: 'triangle' }),
      strike: () => { this.hiss(0.26, 0.5, 700, { to: 120, type: 'lowpass' }); this.tone(110, 0.25, 0.45, { to: 36 }); },
      slam: () => { this.tone(95, 0.42, 0.8, { to: 28 }); this.hiss(0.35, 0.6, 900, { to: 90, type: 'lowpass' }); },
      hurt: () => { this.tone(240, 0.3, 0.45, { type: 'sawtooth', to: 70 }); this.hiss(0.2, 0.5, 3200, { type: 'highpass' }); },
      bump: () => this.tone(120, 0.14, 0.5, { to: 60 }),
      hole: () => this.tone(520, 0.4, 0.25, { type: 'triangle', to: 90 }),
      shieldUp: () => { for (let i = 0; i < 4; i++) this.tone(hz(SCALE[i] - 24), 0.2, 0.12, { type: 'square', at: i * 0.05 }); },
      shieldBreak: () => { this.hiss(0.35, 0.4, 3800, { type: 'highpass' }); for (let i = 0; i < 4; i++) this.china(hz(SCALE[8 - i * 2]), 0.16, i * 0.04); },
      bossDie: () => { this.tone(120, 0.9, 0.9, { to: 24 }); this.hiss(0.8, 0.7, 4200, { type: 'highpass', to: 1200 }); for (let i = 0; i < 9; i++) this.china(hz(SCALE[(i * 3) % 11]), 0.13, 0.04 + i * 0.07); },
      goldMove: () => this.china(hz(12), 0.05),
      rage: () => { this.tone(120, 0.7, 0.5, { type: 'sawtooth', to: 48, attack: 0.05 }); this.tone(64, 0.8, 0.5, { to: 38, attack: 0.04 }); this.hiss(0.6, 0.3, 700, { to: 240 }); },
      crack: () => { this.hiss(0.22, 0.5, 5200, { type: 'highpass', to: 2400 }); this.tone(210, 0.3, 0.4, { to: 60 }); this.china(hz(3), 0.2, 0.05); this.china(hz(6), 0.2, 0.11); },
      swap: () => { this.hiss(1.7, 0.42, 260, { type: 'lowpass', to: 90 }); this.tone(64, 1.6, 0.4, { to: 38, attack: 0.3 }); this.hiss(0.7, 0.2, 500, { to: 1400, q: 1.5, at: 0.9 }); },
      bossIn: () => { this.tone(75, 0.6, 0.9, { to: 26 }); this.hiss(0.3, 0.4, 700, { type: 'lowpass' }); this.tone(196, 0.5, 0.2, { type: 'sawtooth', at: 0.08 }); this.tone(233, 0.5, 0.2, { type: 'sawtooth', at: 0.08 }); },
      crown: () => { for (const [i, n] of [0, 4, 7, 12].entries()) this.china(hz(n), 0.2, 0.25 + i * 0.07); },
      uncrown: () => { this.china(hz(7), 0.14); this.china(hz(0), 0.14, 0.08); },
      lesson: () => { this.tone(500, 0.35, 0.18, { to: 160 }); },
      lessonOpen: () => { this.china(hz(7), 0.25); this.china(hz(12), 0.25, 0.09); },
      lessonRep: () => { this.china(hz(7), 0.25); this.china(hz(12), 0.25, 0.09); },
      wobble: () => { this.tone(300 + e.n * 90, 0.12, 0.2, { type: 'triangle', to: 220 }); },
      topple: () => { this.tone(240, 0.3, 0.45, { type: 'sawtooth', to: 60 }); this.hiss(0.3, 0.5, 3800, { type: 'highpass' }); for (let i = 0; i < 5; i++) this.china(hz(SCALE[8 - i]), 0.14, i * 0.06); },
      lessonWrong: () => this.tone(180, 0.1, 0.16, { type: 'triangle', to: 150 }),
      lessonDone: () => { for (const [i, n] of [0, 7, 12].entries()) this.china(hz(n), 0.22, i * 0.06); },
      die: () => { this.tone(300, 0.9, 0.5, { type: 'sawtooth', to: 40 }); this.hiss(0.6, 0.6, 3000, { type: 'highpass', to: 900 }); for (let i = 0; i < 4; i++) this.china(hz(9 - i * 4), 0.16, 0.1 + i * 0.12); },
      ui: () => this.tone(700, 0.05, 0.14, { type: 'triangle' })
    };
    if (map[k]) map[k]();
  }
}
