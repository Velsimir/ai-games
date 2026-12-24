import { CFG } from './cfg.js';

export class Input {
  constructor() {
    this.time = 0;
    this.press = null;
    this.quick = false;
    this.on = { swipe() {}, hold() {}, release() {}, down() {} };
  }
  down(x, y, isKey = false) {
    if (this.press) this.up();
    this.press = { x0: x, y0: y, x, y, sx: x, sy: y, still: 0, t: 0, born: this.time, hold: false, swiped: false, dead: false, isKey };
    this.on.down(this.press);
    if (isKey) this.startHold();
  }
  move(x, y) {
    const p = this.press;
    if (!p || p.isKey) return;
    p.x = x;
    p.y = y;
    if (Math.hypot(x - p.sx, y - p.sy) > 6) { p.sx = x; p.sy = y; p.still = 0; }
    const dx = x - p.x0, dy = y - p.y0;
    if (Math.abs(dx) >= CFG.swipePx && Math.abs(dx) > Math.abs(dy) * 0.8) {
      p.x0 = x;
      p.y0 = y;
      p.hold = false;
      p.swiped = true;
      if (!p.dead) this.on.swipe(Math.sign(dx), p);
    }
  }
  up() {
    const p = this.press;
    if (!p) return;
    this.press = null;
    this.on.release(p);
  }
  swipeKey(d) {
    if (this.press && !this.press.isKey) return;
    if (this.press) { this.press.hold = false; this.press.swiped = true; }
    this.on.swipe(d, { born: this.time, dead: false, isKey: true });
  }
  startHold() {
    const p = this.press;
    if (!p || p.hold || p.swiped || p.dead) return;
    p.hold = true;
    this.on.hold(p);
  }
  kill() { if (this.press) { this.press.dead = true; this.press.hold = false; } }
  get holding() { return !!(this.press && this.press.hold && !this.press.dead); }
  tick(dt) {
    this.time += dt;
    const p = this.press;
    if (!p) return;
    p.t += dt;
    p.still += dt;
    if (p.still >= (this.quick ? CFG.holdDelayGold : CFG.holdDelay)) this.startHold();
  }
}
