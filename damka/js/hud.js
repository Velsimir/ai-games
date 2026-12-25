import { t } from './i18n.js';
import { CFG } from './cfg.js';

const $ = (id) => document.getElementById(id), TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
const FONT = '"Exo 2",Bahnschrift,"Arial Narrow","Roboto Condensed",sans-serif';

export class Hud {
  constructor(canvas) {
    this.c = canvas;
    this.x = canvas.getContext('2d');
    this.dirty = true;
    this.trail = [];
    this.mode = matchMedia('(hover:hover) and (pointer:fine)').matches ? 'keys' : 'touch';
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
    const L = g.lessons.cur, press = input.press, nag = !L && !g.dead && g.nag > 0.3, show = L || nag || view.pops.length || view.flash > 0 || view.pain > 0 || (press && !press.isKey) || this.trail.length;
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
    if (nag) this.nag(g, view, time);
    for (const p of view.pops) {
      if (p.mid && (L || (nag && g.nagging()))) continue;
      const k = 1 - p.l / p.m;
      let x = w / 2, y = h * (view.land ? 0.46 : 0.4);
      if (!p.mid) { [x, y] = p.w ? view.project(...p.w) : view.project(p.a - 3.5, 0.9, -p.u); y -= k * 34; }
      const z = (k < 0.15 ? lerp(1.7, 1, k / 0.15) : 1) * clamp(w / 420, 0.85, 1.1) * (p.mid && view.land ? 0.72 : 1);
      c.save();
      c.globalAlpha = clamp((p.l / p.m) * 3, 0, 1);
      c.font = `700 ${p.z}px ${FONT}`;
      const half = Math.min(w / 2, (Math.min(c.measureText(p.s).width, w * 0.9) * z) / 2 + 8);
      c.translate(clamp(x, half, w - half), y);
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
  aim(g, view, time, quiet) {
    const c = this.x, H = g.hero, b = view.bossPos, [x0, y0] = view.project(H.x - 3.5, H.y + 0.4 + H.discs * 0.17, -H.z), [x1, y1] = view.project(b.x, b.y, b.z), pulse = 0.5 + 0.5 * Math.sin(time * 6);
    const r = Math.min(this.w, this.h) * (view.land ? 0.07 : 0.1) + pulse * 6, up = Math.min(90, this.h * 0.1), n = 9;
    c.fillStyle = '#ffcf1a';
    c.strokeStyle = '#0c1028';
    c.lineWidth = 2.5;
    for (let i = 0; i < n; i++) {
      const k = (i + ((time * 1.6) % 1)) / n, x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(k * Math.PI) * up;
      if (Math.hypot(x - x1, y - y1) < r || (quiet && y > this.h * (view.land ? 0.37 : 0.31) && y < this.h * (view.land ? 0.55 : 0.4))) continue;
      c.globalAlpha = Math.min(1, k * 5);
      c.beginPath();
      c.arc(x, y, lerp(7, 4, k), 0, TAU);
      c.stroke();
      c.fill();
    }
    c.globalAlpha = 1;
    c.lineCap = 'butt';
    for (const [z, col] of [[10, '#0c1028'], [5, '#ffcf1a']]) {
      c.strokeStyle = col;
      c.lineWidth = z;
      c.beginPath();
      c.arc(x1, y1, r, 0, TAU);
      for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { c.moveTo(x1 + x * (r - 9), y1 + y * (r - 9)); c.lineTo(x1 + x * (r + 12), y1 + y * (r + 12)); }
      c.stroke();
    }
  }
  nag(g, view, time) {
    this.aim(g, view, time, g.nagging());
    if (!g.nagging()) return;
    this.words(t('n_shoot'), g.hero.over >= CFG.overMax - 1 ? t('n_fall') : this.say('m_hold'), view.land, '#ffcf1a');
    this.gesture('hold', 0, (time * 0.55) % 1, view.land, 0);
  }
  say(k) { const q = { keys: 'k_', mouse: 'p_' }[this.mode] + k, s = t(q); return s === q ? t(k) : s; }
  big(land) { return land ? clamp(this.h / 540, 1, 2) : clamp(this.w / 520, 1, 1.5); }
  words(big, small, land, color = '#fff') {
    const c = this.x, w = this.w, h = this.h, y = land ? h * 0.44 : h * 0.34, q = this.big(land), max = land ? Math.min(w * 0.6, 620 * q) : w * 0.92, z = (land ? 27 : 32) * q;
    c.font = `700 ${z}px ${FONT}`;
    this.text(big, w / 2, y, Math.min(z, (z * max) / c.measureText(big).width), color);
    return small ? this.wrap(small, w / 2, y + z * 0.98, (land ? 17 : 19) * q, max) : y + z * 0.5;
  }
  lesson(L, g, view, time) {
    const c = this.x, w = this.w, h = this.h, land = view.land, act = L.st === 'act', holding = act && g.input.holding, tip = L.hint && !holding, dim = Math.min(1, L.t / 0.3) * (tip ? 0.5 : 0), H = g.hero;
    const [hx, hy] = view.project(H.x - 3.5, H.y + 0.5 + H.discs * 0.08, -H.z), size = Math.abs(view.project(H.x - 3, 0, -H.z)[0] - view.project(H.x - 4, 0, -H.z)[0]), boss = L.focus === 'boss';
    if (dim > 0) {
      c.fillStyle = `rgba(8,12,34,${dim})`;
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'destination-out';
      const hole = (x, y, r) => { const q = c.createRadialGradient(x, y, r * 0.6, x, y, r); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
      hole(hx, hy, size * 1.25);
      c.fillStyle = '#000';
      for (const q of L.cells) { this.quad(view, q.a, q.u, 0.52); c.fill(); if (q.kind !== 'go' && q.kind !== 'bad') { const [x, y] = view.project(q.a - 3.5, 0.55, -q.u); hole(x, y, size * 0.95); } }
      if (view.ghost.visible) { const p = view.ghost.position, [x, y] = view.project(p.x, p.y + 0.3 + H.discs * 0.08, p.z); hole(x, y, size * 1.1); }
      if (boss) { const b = view.bossPos, [x, y] = view.project(b.x, b.y - 0.4, b.z); hole(x, y, size * 2.1); }
      c.globalCompositeOperation = 'source-over';
    }
    const pulse = 0.5 + 0.5 * Math.sin(time * 6);
    if (tip) for (const q of L.cells) {
      if (q.kind === 'bad' || q.kind === 'watch') continue;
      this.quad(view, q.a, q.u, 0.44 + pulse * 0.05);
      c.strokeStyle = q.kind === 'gold' ? '#ffcf1a' : '#6dff9d';
      c.lineWidth = 5;
      c.lineJoin = 'round';
      c.stroke();
    }
    if (tip && boss) this.aim(g, view, time, true);
    const under = holding ? this.words(`${L.shots} ${t('of')} 3`, '', land, '#ffcf1a') : tip ? this.words(this.say(`l_${L.id}`), act ? `${L.shots} ${t('of')} 3` : this.say(`m_${L.id}`), land) : this.words(t('solo'), t(`s_${L.id}`), land, '#6dff9d');
    if (holding) return;
    if (!L.once) for (const i of [0, 1]) {
      c.globalAlpha = i <= L.rep ? 1 : 0.45;
      c.fillStyle = i < L.rep ? '#6dff9d' : '#fff';
      c.strokeStyle = '#0c1028';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(w / 2 - 12 + i * 24, under + 17, 7, 0, TAU);
      c.stroke();
      c.fill();
    }
    c.globalAlpha = 1;
    if (tip) this.gesture(L.need, L.side, view.beatAt(L), land, g.real - L.wrong < 0.4 ? Math.sin((g.real - L.wrong) * 50) * 9 : 0);
  }
  cap(x, y, w, h, label, lit, down) {
    const c = this.x, dy = down ? 7 : 0;
    c.lineWidth = 4;
    c.lineJoin = 'round';
    c.strokeStyle = '#0c1028';
    c.fillStyle = lit === '#fff' ? '#9fb0d8' : lit === '#6dff9d' ? '#22a45a' : '#b98a00';
    c.beginPath();
    c.roundRect(x - w / 2, y - h / 2 + 9, w, h, 12);
    c.fill();
    c.stroke();
    c.fillStyle = lit;
    c.beginPath();
    c.roundRect(x - w / 2, y - h / 2 + dy, w, h, 12);
    c.fill();
    c.stroke();
    c.fillStyle = '#14204f';
    if (typeof label === 'string') {
      c.font = `700 21px ${FONT}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(label, x, y + dy + 1);
      return;
    }
    c.strokeStyle = '#14204f';
    c.lineWidth = 6;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - label * 13, y + dy);
    c.lineTo(x + label * 13, y + dy);
    c.moveTo(x + label * 3, y + dy - 10);
    c.lineTo(x + label * 13, y + dy);
    c.lineTo(x + label * 3, y + dy + 10);
    c.stroke();
  }
  board(need, side, k, land, shake) {
    const c = this.x, q = this.big(land);
    c.save();
    c.translate((land ? this.w * 0.81 : this.w / 2) + shake, land ? this.h * 0.63 : this.h * 0.86);
    c.scale(q, q);
    if (need === 'swipe') for (const s of [-1, 1]) this.cap(s * 37, 0, 62, 58, s, s === side ? '#6dff9d' : '#fff', s === side && k > 0.25 && k < 0.6);
    else this.cap(0, 0, 210, 54, t('space'), '#ffcf1a', need === 'hold' ? k > 0.15 && k < 0.92 : k < 0.45);
    c.restore();
  }
  gesture(need, side, k, land, shake) {
    if (this.mode === 'keys') { this.board(need, side, k, land, shake); return; }
    const c = this.x, bx = (land ? this.w * 0.81 : this.w / 2) + shake, y = land ? this.h * 0.63 : this.h * 0.86, reach = Math.min(land ? 72 : 90, this.w * 0.2);
    let x = bx, down = need === 'hold' ? k > 0.15 && k < 0.92 : k < 0.45;
    if (need === 'swipe') {
      const e = k < 0.15 ? 0 : k < 0.5 ? 1 - Math.pow(1 - (k - 0.15) / 0.35, 3) : 1;
      x = bx + side * lerp(-reach, reach, e);
      down = k > 0.06 && k < 0.7;
      c.strokeStyle = 'rgba(109,255,157,.9)';
      c.lineWidth = 10;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(bx - side * reach, y);
      c.lineTo(bx + side * reach, y);
      c.moveTo(bx + side * (reach - 18), y - 16);
      c.lineTo(bx + side * reach, y);
      c.lineTo(bx + side * (reach - 18), y + 16);
      c.stroke();
    } else if (down) { c.strokeStyle = '#ffcf1a'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 22 + (k % 0.3) * 60, 0, TAU); c.stroke(); }
    this.hand(x, y + (down ? 0 : -14), down ? 0.94 : 1.08, 1);
  }
  wrap(s, x, y, size, max) {
    const c = this.x, lines = [];
    c.font = `700 ${size}px ${FONT}`;
    let line = '';
    for (const q of s.split(' ')) { const n = line ? line + ' ' + q : q; if (c.measureText(n).width > max && line) { lines.push(line); line = q; } else line = n; }
    lines.push(line);
    lines.forEach((l, i) => this.text(l, x, y + i * size * 1.2, size, '#dbe8ff'));
    return y + (lines.length - 0.5) * size * 1.2;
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
