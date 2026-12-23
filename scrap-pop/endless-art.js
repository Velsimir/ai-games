import * as THREE from 'three';
import { inkGroup, hullMat } from './style.js';
import { buildCover } from './arena.js';
import { DeckBuilder, deckMat, DECK } from './deck.js';

const PI = Math.PI;
const CONT = [0x3f6f8c, 0xa8452e, 0x6a8a5a, 0xc99a2e];
const YELLOW = 0xf2b01e, DARK = 0x343a4a, RED = 0xc23a26, CREAM = 0xf3e9c8, BRICK = 0x9a4a3a, STEEL = 0x8b93a6, INKD = 0x1e1b2e, TYRE = 0x2e2c3a, WOOD = 0xa9763f;
const ZONE = { crane: 0xb9822a, port: 0x2f7f9e, tank: 0xa8452e, smelter: 0x6f5a94, wheel: 0x4f8a56, depot: 0x9a4a7a, yard: 0x7a7a3f };
const stripe = (a, b, k) => (x, y, z) => (Math.floor((x + z) * k) % 2 ? a : b);
const bands = (a, b, k) => (x, y) => (Math.floor(y * k) % 2 ? a : b);
const zoneOf = (x, z) => {
  if (Math.abs(x) < 12 && Math.abs(z) < 12) return 'crane';
  if (x > 12 && z < -18) return 'wheel';
  if (x < -10 && z < -16) return 'smelter';
  if (x < -18 && z < 16) return 'tank';
  if (x > 12 && z < 18) return 'port';
  return x > 6 ? 'depot' : 'yard';
};

const bx = (b, w, h, d, color, x, y, z, o = {}) => b.add(new THREE.BoxGeometry(w, h, d), color, { p: [x, y, z], jit: 0.07, ...o });
const cy = (b, r0, r1, h, color, x, y, z, o = {}, seg = 8) => b.add(new THREE.CylinderGeometry(r0, r1, h, seg), color, { p: [x, y, z], ...o });

let serial = 0;
function top(b, o, style, color, y = o.y + o.h) {
  serial++;
  const num = ((serial * 7) % 89) + 10;
  b.add(new THREE.PlaneGeometry(o.w - 0.04, o.d - 0.04).rotateX(-PI / 2), color, { p: [o.x, y + 0.012, o.z], hull: false, jit: 0, deck: { x: o.x, z: o.z, w: o.w, d: o.d, style, num: num + (serial % 3 === 0 ? 0 : (serial % 3) - (num % 3)) } });
}
function belly(b, o, color) {
  b.add(new THREE.PlaneGeometry(o.w - 0.1, o.d - 0.1).rotateX(PI / 2), color, { p: [o.x, o.y - 0.012, o.z], hull: false, jit: 0, deck: { x: o.x, z: o.z, w: o.w, d: o.d, style: DECK.grate, num: 11 } });
}

function edges(b, o, th = 0.14, col = 0xffd23d) {
  const y = o.y + o.h - 0.05;
  [-1, 1].forEach((sd) => {
    bx(b, o.w + 0.05, 0.12, th, col, o.x, y, o.z + sd * (o.d / 2 + 0.01), { hull: false, fn: stripe(col, INKD, 1.6) });
    bx(b, th, 0.12, o.d + 0.05, col, o.x + sd * (o.w / 2 + 0.01), y, o.z, { hull: false, fn: stripe(col, INKD, 1.6) });
  });
}

function container(m, f, o, i) {
  const layers = Math.max(1, Math.round(o.h / 2.2));
  const lh = o.h / layers;
  for (let k = 0; k < layers; k++) {
    const col = CONT[((o.color ?? i) + k) % 4];
    const y = k * lh + lh / 2;
    bx(m, o.w, lh - 0.05, o.d, col, o.x, y, o.z, { rust: 0.6, seed: i * 7 + k, grime: k ? 0 : 0.3 });
    const along = o.w >= o.d;
    const L = along ? o.w : o.d, W = along ? o.d : o.w;
    const n = Math.max(2, Math.floor(L / 0.9));
    [-1, 1].forEach((sd) => {
      for (let r = 0; r < n; r++) {
        const t = (r - (n - 1) / 2) * (L / n);
        bx(f, along ? 0.12 : 0.06, lh - 0.3, along ? 0.06 : 0.12, 0x2f4d63, along ? o.x + t : o.x + sd * (W / 2 + 0.02), y, along ? o.z + sd * (W / 2 + 0.02) : o.z + t, { hull: false });
      }
    });
    bx(f, o.w + 0.08, 0.12, o.d + 0.08, INKD, o.x, (k + 1) * lh - 0.08, o.z, { hull: false });
  }
  top(m, o, DECK.ridge, ZONE[zoneOf(o.x, o.z)]);
  edges(f, o);
}

function posts(b, o, col, r = 0.12, inset = 0.3) {
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => cy(b, r, r * 1.2, o.y, col, o.x + sx * (o.w / 2 - inset), o.y / 2, o.z + sz * (o.d / 2 - inset), { rust: 0.5, hull: false }, 5)));
}

function slabArt(m, f, o, i) {
  const zone = ZONE[zoneOf(o.x, o.z)];
  bx(m, o.w, o.h, o.d, 0x565f70, o.x, o.y + o.h / 2, o.z, { rust: 0.7, seed: i * 3 });
  top(m, o, i % 2 ? DECK.plate : DECK.grate, zone);
  belly(f, o, zone);
  edges(f, o);
  if (o.y < 9) posts(m, o, DARK, 0.15);
  else bx(m, o.w - 0.6, 0.45, o.d - 0.6, YELLOW, o.x, o.y - 0.24, o.z, { rust: 0.5, hull: false, fn: stripe(YELLOW, 0x8a6420, 0.8) });
  if (o.y >= 9 && Math.hypot(o.x, o.z) > 8) [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => cy(f, 0.04, 0.04, 14, INKD, o.x + sx * (o.w / 2 - 0.15), o.y + 7, o.z + sz * (o.d / 2 - 0.15), { hull: false }, 3)));
}

function deckArt(m, f, o, i) {
  const zone = ZONE[zoneOf(o.x, o.z)];
  const t = o.y + o.h;
  const along = o.w >= o.d;
  const L = along ? o.w : o.d, W = along ? o.d : o.w;
  if (o.look === 'scaf') {
    bx(m, o.w, 0.18, o.d, WOOD, o.x, t - 0.09, o.z, { rust: 0.3, seed: i });
    top(m, o, DECK.plank, zone);
    belly(f, o, zone);
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => cy(m, 0.09, 0.09, t, STEEL, o.x + sx * (o.w / 2 - 0.2), t / 2, o.z + sz * (o.d / 2 - 0.2), { rust: 0.4, hull: false }, 5)));
    [-1, 1].forEach((sd) => {
      const len = Math.hypot(o.w - 0.4, 3.6);
      bx(f, len, 0.08, 0.08, YELLOW, o.x, 1.9, o.z + sd * (o.d / 2 - 0.2), { r: [0, 0, sd * Math.atan2(3.6, o.w - 0.4)], hull: false });
      bx(f, 0.08, 0.08, o.d - 0.4, STEEL, o.x + sd * (o.w / 2 - 0.2), 2.2, o.z, { hull: false });
      bx(f, o.w - 0.4, 0.08, 0.08, STEEL, o.x, 2.2, o.z + sd * (o.d / 2 - 0.2), { hull: false });
    });
  } else if (o.look === 'over') {
    bx(m, o.w, o.h, o.d, 0x6d6a72, o.x, o.y + o.h / 2, o.z, { rust: 0.35, seed: i });
    top(m, o, DECK.plate, zone);
    belly(f, o, 0x55525c);
    edges(f, o, 0.2, 0xfff4c2);
    [-1, 1].forEach((sd) => {
      bx(m, along ? o.w : 0.24, 0.42, along ? 0.24 : o.d, zone, o.x + (along ? 0 : sd * (W / 2 - 0.2)), o.y - 0.22, o.z + (along ? sd * (W / 2 - 0.2) : 0), { rust: 0.5, hull: false });
      const px = o.x + (along ? sd * (L / 2 - 0.5) : 0), pz = o.z + (along ? 0 : sd * (L / 2 - 0.5));
      bx(m, 0.7, o.y, 0.7, 0x8a8590, px, o.y / 2, pz, { rust: 0.3, seed: sd + 2, grime: 0.4 });
      bx(f, 0.82, 0.3, 0.82, YELLOW, px, 0.5, pz, { hull: false, fn: stripe(YELLOW, INKD, 2.2) });
      bx(m, along ? 0.9 : o.w - 0.2, 0.35, along ? o.d - 0.2 : 0.9, 0x8a8590, px, o.y - 0.55, pz, { hull: false });
    });
  } else {
    const r = Math.min(1.05, W / 2);
    const g = new THREE.CylinderGeometry(r, r, L, 10, 1);
    g.rotateZ(PI / 2);
    if (!along) g.rotateY(PI / 2);
    m.add(g, zone, { p: [o.x, t - r - 0.02, o.z], rust: 0.7, seed: i, jit: 0.1 });
    [-0.46, 0, 0.46].forEach((k) => {
      const tg = new THREE.TorusGeometry(r + 0.04, 0.1, 4, 10);
      if (along) tg.rotateY(PI / 2);
      f.add(tg, CREAM, { p: [o.x + (along ? k * L : 0), t - r - 0.02, o.z + (along ? 0 : k * L)], hull: false, rust: 0.3 });
    });
    const walk = { x: o.x, z: o.z, w: along ? o.w : Math.min(o.w, 2.3), d: along ? Math.min(o.d, 2.3) : o.d };
    bx(m, walk.w, 0.12, walk.d, DARK, o.x, t - 0.06, o.z, { hull: false });
    top(m, { ...walk, y: o.y, h: o.h }, DECK.grate, zone);
    [-0.34, 0.34].forEach((k) => {
      const px = o.x + (along ? k * L : 0), pz = o.z + (along ? 0 : k * L);
      bx(m, along ? 0.4 : W * 0.7, t - r * 1.6, along ? W * 0.7 : 0.4, DARK, px, (t - r * 1.6) / 2, pz, { rust: 0.6, seed: k * 9, hull: false });
    });
  }
}

function busArt(m, f, o, i) {
  const along = o.w >= o.d;
  const L = along ? o.w : o.d, W = along ? o.d : o.w;
  const col = [0xd9a441, 0x4f8a8b, 0xb2362a, 0x5a6f8c][(o.color ?? i) % 4];
  bx(m, o.w, o.h - 0.55, o.d, col, o.x, 0.55 + (o.h - 0.55) / 2, o.z, { rust: 0.75, seed: i * 5, grime: 0.3 });
  top(m, o, DECK.ridge, col);
  [-1, 1].forEach((sd) => {
    const side = (t, y, w, h, c) => bx(f, along ? w : 0.05, h, along ? 0.05 : w, c, o.x + (along ? t : sd * (W / 2 + 0.02)), y, o.z + (along ? sd * (W / 2 + 0.02) : t), { hull: false });
    for (let k = 0; k < 5; k++) side((k - 2) * (L / 5.4), 2.15, L / 6.4, 0.8, k === (i + sd + 3) % 5 ? CREAM : 0x1f2a44);
    side(0, 1.45, L - 0.2, 0.18, CREAM);
    [-0.33, 0.33].forEach((k) => {
      const g = new THREE.CylinderGeometry(0.55, 0.55, 0.3, 9).rotateX(PI / 2);
      if (!along) g.rotateY(PI / 2);
      m.add(g, TYRE, { p: [o.x + (along ? k * L : sd * (W / 2 - 0.05)), 0.55, o.z + (along ? sd * (W / 2 - 0.05) : k * L)], jit: 0.2 });
    });
  });
}

function wallArt(m, f, o, i) {
  const along = o.w >= o.d;
  const L = along ? o.w : o.d;
  const n = Math.max(2, Math.round(L / 3));
  for (let k = 0; k < n; k++) {
    const t = (k - (n - 1) / 2) * (L / n);
    const col = CONT[((o.color ?? i) + k) % 4];
    const w = along ? L / n - 0.06 : o.w, d = along ? o.d : L / n - 0.06;
    bx(m, w, o.h, d, col, o.x + (along ? t : 0), o.h / 2, o.z + (along ? 0 : t), { rust: 0.65, seed: i * 3 + k, grime: 0.35 });
    [-1, 1].forEach((sd) => [-0.3, 0, 0.3].forEach((q) => bx(f, along ? 0.14 : 0.05, o.h - 0.4, along ? 0.05 : 0.14, INKD, o.x + (along ? t + q * (L / n) : sd * (o.w / 2 + 0.02)), o.h / 2, o.z + (along ? sd * (o.d / 2 + 0.02) : t + q * (L / n)), { hull: false })));
  }
  top(m, o, DECK.ridge, ZONE[zoneOf(o.x, o.z)]);
  edges(f, o, 0.1, 0xfff4c2);
}

function heapArt(m, f, o, i) {
  const cols = [0xa8452e, 0x4f8a8b, 0x7d8088, 0xd9a441, 0x5a6f8c, 0x7a3b52];
  bx(m, o.w * 0.86, o.h * 0.8, o.d * 0.86, 0x5a4a44, o.x, o.h * 0.4, o.z, { rust: 0.9, seed: i, hull: false });
  for (let k = 0; k < 11; k++) {
    const u = k / 11;
    const a = k * 2.4 + i;
    bx(k < 6 ? m : f, 1.6 - u * 0.6, 0.45, 0.9, cols[(k + i) % 6], o.x + Math.sin(a) * o.w * 0.36 * (1 - u * 0.6), 0.25 + u * (o.h - 0.3), o.z + Math.cos(a) * o.d * 0.36 * (1 - u * 0.6), { r: [Math.sin(k) * 0.35, a, Math.cos(k * 3) * 0.35], rust: 0.8, seed: k + i, hull: k < 6 });
  }
  f.add(new THREE.TorusGeometry(0.5, 0.2, 5, 9), TYRE, { p: [o.x + 0.6, o.h - 0.1, o.z - 0.3], r: [1.2, i, 0], hull: false, jit: 0.2 });
}

function pillarArt(m, f, o, i) {
  if (o.thin) return;
  bx(m, o.w, o.h, o.d, BRICK, o.x, o.h / 2, o.z, { rust: 0.4, seed: i, grime: 0.35, fn: (x, y) => (Math.floor(y * 2) % 2 ? BRICK : 0x84402f) });
  bx(f, o.w + 0.18, 0.3, o.d + 0.18, CREAM, o.x, o.h - 0.15, o.z, { hull: false });
}

function archArt(m, f, o, i) {
  bx(m, o.w, o.h, o.d, ZONE[zoneOf(o.x, o.z)], o.x, o.y + o.h / 2, o.z, { rust: 0.5, seed: i });
  top(m, o, DECK.plate, ZONE[zoneOf(o.x, o.z)]);
  edges(f, o, 0.1);
  const along = o.w >= o.d;
  bx(f, along ? 2.6 : o.w + 0.1, 0.5, along ? o.d + 0.1 : 2.6, CREAM, o.x, o.y + 0.05, o.z, { hull: false, fn: stripe(CREAM, RED, 1.4) });
}

function rampArt(m, f, r) {
  const n = 16, len = n * 0.6 - 0.6, drop = 4.4 - 0.275;
  const a = Math.atan2(drop, len);
  const along = r.axis === 'x';
  const at = (d) => [along ? r.x + r.sign * d : r.x, along ? r.z : r.z + r.sign * d];
  const [mx, mz] = at(len / 2);
  const full = Math.hypot(len, drop);
  const rot = along ? [0, 0, -r.sign * a] : [r.sign * a, 0, 0];
  bx(m, along ? full : 1.9, 0.22, along ? 1.9 : full, YELLOW, mx, 4.4 - drop / 2 - 0.02, mz, { r: rot, rust: 0.35, seed: 3, fn: stripe(YELLOW, 0x6a5020, 0.9) });
  [-1, 1].forEach((sd) => bx(f, along ? full : 0.12, 0.12, along ? 0.12 : full, INKD, mx + (along ? 0 : sd * 0.9), 4.4 - drop / 2 + 0.14, mz + (along ? sd * 0.9 : 0), { r: rot, hull: false }));
  const [px, pz] = at(len * 0.33);
  bx(m, 0.35, 4.4 - drop * 0.33 - 0.2, 0.35, DARK, px, (4.4 - drop * 0.33 - 0.2) / 2, pz, { rust: 0.5, hull: false });
}

function beamArt(m, f, o, i) {
  const lx = o.w >= o.d;
  bx(m, o.w, o.h, o.d, YELLOW, o.x, o.y + o.h / 2, o.z, { rust: 0.35, seed: i });
  top(m, o, DECK.grate, 0xb9822a);
  edges(f, o, 0.14);
  const L = lx ? o.w : o.d, W = lx ? o.d : o.w;
  [-1, 1].forEach((sd) => {
    const at = (t, y) => [lx ? o.x + t : o.x + sd * W / 2, y, lx ? o.z + sd * W / 2 : o.z + t];
    const p = at(0, o.y - 1.1);
    bx(m, lx ? L : 0.14, 0.14, lx ? 0.14 : L, YELLOW, p[0], p[1], p[2], { hull: false });
    for (let t = -L / 2 + 1; t < L / 2; t += 2) {
      const q = at(t, o.y - 0.55);
      bx(f, 0.12, 1.3, 0.12, YELLOW, q[0], q[1], q[2], { r: [lx ? 0 : (Math.round(t) % 4 ? 0.8 : -0.8), 0, lx ? (Math.round(t) % 4 ? 0.8 : -0.8) : 0], hull: false });
    }
  });
}

function lattice(b, x, z, h, half, col, step = 2.4) {
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => bx(b, 0.3, h, 0.3, col, x + sx * half, h / 2, z + sz * half, { rust: 0.3, seed: sx + sz })));
  for (let y = step; y < h; y += step) {
    [-1, 1].forEach((s) => {
      bx(b, half * 2, 0.14, 0.14, col, x, y, z + s * half, { hull: false });
      bx(b, 0.14, 0.14, half * 2, col, x + s * half, y, z, { hull: false });
    });
  }
  const len = Math.hypot(half * 2, step), a = Math.atan2(step, half * 2);
  for (let y = 0; y < h - step; y += step) {
    const s = Math.round(y / step) % 2 ? 1 : -1;
    bx(b, len, 0.1, 0.1, col, x, y + step / 2, z + half, { r: [0, 0, a * s], hull: false });
    bx(b, len, 0.1, 0.1, col, x, y + step / 2, z - half, { r: [0, 0, -a * s], hull: false });
  }
}

function craneArt(b, o) {
  lattice(b, 0, 0, o.h, 1.35, YELLOW);
  bx(b, 2.4, o.h, 2.4, 0x6a5020, 0, o.h / 2, 0, { rust: 0.6, hull: false });
  bx(b, 4.4, 2.6, 4.4, YELLOW, 0, 23.3, 0, { rust: 0.2 });
  bx(b, 4.5, 1.0, 4.5, 0x1f2a44, 0, 23.8, 0, { hull: false });
  bx(b, 40, 1.1, 1.3, YELLOW, 10, 25.4, 0, { fn: stripe(YELLOW, INKD, 0.55) });
  bx(b, 12, 1.1, 1.3, YELLOW, -14, 25.4, 0);
  bx(b, 4.6, 3, 2.6, RED, -18, 24.4, 0, { rust: 0.4 });
  cy(b, 0.1, 0.5, 8, YELLOW, 0, 29.8, 0, {}, 4);
  bx(b, 26.4, 0.14, 0.14, INKD, 13.2, 29.6, 0, { r: [0, 0, -0.305], hull: false });
  bx(b, 17.4, 0.14, 0.14, INKD, -8.6, 29.6, 0, { r: [0, 0, 0.5], hull: false });
  cy(b, 0.08, 0.08, 7, INKD, 27, 21.4, 0, { hull: false }, 4);
  cy(b, 2.2, 2.5, 1.3, RED, 27, 17.4, 0, { fn: bands(RED, CREAM, 1.5) }, 14);
  [-4.2, 4.2].forEach((dx) => bx(b, 0.5, 0.5, 0.5, 0xff6b35, dx, 11.5, 7.2, { hull: false }));
}

function chimneyArt(b, o) {
  cy(b, 1.45, 1.95, o.h, BRICK, o.x, o.h / 2, o.z, { rust: 0.3, fn: (x, y) => (y > o.h - 7 && Math.floor(y * 0.7) % 2 ? CREAM : BRICK) }, 12);
  cy(b, 1.75, 1.75, 0.7, DARK, o.x, o.h + 0.2, o.z, {}, 12);
  [[0.4, 2, 1.8], [1.8, 4.4, 2.4], [4, 6.6, 3], [6.8, 8.2, 2.4]].forEach(([dx, dy, r], k) => b.add(new THREE.IcosahedronGeometry(r, 0), 0x6a5e80, { p: [o.x + dx, o.h + dy, o.z], jit: 0.12, seed: k }));
}

function furnaceArt(m, f, o) {
  bx(m, o.w, o.h, o.d, BRICK, o.x, o.h / 2, o.z, { rust: 0.35, seed: 4, fn: (x, y) => (Math.floor(y * 2.2) % 2 ? BRICK : 0x87402f) });
  [-3, 0, 3].forEach((dx) => {
    bx(f, 1.8, 2.2, 0.12, INKD, o.x + dx, 1.3, o.z + o.d / 2 + 0.02, { hull: false });
    bx(f, 1.3, 1.5, 0.12, 0xff8a1a, o.x + dx, 1.05, o.z + o.d / 2 + 0.07, { hull: false, jit: 0.3 });
  });
  top(m, o, DECK.plate, ZONE.smelter);
  edges(f, o);
}

function tankArt(b, o) {
  cy(b, 4.15, 4.15, o.h - 0.1, RED, o.x, o.h / 2 - 0.05, o.z, { rust: 0.45, seed: 3, fn: (x, y) => (y > 6 && y < 8 ? CREAM : RED) }, 20);
  bx(b, o.w, 0.14, o.d, STEEL, o.x, o.h - 0.07, o.z, { rust: 0.6 });
  top(b, o, DECK.grate, ZONE.tank);
  edges(b, o);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * PI * 2 + PI / 8;
    cy(b, 0.16, 0.2, 17, CREAM, o.x + Math.cos(a) * 5.7, 8.5, o.z + Math.sin(a) * 5.7, { rust: 0.3 }, 5);
  }
  [13.5, 17].forEach((y) => b.add(new THREE.TorusGeometry(5.7, 0.18, 4, 18).rotateX(PI / 2), CREAM, { p: [o.x, y, o.z] }));
  cy(b, 0.5, 0.5, 4, DARK, o.x - 2.6, o.h + 2, o.z - 2.6);
  b.add(new THREE.SphereGeometry(2, 12, 8), RED, { p: [o.x - 2.6, o.h + 5.5, o.z - 2.6], rust: 0.4 });
}

function wheelArt(b, o) {
  const x = o.x, y = 11, z = o.z - 0.6;
  b.add(new THREE.TorusGeometry(9, 2.1, 8, 28), TYRE, { p: [x, y, z], jit: 0.18 });
  b.add(new THREE.TorusGeometry(6.4, 0.5, 4, 24), YELLOW, { p: [x, y, z + 0.6], fn: stripe(YELLOW, INKD, 0.8) });
  for (let k = 0; k < 6; k++) bx(b, 13, 0.6, 0.5, STEEL, x, y, z + 0.4, { r: [0, 0, (k * PI) / 6], rust: 0.5, seed: k });
  cy(b, 1.7, 1.7, 1.4, RED, x, y, z + 0.6, { r: [PI / 2, 0, 0] }, 14);
  for (let k = 0; k < 20; k++) {
    const a = (k / 20) * PI * 2;
    bx(b, 1.1, 1.4, 3.4, TYRE, x + Math.cos(a) * 11, y + Math.sin(a) * 11, z, { r: [0, 0, a], hull: false, jit: 0.2 });
  }
  bx(b, o.w, o.h, o.d, DARK, o.x, o.h / 2, o.z, { rust: 0.5 });
  top(b, o, DECK.plate, ZONE.wheel);
}

function portGantry(b) {
  [13, 36].forEach((x) => lattice(b, x, 17, 17, 0.8, RED, 3));
  bx(b, 29, 1.3, 1.4, RED, 26, 17.4, 17, { fn: stripe(RED, CREAM, 0.45) });
  bx(b, 3.2, 1.8, 1.8, YELLOW, 29, 16, 17);
  cy(b, 0.06, 0.06, 5, INKD, 29, 12.8, 17, { hull: false }, 4);
  bx(b, 3.6, 1.6, 1.8, CONT[1], 29, 9.6, 17, { rust: 0.6 });
}

function hookArt(b, h) {
  cy(b, 0.045, 0.045, 4.5, INKD, h.x, h.y + 3.35, h.z, { hull: false }, 4);
  bx(b, 0.9, 0.5, 0.5, YELLOW, h.x, h.y + 5.8, h.z, { hull: false });
  bx(b, 0.26, 0.26, 0.26, 0xb8381c, h.x, h.y + 1.06, h.z, { hull: false });
  b.add(new THREE.TorusGeometry(0.36, 0.11, 4, 10), 0x25d8ff, { p: [h.x, h.y + 0.56, h.z], jit: 0 });
  b.add(new THREE.TorusGeometry(0.36, 0.11, 4, 10).rotateY(PI / 2), 0x25d8ff, { p: [h.x, h.y + 0.56, h.z], jit: 0 });
}

function groundMarks(f) {
  const lanes = [[0, 22, 1.2, 22, 0xfff4c2], [-22, -12, 1.2, 20, 0xfff4c2], [22, -18, 1.2, 14, 0xfff4c2], [0, -20, 30, 1.2, 0xfff4c2], [-20, 24, 22, 1.2, 0xffd23d], [24, 27, 16, 1.2, 0xffd23d]];
  lanes.forEach(([x, z, w, d, col]) => {
    const along = w > d, L = along ? w : d;
    for (let t = -L / 2; t < L / 2; t += 2.4) f.add(new THREE.PlaneGeometry(along ? 1.3 : 0.3, along ? 0.3 : 1.3).rotateX(-PI / 2), col, { p: [x + (along ? t : 0), 0.015, z + (along ? 0 : t)], hull: false, jit: 0.2 });
  });
  for (let i = 0; i < 120; i++) {
    const a = i * 2.39996, r = 6 + ((i * 37) % 39);
    const x = Math.sin(a) * r, z = Math.cos(a) * r;
    f.add(new THREE.BoxGeometry(0.3 + (i % 5) * 0.12, 0.1 + (i % 3) * 0.05, 0.2 + (i % 4) * 0.1), [0x7d8088, 0xa8452e, 0x4f8a8b, 0xc99a2e][i % 4], { p: [x, 0.07, z], r: [0, i, (i % 3) * 0.15], rust: 0.8, seed: i, hull: false });
  }
}

export function buildDistricts(world, root) {
  serial = 0;
  const N = 4, size = (world.A * 2) / N;
  const chunks = Array.from({ length: N * N }, (_, i) => ({ m: new DeckBuilder(), f: new DeckBuilder(), x: -world.A + size * (i % N + 0.5), z: -world.A + size * (Math.floor(i / N) + 0.5) }));
  const cell = (v) => Math.max(0, Math.min(N - 1, Math.floor((v + world.A) / size)));
  const at = (x, z) => chunks[cell(x) + cell(z) * N];
  const tall = new DeckBuilder();
  world.solids.forEach((s, i) => {
    const c = at(s.x, s.z), m = c.m, f = c.f;
    if (s.kind === 'cover') buildCover(m, s, i);
    else if (s.kind === 'container') container(m, f, s, i);
    else if (s.kind === 'slab') slabArt(m, f, s, i);
    else if (s.kind === 'deck') deckArt(m, f, s, i);
    else if (s.kind === 'bus') busArt(m, f, s, i);
    else if (s.kind === 'wall') wallArt(m, f, s, i);
    else if (s.kind === 'heap') heapArt(m, f, s, i);
    else if (s.kind === 'pillar') pillarArt(m, f, s, i);
    else if (s.kind === 'arch') archArt(m, f, s, i);
    else if (s.kind === 'beam') beamArt(m, f, s, i);
    else if (s.kind === 'mast') craneArt(tall, s);
    else if (s.kind === 'chimney') chimneyArt(tall, s);
    else if (s.kind === 'furnace') furnaceArt(m, f, s);
    else if (s.kind === 'tank') tankArt(tall, s);
    else if (s.kind === 'wheelbase') wheelArt(tall, s);
  });
  world.map.ramps.forEach((r) => { const c = at(r.x, r.z); rampArt(c.m, c.f, r); });
  portGantry(tall);
  world.hooks.forEach((h) => hookArt(at(h.x, h.z).m, h));
  groundMarks(tall);
  [[-22, 18, 0xffd23d], [22, -10, 0xff6b35], [-42, 43, 0x6a8a5a], [43, 43, 0x3f6f8c], [-43, -2, 0xa8452e], [43, -16, 0xc99a2e]].forEach(([x, z, c], i) => {
    const b = at(x, z).m;
    for (let k = 0; k < 7; k++) bx(b, 2.2 - k * 0.22, 0.6, 1.6 - k * 0.15, k % 2 ? c : 0x7d8088, x + Math.sin(k * 2.4 + i) * 0.7, 0.3 + k * 0.45, z + Math.cos(k * 1.7 + i) * 0.5, { r: [Math.sin(k) * 0.3, k, Math.cos(k * 3) * 0.3], rust: 0.8, seed: k + i, hull: k < 3 });
  });

  const mat = deckMat();
  const list = [];
  const put = (b, hull) => {
    if (!b.fills.length) return null;
    if (!b.hulls.length) b.addHull(new THREE.BoxGeometry(0.001, 0.001, 0.001));
    const g = inkGroup(b.build(), mat, hull);
    root.add(g);
    return g;
  };
  chunks.forEach((c) => {
    const main = put(c.m, true), detail = put(c.f, false);
    list.push({ x: c.x, z: c.z, half: size / 2, hull: main?.userData.hull ?? null, detail });
  });
  put(tall, true);
  world.chunks = list;
  world.hullMat = hullMat;
  return [];
}
