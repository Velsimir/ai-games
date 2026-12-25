import { CFG, bossOf, bossHp } from './cfg.js';
import { Board, key } from './board.js';
import { Lessons } from './lessons.js';
import { Boss } from './boss.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
export const makeRandom = (seed) => { let s = (seed * 48271) % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

export class Game {
  constructor(input, done) {
    this.input = input;
    this.done = done;
    this.events = [];
    this.god = false;
    input.on.swipe = (d, p) => this.onSwipe(d, p);
    input.on.hold = (p) => this.onHold(p);
    input.on.release = (p) => this.onRelease(p);
    this.reset(1);
  }
  emit(k, data = {}) { this.events.push({ k, ...data }); if (this.events.length > 400) this.events.shift(); }
  reset(seed = Math.floor(Math.random() * 1e9), startBoss = 1) {
    this.seed = seed;
    this.rnd = makeRandom(seed);
    this.board = new Board(this.rnd);
    this.real = 0;
    this.now = 0;
    this.speed = 1;
    this.stop = 0;
    this.slow = 0;
    this.hero = { a: 3, u: 1, x: 3, z: 1, y: 0, d: 1, want: 0, hop: null, discs: 0, over: 0, safe: 0, fall: 0 };
    this.nag = 0;
    this.heat = CFG.heatStart;
    this.king = false;
    this.kingT = 0;
    this.standing = false;
    this.gap = CFG.collapseRows;
    this.fireT = 0;
    this.shots = [];
    this.fired = 0;
    this.score = 0;
    this.combo = 0;
    this.dry = 0;
    this.dead = null;
    this.goldT = 2;
    this.shieldT = 4;
    this.wait = 0.12;
    this.input.kill();
    this.boss = new Boss(this, startBoss);
    this.heat = Math.max(this.heat, this.floor());
    this.lessons = new Lessons(this, this.done);
    this.board.top = 5;
    this.feed();
    this.stats = { hurt: {}, bossAt: { [startBoss]: 0 }, captures: 0, streak: 0 };
    this.emit('start');
  }
  floor() { return Math.min(CFG.heatFloorMax, CFG.heatStart + (this.boss.n - 1) * CFG.heatFloorPerBoss); }
  hopTime() { return lerp(CFG.hopSlow, CFG.hopFast, this.heat); }
  tempo() { return CFG.hopSlow / this.hopTime(); }
  has(id) { return this.lessons.open(id); }
  rules() {
    const n = this.boss.n, more = Math.min(0.08, Math.max(0, n - 5) * 0.016);
    return {
      foes: this.has('capture') ? 0.085 + Math.min(0.03, n * 0.006) : 0,
      guards: this.has('pawn') ? 0.05 + more : 0,
      holes: this.has('hole') ? 0.055 + more : 0,
      walls: this.has('wall') ? 0.05 * Math.min(1, n / 5) + more : 0
    };
  }
  feed() {
    while (this.board.top < this.hero.u + 18) this.board.generate(this.king ? { foes: 0.34, guards: 0, holes: 0, walls: 0 } : this.rules());
  }
  aside() {
    if (this.king || this.lessons.busy() || this.lessons.due()) return;
    const h = this.hero, b = this.board, s = this.nextStop();
    let a = s.a, u = s.u, d = h.want || h.d, moved = false;
    while (u < h.u + CFG.asideTo) {
      let m = b.move(a, u, d);
      const f = m.foe;
      if (m.k === 'capture' && m.um > h.u + CFG.asideFrom && !f.shield && !f.pin && !f.guard) {
        const to = [f.a + 2, f.a - 2, f.a + 4, f.a - 4].find((x) => x > 0 && x < 7 && b.free(x, f.u) && b.lonely(x, f.u));
        b.remove(f, false);
        if (to !== undefined) b.put(to, f.u, f.type);
        moved = true;
        m = b.move(a, u, d);
      }
      if (m.k === 'bump') break;
      a = m.a;
      u = m.u;
      d = m.d;
    }
    if (moved) b.mend(Math.ceil(h.u + CFG.asideFrom), b.top + 2);
  }
  onSwipe(d, p) {
    if (this.dead) return;
    if (this.lessons.swipe(d, p)) return;
    this.hero.want = d;
    this.emit('swipe', { d });
  }
  onGold() {
    const h = this.hero, m = h.hop;
    if (this.king) return false;
    if (!m) return this.board.isGold(h.a, h.u);
    return m.k !== 'bump' && m.k !== 'fall' && (this.board.isGold(m.a, m.u) || (this.board.isGold(m.a0, m.u0) && m.t < m.T * CFG.bonusGrace));
  }
  onHold(p) {
    if (this.dead) return;
    if (this.lessons.hold(p)) return;
    const h = this.hero, m = h.hop;
    if (m && !this.king && !m.hit && this.board.isGold(m.a0, m.u0) && m.t < m.T * CFG.bonusGrace && this.lessons.canShoot()) {
      h.hop = null;
      h.x = h.a = m.a0;
      h.z = h.u = m.u0;
      h.y = 0;
      this.wait = 0.1;
    }
    if (!this.king && this.lessons.canShoot()) this.emit('hold');
  }
  onRelease(p) {
    if (this.dead) return;
    this.lessons.release(p);
  }
  nextStop() {
    const h = this.hero, m = h.hop;
    if (!m) return { a: h.a, u: h.u, i: 0 };
    if (m.k === 'bump' || m.k === 'fall') return { a: m.k === 'fall' ? m.a : m.a0, u: m.k === 'fall' ? m.u : m.u0, i: m.k === 'fall' ? 0 : 1 };
    return { a: m.a, u: m.u, i: 1 };
  }
  tick(rdt) {
    this.real += rdt;
    this.input.quick = this.onGold();
    this.input.tick(rdt);
    this.lessons.tick(rdt);
    this.nag = this.brim() && !this.standing && !this.dead ? this.nag + rdt : 0;
    if (this.dead) { this.dead.t += rdt; return; }
    if (this.stop > 0) { this.stop -= rdt; return; }
    let dt = rdt * this.speed;
    if (this.slow > 0) { this.slow -= rdt; dt *= 0.32; }
    dt = this.lessons.limit(dt, rdt);
    this.now += dt;
    const h = this.hero;
    h.safe = Math.max(0, h.safe - dt);
    this.boss.tick(dt);
    if (this.dead) return;
    this.tickShots(dt);
    if (this.king) this.tickKing(dt);
    if (h.hop) this.tickHop(dt);
    else this.tickRest(dt);
    if (this.dead) return;
    if (this.standing) this.collapse(dt);
    else this.gap = Math.min(CFG.collapseRows, this.gap + CFG.collapseRecover * dt);
    this.tickSpawns(dt);
    this.feed();
    this.board.prune(h.u, this.real);
  }
  tickRest(dt) {
    const h = this.hero;
    h.y = 0;
    const stay = !this.king && !this.boss.swap && ((this.input.holding && this.lessons.canShoot()) || this.lessons.freeze());
    if (stay && !this.standing) { this.standing = true; this.fireT = 0.03; this.fired = 0; this.emit('stand', { gold: this.board.isGold(h.a, h.u) }); }
    if (!stay && this.standing) { this.standing = false; this.wait = 0; if (this.board.isGold(h.a, h.u)) { this.board.gold.clear(); this.goldT = CFG.bonusCooldown; } this.emit('go'); }
    if (this.standing) { this.fire(dt); return; }
    this.wait -= dt;
    if (this.wait <= 0) this.startHop();
  }
  collapse(dt) {
    const boost = this.lessons.teachingRelease() ? CFG.collapseLessonBoost : 1;
    this.gap -= (CFG.collapseRows / CFG.collapseTime) * boost * dt;
    if (this.gap <= 0) {
      if (this.god) this.gap = 0.05;
      else this.die('collapse');
    }
  }
  fire(dt) {
    this.fireT -= dt;
    if (this.fireT > 0 || !this.input.holding || this.lessons.cur?.id === 'release') return;
    const h = this.hero, gold = this.board.isGold(h.a, h.u), mult = gold ? CFG.bonusMult : 1;
    this.fireT = this.lessons.teachingRelease() ? CFG.fireGapLesson : CFG.fireGap;
    if (this.boss.hp - this.shots.reduce((s, q) => s + q.dmg, 0) <= 0 && !this.shieldUp()) return;
    if (!h.discs) { this.fireT = 0.4; this.emit('empty'); return; }
    h.discs--;
    h.over = 0;
    this.fired++;
    this.shots.push({ t: 0, a: h.a, u: h.u, dmg: mult, gold, side: this.rnd() * 2 - 1 });
    this.emit('shot', { a: h.a, u: h.u, gold, n: this.fired });
    this.lessons.shot();
  }
  brim() { return this.hero.discs >= CFG.maxDiscs && !!this.done.full && this.lessons.canShoot() && !this.lessons.busy() && !this.king && !this.boss.swap && !this.shieldUp(); }
  nagging() { return this.nag > CFG.nagWords || (this.nag > 0 && this.hero.over >= CFG.overMax - 1); }
  shieldUp() { return !!this.board.shield; }
  tickShots(dt) {
    for (const q of [...this.shots]) {
      q.t += dt / CFG.shotTime;
      if (q.t < 1) continue;
      this.shots.splice(this.shots.indexOf(q), 1);
      if (this.shieldUp()) { this.emit('blocked'); continue; }
      this.boss.hurt(q.dmg * (this.boss.grounded() ? CFG.stampMult : 1), q);
    }
  }
  startHop() {
    const h = this.hero, b = this.board;
    if (h.want) { h.d = h.want; h.want = 0; }
    if (h.a + h.d < 0 || h.a + h.d > 7) { h.d = -h.d; this.emit('edge'); }
    if (this.king) {
      const room = h.d > 0 ? 7 - h.a : h.a, n = Math.min(CFG.kingReach, room);
      h.hop = { k: 'king', d: h.d, a0: h.a, u0: h.u, a: h.a + h.d * n, u: h.u + n, n, t: 0, T: CFG.kingHop * (0.55 + 0.15 * n), high: 0.75 };
      this.emit('kinghop', { ...h.hop });
      return;
    }
    this.lessons.plan();
    const m = b.move(h.a, h.u, h.d), T = this.hopTime();
    h.hop = { ...m, t: 0, T: m.k === 'capture' ? T * CFG.captureStretch : m.k === 'bump' ? T * 1.2 : T, high: m.k === 'capture' ? 1.75 : m.k === 'bump' ? 0.6 : 0.95, hit: false };
    this.emit('hop', { m: m.k });
    this.aside();
  }
  path(m, k) {
    if (m.k === 'step' || m.k === 'king') return [lerp(m.a0, m.a, k), lerp(m.u0, m.u, k)];
    if (m.k === 'bump') { const q = k < 0.5 ? k * 1.1 : (1 - k) * 1.1; return [lerp(m.a0, m.am, q), lerp(m.u0, m.um, q)]; }
    if (m.k === 'fall') return [k < 0.55 ? m.a0 : m.a, k < 0.55 ? m.u0 : m.u];
    return k < 0.5 ? [lerp(m.a0, m.am, k * 2), lerp(m.u0, m.um, k * 2)] : [lerp(m.am, m.a, k * 2 - 1), lerp(m.um, m.u, k * 2 - 1)];
  }
  height(m, f) {
    if (m.k === 'fall') return f < 0.55 ? -9 * Math.pow(f / 0.55, 2) * 0.6 : Math.sin(((f - 0.55) / 0.45) * Math.PI) * 1.4;
    if (m.k === 'king') return Math.sin(f * Math.PI) * m.high;
    if (m.k !== 'capture') return Math.sin(Math.pow(f, 1.45) * Math.PI) * m.high;
    if (f < 0.5) return Math.sin(Math.pow(f * 2, 1.5) * Math.PI * 0.89) * m.high;
    const q = f * 2 - 1;
    return 0.59 * (1 - q) + Math.sin(Math.pow(q, 1.3) * Math.PI) * 0.7;
  }
  tickHop(dt) {
    const h = this.hero, m = h.hop, b = this.board;
    m.t += dt;
    const k = Math.min(1, m.t / m.T);
    const f = m.k === 'fall' || m.k === 'king' ? k : Math.max(0, (k - CFG.crouch) / (1 - CFG.crouch));
    [h.x, h.z] = this.path(m, f);
    h.y = this.height(m, f);
    if (m.k === 'capture' && !m.hit && f >= 0.5) { m.hit = true; const q = b.foe(m.am, m.um); if (q) this.capture(q); }
    if (m.k === 'bump' && !m.hit && f >= 0.5) {
      m.hit = true;
      this.emit('bump', { a: m.am, u: m.um });
      this.damage(1, 'wall');
      if (this.dead) return;
    }
    if (m.k === 'king') for (let i = 1; i <= m.n; i++) { const q = b.foe(m.a0 + m.d * i, m.u0 + i); if (q && h.z > q.u - 0.55) this.capture(q); }
    if (k < 1) return;
    h.hop = null;
    h.y = 0;
    this.wait = 0.03;
    if (m.k === 'bump') {
      h.a = m.a0; h.u = m.u0; h.x = h.a; h.z = h.u; h.want = 0;
      h.d = b.clean(b.move(h.a, h.u, -m.d)) || !b.clean(b.move(h.a, h.u, m.d)) ? -m.d : m.d;
      this.emit('land', { a: h.a, u: h.u });
      this.boss.step();
      return;
    }
    h.a = m.a; h.u = m.u; h.x = h.a; h.z = h.u;
    this.score += (m.u - m.u0);
    if (m.k === 'step' && ++this.dry >= 3) this.combo = 0;
    this.emit('land', { a: h.a, u: h.u, king: this.king });
    if (this.king || m.k === 'fall') { if (m.k === 'fall') this.emit('back'); return; }
    if (b.hole(h.a, h.u)) {
      const from = b.hole(m.a0, m.u0) ? null : m;
      this.emit('hole', { a: h.a, u: h.u });
      this.damage(2, 'hole');
      if (this.dead) return;
      h.hop = { k: 'fall', d: m.d, a0: h.a, u0: h.u, a: from ? m.a0 : h.a, u: from ? m.u0 : h.u, t: 0, T: 0.62, high: 0 };
      if (!from) b.holes.delete(key(h.a, h.u));
      h.want = 0;
      h.d = b.clean(b.move(m.a0, m.u0, -m.d)) ? -m.d : m.d;
      this.boss.step();
      return;
    }
    if (b.red(h.a, h.u)) this.damage(1, 'pawn');
    this.boss.touch(h.a, h.u);
    if (!this.dead) this.boss.step();
  }
  capture(f) {
    const h = this.hero;
    this.board.remove(f, false);
    this.stats.captures++;
    this.combo++;
    this.stats.streak = Math.max(this.stats.streak, this.combo);
    this.dry = 0;
    this.heat = Math.min(1, this.heat + CFG.heatCapture);
    const gain = h.discs < CFG.maxDiscs && (!this.king || this.kingGot < CFG.kingDiscs);
    if (gain) { h.discs++; if (this.king) this.kingGot++; }
    this.score += 10 * Math.min(10, this.combo);
    this.stop = this.king ? 0.02 : Math.min(0.095, 0.06 + this.combo * 0.004);
    this.emit('capture', { a: f.a, u: f.u, type: f.type, combo: this.combo, gain, king: this.king, over: !gain && this.brim() });
    if (!gain && this.brim()) this.overload();
    if (f.shield) this.breakShield(f);
  }
  overload() {
    const h = this.hero;
    if (++h.over < CFG.overMax) { this.emit('wobble', { n: h.over, a: h.x, u: h.z }); return; }
    const n = h.discs - CFG.overLeft;
    h.discs = CFG.overLeft;
    h.over = 0;
    this.combo = 0;
    this.stop = 0.14;
    this.stats.toppled = (this.stats.toppled || 0) + 1;
    this.emit('topple', { n, a: h.x, u: h.z });
  }
  breakShield(f) {
    const s = this.board.shield;
    if (!s) return;
    this.board.shield = null;
    for (const o of [...this.board.foes.values()]) if (o.shield) { this.board.remove(o, false); this.emit('shatter', { a: o.a, u: o.u }); }
    this.emit('shieldBreak', { a: f.a, u: s.u });
  }
  damage(n, why) {
    const h = this.hero;
    if (this.king || h.safe > 0 || this.god) { this.emit('shrug'); return; }
    this.stats.hurt[why] = (this.stats.hurt[why] || 0) + 1;
    if (h.discs <= 0) { this.die(why); return; }
    const lost = Math.min(n, h.discs);
    h.discs -= lost;
    h.over = 0;
    h.safe = CFG.invulnerable;
    this.heat = Math.max(this.floor() * 0.7, this.heat * CFG.heatLoss);
    this.combo = 0;
    this.stop = 0.09;
    this.emit('hurt', { n: lost, why, a: h.x, u: h.z });
  }
  die(why) {
    const h = this.hero;
    this.dead = { why, t: 0 };
    this.input.kill();
    this.emit('die', { why, a: h.x, u: h.z });
  }
  crown() {
    const h = this.hero;
    this.king = true;
    this.kingT = CFG.kingTime;
    this.kingGot = 0;
    this.hero.over = 0;
    this.standing = false;
    this.wait = 0.05;
    this.input.kill();
    h.want = 0;
    this.board.clear(h.u + 1, 1e9, this.real);
    this.board.top = h.u + 2;
    this.feed();
    this.emit('crown', { a: h.a, u: h.u });
  }
  tickKing(dt) {
    this.kingT -= dt;
    if (this.kingT > 0 || this.boss.swap || this.hero.hop) return;
    const h = this.hero, b = this.board;
    this.king = false;
    this.wait = 0.1;
    h.safe = 0.8;
    b.clear(h.u + 1, 1e9, this.real);
    b.top = h.u + 3;
    this.feed();
    this.goldT = 2.5;
    this.shieldT = 5;
    this.boss.rest = 2;
    this.lessons.gap = Math.max(this.lessons.gap, 1.2);
    this.emit('uncrown', { a: h.a, u: h.u });
  }
  tickSpawns(dt) {
    if (this.king || this.boss.swap || this.lessons.busy() || this.lessons.due()) return;
    const h = this.hero, b = this.board;
    this.goldT -= dt;
    this.shieldT -= dt;
    if (this.goldT <= 0 && h.discs >= CFG.bonusFrom && this.has('bonus') && !b.gold.size && !b.shield && h.hop && h.hop.k !== 'fall') this.goldT = this.placeGold() ? CFG.bonusCooldown : 0.2;
    if (b.gold.size) this.adaptGold();
    if (this.shieldT <= 0 && this.has('shield') && !b.shield && !b.gold.size && !this.boss.atk) { this.placeShield(h.u + 9); this.shieldT = CFG.shieldEvery; }
  }
  guess(n) {
    const b = this.board, s = this.nextStop(), out = [];
    let a = s.a, u = s.u, d = this.hero.want || this.hero.d;
    for (let i = 1; i <= n; i++) {
      let m = b.move(a, u, d);
      if (!b.clean(m)) m = b.move(a, u, -m.d);
      if (!b.clean(m)) break;
      a = m.a; u = m.u; d = m.d;
      out.push({ a, u, i });
    }
    return out;
  }
  goldFits(c) { const b = this.board; return b.free(c.a, c.u) && !b.red(c.a, c.u) && b.anyClean(c.a, c.u) && !this.boss.covers(c.a, c.u); }
  placeGold() {
    const from = this.heat > 0.5 ? 4 : 3, fit = this.guess(from + 3).filter((q) => q.i >= from && this.goldFits(q)), c = fit.find((q) => q.a > 0 && q.a < 7) || fit[0];
    if (!c) return false;
    this.board.gold.add(key(c.a, c.u));
    this.emit('gold', { a: c.a, u: c.u });
    return true;
  }
  adaptGold() {
    const b = this.board, k = [...b.gold][0], a = k % 8, u = Math.floor(k / 8), h = this.hero, s = this.nextStop();
    if (u < h.u) { b.gold.clear(); this.goldT = CFG.bonusMissed; return; }
    if (this.standing || u - s.u < 2) return;
    const path = this.guess(7);
    if (path.some((q) => q.a === a && q.u === u)) return;
    const c = path.filter((q) => q.i >= 2 && Math.abs(q.u - u) <= 3 && this.goldFits(q)).sort((p, q) => Math.abs(p.u - u) + (p.a % 7 ? 0 : 1.5) - Math.abs(q.u - u) - (q.a % 7 ? 0 : 1.5))[0];
    if (!c) return;
    b.gold.clear();
    b.gold.add(key(c.a, c.u));
    this.emit('goldMove', { a: c.a, u: c.u });
  }
  placeShield(row, hole = null) {
    const b = this.board;
    b.clear(row - 1, row + 2, this.real);
    for (let a = row % 2; a < 8; a += 2) b.put(a, row, 'pawn', { shield: true, pin: true, born: this.real });
    if (hole) b.holes.add(key(hole[0], hole[1]));
    b.shield = { u: row };
    b.mend(row - 4, row + 6);
    this.emit('shieldUp', { u: row });
  }
  setBoss(n) {
    this.reset(this.seed, clamp(n, 1, 99));
  }
  snapshot() {
    const h = this.hero;
    return {
      seed: this.seed, time: +this.real.toFixed(2), boss: this.boss.n, bossName: bossOf(this.boss.n).t, hp: this.boss.hp, hpMax: bossHp(this.boss.n), discs: h.discs, over: h.over, nag: +this.nag.toFixed(2), toppled: this.stats.toppled || 0, a: h.a, u: h.u, x: +h.x.toFixed(2), y: +h.y.toFixed(2), dir: h.d, want: h.want,
      heat: +this.heat.toFixed(3), tempo: +this.tempo().toFixed(2), speed: +this.speed.toFixed(3), score: this.score, king: this.king, standing: this.standing, gap: +this.gap.toFixed(2), attack: this.boss.atk?.type || null, left: this.boss.atk?.left ?? null, swap: !!this.boss.swap, lesson: this.lessons.cur ? { id: this.lessons.cur.id, st: this.lessons.cur.st, need: this.lessons.cur.need, side: this.lessons.cur.side, rep: this.lessons.cur.rep, hint: this.lessons.cur.hint } : null,
      done: Object.keys(this.done).filter((k) => this.done[k]), shield: this.shieldUp(), foes: this.board.foes.size, holes: this.board.holes.size, gold: this.board.gold.size, dead: this.dead?.why || null, hurt: this.stats.hurt, bossAt: this.stats.bossAt
    };
  }
}
