import * as THREE from 'three';
import { Builder, inkGroup, toon, lathe, tube, glassV } from './style.js';

const PI = Math.PI;
let T = null;

function templates() {
  if (T) return T;
  const b = new Builder();
  b.add(lathe([[0.001, 0], [0.26, 0.03], [0.46, 0.18], [0.5, 0.32], [0.4, 0.5], [0.2, 0.6], [0.001, 0.62]], 14), 0x8a4ab0, { rust: 0.4, seed: 3, jit: 0.1 });
  b.add(new THREE.TorusGeometry(0.5, 0.05, 5, 16).rotateX(PI / 2), 0xffd23d, { p: [0, 0.29, 0], jit: 0, hull: false });
  b.add(new THREE.TorusGeometry(0.19, 0.06, 6, 14), 0x2a2a34, { p: [0, 0.3, 0.46], hull: false });
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => {
    b.add(tube([[x * 0.3, 0.34, z * 0.2], [x * 0.66, 0.42, z * 0.42], [x * 0.78, 0.56, z * 0.5]], 0.055, 6, 4), 0x3a4152, { jit: 0.1 });
    b.add(new THREE.CylinderGeometry(0.1, 0.12, 0.14, 8), 0x3a4152, { p: [x * 0.8, 0.58, z * 0.5] });
  });
  [-1, 1].forEach((sd) => {
    b.add(tube([[sd * 0.3, 0.14, 0], [sd * 0.52, -0.06, 0.05], [sd * 0.34, -0.22, 0.08]], 0.045, 8, 4), 0xc9c2b0, { jit: 0.1 });
    b.add(new THREE.ConeGeometry(0.12, 0.34, 5), 0xff6b35, { p: [sd * 0.3, 0.68, -0.05], r: [0, 0, -sd * 0.5] });
  });
  const disc = new THREE.CylinderGeometry(0.34, 0.34, 0.015, 3, 1);
  const blade = new THREE.BoxGeometry(0.66, 0.02, 0.09);
  T = {
    body: b.build(),
    blade, disc,
    bladeMat: new THREE.MeshBasicMaterial({ color: 0x14101f }),
    eye: new THREE.SphereGeometry(0.15, 10, 8).translate(0, 0.3, 0.47),
    capGeo: new THREE.CylinderGeometry(0.19, 0.19, 1, 12, 1, true),
    ringGeo: new THREE.TorusGeometry(0.19, 0.04, 5, 12).rotateX(PI / 2),
    ringMat: toon({ color: 0x2a2a34 }),
  };
  return T;
}

const EYE = {
  walk: new THREE.MeshBasicMaterial({ color: 0xff3a1a, fog: false }),
  on: new THREE.MeshBasicMaterial({ color: 0xffd23d, fog: false }),
  off: new THREE.MeshBasicMaterial({ color: 0x5a2a10, fog: false }),
  warn: new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }),
};

const starMats = [new THREE.MeshBasicMaterial({ color: 0x14101f, fog: false }), new THREE.MeshBasicMaterial({ color: 0xffd23d, fog: false })];
let starGeos = null;
function starGeo(outer, inner, z) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * PI * 2 + PI / 2, r = i % 2 ? inner : outer;
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  return new THREE.ShapeGeometry(s).translate(0, 0, z);
}

export function createDizzyStars(count = 5) {
  starGeos ??= [starGeo(0.27, 0.15, 0), starGeo(0.18, 0.085, 0.02)];
  const g = new THREE.Group();
  const layers = starGeos.map((geo, i) => {
    const m = new THREE.InstancedMesh(geo, starMats[i], count);
    m.frustumCulled = false;
    g.add(m);
    return m;
  });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), axis = new THREE.Vector3(0, 0, 1);
  g.visible = false;
  return {
    g,
    update(k, clock) {
      g.visible = k > 0.01;
      if (!g.visible) return;
      for (let i = 0; i < count; i++) {
        const a = clock * 3.4 + (i / count) * PI * 2;
        p.set(Math.cos(a) * 0.95, Math.sin(clock * 5 + i * 1.7) * 0.07, Math.sin(a) * 0.7);
        q.setFromAxisAngle(axis, Math.sin(clock * 4 + i) * 0.35);
        m4.compose(p, q, sc.setScalar(k * (1 + 0.18 * Math.sin(a))));
        layers.forEach((l) => l.setMatrixAt(i, m4));
      }
      layers.forEach((l) => { l.instanceMatrix.needsUpdate = true; });
    },
  };
}

export function createDroneRig() {
  const t = templates();
  const mat = toon({ vc: true });
  const body = new THREE.Group();
  const hullG = inkGroup(t.body, mat);
  const eye = new THREE.Mesh(t.eye, EYE.walk);
  const rotors = new THREE.InstancedMesh(t.blade, t.bladeMat, 8);
  rotors.frustumCulled = false;
  const head = new THREE.Object3D();
  head.position.y = 0.4;
  body.add(hullG, eye, rotors, head);
  const cap = new THREE.Group();
  const glass = new THREE.Mesh(t.capGeo, glassV);
  glass.renderOrder = 2;
  const ringB = new THREE.Mesh(t.ringGeo, t.ringMat);
  const ringT = new THREE.Mesh(t.ringGeo, t.ringMat);
  cap.add(glass, ringB, ringT);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), upV = new THREE.Vector3(0, 1, 0);
  let spin = 0;
  const rig = {
    body, mat, parts: [body], head, cap, len: 0, sparkT: 0, state: -1, variant: 3, capZ: 0, warn: false, lean: 0,
    setLen(n, SP, snap) {
      const target = Math.max(0.5, n);
      rig.len = snap || rig.len === 0 ? target : rig.len + (target - rig.len) * 0.3;
      const h = rig.len * SP + 0.06;
      glass.scale.set(1, h, 1);
      glass.position.y = ((rig.len - 1) * SP) / 2;
      ringB.position.y = -SP * 0.5 - 0.02;
      ringT.position.y = (rig.len - 1) * SP + SP * 0.5 + 0.02;
      body.position.y = ringT.position.y + 0.2;
    },
    setState(w) {
      rig.state = w;
      eye.material = w === -1 ? EYE.walk : w === 1 ? EYE.on : w === 2 ? EYE.warn : EYE.off;
      mat.emissive.setHex(w === 1 ? 0xff9a00 : w === 2 ? 0xff2020 : 0x000000);
      mat.emissiveIntensity = w === 1 ? 0.55 : w === 2 ? 0.8 : 1;
    },
    animate(dt, phase, walking, stunned, clock) {
      spin += dt * (stunned ? 7 : rig.warn ? 60 : 34);
      let k = 0;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => {
        for (let j = 0; j < 2; j++) {
          q.setFromAxisAngle(upV, spin * (x * z) + j * PI / 2);
          m4.compose(pos.set(x * 0.8, 0.68, z * 0.5), q, one);
          rotors.setMatrixAt(k++, m4);
        }
      });
      rotors.instanceMatrix.needsUpdate = true;
      body.rotation.z = stunned ? Math.sin(clock * 6) * 0.3 : Math.sin(clock * 2.3) * 0.06 + rig.lean;
      body.rotation.x = stunned ? 0.25 : rig.warn ? -0.35 : 0.1;
      body.position.x = rig.warn ? Math.sin(clock * 70) * 0.05 : 0;
      const s = rig.warn ? 1.12 + Math.sin(clock * 30) * 0.08 : 1;
      body.scale.setScalar(s);
    },
  };
  return rig;
}
