import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const lathe = (p, n = 28) => new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(q[0], q[1])), n);
export const at = (g, x, y, z) => { g.translate(x, y, z); return g; };
export const join = (a) => mergeGeometries(a.map((g) => (g.index ? g.toNonIndexed() : g)));
export const ball = (r, n = 20) => new THREE.SphereGeometry(r, n, Math.ceil(n * 0.7));
export const foot = [[0, 0], [0.35, 0], [0.38, 0.05], [0.36, 0.11], [0.28, 0.15]];
export const ring = (n, make) => Array.from({ length: n }, (_, i) => { const g = make(); g.rotateY((i * Math.PI * 2) / n); return g; });

export const horse = () => {
  const s = new THREE.Shape();
  s.moveTo(-0.2, 0.2);
  s.bezierCurveTo(-0.3, 0.55, -0.22, 0.9, 0.02, 1.02);
  s.lineTo(0.05, 1.14);
  s.lineTo(0.13, 1);
  s.bezierCurveTo(0.25, 0.95, 0.36, 0.78, 0.42, 0.66);
  s.bezierCurveTo(0.42, 0.56, 0.32, 0.52, 0.26, 0.56);
  s.bezierCurveTo(0.18, 0.62, 0.12, 0.6, 0.08, 0.56);
  s.bezierCurveTo(0.2, 0.44, 0.22, 0.32, 0.2, 0.2);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 8 });
  g.translate(-0.03, 0, -0.08);
  g.rotateY(-0.95);
  return g;
};
export const cell = (h = 0.485, r = 0.07, depth = 0.3, bevel = 0.03, size = 0.012, soft = 2) => {
  const s = new THREE.Shape();
  s.moveTo(-h + r, -h);
  s.lineTo(h - r, -h);
  s.quadraticCurveTo(h, -h, h, -h + r);
  s.lineTo(h, h - r);
  s.quadraticCurveTo(h, h, h - r, h);
  s.lineTo(-h + r, h);
  s.quadraticCurveTo(-h, h, -h, h - r);
  s.lineTo(-h, -h + r);
  s.quadraticCurveTo(-h, -h, -h + r, -h);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: size, bevelThickness: bevel, bevelSegments: soft, curveSegments: soft + 1 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, -depth - bevel, 0);
  return g;
};
export const GEO = {
  pawn: join([lathe([...foot, [0.18, 0.22], [0.12, 0.4], [0.12, 0.5], [0.21, 0.54], [0.21, 0.58], [0.1, 0.62]]), at(ball(0.21), 0, 0.77, 0)]),
  rook: join([lathe([...foot, [0.22, 0.24], [0.2, 0.6], [0.29, 0.67], [0.31, 0.87], [0.22, 0.87], [0.21, 0.78], [0, 0.78]]), ...ring(5, () => at(new THREE.BoxGeometry(0.13, 0.13, 0.1), 0, 0.93, 0.25))]),
  bishop: join([lathe([...foot, [0.18, 0.24], [0.11, 0.5], [0.11, 0.6], [0.21, 0.64], [0.12, 0.69], [0.21, 0.84], [0.17, 1], [0.05, 1.14]]), at(ball(0.065, 12), 0, 1.18, 0)]),
  knight: join([lathe([...foot, [0.24, 0.21], [0, 0.21]]), horse()]),
  queen: join([lathe([...foot, [0.2, 0.24], [0.13, 0.55], [0.13, 0.72], [0.24, 0.76], [0.15, 0.81], [0.2, 1], [0.29, 1.2], [0.22, 1.18], [0.1, 1.24], [0, 1.27]]), ...ring(7, () => at(ball(0.055, 10), 0, 1.23, 0.27)), at(ball(0.075, 14), 0, 1.32, 0)]),
  checker: lathe([[0, 0], [0.38, 0], [0.42, 0.04], [0.42, 0.17], [0.38, 0.21], [0.32, 0.21], [0.3, 0.175], [0.2, 0.175], [0.18, 0.21], [0, 0.21]], 36),
  crown: join([lathe([[0.27, 0], [0.31, 0.02], [0.31, 0.12], [0.27, 0.12]], 20), ...ring(6, () => at(new THREE.ConeGeometry(0.085, 0.24, 4), 0, 0.22, 0.28))]),
  shard: (() => { const g = new THREE.TetrahedronGeometry(0.15); g.scale(1, 0.45, 1); return g; })(),
  vase: lathe([[0, 0], [0.5, 0], [0.56, 0.1], [0.42, 0.3], [0.95, 1.1], [1.05, 1.6], [0.8, 2.2], [0.38, 2.6], [0.36, 2.9], [0.6, 3.15], [0.52, 3.15], [0.3, 2.9]], 28),
  cell: cell()
};
export const HEIGHT = { pawn: 0.98, rook: 1, bishop: 1.24, knight: 1.14, queen: 1.39 };
export const EYE = { pawn: [0.8, 0.19, 0.075], rook: [0.5, 0.21, 0.085], bishop: [0.86, 0.19, 0.07], knight: [0.8, 0.2, 0.06], queen: [1.02, 0.21, 0.08] };
