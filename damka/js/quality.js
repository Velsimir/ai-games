export const MODES = ['auto', 'simple', 'normal', 'rich'];
export const TIERS = [{ look: 'off', scale: 0.6 }, { look: 'off', scale: 0.75 }, { look: 'lite', scale: 0.75 }, { look: 'lite', scale: 1 }, { look: 'full', scale: 1 }];
const FIXED = { simple: { look: 'off', scale: 1 }, normal: TIERS[3], rich: TIERS[4] };
const START = 3, TOP = 4, WINDOW = 2500, SLOW = 19.5, AWFUL = 40, REST = 800, BREAK = 250, SPARE = 4;

export class Quality {
  constructor({ saved, desktop = false, apply, probe, store }) {
    Object.assign(this, { desktop, apply, probe, store });
    this.mode = MODES.includes(saved?.mode) ? saved.mode : 'auto';
    this.tier = Number.isInteger(saved?.tier) && TIERS[saved.tier] ? saved.tier : START;
    this.done = !!saved?.done;
    this.capped = !!saved?.capped;
    this.held = false;
    this.clear();
    this.first = null;
    this.set();
  }
  get now() { return this.mode === 'auto' ? TIERS[this.tier] : FIXED[this.mode]; }
  clear() { this.list = []; this.sum = 0; this.rest = REST; this.bad = 0; this.good = 0; this.median = 0; this.want = false; }
  set() { this.apply(this.now); }
  save() { this.store({ mode: this.mode, tier: this.tier, done: this.done, capped: this.capped }); }
  pick(mode) {
    this.mode = mode;
    if (mode === 'auto') { this.tier = START; this.done = this.capped = false; this.first = null; }
    this.held = false;
    this.clear();
    this.set();
    this.save();
  }
  next() { this.pick(MODES[(MODES.indexOf(this.mode) + 1) % MODES.length]); }
  move(tier) { this.tier = tier; this.clear(); this.set(); this.save(); }
  get looks() { return this.mode === 'auto' ? [...new Set(['off', 'lite', this.desktop ? 'full' : 'lite', this.now.look])] : [this.now.look]; }
  settle() {
    if (this.held || this.mode !== 'auto' || this.done || !this.desktop || this.tier !== START) return;
    this.done = true;
    if (this.probe() < SPARE) this.tier = TOP;
    this.save();
  }
  tick(ms, playing) {
    if (this.held || this.mode !== 'auto') return;
    if (!playing || ms > BREAK) { this.list = []; this.sum = 0; this.rest = REST; return; }
    if (this.rest > 0) { this.rest -= ms; return; }
    this.list.push(ms);
    this.sum += ms;
    if (this.sum < WINDOW) return;
    const m = (this.median = this.list.sort((a, b) => a - b)[this.list.length >> 1]);
    this.list = [];
    this.sum = 0;
    if (m <= SLOW) { this.good++; this.bad = 0; this.want = false; return; }
    this.good = 0;
    this.bad++;
    if (this.capped && m < AWFUL) return;
    if (this.bad >= 2) this.want = true;
    if (m > AWFUL && this.tier > 0) this.lower();
  }
  lower() {
    const m = this.median;
    this.first ??= { tier: this.tier, median: m };
    if (this.tier > 0) { this.move(m > AWFUL ? Math.max(0, this.tier - 2) : this.tier - 1); return; }
    const { tier, median } = this.first;
    this.first = null;
    this.done = true;
    if (m > median * 0.9 && m < AWFUL) { this.capped = true; this.move(tier); } else { this.clear(); this.save(); }
  }
  edge() {
    if (this.held || this.mode !== 'auto') return;
    if (this.want) { this.want = false; if (this.tier > 0 || this.first) this.lower(); return; }
    if (this.done || this.good < 2) return;
    this.done = true;
    this.clear();
    this.save();
    this.first = null;
  }
}
