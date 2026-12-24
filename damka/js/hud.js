import { t } from './i18n.js';
import { CFG } from './cfg.js';

const $ = (id) => document.getElementById(id), TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
const FONT = 'Bahnschrift,"Arial Narrow","Roboto Condensed",sans-serif';

export class Hud {
  constructor(canvas) {
    this.c = canvas;
    this.x = canvas.getContext('2d');
    this.dirty = true;
    this.trail = [];
  }
  resize(w, h, dpr) {
    this.w = w;
    this.h = h;
    this.d = dpr;
    this.c.width = Math.round(w * dpr);
    this.c.height = Math.round(h * dpr);
  }
  texts() {
    for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  }
  text(s, x, y, size, color, max) {
    const c = this.x;
    c.font = `700 ${size}px ${FONT}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.lineJoin = 'round';
    c.strokeStyle = 'rgba(12,16,40,.92)';
    c.lineWidth = Math.max(4, size * 0.2);
    c.strokeText(s, x, y, max);
    c.fillStyle = color;
    c.fillText(s, x, y, max);
  }
  draw(g, view, input, time) {
    const L = g.lessons.cur, press = input.press, show = L || view.pops.length || view.flash > 0 || view.pain > 0 || (press && !press.isKey) || this.trail.length;
    if (!show && !this.dirty) return;
    const c = this.x, w = this.w, h = this.h;
    c.setTransform(this.d, 0, 0, this.d, 0, 0);
    c.clearRect(0, 0, w, h);
    this.dirty = !!show;
    if (view.pain > 0) {
      const p = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.62);
      p.addColorStop(0, 'rgba(255,20,40,0)');
      p.addColorStop(1, `rgba(255,20,40,${view.pain * 0.5})`);
      c.fillStyle = p;
      c.fillRect(0, 0, w, h);
    }
    if (L) this.lesson(L, g, view, time);
    for (const p of view.pops) {
      const k = 1 - p.l / p.m;
      let x = w / 2, y = h * (view.land ? 0.46 : 0.4);
      if (!p.mid) { [x, y] = p.w ? view.project(...p.w) : view.project(p.a - 3.5, 0.9, -p.u); y -= k * 34; }
      const z = (k < 0.15 ? lerp(1.7, 1, k / 0.15) : 1) * clamp(w / 420, 0.85, 1.1) * (p.mid && view.land ? 0.72 : 1);
      c.save();
      c.globalAlpha = clamp((p.l / p.m) * 3, 0, 1);
      c.translate(clamp(x, 40, w - 40), y);
      c.rotate(-0.05);
      c.scale(z, z);
      this.text(p.s, 0, 0, p.z, p.c, w * 0.9);
      c.restore();
    }
    this.finger(input);
    if (view.flash > 0) { c.fillStyle = `rgba(255,255,255,${view.flash * 0.5})`; c.fillRect(0, 0, w, h); }
  }
  finger(input) {
    const c = this.x, p = input.press;
    if (p && !p.isKey) { this.trail.push([p.x, p.y]); if (this.trail.length > 9) this.trail.shift(); } else this.trail.shift();
    if (this.trail.length > 1) {
      c.strokeStyle = 'rgba(255,255,255,.5)';
      c.lineWidth = 9;
      c.lineCap = 'round';
      c.beginPath();
      this.trail.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
      c.stroke();
    }
    if (p && p.hold) { c.strokeStyle = '#ffcf1a'; c.lineWidth = 5; c.beginPath(); c.arc(p.x, p.y, 34 + Math.sin(performance.now() / 60) * 3, 0, TAU); c.stroke(); }
  }
  quad(view, a, u, s = 0.48) {
    const c = this.x, p = [[-s, -s], [s, -s], [s, s], [-s, s]].map(([x, z]) => view.project(a - 3.5 + x, 0.04, -u + z));
    c.beginPath();
    p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
    c.closePath();
  }
  lesson(L, g, view, time) {
    const c = this.x, w = this.w, h = this.h, land = view.land, act = L.st === 'act', holding = act && g.input.holding, dim = Math.min(1, L.t / 0.3) * (holding ? 0 : 0.6), open = L.st === 'wait' || act, H = g.hero;
    const [hx, hy] = view.project(H.x - 3.5, H.y + 0.5 + H.discs * 0.08, -H.z), size = Math.abs(view.project(H.x - 3, 0, -H.z)[0] - view.project(H.x - 4, 0, -H.z)[0]);
    if (dim > 0) {
      c.fillStyle = `rgba(8,12,34,${dim})`;
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'destination-out';
      const hole = (x, y, r) => { const q = c.createRadialGradient(x, y, r * 0.6, x, y, r); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
      hole(hx, hy, size * 1.25);
      c.fillStyle = '#000';
      for (const q of L.cells) { this.quad(view, q.a, q.u, 0.52); c.fill(); if (q.kind !== 'go' && q.kind !== 'bad') { const [x, y] = view.project(q.a - 3.5, 0.55, -q.u); hole(x, y, size * 0.95); } }
      if (L.focus === 'boss') { const b = view.bossPos, [x, y] = view.project(b.x, b.y - 0.4, b.z); hole(x, y, size * 2.1); }
      c.globalCompositeOperation = 'source-over';
    }
    const pulse = 0.5 + 0.5 * Math.sin(time * 6);
    for (const q of L.cells) {
      if (q.kind === 'bad' || q.kind === 'watch') continue;
      this.quad(view, q.a, q.u, 0.44 + pulse * 0.05);
      c.strokeStyle = q.kind === 'gold' ? '#ffcf1a' : '#6dff9d';
      c.lineWidth = 5;
      c.lineJoin = 'round';
      c.stroke();
    }
    const say = act && g.input.holding ? `${L.shots}/3` : t(`l_${L.id}`);
    const ty = land ? h * 0.45 : h * 0.355, wide = land ? Math.min(w * 0.6, 620) : w * 0.9;
    this.wrap(say, w / 2, ty, land ? 24 : 26, wide);
    if (holding) return;
    const shake = g.real - L.wrong < 0.4 ? Math.sin((g.real - L.wrong) * 50) * 9 : 0;
    const bx = (land ? w * 0.81 : w / 2) + shake, by = land ? h * 0.63 : h * 0.86, k = open ? (time * 0.75) % 1 : ((L.t - 0.3) * 0.62) % 1;
    let x = bx, y = by, down = true;
    const reach = Math.min(land ? 72 : 90, w * 0.2);
    if (L.need === 'swipe') {
      const e = k < 0.2 ? 0 : k < 0.7 ? 1 - Math.pow(1 - (k - 0.2) / 0.5, 3) : 1;
      x = bx + L.side * lerp(-reach, reach, e);
      down = k > 0.08 && k < 0.78;
      c.strokeStyle = 'rgba(109,255,157,.85)';
      c.lineWidth = 10;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(bx - L.side * reach, by);
      c.lineTo(bx + L.side * reach, by);
      c.moveTo(bx + L.side * (reach - 18), by - 16);
      c.lineTo(bx + L.side * reach, by);
      c.lineTo(bx + L.side * (reach - 18), by + 16);
      c.globalAlpha = open ? 1 : 0.55;
      c.stroke();
      c.globalAlpha = 1;
    } else down = L.need === 'hold' ? k > 0.15 && k < 0.92 : k < 0.45;
    if (down && L.need !== 'swipe') { c.strokeStyle = '#ffcf1a'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 22 + (k % 0.3) * 60, 0, TAU); c.stroke(); }
    this.hand(x, y + (down ? 0 : -14), down ? 0.94 : 1.08, open ? 1 : 0.75);
    const r = land ? 25 : 30, cx = land ? w * 0.81 : w / 2, cy = land ? h * 0.32 : ty + 62;
    if (!open) {
      const left = clamp(1 - (L.t - CFG.lessonIn) / CFG.lessonLock, 0, 1);
      c.lineWidth = 8;
      c.strokeStyle = 'rgba(255,255,255,.25)';
      c.beginPath();
      c.arc(cx, cy, r, 0, TAU);
      c.stroke();
      c.strokeStyle = '#ffffff';
      c.lineCap = 'round';
      c.beginPath();
      c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + left * TAU);
      c.stroke();
      this.text(String(Math.max(1, Math.ceil(left * CFG.lessonLock))), cx, cy + 1, 22, '#fff');
    } else {
      const since = act ? 9 : g.input.time - L.open;
      if (since < 0.3) { c.fillStyle = `rgba(255,255,255,${(0.3 - since) * 1.2})`; c.fillRect(0, 0, w, h); }
      c.save();
      c.translate(land ? w * 0.5 : cx, land ? ty + 42 : cy);
      const z = (since < 0.2 ? lerp(1.8, 1, since / 0.2) : 1) * (1 + pulse * 0.06);
      c.scale(z, z);
      this.text(t('now'), 0, 0, 32, '#6dff9d');
      c.restore();
    }
  }
  wrap(s, x, y, size, max) {
    const c = this.x, lines = [];
    c.font = `700 ${size}px ${FONT}`;
    let line = '';
    for (const q of s.split(' ')) { const n = line ? line + ' ' + q : q; if (c.measureText(n).width > max && line) { lines.push(line); line = q; } else line = n; }
    lines.push(line);
    lines.forEach((l, i) => this.text(l, x, y + (i - (lines.length - 1)) * size * 1.12 + (lines.length > 1 ? size * 0.5 : 0), size, '#fff'));
  }
  hand(x, y, z, alpha) {
    const c = this.x;
    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y);
    c.scale(z, z);
    c.rotate(-0.25);
    c.fillStyle = '#fff';
    c.strokeStyle = '#14204f';
    c.lineWidth = 4;
    c.lineJoin = 'round';
    c.beginPath();
    c.moveTo(-9, 4);
    c.arc(0, 0, 9, Math.PI, 0);
    c.lineTo(9, 26);
    c.lineTo(30, 32);
    c.quadraticCurveTo(38, 36, 36, 46);
    c.lineTo(31, 68);
    c.lineTo(-4, 68);
    c.lineTo(-24, 42);
    c.quadraticCurveTo(-24, 32, -14, 34);
    c.lineTo(-9, 38);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }
  finish(g, best, isBest) {
    $('why').textContent = t('d_' + g.dead.why);
    $('escore').textContent = g.score;
    $('ebest').textContent = isBest ? t('record') : `${t('best')} ${best}`;
    $('ebest').classList.toggle('new', isBest);
    const s = Math.floor(g.real);
    const rows = [['bosses', g.boss.n - 1], ['taken', g.stats.captures], ['streak', g.stats.streak], ['tempo', `×${g.tempo().toFixed(1)}`], ['time', `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`]];
    $('stats').replaceChildren(...rows.flatMap(([k, v]) => { const a = document.createElement('span'), b = document.createElement('b'); a.textContent = t(k); b.textContent = v; return [a, b]; }));
  }
}
