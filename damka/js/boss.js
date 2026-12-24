import { CFG, bossOf, bossHp } from './cfg.js';
import { key } from './board.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Boss {
  constructor(game, n) {
    this.g = game;
    this.n = n;
    this.hp = bossHp(n);
    this.atk = null;
    this.swap = null;
    this.rest = 2.5;
    this.last = '';
    this.fight = 0;
    this.cracked = 0;
    this.mad = 0;
  }
  rage() {
    const t = this.fight - (this.n === 1 ? CFG.rageFirst : CFG.rageAt);
    return this.swap || t < 0 ? 0 : 1 + Math.floor(t / CFG.rageStep);
  }
  grounded() { return this.atk?.type === 'stamp' && this.atk.fired; }
  covers(a, u) { return !!this.atk && this.atk.cells.has(key(a, u)); }
  hazards() {
    const A = this.atk;
    if (!A) return [];
    if (!A.fired) return [this.zone(A)];
    return A.type === 'stamp' ? [{ cells: A.cells, from: 0, to: this.stay(CFG.stampStay - A.t) }] : [];
  }
  stay(t) { return Math.max(0, Math.ceil(t / this.g.hopTime())); }
  zone(A) { return { cells: A.cells, from: A.left, to: A.left + (A.type === 'stamp' ? this.stay(CFG.stampStay) : 0) }; }
  kinds() {
    const g = this.g, i = (this.n - 1) % 5, all = this.n > 5, k = [];
    if (g.has('volley')) {
      if (i === 1 || i === 4 || all) k.push('line');
      if (i === 2 || i === 4 || all) k.push('diag');
      if ((i === 4 && this.n > 5) || (this.n === 5)) k.push('cross');
      if (i === 3 && !all) k.push('line');
    }
    if (g.has('stamp') && (i === 3 || all)) k.push('stamp', 'stamp');
    return k.length || !this.rage() ? k : ['line'];
  }
  tick(dt) {
    const g = this.g, A = this.atk;
    if (this.swap) { this.tickSwap(dt); return; }
    if (!g.king && !g.lessons.busy()) this.fight += dt;
    if (this.fight >= (CFG.crackAt[this.cracked] ?? Infinity)) { this.cracked++; g.emit('crack', { n: this.cracked + 1 }); }
    if (this.rage() > this.mad) { this.mad = this.rage(); g.emit('rage', { n: this.mad }); }
    if (A) {
      if (!A.fired) return;
      A.t += dt;
      if (A.t >= (A.type === 'stamp' ? CFG.stampStay : CFG.crossTime)) { this.atk = null; if (A.type === 'stamp') g.emit('stampBack'); }
      return;
    }
    if (!g.king && !g.lessons.busy() && !g.lessons.due()) this.rest -= dt;
  }
  course(n) {
    const g = this.g, b = g.board, s = g.nextStop();
    let a = s.a, u = s.u, d = g.hero.want || g.hero.d, i = s.i;
    while (i < n) {
      const m = b.move(a, u, d);
      if (m.k === 'bump') break;
      a = m.a; u = m.u; d = m.d;
      i++;
    }
    return { a, u, i };
  }
  eta() {
    const A = this.atk, m = this.g.hero.hop;
    return A && !A.fired && A.left === 1 && m && m.k !== 'fall' ? m.T - m.t : Infinity;
  }
  step() {
    const g = this.g, A = this.atk;
    if (this.swap || g.king) return;
    if (A) {
      if (A.fired) return;
      A.left--;
      if (A.left > 0) g.emit('count', { left: A.left });
      else this.strike(A);
      return;
    }
    if (this.rest > 0 || g.lessons.busy() || g.lessons.due()) return;
    const kinds = this.kinds();
    if (!kinds.length) return;
    let k = kinds[Math.floor(g.rnd() * kinds.length)];
    if (k === this.last && g.rnd() < 0.5) k = kinds[Math.floor(g.rnd() * kinds.length)];
    this.rest = this.aim(k) ? (CFG.attackEvery - g.heat * 1.2) * Math.max(0.45, 1 - Math.max(0, this.n - 4) * 0.08) * (0.85 + g.rnd() * 0.4) : 0;
  }
  aim(type) {
    const g = this.g, b = g.board, n = clamp(Math.round(CFG.warnTime / g.hopTime()), ...CFG.warnMoves), u = Math.round(g.hero.z), hit = this.course(n);
    for (let i = 0; i < 8; i++) {
      const cells = new Set(), put = (x, y) => { if (x >= 0 && x < 8 && !b.isGold(x, y)) cells.add(key(x, y)); };
      const off = i < 3 && g.rnd() < 0.65 ? 0 : Math.floor(g.rnd() * 5) - 2, A = { type, cells, n };
      const col = clamp(hit.a + off, 0, 7), line = () => { for (let y = u - 1; y < u + 14; y++) put(col, y); };
      const diag = (s) => { for (let y = u - 1; y < u + 14; y++) put(hit.a + s * (y - hit.u) + off * 2, y); };
      if (type === 'line') line();
      if (type === 'diag') diag(g.rnd() < 0.5 ? 1 : -1);
      if (type === 'cross') { line(); diag(g.rnd() < 0.5 ? 1 : -1); }
      if (type === 'stamp') this.stampCells(A, clamp(hit.a + off, 1, 6), hit.u + 1 + Math.floor(g.rnd() * 2));
      if (A.type === 'stamp' && [...b.gold].some((k) => cells.has(k))) continue;
      if (!this.fair(A)) continue;
      this.launch(A);
      return true;
    }
    return false;
  }
  stampCells(A, a, u) {
    A.ca = a;
    A.cu = u;
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) A.cells.add(key(a + x, u + y));
  }
  fair(A) {
    const g = this.g, hz = [this.zone({ ...A, left: A.n })], depth = Math.min(14, hz[0].to + 3);
    return [this.course(Math.ceil(0.38 / g.hopTime())), g.nextStop()].every((s) => g.board.route(s.a, s.u, s.i, depth - s.i, hz));
  }
  launch(A) {
    A.left = A.n;
    A.t = 0;
    this.atk = A;
    this.last = A.type;
    A.fired = false;
    this.g.emit('warn', { type: A.type, left: A.left });
  }
  strike(A) {
    const g = this.g, h = g.hero, b = g.board;
    A.fired = true;
    if (A.type === 'stamp') for (const f of [...b.foes.values()]) if (A.cells.has(key(f.a, f.u)) && !f.shield) { b.remove(f, false); g.emit('shatter', { a: f.a, u: f.u }); }
    g.emit(A.type === 'stamp' ? 'slam' : 'strike', { cells: [...A.cells], a: A.ca, u: A.cu });
    if (A.cells.has(key(g.hero.a, g.hero.u))) g.damage(1 + this.rage(), A.type === 'stamp' ? 'stamp' : 'volley');
    if (g.dead) return;
  }
  touch(a, u) {
    if (this.grounded() && this.covers(a, u)) this.g.damage(1 + this.rage(), 'stamp');
  }
  hurt(n, q) {
    if (this.swap || this.hp <= 0) return;
    n *= 1 + this.cracked;
    this.hp = Math.max(0, this.hp - n);
    this.g.emit('bossHit', { n: Math.min(n, 99), gold: q.gold, hp: this.hp });
    if (this.hp <= 0) this.kill();
  }
  kill() {
    const g = this.g;
    g.hero.discs = Math.min(CFG.maxDiscs, g.hero.discs + g.shots.length);
    g.shots.length = 0;
    const grounded = this.grounded() ? { a: this.atk.ca, u: this.atk.cu } : null;
    this.atk = null;
    g.board.shield = null;
    this.swap = { t: 0, old: this.n, turned: false, stopped: false, grounded };
    g.score += 500 * this.n;
    g.stop = 0.2;
    g.slow = 0.75;
    g.emit('bossDie', { n: this.n });
    g.crown();
  }
  tickSwap(dt) {
    const w = this.swap, g = this.g;
    w.t += dt;
    if (!w.turned && w.t >= CFG.swapDelay) { w.turned = true; this.n++; this.fight = 0; this.cracked = 0; this.mad = 0; this.hp = bossHp(this.n); g.emit('swap'); }
    if (w.t >= CFG.swapDelay + CFG.swapTurn) {
      this.swap = null;
      this.rest = 2;
      g.heat = Math.max(g.heat, g.floor());
      g.stats.bossAt[this.n] = +g.real.toFixed(1);
      g.emit('bossIn', { n: this.n });
    }
  }
  turn() {
    const w = this.swap;
    if (!w) return 1;
    const k = clamp((w.t - CFG.swapDelay) / CFG.swapTurn, 0, 1), q = Math.min(1, k / 0.86);
    return q * q * (3 - 2 * q) + (k > 0.86 ? 0.03 * Math.sin(((k - 0.86) / 0.14) * Math.PI) : 0);
  }
}
