import * as THREE from 'three';
import { Builder, inkGroup, vcMat, rbox } from './style.js';
import { createGround, buildFence, buildCover, addContainer } from './arena.js';
import { MAPS } from './maps.js';

const PI = Math.PI;
const clamp = THREE.MathUtils.clamp;
const CONT = [0x3f6f8c, 0xa8452e, 0x6a8a5a, 0xc99a2e];
export const BODY_R = 0.4;
export const BODY_H = 1.8;
const STEP = 0.3;

function setRect(s) {
  s.x0 = s.x - s.w / 2; s.x1 = s.x + s.w / 2; s.z0 = s.z - s.d / 2; s.z1 = s.z + s.d / 2;
  s.bot = s.y; s.top = s.y + s.h;
  return s;
}

function edges(b, o, col, th = 0.14) {
  const y = o.y + o.h - 0.035;
  [-1, 1].forEach((sd) => {
    b.add(new THREE.BoxGeometry(o.w + 0.04, 0.09, th), col, { p: [o.x, y, o.z + sd * (o.d / 2 - th / 2 + 0.02)], jit: 0.05, hull: false, fn: (x) => (Math.floor(x * 2.5) % 2 ? col : 0x2b2d42) });
    b.add(new THREE.BoxGeometry(th, 0.09, o.d + 0.04), col, { p: [o.x + sd * (o.w / 2 - th / 2 + 0.02), y, o.z], jit: 0.05, hull: false, fn: (x, yy, z) => (Math.floor(z * 2.5) % 2 ? col : 0x2b2d42) });
  });
}

function buildSolid(b, o, i) {
  if (o.kind === 'cover') { buildCover(b, o, i); return; }
  if (o.kind === 'boss') return;
  if (o.kind === 'container') {
    const along = o.w >= o.d;
    addContainer(b, o.x, o.z, !along, along ? o.d : o.w, along ? o.w : o.d, o.h - 0.06, o.y, CONT[(o.color ?? i) % 4], i * 7 + 1, o.h >= 1.8);
    b.add(new THREE.BoxGeometry(o.w - 0.1, 0.06, o.d - 0.1), 0x8b93a6, { p: [o.x, o.y + o.h - 0.035, o.z], rust: 0.5, seed: i, hull: false });
    edges(b, o, 0xffd23d);
    return;
  }
  if (o.kind === 'beam') {
    const lx = o.w >= o.d;
    b.add(rbox(o.w, 0.12, o.d, 0.02), 0xc99a2e, { p: [o.x, o.y + o.h - 0.06, o.z], rust: 0.45, seed: i });
    b.add(rbox(o.w, 0.12, o.d, 0.02), 0xa9802a, { p: [o.x, o.y + 0.06, o.z], rust: 0.5, seed: i + 1 });
    b.add(new THREE.BoxGeometry(lx ? o.w : 0.18, o.h - 0.2, lx ? 0.18 : o.d), 0x8a6a2a, { p: [o.x, o.y + o.h / 2, o.z], rust: 0.6, seed: i + 2 });
    edges(b, o, 0xffd23d, 0.1);
    const L = lx ? o.w : o.d;
    [-0.46, 0.46].forEach((k) => {
      const px = o.x + (lx ? k * L : 0), pz = o.z + (lx ? 0 : k * L);
      b.add(new THREE.CylinderGeometry(0.035, 0.035, 14, 4), 0x2a2a34, { p: [px, o.y + o.h + 7, pz], hull: false, jit: 0 });
    });
    return;
  }
  b.add(rbox(o.w, o.h, o.d, 0.05), 0x6a7380, { p: [o.x, o.y + o.h / 2, o.z], rust: 0.7, seed: i * 3, grime: 0 });
  edges(b, o, 0xffd23d);
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => {
    b.add(new THREE.CylinderGeometry(0.11, 0.14, o.y, 6), 0x3a3f4d, { p: [o.x + sx * (o.w / 2 - 0.25), o.y / 2, o.z + sz * (o.d / 2 - 0.25)], rust: 0.6, seed: sx + sz + 3 });
  }));
}

function buildHook(b, h, A) {
  const side = h.x >= 0 ? 1 : -1;
  const px = side * (A - 0.7);
  const len = Math.abs(px - h.x);
  b.add(new THREE.CylinderGeometry(0.18, 0.24, h.y + 1.4, 7), 0x3a3f4d, { p: [px, (h.y + 1.4) / 2, h.z], rust: 0.6, seed: 2 });
  b.add(new THREE.BoxGeometry(len + 0.5, 0.24, 0.24), 0xc99a2e, { p: [(px + h.x) / 2, h.y + 1.25, h.z], rust: 0.45, seed: 5, fn: (x) => (Math.floor(x * 1.4) % 2 ? 0xc99a2e : 0x2b2d42) });
  b.add(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 5), 0x2a2a34, { p: [h.x, h.y + 0.75, h.z], hull: false });
  b.add(new THREE.SphereGeometry(0.18, 8, 6), 0xb8381c, { p: [h.x, h.y + 0.34, h.z], jit: 0.05 });
  b.add(new THREE.TorusGeometry(0.34, 0.09, 7, 16), 0x25d8ff, { p: [h.x, h.y - 0.1, h.z], jit: 0, rust: 0 });
  b.add(new THREE.TorusGeometry(0.34, 0.09, 7, 16).rotateY(PI / 2), 0x25d8ff, { p: [h.x, h.y - 0.1, h.z], jit: 0, rust: 0 });
}

const lattice = (b, x, z, h, col, seed) => {
  [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => b.add(new THREE.BoxGeometry(0.22, h, 0.22), col, { p: [x + sx * 0.7, h / 2, z + sz * 0.7], rust: 0.4, seed: seed + sx + sz })));
  for (let y = 1; y < h; y += 2.2) {
    b.add(new THREE.BoxGeometry(1.6, 0.14, 0.14), col, { p: [x, y, z + 0.7], hull: false });
    b.add(new THREE.BoxGeometry(2.1, 0.1, 0.1), col, { p: [x, y + 1.1, z + 0.7], r: [0, 0, (y % 4.4 < 2.2 ? 1 : -1) * 0.95], hull: false });
  }
};

function buildDecor(b, o, i) {
  const { x, z, h, type } = o;
  const seed = i * 13 + 3;
  if (type === 'chimney') {
    b.add(new THREE.CylinderGeometry(0.8, 1.2, h, 10), 0x8a4a3a, { p: [x, h / 2, z], rust: 0.5, seed, fn: (px, py) => (py > h - 2.4 && Math.floor(py * 1.3) % 2 ? 0xfff4c2 : 0x8a4a3a) });
    b.add(new THREE.TorusGeometry(0.9, 0.18, 6, 14).rotateX(PI / 2), 0x3a3f4d, { p: [x, h, z] });
    [[0, 1.4, 1.3], [0.9, 2.9, 1.7], [2.2, 4.3, 2.1]].forEach(([dx, dy, r], k) => b.add(new THREE.IcosahedronGeometry(r, 1), 0x5a5068, { p: [x + dx, h + dy, z], jit: 0.15, seed: k }));
  } else if (type === 'stack') {
    const cols = [0x3f6f8c, 0xa8452e, 0x6a8a5a, 0xc99a2e];
    for (let k = 0; k < h; k++) b.add(rbox(6, 2.2, 2.6, 0.08), cols[(k + i) % 4], { p: [x + ((k * 7 + i) % 3 - 1) * 0.6, 1.1 + k * 2.2, z], r: [0, Math.abs(x) > Math.abs(z) ? PI / 2 : 0, 0], rust: 0.6, seed: seed + k });
  } else if (type === 'pile') {
    for (let k = 0; k < 18; k++) {
      const u = k / 18;
      b.add(new THREE.BoxGeometry(2.6 - u * 1.6, 0.9, 1.8 - u), [0xa8452e, 0x4f8a8b, 0x7d8088, 0xd9a441][k % 4], { p: [x + Math.sin(k * 2.4) * (1 - u) * 3, u * h, z + Math.cos(k * 1.7) * (1 - u) * 2], r: [Math.sin(k) * 0.4, k, Math.cos(k * 3) * 0.4], rust: 0.8, seed: k });
    }
  } else if (type === 'mast') {
    lattice(b, x, z, h, 0xc99a2e, seed);
    const dir = x > 0 ? -1 : 1;
    b.add(new THREE.BoxGeometry(11, 0.5, 0.5), 0xc99a2e, { p: [x + dir * 3, h, z], rust: 0.4, seed });
    b.add(new THREE.BoxGeometry(1.8, 1.4, 1.4), 0x3a3f4d, { p: [x - dir * 2.4, h - 0.4, z] });
    b.add(new THREE.CylinderGeometry(0.05, 0.05, h * 0.45, 4), 0x2a2a34, { p: [x + dir * 8, h * 0.78, z], hull: false });
    b.add(new THREE.CylinderGeometry(1, 1.2, 0.6, 12), 0xb8381c, { p: [x + dir * 8, h * 0.55, z] });
  } else if (type === 'gantry') {
    [-11, 11].forEach((dx) => lattice(b, x + dx, z, h, 0xb8381c, seed + dx));
    b.add(new THREE.BoxGeometry(26, 1.1, 1.2), 0xb8381c, { p: [x, h, z], rust: 0.4, seed, fn: (px) => (Math.floor(px * 0.6) % 2 ? 0xb8381c : 0xe9e4d0) });
    b.add(new THREE.BoxGeometry(3, 1.8, 1.8), 0xffd23d, { p: [x + 4, h - 1.4, z], rust: 0.3, seed: 2 });
  } else if (type === 'lamp') {
    b.add(new THREE.CylinderGeometry(0.16, 0.26, h, 8), 0x3a3f4d, { p: [x, h / 2, z] });
    b.add(new THREE.BoxGeometry(2.4, 0.9, 0.6), 0x2b2d42, { p: [x, h + 0.4, z] });
    [-0.7, 0, 0.7].forEach((dx) => b.add(new THREE.SphereGeometry(0.32, 8, 6), 0xfff4b8, { p: [x + dx, h + 0.4, z + (z < -18 ? 0.32 : 0)], jit: 0, hull: false }));
  }
}

function pitTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#14101f';
  g.fillRect(0, 0, 256, 256);
  const ring = (x, y, r, col) => { g.strokeStyle = col; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0.4, 0, PI * 2); g.stroke(); };
  [[80, 90, 50], [180, 170, 40], [190, 60, 24], [70, 200, 28]].forEach(([x, y, r]) => { ring(x, y, r, '#6a4fb0'); ring(x, y, r * 0.66, '#2a9f9f'); ring(x, y, r * 0.34, '#ff9a3a'); });
  g.strokeStyle = '#ffd23d';
  g.lineWidth = 16;
  g.setLineDash([26, 18]);
  g.strokeRect(8, 8, 240, 240);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createWorld(scene) {
  const root = new THREE.Group();
  scene.add(root);
  const mat = vcMat();
  const pitMat = new THREE.MeshBasicMaterial({ map: pitTexture(), polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const world = { name: '', map: null, A: 16, solids: [], movers: [], bouncers: [], hooks: [], pits: [], spawns: [], time: 0 };

  function add(b, parent = root) {
    if (!b.fills.length) return null;
    const g = inkGroup(b.build(), mat);
    parent.add(g);
    return g;
  }

  function unload() {
    root.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
    root.clear();
  }

  world.load = (name) => {
    const map = MAPS[name] ?? MAPS.test;
    unload();
    const A = map.size;
    Object.assign(world, { name: MAPS[name] ? name : 'test', map, A, time: 0, chunks: [], navRects: [] });
    root.add(createGround(A));
    buildFence(A).forEach((b) => add(b));
    world.solids = map.solids.map((s, i) => setRect({ ...s, id: i }));
    world.hooks = map.hooks.map((h) => ({ ...h }));
    world.pits = map.pits.map((p) => setRect({ ...p, y: 0, h: 0 }));
    world.spawns = map.spawns.slice();
    world.navRects = (map.navRects ?? []).map((s) => setRect({ ...s }));
    if (map.custom) map.custom(world, root).forEach((b) => add(b));
    else {
      const chunks = [new Builder(), new Builder(), new Builder(), new Builder()];
      const quad = (x, z) => chunks[(x > 0 ? 1 : 0) + (z > 0 ? 2 : 0)];
      world.solids.forEach((s, i) => buildSolid(quad(s.x, s.z), s, i));
      world.hooks.forEach((h) => buildHook(quad(h.x, h.z), h, A));
      chunks.forEach((b) => add(b));
    }
    const dec = new Builder();
    (map.bridges ?? []).forEach((o, i) => {
      for (let z = o.z - o.d / 2 + 0.3; z < o.z + o.d / 2; z += 0.6) dec.add(new THREE.BoxGeometry(o.w, 0.1, 0.5), (Math.round(z * 3) % 2 ? 0x8a6a4a : 0x9a7a52), { p: [o.x, 0.07, z], rust: 0.4, seed: i + Math.round(z * 5), hull: false });
      [-1, 1].forEach((sd) => dec.add(new THREE.BoxGeometry(0.18, 0.18, o.d + 0.4), 0xffd23d, { p: [o.x + sd * o.w / 2, 0.14, o.z], fn: (x, y, z) => (Math.floor(z * 1.6) % 2 ? 0xffd23d : 0x2b2d42) }));
    });
    (map.decor ?? []).forEach((o, i) => buildDecor(dec, o, i));
    add(dec);
    if (world.pits.length) {
      const lip = new Builder();
      world.pits.forEach((p) => {
        [-1, 1].forEach((sd) => {
          lip.add(new THREE.BoxGeometry(p.w + 0.3, 0.14, 0.2), 0xffe600, { p: [p.x, 0.07, p.z + sd * (p.d / 2 + 0.02)], jit: 0, fn: (x) => (Math.floor(x * 1.8) % 2 ? 0xffe600 : 0xff5a1a) });
          lip.add(new THREE.BoxGeometry(0.2, 0.14, p.d + 0.3), 0xffe600, { p: [p.x + sd * (p.w / 2 + 0.02), 0.07, p.z], jit: 0, fn: (x, y, z) => (Math.floor(z * 1.8) % 2 ? 0xffe600 : 0xff5a1a) });
        });
      });
      add(lip);
    }
    world.pits.forEach((p) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.d), pitMat);
      m.rotation.x = -PI / 2;
      m.position.set(p.x, 0.02, p.z);
      root.add(m);
    });
    world.movers = map.movers.map((m, i) => {
      const s = setRect({ ...m, kind: 'mover', id: 100 + i, from: { x: m.x, y: m.y, z: m.z }, dx: 0, dy: 0, dz: 0 });
      const b = new Builder();
      b.add(rbox(s.w, s.h, s.d, 0.05), 0x4f8a8b, { p: [0, s.h / 2, 0], rust: 0.55, seed: 8 });
      edges(b, { x: 0, y: 0, z: 0, w: s.w, d: s.d, h: s.h }, 0xff6b35);
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => b.add(new THREE.CylinderGeometry(0.03, 0.03, 9, 4), 0x2a2a34, { p: [sx * (s.w / 2 - 0.12), s.h + 4.5, sz * (s.d / 2 - 0.12)], hull: false, jit: 0 })));
      s.mesh = add(b);
      s.mesh.position.set(s.x, s.y, s.z);
      world.solids.push(s);
      return s;
    });
    world.bouncers = map.bouncers.map((q, i) => {
      const s = setRect({ kind: 'bouncer', id: 200 + i, x: q.x, z: q.z, w: q.r * 1.8, d: q.r * 1.8, y: q.y, h: q.h, power: q.power, r: q.r, squash: 0 });
      const b = new Builder();
      [0.14].forEach((y, k) => b.add(new THREE.TorusGeometry(q.r - 0.22, 0.2, 6, 14).rotateX(PI / 2), 0x34343e, { p: [0, y, 0], jit: 0.25, seed: k }));
      b.add(new THREE.CylinderGeometry(q.r * 0.82, q.r * 0.82, 0.1, 16), 0xff6b35, { p: [0, q.h - 0.02, 0], jit: 0.05, rust: 0 });
      b.add(new THREE.TorusGeometry(q.r * 0.45, 0.07, 5, 16).rotateX(PI / 2), 0xfff4c2, { p: [0, q.h + 0.04, 0], jit: 0, hull: false });
      s.mesh = add(b);
      s.mesh.position.set(q.x, q.y, q.z);
      world.solids.push(s);
      return s;
    });
    return world;
  };

  world.lod = (x, z) => {
    for (const c of world.chunks) {
      const d = Math.hypot(Math.max(0, Math.abs(x - c.x) - c.half), Math.max(0, Math.abs(z - c.z) - c.half));
      if (c.hull) c.hull.visible = d < 18;
      if (c.detail) c.detail.visible = d < 24;
    }
  };

  world.pitExit = (x, z) => {
    const p = world.pits.find((q) => x > q.x0 && x < q.x1 && z > q.z0 && z < q.z1);
    if (!p) return null;
    let best = null;
    for (const [ex, ez] of [[p.x0 - 0.2, z], [p.x1 + 0.2, z], [x, p.z0 - 0.2], [x, p.z1 + 0.2]]) {
      const d = Math.hypot(ex - x, ez - z);
      if ((!best || d < best.d) && !world.overPit(ex, ez) && Math.abs(ex) < world.A - 0.9 && Math.abs(ez) < world.A - 0.9) best = { x: ex, z: ez, d };
    }
    return best;
  };

  world.update = (dt) => {
    world.time += dt;
    for (const s of world.movers) {
      const u = 0.5 - 0.5 * Math.cos((world.time / s.period) * PI * 2);
      const x = s.from.x + (s.to.x - s.from.x) * u, y = s.from.y + (s.to.y - s.from.y) * u, z = s.from.z + (s.to.z - s.from.z) * u;
      s.dx = x - s.x; s.dy = y - s.y; s.dz = z - s.z;
      s.x = x; s.y = y; s.z = z;
      setRect(s);
      s.mesh.position.set(x, y, z);
    }
    for (const s of world.bouncers) {
      if (s.squash > 0) {
        s.squash = Math.max(0, s.squash - dt * 3);
        const k = Math.sin(s.squash * 12) * s.squash;
        s.mesh.scale.set(1 + k * 0.25, 1 - k * 0.6, 1 + k * 0.25);
      }
    }
  };

  const hitsRect = (s, x, z, r) => {
    const dx = x - clamp(x, s.x0, s.x1), dz = z - clamp(z, s.z0, s.z1);
    return dx * dx + dz * dz < r * r;
  };

  world.overPit = (x, z) => world.pits.some((p) => x > p.x0 + 0.15 && x < p.x1 - 0.15 && z > p.z0 + 0.15 && z < p.z1 - 0.15);

  world.support = (x, z, maxY, r = BODY_R * 0.8) => {
    let y = world.overPit(x, z) ? -Infinity : 0, solid = null;
    for (const s of world.solids) {
      if (s.top <= maxY && s.top > y && hitsRect(s, x, z, r)) { y = s.top; solid = s; }
    }
    return { y, solid };
  };

  world.pushOutBody = (b) => {
    for (const s of world.solids) {
      if (b.y >= s.top - 0.001 || b.y + BODY_H <= s.bot) continue;
      const cx = clamp(b.x, s.x0, s.x1), cz = clamp(b.z, s.z0, s.z1);
      const dx = b.x - cx, dz = b.z - cz;
      const d = Math.hypot(dx, dz);
      if (d >= BODY_R) continue;
      const rise = s.top - b.y;
      if (b.vy <= 2 && (rise <= STEP || (!b.grounded && rise <= b.ledge)) && !world.solids.some((o) => o !== s && o.bot < s.top + BODY_H && o.top > s.top + 0.01 && hitsRect(o, b.x, b.z, BODY_R * 0.8))) {
        if (rise > STEP) b.grabbed = rise;
        b.y = s.top; b.vy = 0; b.grounded = true; b.on = s;
        continue;
      }
      if (d > 1e-6) { b.x += (dx / d) * (BODY_R - d); b.z += (dz / d) * (BODY_R - d); }
      else {
        const l = b.x - s.x0, r = s.x1 - b.x, tt = b.z - s.z0, bb = s.z1 - b.z;
        const m = Math.min(l, r, tt, bb);
        if (m === l) b.x = s.x0 - BODY_R; else if (m === r) b.x = s.x1 + BODY_R; else if (m === tt) b.z = s.z0 - BODY_R; else b.z = s.z1 + BODY_R;
      }
    }
    const lim = world.A - 0.5 - BODY_R;
    b.x = clamp(b.x, -lim, lim);
    b.z = clamp(b.z, -lim, lim);
  };

  world.moveBody = (b, dt) => {
    const n = Math.max(1, Math.ceil(Math.max(Math.hypot(b.vx, b.vz) * dt / 0.15, Math.abs(b.vy) * dt / 0.25)));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      const prevY = b.y;
      b.x += b.vx * h;
      b.z += b.vz * h;
      world.pushOutBody(b);
      if (b.grounded && b.vy <= 0) {
        const s = world.support(b.x, b.z, b.y + STEP);
        if (s.y >= b.y - 0.35) { b.y = s.y; b.on = s.solid; b.vy = 0; }
        else { b.grounded = false; b.on = null; }
        continue;
      }
      b.grounded = false; b.on = null;
      b.y += b.vy * h;
      if (b.vy <= 0) {
        const s = world.support(b.x, b.z, Math.max(prevY, b.y) + 0.02);
        if (s.y > -Infinity && b.y <= s.y && prevY >= s.y - 0.05) { b.impact = -b.vy; b.y = s.y; b.vy = 0; b.grounded = true; b.on = s.solid; }
      } else {
        for (const s of world.solids) {
          if (prevY + BODY_H <= s.bot + 0.01 && b.y + BODY_H > s.bot && hitsRect(s, b.x, b.z, BODY_R * 0.8)) { b.y = s.bot - BODY_H; b.vy = 0; b.bonk = true; }
        }
      }
      if (b.y < -0.05 && !b.grounded) {
        const p = world.pits.find((q) => b.x > q.x0 - 0.2 && b.x < q.x1 + 0.2 && b.z > q.z0 - 0.2 && b.z < q.z1 + 0.2);
        if (p) { b.x = clamp(b.x, p.x0 + 0.2, p.x1 - 0.2); b.z = clamp(b.z, p.z0 + 0.2, p.z1 - 0.2); }
      }
    }
  };

  world.blocked = (p) => {
    const A = world.A;
    if (Math.abs(p.x) > A - 0.4 || Math.abs(p.z) > A - 0.4 || p.y < 0 || p.y > 30) return true;
    for (const s of world.solids) {
      if (p.y > s.bot && p.y < s.top && p.x > s.x0 && p.x < s.x1 && p.z > s.z0 && p.z < s.z1) return true;
    }
    return false;
  };

  world.los = (a, b, pad = 0) => {
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    for (const s of world.solids) {
      let t0 = 0, t1 = 1, miss = false;
      const axes = [[a.x, dx, s.x0 - pad, s.x1 + pad], [a.y, dy, s.bot - pad, s.top + pad], [a.z, dz, s.z0 - pad, s.z1 + pad]];
      for (const [o, d, lo, hi] of axes) {
        if (Math.abs(d) < 1e-9) { if (o < lo || o > hi) { miss = true; break; } continue; }
        let u = (lo - o) / d, v = (hi - o) / d;
        if (u > v) { const k = u; u = v; v = k; }
        t0 = Math.max(t0, u); t1 = Math.min(t1, v);
        if (t0 > t1) { miss = true; break; }
      }
      if (!miss) return false;
    }
    return true;
  };

  const blockers = (level) => {
    const list = world.solids.filter((s) => s.kind !== 'step' && s.bot < level + 2 && s.top > level + 0.3);
    return level < 0.3 ? list.concat(world.pits, world.navRects) : list;
  };

  const segHits = (ax, az, bx, bz, s, r) => {
    const dx = bx - ax, dz = bz - az;
    let t0 = 0, t1 = 1;
    for (const [o, d, lo, hi] of [[ax, dx, s.x0 - r, s.x1 + r], [az, dz, s.z0 - r, s.z1 + r]]) {
      if (Math.abs(d) < 1e-9) { if (o <= lo || o >= hi) return Infinity; continue; }
      let u = (lo - o) / d, v = (hi - o) / d;
      if (u > v) { const k = u; u = v; v = k; }
      t0 = Math.max(t0, u); t1 = Math.min(t1, v);
      if (t0 >= t1) return Infinity;
    }
    return t0;
  };

  world.clearOf = (x, z, level, r) => {
    const lim = world.A - 0.6 - r;
    if (Math.abs(x) > lim || Math.abs(z) > lim) return false;
    return blockers(level).every((s) => !(x > s.x0 - r && x < s.x1 + r && z > s.z0 - r && z < s.z1 + r));
  };

  const viaBridge = (from, to) => {
    let row = null, rd = Infinity;
    for (const b of world.map?.bridges ?? []) {
      const z0 = b.z - b.d / 2, z1 = b.z + b.d / 2;
      const inside = from.z > z0 - 0.1 && from.z < z1 + 0.1 && Math.abs(from.x - b.x) < b.w / 2;
      const south = from.z >= z1 - 0.1 && to.z <= z0 + 0.1, north = from.z <= z0 + 0.1 && to.z >= z1 - 0.1;
      if (!inside && !south && !north) continue;
      const d = inside ? -1 : Math.min(Math.abs(from.z - z0), Math.abs(from.z - z1)) * 100 + Math.abs(from.x - b.x) + Math.abs(to.x - b.x);
      if (d < rd) { rd = d; row = { b, z0, z1, inside }; }
    }
    if (!row) return null;
    const { b, z0, z1, inside } = row;
    const down = to.z < from.z;
    const aligned = Math.abs(from.x - b.x) < 0.6;
    if (!inside && !aligned) return { x: b.x, z: down ? z1 + 1.1 : z0 - 1.1 };
    return { x: b.x, z: down ? z0 - 1.3 : z1 + 1.3 };
  };

  world.steer = (from, to, level, r = 0.75) => {
    const via = level < 0.3 ? viaBridge(from, to) : null;
    if (via) to = via;
    let first = null, ft = Infinity;
    for (const s of via ? blockers(level).filter((q) => !world.pits.includes(q)) : blockers(level)) {
      const k = segHits(from.x, from.z, to.x, to.z, s, r);
      if (k < ft) { ft = k; first = s; }
    }
    if (!first) return to;
    const e = r + 0.3;
    let best = null, bd = Infinity;
    for (const [cx, cz] of [[first.x0 - e, first.z0 - e], [first.x1 + e, first.z0 - e], [first.x0 - e, first.z1 + e], [first.x1 + e, first.z1 + e]]) {
      const lim = world.A - 0.6 - r;
      if (Math.abs(cx) > lim || Math.abs(cz) > lim) continue;
      if (Math.hypot(cx - from.x, cz - from.z) < 0.35) continue;
      let d = Math.hypot(cx - from.x, cz - from.z) + Math.hypot(to.x - cx, to.z - cz);
      if (segHits(from.x, from.z, cx, cz, first, r) < Infinity) d += 100;
      if (segHits(cx, cz, to.x, to.z, first, r) < Infinity) d += Math.hypot(first.w, first.d);
      if (d < bd) { bd = d; best = { x: cx, z: cz }; }
    }
    return best ?? to;
  };

  world.pushOutBot = (p, level, r) => {
    for (const s of blockers(level)) {
      const cx = clamp(p.x, s.x0, s.x1), cz = clamp(p.z, s.z0, s.z1);
      const dx = p.x - cx, dz = p.z - cz;
      const d = Math.hypot(dx, dz);
      if (d >= r) continue;
      if (d > 1e-6) { p.x += (dx / d) * (r - d); p.z += (dz / d) * (r - d); }
      else {
        const l = p.x - s.x0, rr = s.x1 - p.x, tt = p.z - s.z0, bb = s.z1 - p.z;
        const m = Math.min(l, rr, tt, bb);
        if (m === l) p.x = s.x0 - r; else if (m === rr) p.x = s.x1 + r; else if (m === tt) p.z = s.z0 - r; else p.z = s.z1 + r;
      }
    }
    const lim = world.A - 0.5 - r;
    p.x = clamp(p.x, -lim, lim);
    p.z = clamp(p.z, -lim, lim);
  };

  return world;
}
