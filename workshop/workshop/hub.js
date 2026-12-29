import { T, V, clamp, mix, ss, damp, std, mesh, box, cyl, lathe, blob } from '../game/lib.js';
import { pic } from '../game/art.js';
import { ART } from '../game/scenes.js';
import { createStands, poseStand, liftStand } from '../game/painting.js';
import { createDoll, WAIST } from '../cloth/doll.js';
import { EDGES } from '../cloth/stage.js';
import S from '../game/sound.js';
import { tr } from '../game/lang.js';

export const PLACES = [['paint', 'Реставрация картин'], ['cloth', 'Создание одежды'], ['book', 'Реставрация книги'], ['print', 'Создание штампа'], ['shoes', 'Реставрация обуви']];
const VIEW = {
  paint: { l: [5, 3, -21], turn: 0.05, rise: 0.2, w: [74, 34], h: 44, f: 40 }, cloth: { l: [-31, 1, -68], turn: 0.36, rise: 0.2, w: [62, 40], h: 58, f: 40 }, book: { l: [16, 2.4, 6], turn: -0.12, rise: 0.62, w: [46, 32], h: 27, f: 34 },
  print: { l: [58, 9, -72], turn: -0.1, rise: 0.14, w: [62, 44], h: 62, f: 40 }, shoes: { l: [80, 0, -18], turn: -0.72, rise: 0.34, w: [48, 30], h: 36, f: 36 }
};

function createBook(st) {
  const { M } = st, g = new T.Group(), top = new T.Group(); st.scene.add(g);
  g.add(mesh(box(5, 1, 13, 0.2), M.dark, -7, 0, 0), mesh(box(5, 1, 13, 0.2), M.dark, 7, 0, 0), mesh(box(18, 5.2, 0.9, 0.15), M.dark, 0, 0.6, -5.2)); top.position.set(0, 1.3, 6.2); top.rotation.x = 0.34; g.add(top); top.add(mesh(box(27, 0.7, 18, 0.15), M.dark, 0, 0, -8.6), mesh(box(27, 1.5, 0.8, 0.15), M.dark, 0, 0.3, 0.3));
  const lea = std({ color: 0x4a1f1c, roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.5 }); top.add(mesh(box(25.4, 0.35, 16.6, 0.12), lea, 0, 0.7, -8.5));
  const leaf = (k, th, m) => { const n = 30, P = [], U = [], I = []; for (let i = 0; i <= n; i++) { const a = i / n, y = th * (0.3 + 0.7 * ss(0, 0.16, a)) + 0.32 * Math.sin(Math.min(1, a * 1.35) * Math.PI) * (1 - a); for (const z of [0, 1]) { P.push(k * (0.05 + a * 11.9), y, (z - 0.5) * 15.6); U.push(k > 0 ? Math.max(0.004, (a - 0.075) / 0.925) : 1 - a, 1 - z); } if (i) { const o = i * 2; if (k > 0) I.push(o - 2, o - 1, o, o, o - 1, o + 1); else I.push(o - 2, o, o - 1, o, o + 1, o - 1); } } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); q.setIndex(I); q.computeVertexNormals(); const w = mesh(q, m, 0, 1.05, -8.5); w.castShadow = false; return w; };
  const edge = std({ color: 0xcbb68a, roughness: 0.95 }), pages = [mesh(box(11.7, 1, 15.5, 0.1), edge, 6, 1.02, -8.5), mesh(box(11.7, 0.5, 15.5, 0.1), edge, -6, 1.02, -8.5)]; pages.forEach((m) => top.add(m));
  const crop = (m, a, b, c, d) => { const t = pic(m).clone(); t.repeat.set(c - a, d - b); t.offset.set(a, b); t.needsUpdate = true; return t; };
  const blank = std({ color: 0x9a8b6d, roughness: 0.95, side: T.DoubleSide }), paper = std({ color: 0xe6d9b8, roughness: 0.95, side: T.DoubleSide }), torn = std({ map: pic('R03'), roughness: 0.95, side: T.DoubleSide, alphaTest: 0.5 }), good = std({ map: crop('R01', 0.0875, 0.045, 0.968, 0.957), roughness: 0.85, side: T.DoubleSide }), marb = std({ map: pic('X07'), roughness: 0.7, side: T.DoubleSide });
  const left = leaf(-1, 0.55, blank), right = leaf(1, 1.05, torn), under = leaf(1, 0.98, blank); top.add(left, right, under); for (const m of [good, marb, paper]) { const q = mesh(new T.PlaneGeometry(0.1, 0.1), m, 0, 0, -8, false); q.visible = false; top.add(q); }
  g.position.set(17, 0, 7); g.rotation.y = -0.16; return { g, top, clean(v) { right.material = v ? good : torn; left.material = v ? marb : blank; under.material = v ? paper : blank; lea.color.set(v ? 0x5c1f26 : 0x3b2620); lea.clearcoat = v ? 0.35 : 0; lea.roughness = v ? 0.45 : 0.9; } };
}

function createDress(st) {
  const btM = std({ color: 0xf0e7d2, roughness: 0.25, clearcoat: 0.8 }), btG = lathe([[0, 0.12], [0.2, 0.1], [0.4, 0.2], [0.48, 0.16], [0.5, 0.06], [0.4, 0], [0, 0]], 18, 0), button = () => { const g = new T.Group(); g.add(mesh(btG, btM)); g.userData.x = new T.Group(); return g; };
  const mat = std({ map: pic('X10'), color: 0xc7c2c7, roughness: 0.93, side: T.DoubleSide, sheen: 0.4, sheenColor: new T.Color(0x9fb4cc) }), d = createDoll(st, { arm: EDGES.armR, side: EDGES.sideR, buttons: [-5.9, -5.19, -4.4, -3.55], button, mat, depth: undefined });
  const q = d.dress.geometry, a = q.attributes.rq, uv = new Float32Array(a.count * 2); for (let i = 0; i < a.count; i++) { uv[i * 2] = (a.getX(i) + 8.5) / 20; uv[i * 2 + 1] = (a.getZ(i) + 10) / 20; } q.setAttribute('uv', new T.BufferAttribute(uv, 2));
  d.D.k = 1; d.tie(1); d.wear(0); d.belt.visible = d.bow.visible = true; d.belt.position.y = WAIST; const s = 25 / WAIST, p = st.props.doll; d.man.scale.setScalar(s); d.man.position.copy(p.position); d.man.rotation.y = p.rotation.y + 0.15; return d.man;
}

const MUD = `float mh(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
float mn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(mh(i),mh(i+vec3(1,0,0)),f.x),mix(mh(i+vec3(0,1,0)),mh(i+vec3(1,1,0)),f.x),f.y),mix(mix(mh(i+vec3(0,0,1)),mh(i+vec3(1,0,1)),f.x),mix(mh(i+vec3(0,1,1)),mh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
function muddy(st) {
  const m = st.props.boots, nt = { value: 0 }, u = { value: 1 }, y = { value: st.FY + 16 }; m.onBeforeCompile = (s) => { s.uniforms.uMud = u; s.uniforms.uNt = nt; s.uniforms.uMy = y; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMd;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMd=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vMd;uniform float uMud,uMy,uNt;float gMd;' + MUD).replace('#include <map_fragment>', '#include <map_fragment>\n{float h=(vMd.y-uMy)/14.,n=mn(vMd*.9)*.6+mn(vMd*2.7)*.3+mn(vMd*7.)*.15;gMd=uMud*smoothstep(.42,.62,n+.34-h*.75);vec3 d=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*vec3(1.05,.95,.82),.45)*.62;diffuseColor.rgb=mix(diffuseColor.rgb,d,uMud);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.125,.08)*(.7+.6*n),gMd);diffuseColor.rgb*=1.+uNt*2.2;}').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(mix(roughnessFactor*.62,.8,uMud),1.,gMd);'); }; m.customProgramCacheKey = () => 'mud'; return (v, d) => { if (v !== null) u.value = v ? 0 : 1; if (d !== undefined) nt.value = ss(0.6, 1, d); };
}

export function createHub(st, mem, sets = {}) {
  st.props.doll.position.set(-12, st.FY, -70); st.props.doll.rotation.y = -0.1;
  const { M, props, FY } = st, stands = st.stands = createStands(st), book = createBook(st), dress = createDress(st), shine = muddy(st), whale = new T.Group(), gap = props.ropes[2];
  { const q = mesh(new T.PlaneGeometry(9.24, 11.9), std({ map: pic('R02'), roughness: 0.9, side: T.DoubleSide }), 0, 0, 0); q.rotation.z = 0.012; whale.add(q); for (const x of [-3.7, 3.7]) whale.add(mesh(box(0.55, 2.3, 0.5, 0.08), M.pale, x, 4.9, 0.1)); { const sh = blob(8.9, 11.5, 1.1, 0.42); sh.rotation.x = 0; sh.position.set(0.7, -0.8, -1.4); whale.add(sh); } whale.position.set(gap.position.x, gap.position.y, -84.4); st.scene.add(whale); }
  const hitM = new T.MeshBasicMaterial(), hit = (id, w, h, d, x, y, z, k) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), hitM); m.position.set(x, y, z); m.visible = false; m.userData = { id, k }; m.updateMatrixWorld(); return m; };
  const hits = [hit('print', 38, 30, 24, 58, FY + 15, -68), hit('print', 48, 18, 3, 59, 34, -84), hit('cloth', 44, 32, 24, -42, FY + 16, -68), hit('cloth', 20, 46, 20, -12, FY + 23, -70), hit('shoes', 26, 34, 44, 80, FY + 17, -18), hit('book', 28, 11, 19, 17, 5, 6)];
  const LOOK = { print: V(58, 4, -68), cloth: V(-36, 2, -68), shoes: V(80, 0, -18), book: V(17, 3, 4) };
  let at = 0, on = null, k = 0, go = null, sway = 0, want = 0; const dir = V(), tl = V(), ray = new T.Raycaster(), nd = new T.Vector2();
  st.shots.hub = (a) => {
    const v = VIEW[PLACES[at][0]], t = 2 * Math.tan(v.f * Math.PI / 360), d = Math.max(v.h / t, (a < 0.9 ? v.w[1] : v.w[0]) / (t * a)), e = ss(0, 1, k), y = v.turn + sway * 0.035; tl.set(...v.l); const p = V(Math.sin(y) * Math.cos(v.rise), Math.sin(v.rise), Math.cos(y) * Math.cos(v.rise)).multiplyScalar(d).add(tl); if (go) { tl.lerp(go, e); p.lerp(go, 0.42 * e); p.y += 6 * e; } return { p: p.toArray(), l: tl.toArray(), f: mix(v.f, v.f * 0.92, e) };
  };
  const done = (id) => id === 'paint' ? ART.every((A) => mem.paint().includes(A.id)) : !!mem.done[id];
  function dress2() { for (const n in sets) sets[n].set(n === 'paint' ? mem.paint() : !!mem.done[n]); const c = !!mem.done.cloth; props.doll.visible = !c; dress.visible = c; book.clean(!!mem.done.book); shine(!!mem.done.shoes); whale.visible = !!mem.done.print; gap.visible = !whale.visible; stands.list.forEach((o) => poseStand(o, mem.paint().includes(ART[o.k].id))); }
  const flat = () => { const q = sets[PLACES[at][0]]; return q && q.ready ? q : null; }, pick = (x, y) => { const id = PLACES[at][0], q = flat(); if (q) { const k = q.pick(x, y); return k === null ? null : { id, k }; } const b = st.cv.getBoundingClientRect(); nd.set((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2); ray.setFromCamera(nd, st.cam); const h = ray.intersectObjects(id === 'paint' ? stands.list.map((o) => o.hit) : hits.filter((m) => m.userData.id === id), false)[0]; return h ? { id, k: id === 'paint' ? h.object.userData.k : 0 } : null; };
  const free = () => { const i = ART.findIndex((A) => !mem.paint().includes(A.id)); return i < 0 ? 0 : i; };
  const H = {
    stands, book, dress, pick, free, done, refresh: dress2, get at() { return at; }, set at(i) { const was = PLACES[at][0]; at = (i + PLACES.length) % PLACES.length; if (sets[was] && was !== PLACES[at][0]) sets[was].rest(); H.lay(); on = null; H.s = ''; }, get id() { return PLACES[at][0]; }, look(x) { want = clamp(x, -1, 1); if (flat()) flat().look(want); }, over(dt, tm) { const q = flat(); return !!q && q.draw(dt, tm, k); },
    state(id) { const n = ART.filter((A) => mem.paint().includes(A.id)).length; return done(id) ? true : id === 'paint' && n ? `${n} ${tr('из')} ${ART.length}` : ''; },
    lay() { const p = PLACES[at][0] === 'paint'; book.g.visible = PLACES[at][0] === 'book'; stands.racks.visible = p; stands.list.forEach((o) => { o.g.visible = p || mem.paint().includes(ART[o.k].id); }); },
    show(b) { st.air = b ? 40 : 0; book.g.visible = false; if (b) { dress2(); H.lay(); go = null; k = 0; whale.visible = !!mem.done.print; } else { stands.racks.visible = false; stands.list.forEach((o) => { o.g.visible = false; }); } on = null; },
    enter(id) { whale.visible = id === 'print' ? false : whale.visible; if (id === 'print') gap.visible = false; if (id === 'cloth') props.doll.visible = true; if (id === 'cloth' || id === 'shoes') dress.visible = false; },
    side() { const wall = st.C.b === 'wall'; stands.racks.visible = false; stands.list.forEach((o) => { o.g.visible = !wall && mem.paint().includes(ART[o.k].id); }); },
    hover(q) { const s = q ? q.id + q.k : ''; if (s === H.s) return; H.s = s; on = q; if (flat()) flat().hover(q ? q.k : null); if (q) S.tick(1500, 0.05, 0.07, 0.8); },
    dolly(id, n) { if (flat()) flat().aim(n); go = id === 'paint' ? stands.list[n].g.position.clone() : LOOK[id].clone(); }, set k(q) { k = q; },
    frame(dt) {
      shine(null, st.D.day);
      sway += (want - sway) * damp(3, dt); for (const o of stands.list) liftStand(o, mem.paint().includes(ART[o.k].id), on && on.id === 'paint' && on.k === o.k, dt);
    }
  };
  return H;
}
