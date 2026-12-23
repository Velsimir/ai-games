import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Builder, inkGroup, vcMat, rbox, toon } from './style.js';

const PI = Math.PI;
const GREEN = 0x5f8a52, ORANGE = 0xe8732a, DARK = 0x343a4a, STEEL = 0x8b93a6, HAZ = 0xffd23d, INKD = 0x1e1b2e, RED = 0xb8381c;
const stripes = (a, b, k = 1.6) => (x, y) => (Math.floor((x + y) * k) % 2 ? a : b);

function group(parent, fn, mat, x = 0, y = 0, z = 0) {
  const b = new Builder();
  fn(b);
  const g = inkGroup(b.build(), mat);
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

const bx = (b, w, h, d, color, x, y, z, o = {}) => b.add(rbox(w, h, d, Math.min(0.12, w / 6, h / 6, d / 6)), color, { p: [x, y, z], rust: 0.45, seed: Math.round(x * 3 + y * 5 + z * 7), ...o });
const cyl = (b, r0, r1, h, color, x, y, z, o = {}, seg = 10) => b.add(new THREE.CylinderGeometry(r0, r1, h, seg), color, { p: [x, y, z], rust: 0.35, ...o });

export function createBossModel(scene) {
  const root = new THREE.Group();
  const mat = vcMat();
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffd23d, fog: false });
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xff7a1a, fog: false });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xfff4c2, fog: false, transparent: true, opacity: 0.9 });
  scene.add(root);

  group(root, (b) => {
    bx(b, 8.8, 1.7, 3.6, DARK, 0, 1.25, -0.1);
    [-1, 1].forEach((sd) => {
      [-1.25, 0.95].forEach((z, k) => {
        b.add(new THREE.TorusGeometry(0.72, 0.42, 8, 16).rotateY(PI / 2), 0x2a2a34, { p: [sd * 4.5, 1.12, z], jit: 0.2, seed: k });
        cyl(b, 0.42, 0.42, 0.3, HAZ, sd * 4.72, 1.12, z, { r: [0, 0, PI / 2] });
      });
      bx(b, 0.9, 0.3, 3.9, ORANGE, sd * 4.4, 2.45, -0.1);
      cyl(b, 0.34, 0.38, 6.4, STEEL, sd * 3.7, 5.2, -1.75, { rust: 0.7 });
      cyl(b, 0.5, 0.42, 0.5, DARK, sd * 3.7, 8.6, -1.75);
    });
    bx(b, 8.2, 2.6, 2.3, GREEN, 0, 4.6, -1.05, { rust: 0.6 });
    for (let k = -3; k <= 3; k++) bx(b, 0.22, 2.7, 0.16, 0x4a6a40, k * 1.1, 4.6, 0.16, { hull: false });
    bx(b, 8.4, 0.34, 2.5, HAZ, 0, 6.0, -1.05, { fn: stripes(HAZ, INKD, 1.3), rust: 0.1 });
    bx(b, 7.6, 1.2, 1.7, GREEN, 0, 6.6, -1.25, { rust: 0.8 });
    bx(b, 8.6, 0.7, 3.5, ORANGE, 0, 3.05, -0.1, { rust: 0.5 });
    bx(b, 7.2, 3.0, 0.25, INKD, 0, 2.0, 1.78, { rust: 0 });
    [-1, 1].forEach((sd) => bx(b, 1.0, 3.0, 0.6, ORANGE, sd * 3.95, 2.0, 1.7));
    bx(b, 9.0, 0.45, 0.6, HAZ, 0, 0.32, 1.85, { fn: stripes(HAZ, INKD, 1.1), rust: 0.1 });
    for (let k = -4; k <= 4; k++) b.add(new THREE.ConeGeometry(0.22, 0.5, 4), STEEL, { p: [k * 0.98, 0.7, 2.0], r: [0, PI / 4, 0], hull: false });
  }, mat);

  const turret = new THREE.Group();
  turret.position.set(0, 3.4, 0.45);
  root.add(turret);
  group(turret, (b) => {
    cyl(b, 1.0, 1.25, 0.55, DARK, 0, 0.25, 0, {}, 12);
    bx(b, 4.6, 2.5, 2.3, ORANGE, 0, 1.75, 0, { rust: 0.45 });
    bx(b, 4.9, 0.36, 2.6, HAZ, 0, 3.16, 0, { fn: stripes(HAZ, INKD, 1.4), rust: 0.1 });
    bx(b, 3.9, 1.15, 0.12, INKD, 0, 2.15, 1.17, { rust: 0 });
    [-1, 1].forEach((sd) => {
      bx(b, 1.85, 0.34, 0.35, DARK, sd * 1.05, 2.82, 1.25, { r: [0, 0, sd * 0.24] });
      bx(b, 0.5, 1.6, 1.2, STEEL, sd * 2.55, 1.6, 0);
      cyl(b, 0.42, 0.42, 0.25, HAZ, sd * 2.85, 1.6, 0, { r: [0, 0, PI / 2] });
    });
    bx(b, 3.6, 0.8, 0.25, DARK, 0, 0.95, 1.18);
    for (let k = -3; k <= 3; k++) b.add(new THREE.ConeGeometry(0.2, 0.42, 4), 0xf3e9c8, { p: [k * 0.5, k % 2 ? 0.78 : 1.12, 1.34], r: [k % 2 ? 0 : PI, PI / 4, 0], hull: false, jit: 0 });
    cyl(b, 0.34, 0.4, 0.3, DARK, 0, 3.45, 0);
  }, mat);
  const eyes = [-1, 1].map((sd) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.5, 0.12), eyeMat);
    m.position.set(sd * 0.95, 2.18, 1.26);
    m.rotation.z = sd * 0.2;
    turret.add(m);
    return m;
  });
  const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.36, 0.36), glowMat);
  beacon.position.set(0, 3.75, 0);
  turret.add(beacon);

  group(root, (b) => {
    [-1, 1].forEach((sd) => {
      [-0.45, 0.45].forEach((dx) => [-0.45, 0.45].forEach((dz) => bx(b, 0.2, 7.6, 0.2, HAZ, sd * 2.9 + dx, 7.2, -1.55 + dz, { rust: 0.5 })));
      for (let y = 4.6; y < 10.5; y += 1.5) {
        bx(b, 1.1, 0.14, 0.14, HAZ, sd * 2.9, y, -1.1, { hull: false });
        bx(b, 1.65, 0.1, 0.1, DARK, sd * 2.9, y + 0.75, -1.08, { r: [0, 0, 0.93 * sd], hull: false });
      }
    });
    bx(b, 7.4, 0.7, 1.2, HAZ, 0, 11.2, -1.55, { fn: stripes(HAZ, INKD, 0.9), rust: 0.15 });
    bx(b, 1.6, 1.3, 1.5, RED, 0, 12.1, -1.6);
  }, mat);

  const arm = new THREE.Group();
  arm.position.set(0, 11.4, -1.3);
  root.add(arm);
  group(arm, (b) => {
    bx(b, 0.55, 0.55, 8.4, HAZ, 0, 0, 4.0, { fn: (x, y, z) => (Math.floor(z * 0.9) % 2 ? HAZ : INKD), rust: 0.1 });
    bx(b, 0.3, 0.3, 5.5, DARK, 0, 0.9, 2.4, { r: [0.2, 0, 0] });
    cyl(b, 0.42, 0.42, 0.7, DARK, 0, 0, 8.3, { r: [0, 0, PI / 2] });
  }, mat);
  const magnet = new THREE.Group();
  arm.add(magnet);
  magnet.position.set(0, -0.2, 8.3);
  group(magnet, (b) => {
    cyl(b, 0.05, 0.05, 2.6, INKD, 0, -1.3, 0, { hull: false }, 5);
    cyl(b, 1.25, 1.45, 0.65, RED, 0, -2.8, 0, {}, 14);
    cyl(b, 1.48, 1.48, 0.16, STEEL, 0, -3.14, 0, {}, 14);
    cyl(b, 0.5, 0.7, 0.4, HAZ, 0, -2.35, 0);
  }, mat);

  const cannons = [-1, 1].map((sd) => {
    const c = new THREE.Group();
    c.position.set(sd * 6.8, 0, 2.4);
    root.add(c);
    group(c, (b) => {
      bx(b, 2.9, 0.55, 0.7, ORANGE, -sd * 1.25, 4.15, -0.9, { r: [0, sd * 0.5, sd * 0.12] });
      bx(b, 0.34, 4.0, 0.34, DARK, 0, 2.4, -0.55);
      bx(b, 1.7, 0.4, 1.4, DARK, 0, 0.4, -0.2);
      cyl(b, 1.05, 1.05, 1.5, sd < 0 ? 0x3f6f8c : RED, 0, 4.85, -0.6, { r: [PI / 2, 0, 0] }, 12);
      cyl(b, 0.52, 0.66, 2.4, STEEL, 0, 4.85, 1.0, { r: [PI / 2, 0, 0], rust: 0.5 }, 12);
      b.add(new THREE.TorusGeometry(0.6, 0.17, 7, 16), HAZ, { p: [0, 4.85, 2.2] });
      b.add(new THREE.CircleGeometry(0.45, 14), INKD, { p: [0, 4.85, 2.21], hull: false, jit: 0 });
      bx(b, 0.5, 0.5, 0.9, HAZ, 0, 5.95, -0.6);
    }, mat);
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), glowMat);
    glow.position.set(0, 4.85, 2.35);
    glow.visible = false;
    c.add(glow);
    const muzzle = new THREE.Object3D();
    muzzle.position.set(0, 4.85, 2.6);
    c.add(muzzle);
    const col = new THREE.Object3D();
    col.position.set(0, 1.25, 0.3);
    c.add(col);
    return { g: c, glow, muzzle, col, side: sd };
  });

  const plates = [-1, 1].map((sd) => {
    const hinge = new THREE.Group();
    hinge.position.set(sd * 3.45, 0, 2.3);
    root.add(hinge);
    const shake = new THREE.Group();
    hinge.add(shake);
    group(shake, (b) => {
      bx(b, 3.25, 3.3, 0.34, STEEL, -sd * 1.7, 2.15, 0, { rust: 0.55 });
      bx(b, 3.3, 0.36, 0.42, HAZ, -sd * 1.7, 3.66, 0, { fn: stripes(HAZ, INKD, 2), rust: 0.1 });
      bx(b, 3.3, 0.36, 0.42, HAZ, -sd * 1.7, 0.66, 0, { fn: stripes(HAZ, INKD, 2), rust: 0.1 });
      bx(b, 0.3, 3.0, 0.44, DARK, -sd * 1.7, 2.15, 0.02);
      [-1.4, 1.4].forEach((dx) => [1.1, 2.15, 3.2].forEach((y) => b.add(new THREE.SphereGeometry(0.12, 6, 5), DARK, { p: [-sd * 1.7 + dx, y, 0.2], hull: false })));
      [-0.95, 0.95].forEach((dx) => bx(b, 0.9, 0.34, 0.3, RED, -sd * 1.7 + dx, 0.95, 0.24));
    }, mat);
    const centre = new THREE.Object3D();
    centre.position.set(-sd * 1.7, 2.2, 0.5);
    hinge.add(centre);
    const cols = [-0.95, 0.95].map((dx) => {
      const o = new THREE.Object3D();
      o.position.set(-sd * 1.7 + dx, 1.45, 0.62);
      hinge.add(o);
      return o;
    });
    return { g: hinge, shake, centre, cols, side: sd };
  });

  const core = new THREE.Group();
  core.position.set(0, 2.2, 1.98);
  root.add(core);
  group(core, (b) => {
    b.add(new THREE.TorusGeometry(1.35, 0.28, 8, 22), DARK, {});
    b.add(new THREE.TorusGeometry(1.75, 0.12, 6, 24), RED, { hull: false });
    for (let k = 0; k < 8; k++) bx(b, 0.3, 0.75, 0.2, HAZ, Math.cos((k / 8) * PI * 2) * 1.75, Math.sin((k / 8) * PI * 2) * 1.55, 0.05, { r: [0, 0, (k / 8) * PI * 2 + PI / 2], hull: false });
  }, mat);
  const heart = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), coreMat);
  heart.scale.z = 0.35;
  core.add(heart);
  const coreCol = new THREE.Object3D();
  coreCol.position.set(0, -1.5, 0.6);
  core.add(coreCol);

  const cracks = new THREE.Group();
  const crackMat = toon({ color: INKD });
  const list = [[-2.6, 6.6, -0.35, 0.7], [1.9, 5.1, 0.28, -0.5], [-1.2, 4.0, 0.28, 0.9], [3.4, 3.1, 1.7, -0.8], [0.4, 6.9, -0.35, 0.3]];
  [2, 3].forEach((stage) => {
    const geos = [];
    list.forEach(([x, y, z, r], i) => {
      if ((i < 2 ? 2 : 3) !== stage) return;
      [[0, 0, r], [0.35, -0.25, r + 1.2], [-0.3, 0.3, r - 0.9]].forEach(([dx, dy, a]) => geos.push(new THREE.BoxGeometry(1.0, 0.09, 0.06).rotateZ(a).translate(x + dx, y + dy, z)));
    });
    const m = new THREE.Mesh(mergeGeometries(geos), crackMat);
    m.userData.stage = stage;
    cracks.add(m);
  });
  root.add(cracks);

  return { root, turret, eyes, beacon, arm, magnet, cannons, plates, core, heart, coreCol, cracks, mats: { eye: eyeMat, core: coreMat, glow: glowMat, body: mat, crack: crackMat } };
}
