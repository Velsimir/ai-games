import { CFG } from '../../damka/js/cfg.js';
import { key } from '../../damka/js/board.js';

export class Bot {
  constructor(game, input, { slip = 0.03, seed = 5, depth = 7 } = {}) {
    this.g = game;
    this.i = input;
    this.slip = slip;
    this.depth = depth;
    this.s = seed;
    this.lastHop = null;
    this.drag = null;
    this.think = 0;
  }
  rnd() { this.s = (this.s * 16807) % 2147483647; return this.s / 2147483647; }
  swipe(d) {
    this.i.up();
    this.i.down(200, 600);
    this.drag = { d, n: 0 };
  }
  best() {
    const g = this.g, b = g.board, s = g.nextStop();
    const hz = g.boss.hazards(), discs = g.hero.discs;
    const walk = (a, u, i, n, eaten) => {
      if (n === 0) return [0, 0];
      let top = [-99, 0];
      for (const d of [1, -1]) {
        const m = b.move(a, u, d);
        let v = 0;
        if (!b.clean(m)) v -= m.k === 'bump' ? 6 : b.hole(m.a, m.u) ? 9 : 6;
        if (b.struck(m, i + 1, hz)) v -= 6;
        if (m.k === 'capture') v += discs + eaten < CFG.maxDiscs ? 1.2 : g.done.full ? -0.5 : 0.4;
        if (discs + eaten >= 3 && b.isGold(m.a, m.u)) v += 5;
        const stay = m.k === 'bump' ? [a, u] : [m.a, m.u];
        v += 0.93 * walk(stay[0], stay[1], i + 1, n - 1, eaten + (m.k === 'capture' ? 1 : 0))[0];
        if (d === g.hero.d) v += 0.02;
        if (v > top[0]) top = [v, m.d];
      }
      return top;
    };
    if (g.king) {
      const count = (d) => { let c = 0; for (let i = 1; i <= 3; i++) if (b.foe(s.a + d * i, s.u + i)) c++; const room = d > 0 ? 7 - s.a : s.a; return c + Math.min(3, room) * 0.1; };
      return count(1) > count(-1) ? 1 : -1;
    }
    return walk(s.a, s.u, s.i, this.depth, 0)[1];
  }
  lesson(c, dt) {
    if (c.st !== 'wait') { this.think = 0; return; }
    this.think += dt;
    if (this.think < 0.45 || this.drag) return;
    if (c.need === 'swipe') this.swipe(c.side);
    if (c.need === 'hold' && !this.i.press) this.i.down(200, 600);
    if (c.need === 'release') { if (!this.i.press) this.i.down(200, 600); this.i.up(); }
  }
  wantHold() {
    const g = this.g, h = g.hero, s = g.nextStop(), b = g.board;
    if (!g.lessons.canShoot() || g.king || g.boss.swap || g.shieldUp() || g.boss.hp <= 0 || h.discs < 2) return false;
    if (h.hop && (h.hop.k === 'bump' || h.hop.k === 'fall')) return false;
    if (g.gap < 2.6 && !g.standing) return false;
    const gold = b.isGold(s.a, s.u), pw = gold ? 3 : 1;
    if (g.boss.atk && !gold && g.boss.hazards().some((z) => z.from <= s.i && z.to >= s.i && z.cells.has(key(s.a, s.u)))) return false;
    if (gold || (h.discs >= CFG.maxDiscs && h.over > 0 && !b.gold.size)) return true;
    if (g.boss.grounded() && h.discs >= 3) return true;
    if (h.discs >= g.boss.hp / pw + 1) return true;
    return h.discs >= (g.has('bonus') ? 10 : 7) && !b.gold.size && (!g.has('bonus') || g.goldT > 1.5);
  }
  tick(dt) {
    const g = this.g, h = g.hero, c = g.lessons.cur;
    if (this.i.press?.dead) this.i.up();
    if (g.dead) { this.i.up(); this.drag = null; return; }
    if (this.drag) {
      this.drag.n++;
      this.i.move(200 + this.drag.d * this.drag.n * 14, 600);
      if (this.drag.n >= 3) { this.i.up(); this.drag = null; }
      return;
    }
    if (c && c.st !== 'act') { this.lesson(c, dt); return; }
    if (c) { if (!this.i.press) this.i.down(200, 600); return; }
    if (g.standing) {
      const keep = g.boss.hp <= h.discs * (g.board.isGold(h.a, h.u) ? 3 : 1) ? 0 : 1;
      if (g.gap < 0.8 || h.discs <= keep || g.shieldUp() || g.boss.swap) { if (g.lessons.teachingRelease() && g.gap > 0.6) return; this.i.up(); this.lastHop = null; }
      return;
    }
    if (h.hop && h.hop !== this.lastHop && h.hop.t > h.hop.T * 0.25) {
      this.lastHop = h.hop;
      if (this.rnd() < this.slip) return;
      if (this.wantHold()) { if (!this.i.press) this.i.down(200, 600); return; }
      if (this.i.press) this.i.up();
      const d = this.best();
      if (d && d !== h.d) this.swipe(d);
    }
  }
}
