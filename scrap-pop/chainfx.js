import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { toon } from './style.js';

const PI = Math.PI;

export function createBombKit() {
  const shell = new THREE.SphereGeometry(0.15, 12, 9);
  const shellMat = toon({ color: 0x17131f, emissive: 0x08060c, ball: true });
  const paint = (geo, hex) => {
    const g = geo.toNonIndexed();
    g.deleteAttribute('uv');
    const c = new THREE.Color(hex), n = g.attributes.position.count, arr = new Float32Array(n * 3);
    for (let k = 0; k < n; k++) arr.set([c.r, c.g, c.b], k * 3);
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    return g;
  };
  const decoG = mergeGeometries([
    paint(new THREE.CylinderGeometry(0.055, 0.065, 0.07, 8).translate(0, 0.16, 0), 0x8b93a6),
    paint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.18, 0), new THREE.Vector3(0.05, 0.25, 0.06), new THREE.Vector3(0.14, 0.24, 0.13)]), 8, 0.018, 5, false), 0xf3e9c8),
    paint(new THREE.TorusGeometry(0.152, 0.022, 4, 18).rotateX(Math.PI / 2), 0xff8a1a),
    paint(new THREE.BoxGeometry(0.04, 0.11, 0.02).translate(0, 0.025, 0.163), 0xffffff),
    paint(new THREE.BoxGeometry(0.04, 0.035, 0.02).translate(0, -0.075, 0.155), 0xffffff),
  ]);
  const decoM = new THREE.MeshBasicMaterial({ vertexColors: true });
  const sparkG = new THREE.OctahedronGeometry(0.095);
  const rimM = new THREE.MeshBasicMaterial({ color: 0xff8a1a, side: THREE.BackSide });
  const sparkM = new THREE.MeshBasicMaterial({ color: 0xffe600, fog: false });
  return {
    make() {
      const g = new THREE.Mesh(shell, shellMat);
      const spark = new THREE.Mesh(sparkG, sparkM);
      spark.position.set(0.14, 0.24, 0.13);
      const rim = new THREE.Mesh(shell, rimM);
      rim.scale.setScalar(1.17);
      g.add(new THREE.Mesh(decoG, decoM), spark, rim);
      g.userData.spark = spark;
      return g;
    },
  };
}

export function createBolts(scene, cam) {
  const N = 7;
  const pool = [];
  const up = new THREE.Vector3(), side = new THREE.Vector3(), dir = new THREE.Vector3(), view = new THREE.Vector3(), p = new THREE.Vector3();
  for (let k = 0; k < 12; k++) {
    const mk = (color, order) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3));
      const idx = [];
      for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      geo.setIndex(idx);
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, depthTest: false, fog: false }));
      m.frustumCulled = false;
      m.renderOrder = order;
      m.visible = false;
      scene.add(m);
      return m;
    };
    pool.push({ ink: mk(0x14101f, 8), core: mk(0xffffff, 9), mid: mk(0xffffff, 8.5), a: new THREE.Vector3(), b: new THREE.Vector3(), t: 0, dur: 0, jit: [] });
  }

  function shape(q) {
    dir.copy(q.b).sub(q.a);
    const len = dir.length();
    dir.normalize();
    view.copy(cam.position).sub(q.a).normalize();
    side.crossVectors(dir, view).normalize();
    up.crossVectors(side, dir).normalize();
    const dist = Math.max(2, cam.position.distanceTo(p.copy(q.a).lerp(q.b, 0.5)));
    const w = 0.0085 * dist;
    [[q.ink, 2.4], [q.mid, 1.55], [q.core, 0.4]].forEach(([m, k]) => {
      const arr = m.geometry.attributes.position.array;
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        const off = i === 0 || i === N ? 0 : q.jit[i] * Math.min(0.34, len * 0.08);
        p.copy(q.a).addScaledVector(dir, len * u).addScaledVector(side, off).addScaledVector(up, Math.sin(u * PI) * 0.35);
        const ww = w * k * (i === 0 || i === N ? 0.5 : 1);
        arr.set([p.x + side.x * ww, p.y + side.y * ww, p.z + side.z * ww, p.x - side.x * ww, p.y - side.y * ww, p.z - side.z * ww], i * 6);
      }
      m.geometry.attributes.position.needsUpdate = true;
    });
  }

  const jitter = (q) => { for (let i = 0; i <= N; i++) q.jit[i] = (i % 2 ? 1 : -1) * (0.15 + Math.random() * Math.random() * 1.6); };

  return {
    zap(a, b, hex, dur = 0.34) {
      const q = pool.find((x) => x.t >= x.dur) ?? pool[0];
      q.a.copy(a); q.b.copy(b); q.t = 0; q.dur = dur; q.next = 0.06;
      q.mid.material.color.setHex(hex);
      q.ink.visible = q.mid.visible = q.core.visible = true;
      jitter(q);
      shape(q);
    },
    update(dt) {
      for (const q of pool) {
        if (q.t >= q.dur) continue;
        q.t += dt;
        if (q.t >= q.dur) { q.ink.visible = q.mid.visible = q.core.visible = false; continue; }
        if (q.t > q.next) { q.next += 0.06; jitter(q); }
        shape(q);
        const o = Math.min(1, (q.dur - q.t) / (q.dur * 0.35));
        q.ink.material.opacity = q.mid.material.opacity = q.core.material.opacity = o;
      }
    },
    clear() { pool.forEach((q) => { q.t = q.dur = 0; q.ink.visible = q.mid.visible = q.core.visible = false; }); },
    live: () => pool.filter((q) => q.t < q.dur).length,
  };
}
