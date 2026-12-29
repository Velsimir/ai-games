const S = {
  on: true, c: null, want: 0, ph: 0, env: 0, up: 1, lx: 0, lz: 0,
  move(v, dx, dz, dt) { const l = Math.hypot(dx, dz); if (l > 0.01) { const c = (dx * this.lx + dz * this.lz) / l; if (c < -0.2) { this.ph = 0; this.up = -this.up; } const k = c < -0.2 ? 1 : 0.35; this.lx += (dx / l - this.lx) * k; this.lz += (dz / l - this.lz) * k; } if (v < 1.2) { this.env += (0 - this.env) * Math.min(1, dt * 22); return; } this.ph += dt * (1.7 + 1.9 * Math.min(1, v / 26)); if (this.ph >= 1) { this.ph -= 1; this.up = -this.up; } const p = this.ph, e = p < 0.86 ? Math.pow(Math.sin(p / 0.86 * Math.PI), 0.75) : 0; this.env += (e - this.env) * Math.min(1, dt * 40); },
  start() {
    if (this.c) { if (this.c.state === 'suspended') this.c.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    const c = this.c = new A(), n = c.sampleRate * 2, b = this.b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.out = c.createGain(); this.out.gain.value = this.on ? 0.8 : 0;
    const cp = c.createDynamicsCompressor(); cp.threshold.value = -14; this.out.connect(cp); cp.connect(c.destination);
    const ir = c.createBuffer(2, c.sampleRate * 1.6, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.2); }
    this.rv = c.createConvolver(); this.rv.buffer = ir; const rg = c.createGain(); rg.gain.value = 0.16; this.rv.connect(rg); rg.connect(this.out);
    this.dry = c.createGain(); this.dry.connect(this.out); this.dry.connect(this.rv);
    const loop = (type, f, q, g) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), gn = c.createGain(); s.buffer = b; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q; gn.gain.value = g; s.connect(fl); fl.connect(gn); gn.connect(this.dry); s.start(0, Math.random()); return { f: fl, g: gn }; };
    this.a = loop('bandpass', 800, 1, 0); this.w = loop('bandpass', 300, 6, 0); loop('lowpass', 180, 0.4, 0.035);
  },
  set(v) { this.on = v; if (this.c) this.out.gain.setTargetAtTime(v ? 0.8 : 0, this.c.currentTime, 0.02); },
  rub(f, q, g, wf = 0, wg = 0) { if (!this.c) return; g *= this.env * 1.35; wg *= this.env * 1.2; f *= this.up > 0 ? 1.1 : 0.88; const t = this.c.currentTime; this.a.f.frequency.setTargetAtTime(f, t, 0.03); this.a.f.Q.setTargetAtTime(q, t, 0.03); this.a.g.gain.setTargetAtTime(g, t, 0.03); if (wf) { this.w.f.frequency.setTargetAtTime(wf, t, 0.04); this.w.g.gain.setTargetAtTime(wg, t, 0.03); } this.want = 2; },
  frame() { if (this.c && this.want-- === 0) { const t = this.c.currentTime; this.a.g.gain.setTargetAtTime(0, t, 0.05); this.w.g.gain.setTargetAtTime(0, t, 0.05); } if (this.want < -1) this.want = -1; },
  tone(f, v, dur, type = 'sine', at = 0, f2 = f) { if (!this.c) return; const c = this.c, t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2 !== f) o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); o.connect(g); g.connect(this.dry); o.start(t); o.stop(t + dur + 0.03); },
  tick(f = 2400, dur = 0.03, v = 0.4, q = 1.2, at = 0) { if (!this.c) return; const c = this.c, t = c.currentTime + at, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(b); b.connect(g); g.connect(this.dry); s.start(t, Math.random()); s.stop(t + dur + 0.02); },
  thump(f = 120, dur = 0.16, v = 0.6) { this.tone(f, v, dur, 'sine', 0, f * 0.45); this.tick(f * 6, 0.04, v * 0.4, 0.8); },
  clink(v = 0.16) { const k = 0.94 + Math.random() * 0.14; [2350, 3710, 5480, 7120].forEach((f, i) => this.tone(f * k, v / (i + 1.4), 0.32 - i * 0.05)); this.tick(6000, 0.012, v * 1.4); },
  leather(dur = 0.3, v = 0.14, f = 900, f2 = 260) { if (!this.c) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.b; l.type = 'lowpass'; l.Q.value = 0.3; l.frequency.setValueAtTime(f, t); l.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + dur * 0.25); g.gain.linearRampToValueAtTime(0.0001, t + dur); s.connect(l); l.connect(g); g.connect(this.dry); s.start(t, Math.random()); s.stop(t + dur + 0.02); },
  jingle(v = 0.06) { const k = 0.98 + Math.random() * 0.04; this.tone(1175 * k, v, 0.16); this.tone(1568 * k, v * 0.6, 0.22, 'sine', 0.05); this.tone(587 * k, v * 0.5, 0.12); },
  crack(v = 0.5) { this.tick(1900 + Math.random() * 1400, 0.035, v, 2.2); this.tick(4200, 0.018, v * 0.7, 1.5, 0.012); this.tone(210 + Math.random() * 60, v * 0.25, 0.07, 'triangle'); },
  note(i, v = 0.1, at = 0) { const sc = [0, 2, 4, 7, 9], f = 261.6 * Math.pow(2, (sc[i % 5] + 12 * Math.floor(i / 5)) / 12); this.tone(f, v, 1.5, 'sine', at); this.tone(f * 3.01, v * 0.18, 0.35, 'sine', at); this.tone(f * 2, v * 0.22, 0.8, 'sine', at); },
  done(i) { [0, 2, 4].forEach((k, j) => this.note(k + (i % 5), 0.11, j * 0.1)); },
  pad(f, v, dur, at = 0) { if (!this.c) return; const c = this.c, t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + dur * 0.35); g.gain.linearRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(this.dry); o.start(t); o.stop(t + dur + 0.05); },
  finale() { [[130.8, 0], [196, 0.25], [261.6, 0.5], [329.6, 0.9]].forEach(([f, a], i) => { this.pad(f, 0.055 - i * 0.008, 4.2, a); this.pad(f * 2.003, 0.012, 3.2, a + 0.2); }); }
};
export default S;
