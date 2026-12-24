export const key = (a, u) => a + u * 8;
const inside = (a) => a >= 0 && a < 8;

export class Board {
  constructor(rnd) {
    this.rnd = rnd;
    this.foes = new Map();
    this.holes = new Set();
    this.gold = new Set();
    this.ghosts = [];
    this.shield = null;
    this.top = 0;
  }
  foe(a, u) { return inside(a) ? this.foes.get(key(a, u)) : undefined; }
  hole(a, u) { return this.holes.has(key(a, u)); }
  isGold(a, u) { return this.gold.has(key(a, u)); }
  red(a, u) { return !!(this.foe(a - 1, u + 1)?.guard || this.foe(a + 1, u + 1)?.guard); }
  put(a, u, type, opt = {}) {
    const f = { a, u, type, guard: false, wall: false, shield: false, pin: false, born: -9, ph: this.rnd() * 9, ...opt };
    this.holes.delete(key(a, u));
    this.foes.set(key(a, u), f);
    return f;
  }
  remove(f, ghost = true, now = 0) {
    this.foes.delete(key(f.a, f.u));
    if (ghost) this.ghosts.push({ ...f, gone: now });
  }
  move(a, u, d) {
    if (!inside(a + d)) d = -d;
    const m = { d, a0: a, u0: u, am: a + d, um: u + 1, a: a + d, u: u + 1, k: 'step', foe: null };
    const f = this.foe(m.am, m.um);
    if (f) {
      m.foe = f;
      m.a = inside(a + 2 * d) ? a + 2 * d : a;
      m.u = u + 2;
      m.k = this.foe(m.a, m.u) ? 'bump' : 'capture';
    }
    return m;
  }
  clean(m) { return m.k !== 'bump' && !this.hole(m.a, m.u) && !this.red(m.a, m.u); }
  anyClean(a, u) { return this.clean(this.move(a, u, 1)) || this.clean(this.move(a, u, -1)); }
  struck(m, i, hazards) {
    const c = m.k === 'bump' ? key(m.a0, m.u0) : key(m.a, m.u);
    return hazards.some((h) => i >= h.from && i <= h.to && h.cells.has(c));
  }
  route(a, u, i, depth, hazards) {
    if (depth <= 0) return true;
    for (const d of [1, -1]) {
      const m = this.move(a, u, d);
      if (this.clean(m) && !this.struck(m, i + 1, hazards) && this.route(m.a, m.u, i + 1, depth - 1, hazards)) return true;
    }
    return false;
  }
  free(a, u) {
    if (!inside(a) || (a + u) % 2 || this.foe(a, u) || this.hole(a, u) || this.isGold(a, u)) return false;
    return true;
  }
  lonely(a, u) {
    for (const da of [-1, 1]) for (const du of [-1, 1]) if (this.foe(a + da, u + du)) return false;
    return true;
  }
  generate(rules) {
    const R = this.rnd, from = this.top, len = 8, type = () => ['pawn', 'pawn', 'bishop', 'rook', 'knight'][Math.floor(R() * 5)];
    const add = (a, u, opt) => a > 0 && a < 7 && this.free(a, u) && this.lonely(a, u) && this.put(a, u, opt?.type || type(), opt);
    if (rules.foes > 0) {
      let u = from + 1, a = 2 + Math.floor(R() * 4), d = R() < 0.5 ? 1 : -1;
      if ((a + u) % 2) a += a < 5 ? 1 : -1;
      const n = 2 + Math.floor(R() * (rules.foes > 0.2 ? 3 : 2));
      for (let i = 0; i < n && u + 1 < from + len + 4; i++) {
        if (R() < 0.45) d = -d;
        if (!inside(a + 2 * d)) d = -d;
        add(a + d, u + 1);
        a += 2 * d;
        u += 2;
      }
    }
    for (let u = from; u < from + len; u++) for (let a = 0; a < 8; a++) {
      if (!this.free(a, u)) continue;
      if (R() < rules.holes) { if (this.lonely(a, u)) this.holes.add(key(a, u)); continue; }
      if (R() < rules.guards) { add(a, u, { type: 'pawn', guard: true }); continue; }
      if (R() < rules.walls) {
        const d = R() < 0.5 ? 1 : -1;
        if (add(a, u) && inside(a + d) && this.free(a + d, u + 1)) this.put(a + d, u + 1, 'rook', { wall: true });
        continue;
      }
      if (R() < rules.foes) add(a, u);
    }
    this.top += len;
    this.mend(from - 3, this.top + 2);
  }
  mend(u0, u1) {
    for (let again = true, guard = 0; again && guard < 40; guard++) {
      again = false;
      for (let u = u0; u < u1; u++) for (let a = 0; a < 8; a++) {
        if ((a + u) % 2 || this.foe(a, u) || this.hole(a, u) || this.anyClean(a, u)) continue;
        for (const d of this.rnd() < 0.5 ? [1, -1] : [-1, 1]) if (this.ease(this.move(a, u, d))) { again = true; break; }
      }
    }
  }
  ease(m) {
    const block = [];
    if (m.k === 'bump') block.push(this.foe(m.a, m.u));
    for (const s of [-1, 1]) { const g = this.foe(m.a + s, m.u + 1); if (g?.guard) block.push(g); }
    if (block.some((f) => f.pin)) return false;
    for (const f of block) this.foes.delete(key(f.a, f.u));
    this.holes.delete(key(m.a, m.u));
    return true;
  }
  clear(u0, u1, now, ghost = true) {
    for (const f of [...this.foes.values()]) if (f.u >= u0 && f.u <= u1) this.remove(f, ghost, now);
    for (const k of [...this.holes]) { const u = Math.floor(k / 8); if (u >= u0 && u <= u1) this.holes.delete(k); }
    for (const k of [...this.gold]) { const u = Math.floor(k / 8); if (u >= u0 && u <= u1) this.gold.delete(k); }
    if (this.shield && this.shield.u >= u0 && this.shield.u <= u1) this.shield = null;
  }
  prune(u, real) {
    for (const f of this.foes.values()) if (f.u < u - 5) this.foes.delete(key(f.a, f.u));
    for (const k of this.holes) if (Math.floor(k / 8) < u - 5) this.holes.delete(k);
    for (const k of this.gold) if (Math.floor(k / 8) < u - 3) this.gold.delete(k);
    this.ghosts = this.ghosts.filter((g) => real - g.gone < 0.3);
  }
}
