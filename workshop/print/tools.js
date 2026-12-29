import { T, V, rnd, std, mesh, box, lathe, cyl, tube, uvScale, lumpy, blob } from '../game/lib.js';
import { createTools as base } from '../game/tools.js';
import { model } from '../game/models.js';
import { stamp } from '../game/art.js';
import { INK } from './plate.js';

export function createTools(st) {
  const { M } = st, K = base(st), { X, P } = K;
  P.bottle.visible = false; const add = (n, g) => { X[n] = g; g.visible = false; g.userData.name = n; g.traverse((o) => { if (o.isMesh) o.frustumCulled = false; }); st.scene.add(g); };
  const prop = (n, g, w, d) => { g.add(blob(w, d, 0.7, 0.55)); g.visible = false; st.scene.add(g); P[n] = g; };

  { const g = new T.Group(), wood = std({ color: 0xc8963a, roughness: 0.35, clearcoat: 0.5 }), b = mesh(new T.CylinderGeometry(0.36, 0.36, 8.6, 6), wood, 0, 5.4, 0); g.add(b, mesh(cyl(0.36, 0.11, 0.95, 6), M.pale, 0, 0.66, 0), mesh(cyl(0.12, 0.02, 0.32, 10), std({ color: 0x26272a, roughness: 0.4 }), 0, 0.12, 0), mesh(cyl(0.38, 0.38, 0.6, 20), M.brass, 0, 9.9, 0)); add('pencil', g); }
  const gouge = (r, L, col) => {
    const g = new T.Group(), n = 14, geo = new T.CylinderGeometry(r, r * 0.92, L, n, 1, true, -1.9, 3.8), m = M.steel.clone(); m.side = T.DoubleSide; const sh = mesh(geo, m, 0, L / 2, 0), p = geo.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < 0) { const a = Math.atan2(p.getX(i), p.getZ(i)); p.setY(i, -L / 2 + (1 + Math.cos(a)) * 0.0 + (1 - Math.cos(a)) * r * 0.55); } geo.computeVertexNormals();
    g.add(sh, mesh(cyl(r * 0.75, r * 0.95, 1.1, 18), M.steel, 0, L + 0.3, 0), mesh(lathe([[r + 0.1, 0], [r + 0.2, 0.5], [r + 0.08, 0.9]], 24, 8), M.brass, 0, L + 0.7, 0), mesh(lathe([[r + 0.05, 0], [0.46, 0.5], [0.62, 1.6], [0.58, 2.6], [0.95, 3.7], [0.98, 4.4], [0.55, 5.0], [0, 5.1]]), col, 0, L + 1.5, 0)); g.userData = { push: true, sh: m }; return g;
  };
  add('vtool', gouge(0.15, 2.6, M.handle)); add('wide', gouge(0.36, 3.0, M.dark));

  const roller = () => { const g = new T.Group(), q = model('T05'), rub = q.part.drum.material = std({ color: 0x3a3634, roughness: 0.6, clearcoat: 0.8, clearcoatRoughness: 0.3, normalMap: q.part.drum.material.normalMap }); g.add(q.g); g.userData = { flat: true, full: true, lean: 0.95, dr: q.part.drum, rub }; return g; };
  add('roll1', roller()); add('roll2', roller());
  { const g = new T.Group(); g.add(model('T09').g); g.userData = { straight: true }; add('spoon', g); }
  { const g = new T.Group(), s = new T.Shape(); s.moveTo(-0.62, 0.1); s.quadraticCurveTo(0, -0.12, 0.62, 0.1); s.lineTo(0.5, 3.4); s.lineTo(0.16, 4.0); s.lineTo(-0.16, 4.0); s.lineTo(-0.5, 3.4); s.closePath(); const gm = std({ color: INK[0], roughness: 0.18, clearcoat: 1 }), goo = mesh(lumpy(0.62, 0.16, 5, 26), gm, 0, 0.7, -0.24); goo.scale.set(0.95, 1.05, 0.62); g.add(mesh(new T.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.025, bevelSegments: 2 }), M.steel), goo, mesh(cyl(0.14, 0.14, 1.2, 12), M.steel, 0, 4.4, 0.03), mesh(lathe([[0, 0], [0.34, 0], [0.5, 0.9], [0.44, 3], [0.6, 5], [0.38, 6], [0, 6.2]]), M.handle, 0, 4.9, 0)); g.userData = { goo, gm, flat: true, lean: 0.7 }; add('inkknife', g); }
  const pin = () => { const g = new T.Group(); for (const k of [-1, 1]) { const b = mesh(uvScale(box(0.62, 3.2, 0.26, 0.05), 0.2), M.pale, 0, -1.6, k * 0.19); b.rotation.x = k * 0.07; g.add(b); } const t = mesh(new T.TorusGeometry(0.2, 0.06, 8, 20), M.steel, 0, 0.1, 0); t.rotation.y = Math.PI / 2; g.add(t, mesh(cyl(0.05, 0.05, 0.8, 8), M.steel, 0, 0.1, 0)); g.children[3].rotation.z = Math.PI / 2; g.visible = false; st.scene.add(g); return g; }; P.pins = [pin(), pin()];

  const can = (n, c, name) => { const g = new T.Group(), lab = document.createElement('canvas'); lab.width = 512; lab.height = 128; const x = lab.getContext('2d'); x.fillStyle = '#e9dfc4'; x.fillRect(0, 0, 512, 128); x.fillStyle = '#' + c.getHexString(); x.fillRect(0, 14, 512, 34); for (const o of [128, 384]) stamp(x, 1, name, o - 84, 2, 168, 124, 50); const t = new T.CanvasTexture(lab); t.colorSpace = T.SRGBColorSpace; const ik = std({ color: c, roughness: 0.16, clearcoat: 1 }), top = mesh(lumpy(1.72, 0.05, 6, 44), ik, 0, 1.75, 0); top.scale.y = 0.13; g.add(mesh(lathe([[0, 0.1], [1.9, 0.1], [1.95, 0.25], [1.95, 1.95], [2.05, 2.05], [1.95, 2.15], [1.8, 2.05], [1.8, 0.4], [0, 0.4]], 44, 0), M.steel), mesh(new T.CylinderGeometry(1.97, 1.97, 1.45, 44, 1, true), std({ map: t, roughness: 0.8 }), 0, 1.02, 0, false), mesh(cyl(1.78, 1.78, 1.2, 40), ik, 0, 1.05, 0), top); prop(n, g, 3.7, 3.7); };
  can('can1', INK[0], 'ОХРА'); can('can2', INK[1], 'САЖА');
  { const g = new T.Group(), l = std({ color: 0x7a4426, roughness: 0.55, clearcoat: 0.25 }); g.add(mesh(box(3.9, 0.45, 12.4, 0.12), M.dark), mesh(uvScale(box(3.3, 0.2, 10.4, 0.06), 0.2), l, 0, 0.44, -0.4), mesh(cyl(0.3, 0.3, 0.3, 20), M.brass, 0, 0.7, 5.4)); prop('strop', g, 3.9, 12.4); }

  const R = rnd(5); K.curls = Array.from({ length: 5 }, (_, i) => { const n = 26 + i * 4, w = 0.1 + R() * 0.02, pos = [], idx = [], col = []; for (let k = 0; k <= n; k++) { const t = k / n, a = t * (7 + i * 1.3), r = 0.34 - 0.2 * t, q = w * Math.min(1, t * 8, (1 - t) * 6 + 0.15); for (const s of [-1, 1]) { pos.push(s * q + t * 0.35, r * Math.sin(a) + 0.34, r * Math.cos(a)); const c = s < 0 ? [0.16, 0.2, 0.22] : [0.86, 0.66, 0.42]; col.push(...c); } if (k < n) { const b = k * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; });
  K.curlM = std({ color: 0xffffff, vertexColors: true, roughness: 0.85, side: T.DoubleSide }); K.curlW = std({ color: 0xe0b480, roughness: 0.9, side: T.DoubleSide });
  { const g = mesh(K.curls[2], K.curlW); g.visible = false; g.frustumCulled = false; st.scene.add(g); K.live = g; }
  return K;
}
