import { CFG, LESSONS, lessonBoss } from './cfg.js';
import { key } from './board.js';

const lerp = (a, b, k) => a + (b - a) * k;
const ONCE = new Set(['release', 'full']);
const NEED = { shoot: 'hold', bonus: 'hold', release: 'release' };

export class Lessons {
  constructor(game, done) {
    this.g = game;
    this.done = done;
    this.cur = null;
    this.gap = done.move ? CFG.lessonGapFirst : CFG.lessonGapGoal;
    this.back = 1;
    this.passed = [];
    this.rep = {};
  }
  open(id) { return !!this.done[id] && this.g.boss.n >= lessonBoss[id]; }
  busy() { return !!this.cur || this.teachingRelease(); }
  next() { return LESSONS.find((l) => !ONCE.has(l.id) && !this.done[l.id] && l.boss <= this.g.boss.n); }
  ready(l) {
    const d = this.g.hero.discs;
    return l.id === 'shoot' ? (this.rep.shoot ? d >= 3 && this.g.boss.hp >= 4 : d >= 6 && this.g.boss.hp >= 6) : l.id === 'bonus' ? d >= CFG.bonusFrom : true;
  }
  due() { const l = this.next(); return !!l && this.gap <= 0 && this.ready(l); }
  canShoot() { return !!this.done.shoot || this.cur?.st === 'act'; }
  teachingRelease() { return this.cur?.st === 'act' || (this.g.standing && this.g.boss.n === 1 && !!this.done.shoot && !this.done.release); }
  freeze() { return !!this.cur && (this.cur.id === 'release' || this.cur.st === 'act'); }
  slowed() { const c = this.cur; return !!c && (c.st !== 'act' || !this.g.input.holding); }
  tick(rdt) {
    const g = this.g, c = this.cur;
    if (!c) {
      this.back = Math.min(1, this.back + rdt / CFG.lessonOut);
      g.speed = lerp(CFG.lessonSpeed, 1, this.back * this.back);
      if (!g.king && !g.boss.swap && !g.dead) this.gap -= rdt;
      if (g.standing && g.input.holding && g.gap < 1.35 && this.done.shoot && !this.done.release && !g.dead) this.begin({ id: 'release', need: 'release', side: 0, cells: [], focus: 'hero' });
      else if (g.hero.discs >= CFG.maxDiscs && this.done.shoot && !this.done.full && !g.standing && !g.king && !g.boss.swap && !g.boss.atk && !g.shieldUp() && !g.dead) this.begin({ id: 'full', need: 'hold', side: 0, cells: [], focus: 'boss' });
      return;
    }
    c.t += rdt;
    if (c.need === 'release' && !g.input.holding) { this.pass(); return; }
    if (c.st === 'act') {
      this.back = g.input.holding ? Math.min(1, this.back + rdt / CFG.lessonOut) : Math.max(0, this.back - rdt / CFG.lessonIn);
      g.speed = lerp(CFG.lessonSpeed, 1, this.back);
      c.idle = g.input.holding ? 0 : c.idle + rdt;
      if (!c.hint && c.idle > CFG.lessonHint) this.help();
      return;
    }
    const k = Math.min(1, c.t / CFG.lessonIn);
    g.speed = lerp(1, CFG.lessonSpeed, 1 - Math.pow(1 - k, 2));
    if (c.st === 'in' && k >= 1) {
      c.st = 'wait';
      if (c.need === 'hold' && g.input.holding) { this.hold(g.input.press); return; }
    }
    if (!c.hint && c.st === 'wait' && (c.idle += rdt) > CFG.lessonHint) this.help();
  }
  limit(dt, rdt) {
    if (!this.slowed()) return dt;
    const g = this.g, m = g.hero.hop;
    if (m) return Math.min(dt, Math.max(0, m.T * 0.8 - m.t) * Math.min(1, rdt * 7));
    if (g.standing) return Math.min(dt, Math.max(0, g.gap - 0.75) * Math.min(1, rdt * 0.6));
    return dt;
  }
  begin(c) {
    const g = this.g;
    this.cur = { st: 'in', t: 0, idle: 0, wrong: 0, rep: 0, once: ONCE.has(c.id), ...c };
    this.cur.hint = !this.cur.rep;
    this.back = 0;
    if (c.id !== 'release') g.input.kill();
    g.hero.want = 0;
    g.emit('lesson', { id: c.id });
  }
  pass() {
    const c = this.cur;
    this.cur = null;
    this.back = c.st === 'act' ? 1 : 0;
    if (c.once || c.rep) { this.finish(c.id); return; }
    this.rep[c.id] = 1;
    this.gap = CFG.lessonGapSolo;
    this.g.emit('lessonRep', { id: c.id });
  }
  help() { if (!this.cur.hint) { this.cur.hint = true; this.cur.t = 0.3; this.g.emit('lessonOpen', { id: this.cur.id }); } }
  finish(id) {
    const g = this.g;
    this.done[id] = true;
    this.passed.push(id);
    this.gap = id === 'move' ? CFG.lessonGapFirst : CFG.lessonGap;
    g.emit('lessonDone', { id });
    if (id === 'move' || id === 'shoot' || ONCE.has(id)) return;
    const far = g.hero.u + (id === 'capture' ? 8 : 12);
    g.board.clear(far, 1e9, g.real);
    g.board.top = far;
    g.feed();
    if (id === 'bonus') g.goldT = 4;
    if (id === 'shield') g.shieldT = CFG.shieldEvery;
  }
  wrong() { this.cur.wrong = this.g.real; this.g.emit('lessonWrong'); this.help(); }
  swipe(d, p) {
    const c = this.cur;
    if (!c) return false;
    if (c.st !== 'wait' || p.dead) return true;
    if (c.need !== 'release' && (c.need !== 'swipe' || d !== c.side)) { this.wrong(); return true; }
    this.g.hero.want = d;
    this.g.emit('swipe', { d });
    this.pass();
    return true;
  }
  hold(p) {
    const c = this.cur;
    if (!c) return false;
    if (c.st === 'act') return false;
    if (c.st !== 'wait' || p.dead) return true;
    if (c.need !== 'hold') { if (c.need === 'swipe') this.wrong(); return true; }
    if (c.id === 'shoot') { c.st = 'act'; c.shots = 0; this.back = 0; this.g.emit('lessonAct'); return false; }
    this.pass();
    return false;
  }
  release(p) {
    const c = this.cur;
    if (!c || c.st === 'act' || p.dead) return;
    if (c.need === 'release') { this.pass(); return; }
    if (c.st === 'wait' && !p.swiped && !p.hold) this.wrong();
  }
  shot() {
    const c = this.cur;
    if (c?.st !== 'act') return;
    if (++c.shots >= 3) this.pass();
  }
  plan() {
    const g = this.g, h = g.hero, b = g.board;
    if (this.cur || !this.due() || g.boss.atk || g.boss.swap || g.input.press?.hold) return;
    const id = this.next().id, d = h.d, a = h.a + d, u = h.u + 1, s = -d;
    if (a < 2 || a > 5) return;
    if (id === 'move' && a !== (d > 0 ? 5 : 2)) return;
    if (b.shield || b.gold.size) return;
    const c = { id, need: NEED[id] || 'swipe', side: NEED[id] ? 0 : s, cells: [], focus: null, rep: this.rep[id] || 0, from: [a, u], to: NEED[id] ? null : id === 'capture' || id === 'shield' ? [a + 2 * s, u + 2] : [a + s, u + 1] };
    const mark = (x, y, kind) => c.cells.push({ a: x, u: y, kind });
    const put = (x, y, type, opt = {}) => b.put(x, y, type, { pin: true, born: g.real, ...opt });
    b.clear(u - 1, u + (id === 'move' ? 0 : 6), g.real);
    if (id === 'move') { mark(a + s, u + 1, 'go'); mark(a + 2 * s, u + 2, 'go'); }
    if (id === 'capture') {
      put(a + s, u + 1, 'pawn');
      put(a + s, u + 3, 'bishop');
      put(a + d, u + 5, 'rook');
      mark(a + s, u + 1, 'foe');
      mark(a + 2 * s, u + 2, 'go');
    }
    if (id === 'shoot') c.focus = 'boss';
    if (id === 'bonus') { b.gold.add(key(a, u)); mark(a, u, 'gold'); c.focus = 'boss'; }
    if (id === 'volley') {
      const cells = new Set();
      for (let y = h.u - 1; y < h.u + 12; y++) cells.add(key(a + d, y));
      g.boss.launch({ type: 'line', cells, n: 2 });
      for (let y = u; y < u + 5; y++) mark(a + d, y, 'bad');
      mark(a + s, u + 1, 'go');
    }
    if (id === 'pawn') {
      put(a + 2 * d, u + 2, 'pawn', { guard: true });
      mark(a + 2 * d, u + 2, 'watch');
      mark(a + d, u + 1, 'bad');
      mark(a + s, u + 1, 'go');
    }
    if (id === 'stamp') {
      const A = { type: 'stamp', cells: new Set(), n: 2 };
      g.boss.stampCells(A, Math.max(1, Math.min(6, a + 2 * d)), u + 2);
      g.boss.launch(A);
      for (const k of A.cells) mark(k % 8, Math.floor(k / 8), 'bad');
      mark(a + s, u + 1, 'go');
    }
    if (id === 'hole') { b.holes.add(key(a + d, u + 1)); mark(a + d, u + 1, 'bad'); mark(a + s, u + 1, 'go'); }
    if (id === 'shield') {
      g.placeShield(u + 1, [a + 2 * d, u + 2]);
      mark(a + 2 * d, u + 2, 'bad');
      mark(a + s, u + 1, 'foe');
      mark(a + 2 * s, u + 2, 'go');
    }
    if (id === 'wall') {
      put(a + d, u + 1, 'pawn');
      put(a + 2 * d, u + 2, 'rook', { wall: true });
      mark(a + 2 * d, u + 2, 'bad');
      mark(a + d, u + 1, 'watch');
      mark(a + s, u + 1, 'go');
    }
    b.mend(u, u + 9);
    this.begin(c);
  }
}
