import { T, V, clamp, mix, ss, damp, rnd, TAU, std, mesh, box, lathe, cyl, tube, uvScale, lumpy, blob } from './lib.js';
import { model } from './models.js';
import { pic as artOf, relief } from './art.js';
import { L as LK, createPost, createQuality } from './look.js';
import { createEnv } from './envroom.js';
import { createFx } from './fx.js';

const DAY = [
  { key: 0xffecd2, ki: 5.7, at: [-42, 44, -25], hemi: 0xc4d8ff, gnd: 0x9a7a58, hi: 0.5, lamp: 0, lk: 4300, expo: 1.14, ei: 0.98, spec: 1.1, vig: 0.2, sky: 0xe6f0ff, si: 2.3, fill: [0xbcd4ff, 230, -58, 26, -18], bar: 0.5, soft: 3.2 },
  { key: 0xffcc90, ki: 8.4, at: [-54, 29, -19], hemi: 0xa4bce0, gnd: 0x6a4a30, hi: 0.36, lamp: 0, lk: 4300, expo: 1.08, ei: 0.95, spec: 1.1, vig: 0.32, sky: 0xffca90, si: 2.2, fill: [0xa8c4ee, 125, -58, 26, -30], bar: 0.5, soft: 3.6 },
  { key: 0x7f9fd8, ki: 0.9, at: [-46, 36, -20], hemi: 0x4a94c8, gnd: 0x1a1c2a, hi: 0.75, lamp: 1, lk: 5000, expo: 1.14, ei: 0.85, spec: 1.05, vig: 0.38, sky: 0x2c4574, si: 1, fill: [0xffbe70, 260, -16, 27, -48], bar: 0.5, soft: 3.6 }
];

const DEEP = [
  { ...DAY[0], ki: 9, hi: 0.26, ei: 0.6, expo: 1.12, vig: 0.62, fill: [0xbcd4ff, 80, -58, 26, -18], bar: 0.85, soft: 3 },
  { ...DAY[1], key: 0xffdcb4, ki: 11.5, hi: 0.27, ei: 0.62, expo: 1.12, vig: 0.68, fill: [0xa8c4ee, 60, -58, 26, -30], bar: 0.85 },
  { ...DAY[2], lk: 3600, spec: 0.8, hi: 0.42, ei: 0.5, vig: 0.7, fill: [0xffbe70, 120, -16, 27, -48] }
], OAK = new T.Color(0.56, 0.61, 0.7), NUT = new T.Color(0.1, 0.082, 0.08), LIME = new T.Color(1.12, 1.05, 0.95), TEAL = new T.Color(0.062, 0.115, 0.175);

const SPINE = [[0.0035, 0.0735, 0.9826], [0.0800, 0.1273, 0.9387], [0.1323, 0.1850, 0.9247], [0.1888, 0.2377, 0.9023], [0.2423, 0.2946, 0.8584], [0.2985, 0.3735, 0.7798], [0.3785, 0.4119, 0.8526], [0.4169, 0.4735, 0.9123], [0.4773, 0.5169, 0.8320], [0.5212, 0.5723, 0.8502], [0.5762, 0.6219, 0.8791], [0.6273, 0.6719, 0.8990], [0.6758, 0.7150, 0.8278], [0.7196, 0.7627, 0.8270], [0.7669, 0.8062, 0.8402], [0.8115, 0.8535, 0.8576], [0.8581, 0.9031, 0.8833], [0.9077, 0.9492, 0.8750], [0.9531, 0.9923, 0.8957]];
function books(R) {
  const P = [], N = [], U = [], I = [], quad = (v, n, u) => { const o = P.length / 3; v.forEach((p) => P.push(...p)); n.forEach((p) => N.push(...p)); u.forEach((p) => U.push(...p)); I.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  let last = -1; for (let k = 0; k < 5; k++) { let x = -12.9; while (x < 11.4) { let b = Math.floor(R() * SPINE.length); if (b === last) b = (b + 7) % SPINE.length; last = b; const [u0, u1, v1] = SPINE[b], w = (u1 - u0) * 21, h = v1 * 9.9, V = v1 * 0.8580, ga = 0.9, gb = 0.892; if (R() < 0.07) { x += 2.4; continue; }
    const a = R() < 0.1 ? 0.1 : 0, y0 = k * 12 + 1, t = (px, py, z) => [x + px - py * a, y0 + py + (px - w) * a * 0.5 + a * w * 0.5, z], Z = 3.2, back = -3, n = 4, up = [0, 1, 0]; for (let i = 0; i < n; i++) { const f = [i / n, (i + 1) / n], q = f.map((e) => [e * w, Z + 0.35 * Math.sqrt(Math.max(0, 1 - (e * 2 - 1) ** 2 * 0.92)), [(e * 2 - 1) * 0.75, 0, Math.sqrt(1 - ((e * 2 - 1) * 0.75) ** 2)], u0 + (u1 - u0) * e]); quad([t(q[0][0], 0, q[0][1]), t(q[1][0], 0, q[1][1]), t(q[1][0], h, q[1][1]), t(q[0][0], h, q[0][1])], [q[0][2], q[1][2], q[1][2], q[0][2]], [[q[0][3], 0.005], [q[1][3], 0.005], [q[1][3], V], [q[0][3], V]]); }
    const m = u0 + (u1 - u0) * 0.2, e = u0 + (u1 - u0) * 0.8, su = [[m, gb], [e, gb], [e, ga], [m, ga]]; quad([t(0, 0, back), t(0, 0, Z + 0.1), t(0, h, Z + 0.1), t(0, h, back)], [[-1, 0, 0], [-1, 0, 0], [-1, 0, 0], [-1, 0, 0]], su); quad([t(w, 0, Z + 0.1), t(w, 0, back), t(w, h, back), t(w, h, Z + 0.1)], [[1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0]], su); quad([t(0, h, Z + 0.3), t(w, h, Z + 0.3), t(w, h, back), t(0, h, back)], [up, up, up, up], [[m, 0.95], [e, 0.95], [e, 0.97], [m, 0.97]]); x += w + 0.05 + a * h * 0.6; } }
  const g = new T.BufferGeometry(); for (const [n, a, d] of [['position', P, 3], ['normal', N, 3], ['uv', U, 2]]) g.setAttribute(n, new T.Float32BufferAttribute(a, d)); g.setIndex(I); return mesh(g, std({ map: artOf('D02'), roughness: 0.6, color: new T.Color(1.5, 1.45, 1.4) }));
}

export function createStudio(host) {
  const cv = document.createElement('canvas'); host.prepend(cv);
  const r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  r.toneMapping = T.CustomToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.BasicShadowMap;
  const mob = Math.min(innerWidth, innerHeight) < 700, scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 1, 600), R = rnd(11);

  const walnut = { ...relief(r, 'X04', 2.2, [0.62, 0.42]), color: new T.Color(1.9, 1.75, 1.6), userData: { wood: 1 } }, pine = { ...relief(r, 'X05', 3, [0.8, 0.6]), color: new T.Color(0.6, 0.47, 0.34), userData: { wood: 1 } };
  const M = {
    table: std({ ...relief(r, 'X01', 3.4, [0.78, 0.36], 2048), color: new T.Color(0.56, 0.61, 0.7) }),
    dark: std({ ...walnut }), handle: std({ ...walnut, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
    pale: std({ ...pine }), floor: std({ ...relief(r, 'X02', 6, [0.9, 0.5]), vertexColors: true, color: new T.Color(1.25, 1.06, 0.88) }), wall: std({ ...relief(r, 'X03', 6, [1, 0.9]), vertexColors: true, color: new T.Color(1.12, 1.05, 0.95) }),
    linen: std({ ...relief(r, 'X09', 2, [1, 0.9]), side: T.DoubleSide }),
    blue: std({ ...relief(r, 'X09', 2, [1, 0.9]), color: new T.Color(0.34, 0.66, 1.3), side: T.DoubleSide, sheen: 0.5, sheenColor: new T.Color(0x9fb4cc) }),
    steel: std({ color: 0xc9ced2, metalness: 1, roughness: 0.24 }), brass: std({ color: 0xb0a07a, metalness: 1, roughness: 0.42 }), iron: std({ color: 0x23262a, metalness: 0.7, roughness: 0.42 }),
    glass: std({ color: 0xe2eeea, roughness: 0.03, transparent: true, opacity: 0.24, clearcoat: 1, side: T.DoubleSide, depthWrite: false }), paper: std({ color: 0xe9e2d0, roughness: 0.92, side: T.DoubleSide }),
    leather: std({ color: 0x6d3317, roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.4 }), white: std({ color: 0xeae6dc, roughness: 0.35, clearcoat: 0.6 }), black: std({ color: 0x111214, roughness: 0.3, clearcoat: 0.7 }), felt: std({ color: 0x4b524c, roughness: 1 }), red: std({ color: 0x8c2a1c, roughness: 0.5 })
  };
  M.glass.defines.LK_GLASS = ''; M.aged = M.pale.clone(); M.aged.color.setRGB(0.4, 0.28, 0.18); M.back = M.linen.clone(); M.back.color.set(0xc2a678);

  const FY = -21, room = new T.Group(); scene.add(room);
  const planar = (g, sx, sz) => { const u = g.attributes.uv, p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < u.count; i++) { const y = p.getY(i), a = n.getX(i), c = n.getZ(i); u.setXY(i, (p.getX(i) - (Math.abs(a) > 0.5 ? y * Math.sign(a) : 0)) / sx + 0.5, (p.getZ(i) - (Math.abs(c) > 0.5 ? y * Math.sign(c) : 0)) / sz + 0.5); } return g; };
  const top = mesh(planar(box(84, 2.2, 62, 0.25), 75, 75), M.table, 0, -2.2, 0); top.castShadow = false; room.add(top);
  for (const [x, z] of [[-37, -26], [37, -26], [-37, 26], [37, 26]]) room.add(mesh(box(4, 19, 4, 0.2), M.dark, x, FY, z));
  room.add(mesh(box(74, 3.4, 1.6), M.dark, 0, -5.8, 26), mesh(box(74, 3.4, 1.6), M.dark, 0, -5.8, -26));
  const SPOTS = [[0, 0, 42, 31, 0.5], [-42, -68, 20, 9, 0.5], [58, -68, 18, 9, 0.5], [80, -18, 11, 20, 0.5], [93, 28, 5, 15, 0.6], [86, -71, 8, 8, 0.45]], edge = (d, w) => Math.exp(-Math.max(0, d) / w), shadeG = (g, f) => { const p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) c.fill(f(p.getX(i), p.getY(i)), i * 3, i * 3 + 3); g.setAttribute('color', new T.BufferAttribute(c, 3)); return g; };
  const floor = mesh(shadeG(uvScale(new T.PlaneGeometry(240, 240, 44, 44), 2), (x, y) => { x += 10; const z = -y; let k = 1; for (const [a, b, w, d, q] of SPOTS) k *= 1 - q * ss(9, -7, Math.hypot(Math.max(0, Math.abs(x - a) - w), Math.max(0, Math.abs(z - b) - d)) || Math.max(Math.abs(x - a) - w, Math.abs(z - b) - d)); return k * (1 - 0.45 * edge(z + 86, 8)) * (1 - 0.45 * edge(98 - x, 8)) * (1 - 0.45 * edge(x + 78, 8)); }), M.floor, 10, FY, 0, false); floor.rotation.x = -Math.PI / 2; room.add(floor);
  const wall = (w, x, z, a, l, h) => { const m = mesh(shadeG(uvScale(new T.PlaneGeometry(w, 92, 40, 16), w / 60, 92 / 60), (u, v) => (1 - 0.4 * edge(v + 46, 9)) * (1 - 0.3 * edge(46 - v, 26)) * (1 - 0.42 * edge(u - l, 11)) * (1 - 0.42 * edge(h - u, 11))), M.wall, x, FY + 46, z, false); m.rotation.y = a; room.add(m); const s = mesh(box(w, 4, 0.8), M.dark, x, FY, z, false); s.rotation.y = a; room.add(s); };
  wall(200, 10, -86, 0, -88, 88); wall(220, -78, 0, Math.PI / 2, -300, 86); wall(220, 98, 0, -Math.PI / 2, -86, 300);
  const beam = M.dark.clone(); for (let i = 0; i < 4; i++) room.add(mesh(box(200, 4, 4, 0.3), i < 3 ? M.dark : beam, 10, 58, -74 + i * 40, false));

  const skyMat = new T.MeshBasicMaterial({ color: 0xffffff, map: artOf('E01') });
  { const w = new T.Group(), g = mesh(new T.PlaneGeometry(74, 52), skyMat, 0, 0, 0, false); g.receiveShadow = false; w.add(g); for (const x of [-37, -12.5, 12.5, 37]) w.add(mesh(box(1.8, 54, 1.8), M.pale, x, -27, 0.6, false)); for (const y of [-27, -9, 9, 26]) w.add(mesh(box(76, 1.8, 1.8), M.pale, 0, y, 0.6, false)); w.add(mesh(box(82, 1.4, 7), M.pale, 0, -29, 3, false)); w.position.set(-77.4, 22, -14); w.rotation.y = Math.PI / 2; room.add(w); }

  const props = { ropes: [] }, goods = room.children.slice(14, 18); const at = (g, x, y, z, a = 0) => { g.position.set(x, y, z); g.rotation.y = a; room.add(g); goods.push(g); return g; };
  const desk = (w, d, h, m = M.dark) => { const g = new T.Group(); g.add(mesh(planar(box(w, 1.6, d, 0.2), 75, 75), M.table, 0, h - 1.6, 0)); for (const x of [-1, 1]) for (const z of [-1, 1]) g.add(mesh(box(2, h - 1.6, 2), m, x * (w / 2 - 2), 0, z * (d / 2 - 2))); return g; };
  { const g = desk(40, 18, 18); const b = new T.Group(), sew = model('M02', { own: true }); b.add(mesh(box(19, 0.9, 9, 0.2), M.dark, -0.4, 0, 0), sew.g); sew.g.scale.setScalar(0.88); sew.g.position.set(-3.8, 0.9, 0.5); for (const k of sew.g.children) k.material.envMapIntensity = 2.4; b.position.set(4, 18, 0); g.add(b);
    const cl = new T.PlaneGeometry(22, 15, 60, 30); cl.rotateX(-Math.PI / 2); const p = cl.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), o = Math.max(0, z - 3.5); p.setXYZ(i, x + Math.sin(z * 0.6) * 0.4, 18.62 + 0.4 * Math.sin(x * 0.7 + z * 0.4) - o * 1.7 + 0.35 * Math.sin(x * 1.1) * Math.min(1, o), z - o * 0.55 + 3); } cl.computeVertexNormals(); g.add(mesh(uvScale(cl, 5, 4), M.blue, -10, 0, 0)); at(g, -42, FY, -68, 0.08); }
  { const g = new T.Group(); g.add(model('M03').g); const sk = lathe([[4.15, 0], [5.7, 4], [8.5, 16], [10.6, 26]].map(([a, b]) => [a, -b]), 90, 30), p = sk.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), a = Math.atan2(z, x), k = 1 + 0.09 * Math.sin(a * 13) * ss(0, 14, -y); p.setXYZ(i, x * k, y, z * k); } sk.computeVertexNormals(); g.add(mesh(uvScale(sk, 9, 6), M.blue, 0, 25, 0)); props.doll = at(g, 22, FY, -72, 0.3); }
  { const g = desk(36, 20, 17); const f = model('M04').g; f.position.y = 17; g.add(f); at(g, 58, FY, -68, -0.12);
    const pm = std({ map: artOf('D03'), roughness: 0.9, side: T.DoubleSide }); for (let i = 0; i < 4; i++) { const pg = new T.PlaneGeometry(9, 11.8), u = pg.attributes.uv; for (let k = 0; k < 4; k++) u.setXY(k, (u.getX(k) * 0.98 + 0.01 + i % 2) / 2, (u.getY(k) * 0.98 + 0.01 + 1 - (i >> 1)) / 2); const q = mesh(pg, pm, 42 + i * 11, 33 - Math.sin((i + 0.5) / 4 * Math.PI) * 1.4, -84.6); q.rotation.z = (i - 1.5) * 0.03; for (const x of [-3.3, 3.3]) q.add(mesh(box(0.5, 2.1, 0.45, 0.08), M.pale, x, 4.7, 0.1)); const sh = blob(8.6, 11.4, 1.1, 0.42); sh.rotation.x = 0; sh.position.set(0.7, -0.8, -1.2); q.add(sh); room.add(q); props.ropes.push(q); } room.add(mesh(tube([[34, 41, -84.8], [58, 38.4, -84.8], [84, 41, -84.8]], 0.12), M.linen, 0, 0, 0, false)); for (const x of [34, 84]) { const n = mesh(cyl(0.55, 0.55, 1.8, 14), M.dark, x, 41, -85.2); n.rotation.x = Math.PI / 2; room.add(n); } }
  { const g = desk(22, 40, 16), tan = model('M01', { own: true }).mesh.material; tan.color.setRGB(1.5, 1.42, 1.34); props.boots = tan; [[0, 0, 1, 0.5, 1], [1, 5.5, 1, 0.35, -1], [-1, -10, 0, 0.9, 1], [0, -15, 0, 0.75, -1]].forEach(([x, z, tall, a, side]) => { const b = new T.Group(), q = model(tall ? 'M01' : 'M06').g; if (tall) { q.scale.set(7.1, 7.1, 7.1 * side); q.position.y = 7.1 * 0.95; q.rotation.y = Math.PI; for (const k of q.children) k.material = tan; b.add(mesh(box(2.3, 0.72, 1.95, 0.1), M.black, -2.95, -0.4, 0)); b.rotation.order = 'YXZ'; b.rotation.z = -0.1; } else q.scale.set(0.83, 0.83, 0.83 * side); b.add(q); b.position.set(x, tall ? 16.36 : 16, z); b.rotation.y = a + Math.PI; g.add(b); }); for (let i = 0; i < 4; i++) g.add(mesh(cyl(1.3, 1.3, 1.6), i % 2 ? M.brass : M.black, -5 + (i % 2) * 0.8, 16.8, 9.4 + i * 2.8)); at(g, 80, FY, -18, 0); }
  { const g = new T.Group(); for (const x of [-14, 14]) g.add(mesh(box(1.4, 62, 9), M.dark, x, 0, 0)); g.add(mesh(box(28, 62, 0.6), M.dark, 0, 0, -4.2)); for (let k = 0; k < 6; k++) g.add(mesh(box(28, 1, 9), M.dark, 0, k * 12, 0)); g.add(books(R)); at(g, 96.5 - 5, FY, 28, -Math.PI / 2); }

  const lampG = model('M05', { cast: false }).g; lampG.position.set(-33, 0, -25); lampG.traverse((o) => { o.castShadow = false; }); room.add(lampG);
  const bulb = new T.MeshBasicMaterial({ color: 0xffd9a0 }), shade = new T.Group(); shade.add(mesh(new T.SphereGeometry(1.4, 18, 12), bulb, 0, 0, 0, false)); shade.position.set(-22, 34.5, -19); shade.quaternion.setFromUnitVectors(V(0, 1, 0), V(-23, 34, -19).normalize()); room.add(shade);

  const sun = new T.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.setScalar(mob ? 1536 : 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06; sun.shadow.radius = 1; sun.shadow.intensity = 0.86; scene.add(sun, sun.target);
  const lamp = new T.SpotLight(0xffcd98, 0, 170, 0.62, 0.9, 1.6); lamp.position.set(-22, 34, -19); lamp.castShadow = true; lamp.shadow.mapSize.setScalar(mob ? 1024 : 2048); lamp.shadow.bias = -0.0008; lamp.shadow.camera.near = 12; lamp.shadow.camera.far = 120; lamp.shadow.normalBias = 0.05; lamp.shadow.radius = -1; lamp.shadow.intensity = 0.92; lamp.target.position.set(1, 0, 0); scene.add(lamp, lamp.target);
  const hemi = new T.HemisphereLight(0xffffff, 0x3a2a1c, 0.3), glow = new T.PointLight(0xffa95c, 0, 260, 1.5); glow.position.set(26, 38, -44); scene.add(hemi, glow);
  const pic = new T.SpotLight(0xffe4c4, 0, 90, 0.75, 0.8, 1.4); scene.add(pic, pic.target);
  const pm = new T.PMREMGenerator(r), env = createEnv(), WINDOW = { x: -77.4, y: 22, z: -14, w: 74, h: 52 }, fx = createFx({ scene, sun, lamp, hemi, bulb: shade.position, win: WINDOW, mob });
  let bar = 0.5, soft = 3, envRT = null, envDay = -9;
  const ca = new T.Color(), cb = new T.Color(), D = { day: 0, want: 0, view: 0 };
  const lc = (o, a, b, k) => o.copy(ca.set(a)).lerp(cb.set(b), k);
  let dark = false; const ribs = M.table.normalScale.x;
  function applyDay() {
    const Y = dark ? DEEP : DAY, d = D.day * 2, i = Math.min(1, Math.floor(d)), k = d - i, A = Y[i], B = Y[i + 1], f = (n) => mix(A[n], B[n], k);
    lc(sun.color, A.key, B.key, k); sun.intensity = f('ki'); sun.position.set(...A.at.map((v, j) => mix(v, B.at[j], k))).multiplyScalar(1.7);
    lc(hemi.color, A.hemi, B.hemi, k); lc(hemi.groundColor, A.gnd, B.gnd, k); hemi.intensity = f('hi'); const L = f('lamp'); lamp.intensity = ss(0.15, 0.9, L) * f('lk'); lamp.shadow.autoUpdate = L > 0.14; sun.shadow.autoUpdate = L < 0.97; bulb.color.set(0xffd9a0).multiplyScalar(0.25 + 4 * ss(0.15, 0.7, L));
    lc(glow.color, A.fill[0], B.fill[0], k); glow.intensity = mix(A.fill[1], B.fill[1], k); glow.position.set(...[2, 3, 4].map((j) => mix(A.fill[j], B.fill[j], k))); soft = f('soft'); bar = f('bar'); LK[11] = f('spec'); r.toneMappingExposure = f('expo'); scene.environmentIntensity = f('ei'); lc(skyMat.color, A.sky, B.sky, k).multiplyScalar(f('si')); host.style.setProperty('--vig', f('vig'));
    if (Math.abs(D.day - envDay) > 0.035 || (D.day === D.want && envDay !== D.day)) { envDay = D.day; env.set(i, k); const n = pm.fromScene(env.scene, 0); scene.environment = n.texture; if (envRT) envRT.dispose(); envRT = n; }
    scene.background = ca.set(0x0c0a08).clone(); fx.day(D.day);
  }

  let W = 0, HT = 0, q = Math.min(devicePixelRatio || 1, 2), q0 = q, tm = 0; const Gv = { e: 0.016, n: 0, was: 0, stop: false };
  let hangAt = null, gal = false;
  const shots = {
    room: (a) => gal ? a < 0.9 ? { p: [4, 27, 120], l: [4, -2.5, -24], f: 2 * Math.atan(0.543 * Math.max(1, 0.462 / a)) * 180 / Math.PI } : { p: [7, 30, 112], l: [0, -6, -24], f: 42 * Math.max(1, 1.5 / a) } : a < 0.9 ? { p: [30, 32, 122], l: [4, 0, -24], f: 64 } : { p: [30, 33, 118], l: [8, 1, -24], f: 40 * Math.max(1, 1.45 / a) },
    work: (a) => { const k = a > 0.9 ? Math.max(1, 1.72 / a) : Math.max(1.8, 0.86 / a), d = a > 0.9 ? 0 : clamp((a - 0.46) / 0.1) * 4.2; return { p: [0, 37.5 * k + 1, 23.5 * k + 0.6 + d], l: [0, 1.2, (a > 0.9 ? 0.5 : 0.7) + d], f: 30 }; },
    back: (a) => { const k = (a > 0.9 ? Math.max(1, 1.72 / a) : Math.max(1, 0.98 / a)) * 1.08; return { p: [0, (a > 0.9 ? 39 : 41.5) * k, (a > 0.9 ? 24 : 16.5) * k], l: [0, 1.2, a > 0.9 ? 0.4 : -0.6], f: 30 }; },
    tear: (a) => { const k = Math.max(1, 0.75 / a); return { p: [0.4, 23 * k, -4.6 + 13 * k], l: [0.4, 1.9, -4.6], f: 30 }; },
    wall: (a) => { const k = Math.max(1, 0.9 / a); if (!hangAt) return { p: [-14, 21, -84 + 108 * k], l: [-14, 19, -84], f: 34 }; return { p: [hangAt.x, hangAt.y - 5, -28], l: [hangAt.x, hangAt.y - 0.5, -84], f: 2 * Math.atan(0.3057 * k) * 180 / Math.PI }; }
  };
  const C = { p: V(), l: V(), f: 30, b: 'room', t: 1 };
  const solve = (n) => shots[n](W / HT || 1.6);
  const veil = document.createElement('div'); veil.style.cssText = 'position:absolute;inset:0;background:#0c0a08;opacity:0;pointer-events:none'; host.appendChild(veil);
  const Z = { k: 1, o: V(), kt: 1, ot: V(), lo: 0.3, hi: 1.2 }; let jobs = [];
  const still = () => { Z.k = Z.kt = 1; Z.o.set(0, 0, 0); Z.ot.set(0, 0, 0); };
  const flush = () => { const j = jobs; jobs = []; j.forEach((f) => f()); };
  function cut(f) { jobs.push(f); if (C.t >= 1) C.t = 0; else if (C.t > 0.5) C.t = 1 - C.t; }
  function step(dt) { if (C.t < 1) C.t = Math.min(1, C.t + dt / 0.62); if (C.t >= 0.5 && jobs.length) flush(); veil.style.opacity = C.t < 1 ? ss(1, 0.35, Math.abs(C.t * 2 - 1)).toFixed(3) : 0; const k = 1 - Math.exp(-dt * 16); Z.k += (Z.kt - Z.k) * k; Z.o.lerp(Z.ot, k); }
  const zp = V(), zl = V(), zd = V(), zr = new T.Raycaster(), zn = new T.Vector2(), zpl = new T.Plane(), base = { p: V(), l: V() };
  function adj(p, l) { base.p.copy(p); base.l.copy(l); zd.copy(p).sub(l).multiplyScalar(Z.k); l.add(Z.o); p.copy(l).add(zd); }
  function grab(x, y) { const b = cv.getBoundingClientRect(); zn.set((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2); zr.setFromCamera(zn, cam); zl.copy(base.l).add(Z.o); cam.getWorldDirection(zd); if (Math.abs(zd.y) > 0.45) zd.set(0, 1, 0); zpl.setFromNormalAndCoplanarPoint(zd, zl); return zr.ray.intersectPlane(zpl, zp) ? zp.clone() : null; }
  const hold = () => { const m = base.p.distanceTo(base.l) * 0.42; if (Z.ot.length() > m) Z.ot.setLength(m); };
  function scale(f, x, y) { const c = grab(x, y); if (!c || C.t < 1) return; const k = clamp(Z.kt * f, Z.lo, Z.hi), s = k / Z.kt; Z.kt = k; const l = base.l.clone().add(Z.ot); Z.ot.copy(c).add(l.sub(c).multiplyScalar(s)).sub(base.l); if (k > 1) Z.ot.multiplyScalar(clamp((Z.hi - k) / (Z.hi - 1))); hold(); }
  function drag(x0, y0, x1, y1) { const a = grab(x0, y0), b = grab(x1, y1); if (!a || !b || C.t < 1) return; a.sub(b); Z.ot.add(a); hold(); Z.o.copy(Z.ot); }
  function go(n, f, d) { const set = () => { if (f) shots[n] = f; C.b = n; still(); }; if (d < 0) { if (jobs.length) jobs.push(set); else set(); return; } if (!d) { jobs = []; C.t = 1; set(); return; } if (!jobs.length && C.t >= 1) { const s = (f || shots[n])(W / HT || 1.6), q = solve(C.b); if (Math.hypot(...s.p.map((v, i) => v - q.p[i]), ...s.l.map((v, i) => v - q.l[i])) < 0.6) { if (f) shots[n] = f; C.b = n; return; } } cut(set); }
  function shot(n, d = 1.6) { if (C.b === n && !jobs.length) return; go(n, null, d); }
  function zoom(x0, z0, x1, z1, d = 1.4, off = 0) { go('zoom', (a) => { const D2 = Math.max((z1 - z0) / (1 - 2 * off) / 0.633, (x1 - x0) / (0.536 * a)) * 1.04, x = (x0 + x1) / 2, z = (z0 + z1) / 2 + off * D2 * 0.633; return { p: [x, 1.9 + D2 * 0.846, z + D2 * 0.533 + 0.2], l: [x, 1.9, z + 0.2], f: 30 }; }, d); }
  function size() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; W = w; HT = h; r.setPixelRatio(q); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  new ResizeObserver(size).observe(host); size();

  function govern(raw) {
    if (C.b === 'hub' || C.b === 'room') { if (q !== q0) { q = q0; size(); } Gv.e = 0.016; Gv.n = Gv.was = 0; Gv.stop = false; return; } if (Gv.stop || !(raw > 0.002 && raw < 0.12)) return;
    Gv.e += (raw - Gv.e) * 0.04; if (++Gv.n < 80 || Gv.e < 0.0178) return; Gv.n = 0;
    if (Gv.was && Gv.e > Gv.was * 0.95) { Gv.stop = true; q = Math.min(q0, q / 0.88); size(); return; } if (q * 0.88 < Math.max(0.65, q0 * 0.5)) { Gv.stop = true; return; } Gv.was = Gv.e; q *= 0.88; size();
  }
  function frame(dt, raw) {
    tm += dt; govern(raw); if (host.clientWidth !== W || host.clientHeight !== HT) size(); if (!W) return;
    if (D.day !== D.want) { const s = dt / 9; D.day = Math.abs(D.want - D.day) < s ? D.want : D.day + Math.sign(D.want - D.day) * s * D.rate; D.day = clamp(D.day); applyDay(); }
    step(dt); const s = solve(C.b); C.p.set(...s.p); C.l.set(...s.l); C.f = s.f; adj(C.p, C.l);
    cam.position.copy(C.p); cam.fov = C.f; cam.updateProjectionMatrix(); cam.lookAt(C.l); cam.updateMatrixWorld(); beam.colorWrite = beam.depthWrite = cam.position.y < 50; if (this && this.after) this.after(dt);
    const far = clamp((cam.position.distanceTo(C.l) - 60) / 40) * (C.b === 'work' || C.b === 'back' || C.b === 'zoom' ? 0 : 1), ext = C.b === 'wall' ? 120 : mix(34, 120, C.b === 'room' ? 1 : far), sc = sun.shadow.camera; if (Math.abs(sc.right - ext) > 0.01) { sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 5; sc.far = 330; sc.updateProjectionMatrix(); LK[4] = ext; } { const h = C.b === 'room' || C.b === 'hub' ? 1 : far; LK[3] = bar * mix(dark ? 0.72 : 0.36, 1.5, h); LK[2] = soft * mix(1, 0.45, h); }
    fx.step(dt); fx.frame(dt, tm, HT * q / (2 * Math.tan(C.f * Math.PI / 360)), C.b === 'room' || C.b === 'hub' ? 1 : far);
    if (!(this && this.over && this.over(dt, tm))) r.render(scene, cam);
  }

  const ray = new T.Raycaster(), pl = new T.Plane(V(0, 1, 0), 0), nd = new T.Vector2(), hit = V();
  function pick(x, y, h) { const b = cv.getBoundingClientRect(); nd.set((x - b.left) / b.width * 2 - 1, -(y - b.top) / b.height * 2 + 1); ray.setFromCamera(nd, cam); pl.constant = -h; return ray.ray.intersectPlane(pl, hit) ? { x: hit.x, z: hit.z } : null; }
  const pv = V(); function toScreen(x, y, z) { pv.set(x, y, z).project(cam); return [(pv.x + 1) / 2 * W, (1 - pv.y) / 2 * HT]; }
  const setDay = (v, now, rate = 1) => { D.want = clamp(v); D.rate = rate; if (now) { D.day = D.want; envDay = -9; } applyDay(); };
  { const s = solve('room'); C.p.set(...s.p); C.l.set(...s.l); C.f = s.f; }
  const post = createPost(r, scene), quality = createQuality(r, { sun, lamp, scene, cam, post, dpr(v) { q = q0 = v; size(); } });
  fx.level = () => quality.level; setDay(0, true); quality.set('auto'); r.shadowMap.needsUpdate = true;
  return { sun, lamp, hemi, glow, post, quality, look: LK, moods: DAY, deep(v) { dark = v; M.table.color.copy(v ? NUT : OAK); M.table.normalScale.setScalar(ribs * (v ? 0.25 : 1)); M.felt.color.set(v ? 0x2b3a42 : 0x4b524c); M.wall.color.copy(v ? TEAL : LIME); applyDay(); }, near: [lampG, shade], goods, DEEP, NUT, env, WINDOW, fx, bulb: shade.position, props, FY, shots, view: go, hangAt(x, y) { hangAt = x == null ? null : { x, y }; }, gallery() { gal = true; }, sim(dt) { tm += dt; step(dt); fx.step(dt); }, cut, adj, scale, drag, still, Z, get cutting() { return jobs.length > 0; }, r, scene, cam, M, room, host, cv, pic, shot, zoom, setDay, get W() { return W; }, get HT() { return HT; }, after: null, over: null, D, C, frame, pick, toScreen, puff: fx.puff, bump() {}, get port() { return W / HT < 0.9; }, get aspect() { return W / HT; }, get time() { return tm; } };
}
