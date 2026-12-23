import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Builder, inkGroup, toon, rrShape, extrude, lathe, tube, glassV } from './style.js';

const PI = Math.PI;
const DARK = 0x3a4152, COPPER = 0xb9703a, HAZARD = 0xe9b92f, INKD = 0x1e1b2e;

const D = [
  { hipX: 0.45, hipY: 1.0, legL: 1.0, shX: 1.2, shY: 4.0, headY: 4.45, headS: 1, armS: [1, 1], y0: 1.28, y1: 4.45, rad: 0.96, zs: 0.5, dockY: 2.9, dockH: 3.25, dockW: 1.0, swing: 0.55, armSwing: 0.5, steel: 0x51657f, acc: 0xb5532a, bucket: 0xb9c3cf, name: 'boiler' },
  { hipX: 0.32, hipY: 2.05, legL: 2.05, shX: 0.9, shY: 4.3, headY: 4.65, headS: 0.86, armS: [0.85, 1.3], y0: 2.1, y1: 4.65, rad: 0.62, zs: 0.6, dockY: 3.3, dockH: 2.2, dockW: 0.8, swing: 0.4, armSwing: 0.45, steel: 0x4f8a7a, acc: 0xd9a441, bucket: 0xe0d8c0, name: 'tall' },
  { hipX: 0.82, hipY: 0.42, legL: 0, shX: 1.42, shY: 2.75, headY: 3.0, headS: 1.05, armS: [1.1, 0.65], y0: 0.8, y1: 3.0, rad: 1.15, zs: 0.38, dockY: 1.95, dockH: 2.0, dockW: 1.0, swing: 0.05, armSwing: 0.4, steel: 0xb5ad96, acc: 0x3f6f8c, bucket: 0x8aa0b8, name: 'squat', track: true },
];

const T = {};
const ALT = [null, 0x6b6a8a, 0x5a7a58];

function ringH(R, r, rs = 5, ts = 16) { return new THREE.TorusGeometry(R, r, rs, ts).rotateX(PI / 2); }

function buildTorso(d) {
  const b = new Builder();
  const { y0, y1, rad: r, zs } = d;
  b.add(lathe([[0.001, y0], [r * 0.65, y0], [r * 0.88, y0 + 0.1], [r * 0.97, y0 + 0.32], [r, y0 + 0.6], [r, y1 - 0.55], [r * 0.94, y1 - 0.3], [r * 0.73, y1 - 0.13], [r * 0.4, y1 - 0.03], [0.001, y1]], 14), d.steel, { s: [1, 1, zs], rust: 0.8, seed: 1, jit: 0.1, grime: 0.35, grimeH: y1 * 0.6 });
  [0.2, 0.55, 0.9].forEach((f, i) => b.add(ringH(r * 1.015, 0.05, 4, 16), i === 1 ? 0x9a4a24 : DARK, { p: [0, y0 + (y1 - y0) * f, 0], s: [1, 1, zs], rust: 0.5, seed: i, hull: false }));
  const zF = r * zs - 0.01;
  b.add(extrude(rrShape(d.dockW, d.dockH, 0.26), 0.12, 0.03, 4), d.acc, { p: [0, d.dockY, zF], rust: 0.3, seed: 4, jit: 0.15 });
  b.add(extrude(rrShape(d.dockW - 0.26, d.dockH - 0.25, 0.2), 0.1, 0.02, 4), INKD, { p: [0, d.dockY, zF + 0.06], jit: 0.05, hull: false });
  for (let k = 0; k < 3; k++) [-1, 1].forEach((sd) => b.add(new THREE.SphereGeometry(0.045, 4, 3), 0xd8c9a0, { p: [sd * (d.dockW / 2 - 0.1), d.dockY - d.dockH / 2 + 0.3 + k * (d.dockH - 0.6) / 2, zF + 0.1], jit: 0.2, hull: false }));
  if (d.name !== 'tall') {
    b.add(extrude(rrShape(0.42, 0.56, 0.06), 0.05, 0.015, 3), 0x4f8a8b, { p: [-(r * 0.74), d.dockY - 0.6, zF], r: [0, 0, 0.1], rust: 0.5, seed: 9, hull: false });
    b.add(new THREE.CylinderGeometry(0.17, 0.17, 0.07, 10).rotateX(PI / 2), 0x2a2a34, { p: [r * 0.75, d.dockY + 0.6, zF], hull: false });
    b.add(new THREE.CylinderGeometry(0.135, 0.135, 0.02, 10).rotateX(PI / 2), 0xf3e9c8, { p: [r * 0.75, d.dockY + 0.6, zF + 0.04], hull: false, jit: 0 });
    b.add(new THREE.BoxGeometry(0.02, 0.12, 0.01), 0xb8381c, { p: [r * 0.75, d.dockY + 0.63, zF + 0.055], r: [0, 0, -0.7], hull: false, jit: 0 });
  } else {
    b.add(ringH(0.5, 0.17, 5, 12), 0x3a3a46, { p: [0, d.y0 + 0.05, 0], s: [1, 1, 0.6], jit: 0.2, hull: false });
    b.add(lathe([[0.001, 0], [0.3, 0], [0.34, 0.1], [0.34, 0.5], [0.001, 0.55]], 10), d.acc, { p: [0, d.y1 - 0.05, 0], s: [1, 1, 0.6], rust: 0.4, seed: 5 });
  }
  if (d.name === 'boiler') {
    b.add(tube([[0.72, 1.5, 0.45], [0.8, 2.2, 0.48], [0.7, 2.9, 0.47], [0.72, 3.3, 0.46]], 0.055, 10, 4), COPPER, { rust: 0.3, seed: 3, hull: false });
    b.add(ringH(0.62, 0.2, 5, 14), 0x3a3a46, { p: [0, 1.2, 0], s: [1, 1, 0.55], jit: 0.2 });
  }
  b.add(lathe([[0.001, 0], [0.11, 0], [0.11, 0.85], [0.17, 0.95], [0.17, 1.0], [0.001, 1.0]], 6), DARK, { p: [r * 0.55, y1 - 0.25, -0.25], rust: 0.6, seed: 2 });
  [-1, 1].forEach((sd) => b.add(new THREE.SphereGeometry(0.26, 6, 4), DARK, { p: [sd * d.shX, d.shY, 0] }));
  return b.build();
}

function headBucket(b, d) {
  b.add(lathe([[0.55, 0.28], [0.52, 0.4], [0.46, 0.78], [0.4, 0.92], [0.2, 0.99], [0.001, 1.0]], 12), d.bucket, { s: [1, 1, 0.85], rust: 0.5, seed: 6, jit: 0.1, grime: 0.2, grimeH: 1 });
  b.add(ringH(0.57, 0.045, 4, 14), 0xd8dde3, { p: [0, 0.3, 0], s: [1, 1, 0.85], hull: false });
  b.add(new THREE.TorusGeometry(0.34, 0.025, 4, 10, PI), DARK, { p: [0, 0.97, 0], hull: false });
  b.add(new THREE.TorusGeometry(0.235, 0.06, 5, 10), 0x2a2a34, { p: [-0.2, 0.56, 0.4], hull: false });
  b.add(new THREE.TorusGeometry(0.17, 0.05, 5, 10), 0x2a2a34, { p: [0.24, 0.58, 0.4], hull: false });
  b.add(tube([[0.12, 0.98, 0], [0.2, 1.3, 0], [-0.04, 1.65, 0], [0.1, 2.0, 0]], 0.02, 10, 3), DARK, { jit: 0 });
  b.add(new THREE.SphereGeometry(0.08, 5, 4), 0xff6b35, { p: [0.1, 2.03, 0], jit: 0, hull: false });
}

function headCyclops(b, d) {
  b.add(lathe([[0.001, 0.2], [0.46, 0.22], [0.62, 0.45], [0.64, 0.72], [0.54, 1.02], [0.28, 1.18], [0.001, 1.22]], 14), d.bucket, { s: [1, 1, 0.85], rust: 0.45, seed: 6, jit: 0.1 });
  b.add(new THREE.TorusGeometry(0.36, 0.1, 6, 16), 0x2a2a34, { p: [0, 0.66, 0.53], hull: false });
  b.add(new THREE.CylinderGeometry(0.66, 0.74, 0.12, 14, 1, false, -PI / 2, PI), d.acc, { p: [0, 1.04, 0.34], r: [0.2, 0, 0], s: [1.05, 1, 0.95], rust: 0.3, seed: 3 });
  b.add(tube([[0.36, 1.05, 0], [0.62, 1.4, 0], [0.74, 1.66, 0]], 0.05, 6, 4), DARK, { jit: 0 });
  const dish = { p: [0.8, 1.76, 0], r: [1.15, 0, -0.45] };
  b.add(lathe([[0.001, 0], [0.26, 0.04], [0.52, 0.2], [0.46, 0.23], [0.24, 0.11], [0.001, 0.08]], 14), 0xc9c2b0, { ...dish, rust: 0.35, seed: 11 });
  b.add(tube([[0.8, 1.76, 0.05], [0.72, 1.9, 0.34]], 0.025, 2, 3), DARK, { hull: false, jit: 0 });
  b.add(new THREE.SphereGeometry(0.09, 6, 4), 0xff6b35, { p: [0.72, 1.92, 0.36], jit: 0, hull: false });
}

function headScreen(b, d) {
  b.add(extrude(rrShape(1.72, 0.82, 0.16), 0.66, 0.05, 4), d.bucket, { p: [0, 0.66, 0], rust: 0.45, seed: 6, jit: 0.1 });
  b.add(extrude(rrShape(1.42, 0.56, 0.1), 0.06, 0.015, 4), INKD, { p: [0, 0.68, 0.34], jit: 0.04, hull: false });
  [-0.5, -0.17, 0.17, 0.5].forEach((x, i) => b.add(new THREE.CylinderGeometry(0.055, 0.055, 0.07, 8).rotateX(PI / 2), i % 2 ? HAZARD : 0xb8381c, { p: [x, 0.32, 0.35], jit: 0, hull: false }));
  [-1, 1].forEach((sd) => {
    b.add(tube([[sd * 0.78, 0.86, 0], [sd * 1.14, 0.98, 0], [sd * 1.22, 1.38, 0], [sd * 1.22, 1.76, 0]], 0.13, 10, 6), COPPER, { rust: 0.45, seed: 5 + sd });
    b.add(new THREE.CylinderGeometry(0.21, 0.16, 0.18, 8), DARK, { p: [sd * 1.22, 1.82, 0], jit: 0.1 });
  });
}

const HEADS = [headBucket, headCyclops, headScreen];

function buildHead(d, v) {
  const b = new Builder();
  b.add(ringH(0.3, 0.07, 4, 8), DARK, { p: [0, 0.1, 0], hull: false });
  HEADS[v](b, d);
  return b.build();
}

function buildLeg(d) {
  const b = new Builder();
  const L = d.legL;
  b.add(new THREE.SphereGeometry(0.2, 6, 5), DARK, { jit: 0.1, hull: false });
  b.add(tube([[0, -0.05, 0], [0.02, -0.3 * L, 0.05], [0, -0.55 * L, 0]], 0.1, 6, 5), d.name === 'tall' ? d.acc : COPPER, { rust: 0.5, seed: 5 });
  b.add(new THREE.SphereGeometry(0.17, 6, 5), DARK, { p: [0, -0.55 * L, 0], hull: false });
  const sh = L - 0.12 - 0.55 * L;
  b.add(new THREE.CylinderGeometry(0.085, 0.085, sh, 6), 0x6a7380, { p: [0, -0.55 * L - sh / 2, 0], rust: 0.5, seed: 8 });
  const pts = [];
  for (let k = 0; k <= 14; k++) { const a = (k / 14) * PI * 4; pts.push([Math.cos(a) * 0.14, -(L - 0.42) - (k / 14) * 0.26, Math.sin(a) * 0.14]); }
  b.add(tube(pts, 0.018, 24, 3), 0xc9c2b0, { hull: false, jit: 0.1 });
  b.add(new THREE.SphereGeometry(1, 7, 5), 0x2f3340, { p: [0, -(L - 0.12), 0.12], s: [0.3, 0.15, 0.46], jit: 0.15 });
  return b.build();
}

function buildTrack(d) {
  const b = new Builder();
  const g = extrude(rrShape(1.5, 0.8, 0.4), 0.5, 0.05, 6).rotateY(PI / 2);
  b.add(g, 0x2f3340, { jit: 0.1, fn: (x, y, z) => (Math.floor(z * 7) % 2 ? 0x2f3340 : 0x454b5c) });
  [-0.55, 0.55].forEach((z) => b.add(new THREE.CylinderGeometry(0.24, 0.24, 0.56, 8).rotateZ(PI / 2), d.acc, { p: [0, 0, z], rust: 0.4, seed: 2, hull: false }));
  return b.build();
}

function buildArm() {
  const b = new Builder();
  b.add(new THREE.SphereGeometry(0.42, 8, 4, 0, PI * 2, 0, PI / 2), 0xb5532a, { p: [0, 0.02, 0], s: [1, 0.8, 1], rust: 0.5, seed: 12, jit: 0.12 });
  b.add(new THREE.CylinderGeometry(0.12, 0.12, 0.85, 6), DARK, { p: [0, -0.5, 0], rust: 0.4, seed: 2 });
  b.add(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 5), 0xd8dde3, { p: [0, -1.05, 0], jit: 0.05, hull: false });
  b.add(new THREE.SphereGeometry(0.17, 6, 5), 0x2a2a34, { p: [0, -1.22, 0], hull: false });
  b.add(new THREE.CylinderGeometry(0.11, 0.1, 0.78, 6), 0x6a7380, { p: [0, -1.6, 0], rust: 0.5, seed: 4, fn: (x, y) => (y < -1.45 && y > -1.6 ? HAZARD : 0x6a7380) });
  b.add(new THREE.TorusGeometry(0.24, 0.055, 4, 8, PI * 0.95), 0xc9c2b0, { p: [-0.18, -2.15, 0], r: [0, 0, PI / 2], rust: 0.3, seed: 6 });
  b.add(new THREE.TorusGeometry(0.24, 0.055, 4, 8, PI * 0.95), 0xc9c2b0, { p: [0.18, -2.15, 0], r: [0, 0, -PI / 2], rust: 0.3, seed: 7 });
  return b.build();
}

const numCache = new Map();
function numMat(n, inkCol) {
  const k = `${n}|${inkCol}`;
  if (!numCache.has(k)) {
    const c = document.createElement('canvas');
    c.width = 96; c.height = 112;
    const g = c.getContext('2d');
    g.fillStyle = '#2b2d42';
    g.beginPath();
    g.roundRect(4, 4, 88, 104, 14);
    g.fill();
    g.lineWidth = 6;
    g.strokeStyle = '#14101f';
    g.stroke();
    g.font = '900 72px Impact, "Arial Black", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 9;
    g.strokeStyle = '#14101f';
    g.strokeText(String(n), 48, 60);
    g.fillStyle = inkCol;
    g.fillText(String(n), 48, 60);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    numCache.set(k, new THREE.MeshBasicMaterial({ map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }));
  }
  return numCache.get(k);
}

function templates(v, pal) {
  const key = `${v}_${pal}`;
  if (T[key]) return T[key];
  const d = pal && ALT[pal] && v !== 2 ? { ...D[v], steel: v === 1 ? [0, 0x6a7ab0, 0x7a8a4a][pal] : ALT[pal] } : D[v];
  T[key] = { d, torso: buildTorso(d), head: buildHead(d, v), leg: d.track ? buildTrack(d) : buildLeg(d), arm: buildArm() };
  if (!T.shared) {
    const lampSets = [
        [new THREE.SphereGeometry(0.18, 8, 6).translate(-0.2, 0.56, 0.42), new THREE.SphereGeometry(0.12, 8, 6).translate(0.24, 0.58, 0.43)],
        [new THREE.SphereGeometry(0.29, 12, 8).translate(0, 0.66, 0.42)],
        [new THREE.BoxGeometry(0.42, 0.22, 0.1).rotateZ(-0.2).translate(-0.36, 0.73, 0.38), new THREE.BoxGeometry(0.42, 0.22, 0.1).rotateZ(0.2).translate(0.36, 0.73, 0.38)],
    ];
    T.shared = {
      lamps: lampSets.map((l) => (l.length > 1 ? mergeGeometries(l) : l[0])),
      capGeo: new THREE.CylinderGeometry(0.19, 0.19, 1, 12, 1, true),
      ringGeo: new THREE.TorusGeometry(0.19, 0.04, 5, 12).rotateX(PI / 2),
      ringMat: toon({ color: 0x2a2a34 }),
      plane: new THREE.PlaneGeometry(1, 1),
    };
  }
  return T[key];
}

const LAMP_MATS = {
  walk: new THREE.MeshBasicMaterial({ color: 0xff3a1a, fog: false }),
  on: new THREE.MeshBasicMaterial({ color: 0xffd23d, fog: false }),
  off: new THREE.MeshBasicMaterial({ color: 0x5a2a10, fog: false }),
};

export const VARIANTS = D.length;

export function createRobotRig(S, BASE, v = 0, num = 0, pal = 0) {
  const t = templates(v, pal);
  const sh = T.shared;
  const d = t.d;
  const mat = toon({ vc: true });
  mat.color.setRGB(1, 1, 1).multiplyScalar(0.9 + Math.random() * 0.15);
  const body = new THREE.Group();
  body.scale.setScalar(S);
  const mk = (tp, x, y, z) => {
    const g = inkGroup(tp, mat);
    g.position.set(x, y, z);
    body.add(g);
    return g;
  };
  const torso = mk(t.torso, 0, 0, 0);
  const head = mk(t.head, 0, d.headY, 0);
  head.scale.setScalar(d.headS);
  const legL = mk(t.leg, -d.hipX, d.hipY, 0);
  const legR = mk(t.leg, d.hipX, d.hipY, 0);
  const armL = mk(t.arm, -d.shX, d.shY, 0);
  const armR = mk(t.arm, d.shX, d.shY, 0);
  armL.scale.set(d.armS[0], d.armS[1], d.armS[0]);
  armR.scale.set(-d.armS[0], d.armS[1], d.armS[0]);
  const lamp = new THREE.Mesh(sh.lamps[v], LAMP_MATS.walk);
  head.add(lamp);
  if (num && v !== 1) {
    const dec = new THREE.Mesh(sh.plane, numMat(num, v === 2 ? '#ffd23d' : '#ffffff'));
    const sz = v === 2 ? [0.5, 0.58] : [0.4, 0.46];
    dec.scale.set(sz[0], sz[1], 1);
    dec.position.set(-(d.rad * 0.74), d.dockY - 0.6, d.rad * d.zs + 0.04);
    torso.add(dec);
    dec.rotation.z = 0.1;
  }
  const cap = new THREE.Group();
  const glass = new THREE.Mesh(sh.capGeo, glassV);
  glass.renderOrder = 2;
  const ringB = new THREE.Mesh(sh.ringGeo, sh.ringMat);
  const ringT = new THREE.Mesh(sh.ringGeo, sh.ringMat);
  cap.add(glass, ringB, ringT);
  let proxy = null;
  const rig = {
    body, mat, tier: 0, isThrower: false, parts: [torso, head, legL, legR, armL, armR], legs: [legL, legR], arms: [armL, armR], head, torso, lamp, cap, glass, ringB, ringT,
    len: 0, lean: 0, sparkT: 0, S, BASE, state: -1, variant: v, capZ: 0,
    setLen(n, SP, snap) {
      const target = Math.max(0.5, n);
      rig.len = snap || rig.len === 0 ? target : rig.len + (target - rig.len) * 0.3;
      const h = rig.len * SP + 0.06;
      glass.scale.set(1, h, 1);
      glass.position.y = BASE + ((rig.len - 1) * SP) / 2;
      ringB.position.y = BASE - SP * 0.5 - 0.02;
      ringT.position.y = BASE + (rig.len - 1) * SP + SP * 0.5 + 0.02;
      glass.position.z = ringB.position.z = ringT.position.z = rig.capZ;
    },
    lod(tier) {
      if (tier === rig.tier) return;
      rig.tier = tier;
      if (tier === 2 && !proxy) {
        proxy = inkGroup(proxyParts(v, pal, rig.isThrower), mat, false);
        body.add(proxy);
      }
      rig.parts.forEach((m) => {
        m.visible = tier < 2 && !(rig.isThrower && m === armR);
        if (m.userData.hull) m.userData.hull.visible = tier === 0;
      });
      if (proxy) proxy.visible = tier === 2;
      glass.visible = ringB.visible = ringT.visible = tier < 2;
    },
    setState(w) {
      rig.state = w;
      const m = w === -1 ? LAMP_MATS.walk : w === 1 ? LAMP_MATS.on : LAMP_MATS.off;
      lamp.material = m;
      mat.emissive.setHex(w === 1 ? 0xff9a00 : 0x000000);
      mat.emissiveIntensity = w === 1 ? 0.55 : 1;
    },
    animate(dt, phase, walking, stunned, clock) {
      const sw = walking ? Math.sin(phase) : 0;
      const kk = 1 - Math.exp(-10 * dt);
      const tl = stunned ? 0.06 : walking ? Math.sin(phase * 0.5) * 0.03 : 0;
      rig.lean += (tl - rig.lean) * kk;
      body.rotation.z = rig.lean;
      body.rotation.x = walking ? 0.07 : stunned ? -0.1 : 0;
      body.position.y = (walking ? Math.abs(Math.cos(phase)) * (d.track ? 0.03 : 0.06) : 0) * S - (stunned ? 0.04 + Math.abs(Math.sin(clock * 11)) * 0.015 : 0);
      legL.rotation.x = sw * d.swing;
      legR.rotation.x = -sw * d.swing;
      if (stunned) {
        if (!d.track) { legL.rotation.x = 0.35; legR.rotation.x = -0.2; legL.rotation.z = 0.12; legR.rotation.z = -0.12; }
        armL.rotation.x = 0.2 + Math.sin(clock * 9) * 0.12;
        armR.rotation.x = 0.2 + Math.cos(clock * 9) * 0.12;
        head.rotation.z = Math.sin(clock * 7) * 0.1 - 0.5;
        head.rotation.x = 0.35;
      } else {
        legL.rotation.z = legR.rotation.z = 0;
        armL.rotation.x = -sw * d.armSwing - 0.1;
        armR.rotation.x = sw * d.armSwing - 0.1;
        head.rotation.z = walking ? Math.sin(phase) * 0.05 : 0;
        head.rotation.x = 0;
      }
      head.position.y = d.headY + (walking ? Math.abs(Math.sin(phase + 0.6)) * 0.08 : 0);
    },
  };
  return rig;
}

const PROXY = {};
function proxyParts(v, pal, thrower) {
  const key = `${v}_${pal}_${thrower ? 1 : 0}`;
  if (PROXY[key]) return PROXY[key];
  const d = templates(v, pal).d;
  const b = new Builder();
  const h = d.y1 - d.y0;
  b.add(new THREE.CylinderGeometry(d.rad * 0.92, d.rad * 0.72, h, 6), d.steel, { p: [0, d.y0 + h / 2, 0], s: [1, 1, d.zs], rust: 0.5, seed: 1, hull: false });
  b.add(new THREE.BoxGeometry(d.dockW, d.dockH, 0.12), d.acc, { p: [0, d.dockY, d.rad * d.zs], hull: false });
  b.add(new THREE.BoxGeometry(d.dockW - 0.26, d.dockH - 0.25, 0.14), INKD, { p: [0, d.dockY, d.rad * d.zs + 0.02], hull: false });
  b.add(new THREE.BoxGeometry(v === 2 ? 1.7 : 0.95, v === 2 ? 0.8 : 0.75, 0.7), d.bucket, { p: [0, d.headY + 0.6, 0], hull: false });
  b.add(new THREE.BoxGeometry(v === 2 ? 1.1 : 0.55, 0.2, 0.08), 0xff5a1a, { p: [0, d.headY + 0.62, 0.38], hull: false, jit: 0 });
  [-1, 1].forEach((sd) => {
    if (d.track) b.add(new THREE.BoxGeometry(0.5, 0.8, 1.5), 0x2f3340, { p: [sd * d.hipX, d.hipY, 0], hull: false });
    else b.add(new THREE.BoxGeometry(0.28, d.legL, 0.32), COPPER, { p: [sd * d.hipX, d.hipY - d.legL / 2, 0], hull: false });
    if (!thrower || sd < 0) b.add(new THREE.BoxGeometry(0.3, 2.1 * d.armS[1], 0.3), DARK, { p: [sd * d.shX, d.shY - 1.05 * d.armS[1], 0], hull: false });
  });
  if (thrower) {
    b.add(new THREE.BoxGeometry(0.36, 3.2, 0.36), HAZARD, { p: [1.9, 4.1, 0], r: [0, 0, -0.28], hull: false });
    b.add(new THREE.SphereGeometry(0.75, 7, 4), 0xd8dde3, { p: [2.35, 5.7, 0], hull: false });
    b.add(new THREE.ConeGeometry(1.3, 1.2, 8), 0xd8341f, { p: [0, 4.75, -0.3], r: [PI, 0, 0], hull: false });
    [[-0.55, 0x2f6bff], [0.5, 0x25d868]].forEach(([x, c]) => b.add(new THREE.SphereGeometry(0.45, 6, 4), c, { p: [x, 5.5, -0.3], hull: false }));
  }
  b.addHull(new THREE.BoxGeometry(0.001, 0.001, 0.001));
  PROXY[key] = b.build();
  return PROXY[key];
}

let TT = null;

function throwerTemplates() {
  if (TT) return TT;
  const arm = new Builder();
  arm.add(new THREE.CylinderGeometry(0.19, 0.25, 2.5, 8), 0xc99a2e, { p: [0, 1.25, 0], rust: 0.3, seed: 4, fn: (x, y) => (Math.floor(y * 2.2) % 2 ? 0xffd23d : 0x2b2d42) });
  arm.add(new THREE.SphereGeometry(0.4, 8, 6), DARK, { jit: 0.1 });
  arm.add(new THREE.SphereGeometry(0.8, 14, 7, 0, PI * 2, PI / 2, PI / 2), 0xd8dde3, { p: [0, 3.15, 0], rust: 0.3, seed: 7 });
  arm.add(new THREE.TorusGeometry(0.8, 0.12, 6, 18).rotateX(PI / 2), 0xff6b35, { p: [0, 3.15, 0], rust: 0.1 });
  const pack = new Builder();
  pack.add(lathe([[0.001, 0], [0.3, 0], [1.2, 1.15], [1.32, 1.25], [0.001, 1.05]], 12), 0xb8381c, { p: [0, 4.15, -0.3], rust: 0.25, seed: 9, fn: (x, y, z) => (Math.floor((Math.atan2(z + 0.3, x) / PI + 1) * 6) % 2 ? 0xd8341f : 0xfff4c2) });
  [[-0.55, 5.45, -0.3, 0x2f6bff], [0.5, 5.45, -0.45, 0x25d868], [0, 5.7, -0.15, 0xffe600]].forEach(([x, y, z, c], i) => pack.add(new THREE.SphereGeometry(0.42, 10, 7), c, { p: [x, y, z], jit: 0.05, seed: i }));
  [-1, 1].forEach((sd) => pack.add(new THREE.CylinderGeometry(0.09, 0.09, 2.1, 6), DARK, { p: [sd * 0.55, 3.3, -0.55], r: [0, 0, sd * 0.3], rust: 0.4, seed: sd + 2 }));
  TT = { arm: arm.build(), pack: pack.build() };
  return TT;
}

export function createThrowerRig(S, BASE) {
  const rig = createRobotRig(S, BASE, 2, 0, 0);
  rig.isThrower = true;
  const t = throwerTemplates();
  rig.arms[1].visible = false;
  const pivot = new THREE.Group();
  pivot.position.set(1.75, 2.7, 0);
  pivot.add(inkGroup(t.arm, rig.mat));
  const cup = new THREE.Object3D();
  cup.position.set(0, 3.25, 0);
  pivot.add(cup);
  const pack = inkGroup(t.pack, rig.mat);
  rig.body.add(pivot, pack);
  rig.parts.push(pivot, pack);
  rig.cup = cup;
  rig.wind = 0;
  const base = rig.animate;
  rig.animate = (dt, phase, walking, stunned, clock) => {
    base(dt, phase, walking, stunned, clock);
    const w = rig.wind;
    pivot.rotation.x = stunned ? 1.3 + Math.sin(clock * 8) * 0.1 : w > 0 ? -1.25 * Math.min(1, w * 1.35) : w < 0 ? 1.15 * -w : -0.15;
    pivot.rotation.z = stunned ? -0.5 : -0.28;
    if (!stunned) rig.arms[0].rotation.x = w > 0 ? -1.2 * w : rig.arms[0].rotation.x;
  };
  return rig;
}
