import * as THREE from 'three';
import { Builder, inkGroup, toon, vcMat, extrude, lathe, tube, glassH } from './style.js';
import { burstTexture } from './fx.js';

const PI = Math.PI;
const STEEL = 0x6f9cb8, DARK = 0x3a4152, COPPER = 0xb9703a, HAZARD = 0xe9b92f;

function poly(pts) {
  const s = new THREE.Shape();
  pts.forEach(([u, v], i) => (i ? s.lineTo(u, v) : s.moveTo(u, v)));
  s.closePath();
  return s;
}

export function createWeapon(weapon, { X0, SY, SZ }) {
  const b = new Builder();
  const body = extrude(poly([[-0.23, -0.045], [-0.23, 0.035], [-0.17, 0.05], [-0.05, 0.05], [0.02, 0.062], [0.12, 0.062], [0.19, 0.04], [0.19, -0.05], [0.08, -0.05], [0.04, -0.075], [-0.03, -0.075], [-0.06, -0.05]]), 0.086, 0.012, 4).rotateY(PI / 2);
  b.add(body, STEEL, { rust: 0.55, seed: 3, jit: 0.1, fn: (x, y, z) => (z > -0.13 && z < -0.098 && y > -0.04 ? HAZARD : STEEL) });
  const barrel = lathe([[0.001, 0], [0.032, 0], [0.036, 0.02], [0.036, 0.08], [0.05, 0.09], [0.05, 0.1], [0.036, 0.11], [0.036, 0.16], [0.05, 0.17], [0.05, 0.18], [0.037, 0.19], [0.037, 0.22], [0.046, 0.235], [0.046, 0.25], [0.001, 0.25]], 14).rotateX(-PI / 2);
  b.add(barrel, DARK, { p: [0, 0, -0.15], rust: 0.4, seed: 5, fn: (x, y, z) => (Math.abs(((z + 0.15) % 0.09)) < 0.012 ? COPPER : DARK) });
  const grip = extrude(poly([[-0.09, -0.04], [-0.15, -0.04], [-0.185, -0.2], [-0.115, -0.2]]), 0.05, 0.01, 3).rotateY(PI / 2);
  b.add(grip, 0x2b2d42, { fn: (x, y) => (Math.floor(y * 38) % 2 ? 0x2b2d42 : 0x4a4560) });
  b.add(new THREE.TorusGeometry(0.032, 0.006, 5, 12, PI).rotateZ(PI).rotateY(PI / 2), DARK, { p: [0, -0.075, 0.0] });
  for (let k = 0; k < 5; k++) b.add(extrude(poly([[-0.007, 0], [0.007, 0], [0.005, 0.04], [-0.005, 0.04]]), 0.09, 0.004, 2).rotateY(PI / 2), COPPER, { p: [0, 0.062, -0.035 - k * 0.028], rust: 0.3, seed: k });
  b.add(new THREE.CylinderGeometry(0.03, 0.03, 0.022, 12).rotateZ(PI / 2), 0x2a2a34, { p: [-0.066, 0.0, -0.08] });
  b.add(new THREE.CircleGeometry(0.023, 12).rotateY(-PI / 2), 0xf3e9c8, { p: [-0.0775, 0, -0.08], hull: false, jit: 0 });
  b.add(tube([[-0.066, 0.0, -0.08], [-0.075, 0.03, -0.12], [-0.045, 0.03, -0.17], [-0.034, 0.0, -0.19]], 0.005, 14, 4), COPPER, { hull: false, jit: 0 });
  b.add(new THREE.CylinderGeometry(0.014, 0.017, 0.03, 8), DARK, { p: [X0, 0.062, SZ] });
  b.add(new THREE.TorusGeometry(0.04, 0.007, 5, 12, PI).rotateY(PI / 2), COPPER, { p: [0, 0.048, 0.205], rust: 0.3 });
  b.add(new THREE.CylinderGeometry(0.026, 0.026, 0.02, 12).rotateX(PI / 2), 0x2a2a34, { p: [0, -0.005, 0.248] });
  b.add(new THREE.CircleGeometry(0.019, 12), 0xf3e9c8, { p: [0, -0.005, 0.2585], hull: false, jit: 0 });
  b.add(new THREE.CylinderGeometry(0.0035, 0.0035, 0.018, 4).rotateX(PI / 2).rotateZ(0.6), 0xb8381c, { p: [0.004, 0.001, 0.262], hull: false, jit: 0 });
  b.add(extrude(poly([[-0.01, 0], [0.01, 0], [0.012, 0.025], [-0.012, 0.025]]), 0.05, 0.004, 2).rotateY(PI / 2), HAZARD, { p: [0, 0.05, 0.19], rust: 0.3 });
  [[0.058, 0.03, -0.06], [-0.058, 0.03, -0.06], [0.058, 0.0, 0.1], [-0.058, -0.02, 0.15], [0.058, 0.0, -0.15], [-0.058, 0.0, 0.2]].forEach((p) => b.add(new THREE.SphereGeometry(0.01, 6, 4), 0xd8c9a0, { p, hull: false, jit: 0.1 }));
  const parts = b.build();
  const gun = inkGroup(parts, vcMat());
  weapon.add(gun);

  const stripeMat = toon({ color: 0x222233, emissive: 0x3a4a5a, ei: 1.4 });
  const sg = new THREE.BufferGeometry();
  const caps = [];
  [-1, 1].forEach((sd) => [0.022, -0.02].forEach((y) => {
    const c = new THREE.CapsuleGeometry(0.0055, 0.26, 3, 6).rotateX(PI / 2);
    c.translate(sd * 0.0585, y, 0.0);
    caps.push(c);
  }));
  const stripes = new THREE.Mesh(mergeCaps(caps), stripeMat);
  weapon.add(stripes);

  const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.0485, 0.006, 6, 24), stripeMat);
  muzzleRing.position.set(0, 0, -0.385);
  weapon.add(muzzleRing);
  const chamberRing = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.007, 8, 24), stripeMat);
  chamberRing.position.set(X0, SY, SZ);
  weapon.add(chamberRing);

  const tubeM = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 16, 1, true), glassH);
  tubeM.position.set(0, SY, SZ);
  tubeM.rotation.z = PI / 2;
  tubeM.renderOrder = 2;
  weapon.add(tubeM);
  const railMat = toon({ color: 0x3a4152 });
  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 6), railMat);
  rail.rotation.z = PI / 2;
  rail.position.set(0, SY - 0.037, SZ);
  weapon.add(rail);
  const endRing = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.006, 6, 16).rotateY(PI / 2), railMat);
  endRing.position.set(0, SY, SZ);
  weapon.add(endRing);

  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0, -0.4);
  weapon.add(muzzle);
  const flashMat = new THREE.SpriteMaterial({ map: burstTexture(), color: 0xffffff, transparent: true, depthWrite: false, fog: false });
  const flashMesh = new THREE.Sprite(flashMat);
  flashMesh.position.set(0, 0, -0.43);
  flashMesh.visible = false;
  weapon.add(flashMesh);
  return { stripeMat, muzzleRing, chamberRing, tube: tubeM, rail, endRing, muzzle, flashMat, flashMesh };
}

function mergeCaps(list) {
  const pos = [], idx = [];
  let off = 0;
  const norm = [];
  list.forEach((g) => {
    const p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); norm.push(n.getX(i), n.getY(i), n.getZ(i)); }
    g.index.array.forEach((i) => idx.push(i + off));
    off += p.count;
  });
  const r = new THREE.BufferGeometry();
  r.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  r.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  r.setIndex(idx);
  return r;
}
