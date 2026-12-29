import { T, V, clamp, mix, ss, damp, std, mesh, box, lumpy, dotMesh, rested } from '../game/lib.js';
import { PW, PH, TOP, SW, SH, INK } from './plate.js';
import S from '../game/sound.js';

export const STEPS = [
  { id: 'trace', name: 'Рисунок', t: 25 }, { id: 'cut1', name: 'Первый рез', t: 110 }, { id: 'ink1', name: 'Первая краска', t: 45 }, { id: 'print1', name: 'Первый отпечаток', t: 40 },
  { id: 'cut2', name: 'Вторая доска', t: 130 }, { id: 'ink2', name: 'Тёмная краска', t: 40 }, { id: 'print2', name: 'Совмещение', t: 30 }, { id: 'reveal', name: 'Открытие', t: 12 }, { id: 'hang', name: 'Верёвка', t: 15 }
];
const DAYS = [0, 0.08, 0.3, 0.42, 0.5, 0.62, 0.74, 0.85, 1], V0 = 15, REST = TOP + 0.035;
const Q0 = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(V(-1, 0, 0), V(0, 0, -1), V(0, -1, 0)));
const LX = 64, LY = 32.4, LZ = -83.9, LS = 0.52;

export function createGame(st, pl, K, ev) {
  const { X, P } = K, { F, SF, U, art } = pl, tw = [], chips = []; P.slab = pl.slab;
  const I = { raw: null, down: false, touch: false, tip: { x: 20, z: 4 }, want: { x: 20, z: 4 }, dir: { x: 0, z: 1 }, lift: 1, v: 0, ax: V(0.5, 0.75, 0.5).normalize(), yaw: 0, over: null };
  const G = { i: -1, step: null, tool: null, times: STEPS.map((s) => s.t), closing: 0, touched: false, did: false, tip: 0, idle: 0, finale: false, wall: 0, lit: 0 };
  const tween = (d, f, end, delay = 0) => { tw.push({ t: -delay, d, f, end }); }, ease = (k) => k * k * (3 - 2 * k), out = (k) => 1 - Math.pow(1 - k, 3), back = (k) => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
  const trace = pl.sheet('trace'), paper = pl.sheet('paper'), gap = st.room.children.find((o) => o.geometry && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters.width === 9 && Math.abs(o.position.x - LX) < 1);
  const over = []; st.room.updateMatrixWorld(true); st.room.traverse((o) => { if (o.isMesh && new T.Box3().setFromObject(o).min.y > 50) over.push(o); });
  const lumps = Array.from({ length: 6 }, (_, i) => { const m = mesh(lumpy(0.8, 0.16, i + 2, 26), std({ color: INK[0], roughness: 0.16, clearcoat: 1 })); m.visible = false; pl.slab.add(m); return m; });
  const port = () => st.aspect < 0.9;

  X.vtool.scale.setScalar(0.5); X.wide.scale.setScalar(0.62);
  const spot = { now: [] }, PROPS = ['can1', 'can2', 'slab', 'strop', 'rag', 'trash'];
  function layout() { P.brushes.position.set(port() ? -14.4 : 18.5, 0, port() ? -20 : -16); P.strop.rotation.y = port() ? Math.PI / 2 : 0; }
  const spots = () => port() ? { slab: [-3.6, 16.6], can1: [5.4, 16.2], can2: [5.4, 16.2], strop: [0, 16.4], trash: [6, 16.2] } : { slab: [15.4, -4.4], can1: [14.6, 4.2], can2: [14.6, 4.2], strop: [14.8, 0], trash: [14.4, -3.4] };
  function place(names) {
    const at = spots(); names.forEach((k) => { const [x, z] = at[k], p = P[k]; spot[k] = [x, z]; if (!p.visible) { p.visible = true; p.scale.setScalar(0.01); tween(0.5, (e) => p.scale.setScalar(Math.max(0.01, back(e)))); } p.position.set(x, 0, z); });
    for (const k of PROPS) if (!names.includes(k) && P[k].visible) tween(0.3, (e) => { if (!spot.now.includes(k)) P[k].scale.setScalar(Math.max(0.01, 1 - e)); }, () => { if (!spot.now.includes(k)) P[k].visible = false; }); spot.now = names.slice();
  }
  let view = null, noteSide = 'l';
  const Zn = (px, py, hw, hh, full) => ({ x: PW / 2 - px, z: py - PH / 2, hw, hh, full });
  function look(z, d = 1.4) {
    if (!z) { if (view !== 'all') { if (port()) st.zoom(-10, -13, 10, 21.8, d); else st.zoom(-19.5, -12, 20.5, 11.6, d); } view = 'all'; noteSide = 'l'; return; } if (view === z) return; view = z;
    if (port()) { st.zoom(z.x - z.hw - 0.5, z.z - z.hh - 1, z.x + z.hw + 0.5, z.z + z.hh + 1, d); noteSide = z.z < 3 ? 'b' : 't'; } else { st.zoom(z.x - z.hw - 1, z.z - z.hh - 0.5, z.x + z.hw + 1, z.z + z.hh + 0.5, d, 0.125); noteSide = z.x > 0 ? 'sl' : 'sr'; }
  }

  function emptyTrash() { const u = P.trash.userData; u.items.forEach((m) => { if (m.parent) m.parent.remove(m); }); u.items.length = 0; u.h = u.n = 0; u.dust.visible = false; }
  function bin(m, x, y, z, k = 0.8, vol = 0.03) {
    const J = P.trash, u = J.userData, i = u.n++, a = i * 2.4, r = 0.2 + 1.2 * ((i * 7) % 5) / 5, ty = 0.4 + u.h + 0.12 * (i % 3), tx = Math.cos(a) * r, tz = Math.sin(a) * r, s0 = m.scale.clone(); u.h = Math.min(3.5, u.h + vol); st.scene.add(m); m.position.set(x, y, z); u.items.push(m); if (u.items.length > 150) { const o = u.items.shift(); if (o.parent) o.parent.remove(o); }
    const rx = Math.random() * 0.3 - 0.15, top = 6.5 + Math.random() * 2; tween(0.45 + Math.random() * 0.15, (e) => { if (m.parent === J || !m.parent) return; const w = J.scale.x, X1 = J.position.x + tx * w, Z1 = J.position.z + tz * w, up = clamp(e / 0.75), dn = clamp((e - 0.75) / 0.25); m.position.set(mix(x, X1, up), dn > 0 ? mix(top, ty * w, dn) : mix(y, top, up) + 2 * Math.sin(up * 3.14), mix(z, Z1, up)); m.rotation.x += rx; m.rotation.y += rx * 0.6; }, () => { if (!m.parent) return; J.add(m); m.scale.copy(s0).multiplyScalar(k / Math.max(0.3, J.scale.x)); m.position.set(tx, ty, tz); S.tick(2600 + Math.random() * 900, 0.03, 0.06, 1.5); });
  }

  const laid = {}, LEN = { hake: 9, spoon: 7, pencil: 8, cloth: 0, inkknife: 7, roll1: 9, roll2: 9 };
  function lay(n, slot = 0, cnt = 1) {
    const g = X[n], po = port(), fl = n === 'cloth', o = slot - (cnt - 1) / 2, x = po ? o * (cnt > 2 ? 4.7 : 6.4) : -12.2 - (fl ? 1 : 0), z = po ? 21.4 - (fl ? 0.8 : 0) : (cnt > 3 ? 5.7 : 6.3) + o * (cnt > 3 ? 2.9 : cnt > 2 ? 3.7 : 5.6), dx = po ? 0 : -1, dz = po ? 1 : 0;
    laid[n] = { slot, cnt, x, z, dx, dz, l: LEN[n] ?? 7 }; const u = g.userData; u.held = false; u.lay = true; u.up = 0; u.rest = false; const p0 = g.visible ? g.position.clone() : V(x + dx * 14, 6, z + dz * 14), q0 = g.quaternion.clone(), q1 = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), fl ? V(0, 1, 0) : V(dx, 0.03, dz).normalize()); if (!fl && dz > 0) q1.multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI)); const rs = fl ? null : rested(g, q1, dz); if (rs) q1.copy(rs.q); g.visible = true;
    const y1 = rs ? rs.y : 0.1, fin = (e) => { if (!u.lay) return; g.position.set(mix(p0.x, x, e), mix(p0.y, y1, e) + Math.sin(e * 3.14) * 1.5, mix(p0.z, z, e)); g.quaternion.slerpQuaternions(q0, q1, e); }; u.y1 = y1;
    if (st.cutting) { fin(1); u.rest = true; } else tween(0.4, (e) => fin(ease(e)), () => { u.rest = true; S.tick(700, 0.08, 0.12, 0.7); });
  }
  const turns = []; let stood = port();
  function turned() {
    stood = port(); if (G.i < 0 || !G.step || G.finale) return; layout(); const v = view; if (v) { view = null; look(v === 'all' ? null : v, -1); } place(spot.now.slice());
    for (const n in laid) if (X[n].userData.lay) lay(n, laid[n].slot, laid[n].cnt); turns.forEach((f) => f());
  }
  const slotAt = (n, x, z) => { const q = laid[n]; if (!q) return 9; const t = clamp((x - q.x) * q.dx + (z - q.z) * q.dz, -0.5, q.l); return Math.hypot(x - q.x - q.dx * t, z - q.z - q.dz * t); };
  const rb = new T.Box3(), rc = V(), rs = V(), ringLaid = (n) => { const g = X[n]; if (!laid[n] || !g.userData.rest) return; rb.setFromObject(g); rb.getCenter(rc); rb.getSize(rs); let rx = rs.x / 2 + 0.6, rz = rs.z / 2 + 0.6; rx = Math.max(rx, rz * 0.5); rz = Math.max(rz, rx * 0.5); const c = st.cam.position, t = (c.y - 0.35) / (c.y - Math.max(0.35, rb.max.y * 0.5)); ring(c.x + (rc.x - c.x) * t, c.z + (rc.z - c.z) * t, rx, 1.1, 0.35, rz); };
  function takeUp(n) { hold(n); I.fly = 0; I.y = 0.6; S.tick(1500, 0.06, 0.2, 0.8); vib(8); }
  function stow(n) { const g = X[n], p = g.position.clone(), q = laid[n] || { dx: -1, dz: 0 }; g.userData.lay = false; g.userData.held = false; if (G.tool === n) G.tool = null; tween(0.4, (e) => { if (g.userData.held || g.userData.lay) return; g.position.set(p.x + q.dx * 16 * e * e, p.y + 3 * e, p.z + q.dz * 16 * e * e); }, () => { if (!g.userData.held && !g.userData.lay) g.visible = false; }); }
  function wob(n) { const g = P[n]; if (!g || g.userData.wob) return; g.userData.wob = true; tween(0.45, (e) => { g.rotation.z = Math.sin(e * 19) * 0.09 * (1 - e); }, () => { g.rotation.z = 0; g.userData.wob = false; }); }

  function supply(o) {
    let hit = false, dry = false; const s = { load: 0, busy: 0, ok: () => s.load > 0.001 && !s.busy, use(a) { s.load = Math.max(0, s.load - a); if (s.load < 0.02) s.load = 0; }, need: () => s.load <= 0.001 && !s.busy, at: () => spot[o.at], note: () => o.need };
    s.hot = (x, z) => { const p = spot[o.at]; return !!p && !s.busy && s.load < 0.97 && Math.hypot(x - p[0], z - p[1]) < 3; };
    s.frame = (dt) => {
      o.show(s.load); const p = spot[o.at]; if (!p) return;
      if (!s.busy) { if (G.tip > 0 && s.need()) ringAt(o.at, p[0], p[1], 2.5, 1.1, 0.5); if (I.down && I.fresh && I.raw) { if (s.hot(I.raw.x, I.raw.z)) { s.busy = 0.001; hit = false; I.fresh = false; S.tick(1200, 0.05, 0.16); } else if (s.need() && !dry) { dry = true; wob(o.at); S.tick(420, 0.07, 0.14, 0.8); } } if (!I.down) dry = false; return; }
      s.busy += dt; const q = clamp(s.busy / o.time), f = o.path(q); I.over = { x: p[0] + f[0], z: p[1] + f[2], y: f[1], k: 15 }; if (q > 0.5 && !hit) { hit = true; s.load = 1; G.did = true; o.on(p); vib(10); } if (q >= 1) { s.busy = 0; I.over = null; I.on = false; }
    }; return s;
  }

  function coat(o) {
    const f = o.f || F, on = o.on || 'all', R = 1.9, prog = () => f.progress(o.ch, on, o.inv);
    return Object.assign({
      foot: o.blade ? null : o.r, magnet(x, z) { if (prog() < 0.8) return [x, z]; const q = f.nearest(o.ch, on, x, z, R, o.inv); if (!q) return [x, z]; const k = 0.15 * (1 - ss(R * 0.5, R, q[2])); return [mix(x, q[0], k), mix(z, q[1], k)]; },
      prog, done: () => prog() >= (o.full || 0.985),
      work(a, b, d) { let g = 0; if (o.blade) { const n = Math.max(1, Math.ceil(d / 0.45)); for (let i = 1; i <= n; i++) { const k = i / n; g += f.blade(o.ch, o.mode || 'add', o.amt(d / n), mix(a.x, b.x, k), mix(a.z, b.z, k), o.blade, 0.4, I.yaw); } } else g = f.stroke(o.ch, o.mode || 'add', o.amt(d), a.x, a.z, b.x, b.z, o.r, { hard: o.hard, rough: o.rough }); if (o.fx && g > 0.002) o.fx(a, b, d); return g; },
      bot() {
        const r = o.blade || o.r, sw = this.sw || (this.sw = { i: 0 }), m = Math.max(1, Math.ceil((o.blade ? 8 : 10) / (r * 0.8)));
        if (on === 'all' && sw.i < (m + 1) * 6 && prog() < 0.93) { const hz = !!o.blade, L = hz ? 8 : 10, C = hz ? 10 : 8, k = Math.floor(sw.i / 2) % (m + 1), a = (sw.i + 1 >> 1) % 2 ? 1 : -1, u = -L + r * 0.8 + (2 * L - r * 1.6) * k / m, v = a * (C - 0.3), tx = hz ? u : v, tz = hz ? v : u; if (Math.hypot(I.raw.x - tx, I.raw.z - tz) < 0.15) sw.i++; return { x: tx, z: tz, down: true }; }
        const q = f.nearest(o.ch, on, I.tip.x, I.tip.z, 40, o.inv); return q ? { x: q[0] + Math.sin(st.time * 9) * 0.45, z: q[1] + Math.cos(st.time * 11) * 0.45, down: true } : null;
      }
    }, o);
  }

  const live = { len: 0, k: 0 }, onBoard = (x, z) => Math.abs(x) < 8 && Math.abs(z) < 10;
  function shed() { if (live.len > 0.7 && onBoard(I.tip.x, I.tip.z)) { const m = mesh(K.curls[Math.floor(Math.random() * 5)], G.i === 1 ? K.curlM : K.curlW), s = clamp(live.len / 3, 0.45, 1.25) * (G.tool === 'wide' ? 1.5 : 1); m.scale.setScalar(s); m.rotation.set(Math.random() * 6, Math.random() * 6, 0); const c = (v, l) => clamp(v, -l, l), vx = (Math.random() - 0.5) * 9, vz = (Math.random() - 0.3) * 6; drop(m, I.tip.x, TOP + 0.6, I.tip.z, c(I.tip.x + vx * 0.34, 7.6) / 0.34 - I.tip.x / 0.34, 5 + Math.random() * 2, c(I.tip.z + vz * 0.34, 9.6) / 0.34 - I.tip.z / 0.34); S.tick(2100, 0.03, 0.1, 1.5); } live.len = 0; }
  function chip(d) { live.len += d; if (live.len > (G.tool === 'wide' ? 2.8 : 5)) shed(); }

  const aimG = (() => { const g = new T.Group(), mk = (c, w, o) => { const m = new T.MeshBasicMaterial({ color: c, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, opacity: o }), k = new T.Group(); k.add(new T.Mesh(new T.RingGeometry(1 - w * 0.5, 1 + w * 0.5, 48).rotateX(-Math.PI / 2), m)); return k; }; const a = mk(0x14100c, 0.34, 0.55), b = mk(0xfff3d6, 0.16, 1), d = new T.Mesh(new T.CircleGeometry(0.16, 20).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xc8402a, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); a.children[0].renderOrder = 40; b.children[0].renderOrder = 41; d.renderOrder = 42; for (const [w, l, c, n] of [[0.42, 1.5, 0x14100c, 40], [0.2, 1.3, 0xfff3d6, 41]]) for (let i = 0; i < 4; i++) { const t = new T.Mesh(new T.PlaneGeometry(l, w).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: c, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, opacity: n === 40 ? 0.55 : 1 })), h = i * Math.PI / 2; t.rotation.y = -h; t.position.set(Math.cos(h) * 2.3, 0, Math.sin(h) * 2.3); t.renderOrder = n; g.add(t); } g.add(a, b, d); g.visible = false; st.scene.add(g); return g; })();

  function carve(ch, on) {
    const str = ch === 'cut1' ? 'str1' : 'str2', D = ch === 'cut1' ? art.W : art.L, pts = [], runs = []; let hits = 0, botR = null, slip = 0;
    for (const q of art.rails) { if (ch === 'cut1' && q.c !== 'W') continue; let p = []; const end = () => { if (p.length > 2) { runs.push(p); pts.push(...p); } p = []; }; q.p.forEach((v, i) => { if (i % 2 && i < q.p.length - 1) return; if (ch === 'cut2') { const l = D(v[0], v[1]); if (l > 0.02 || l < -0.3) { end(); return; } } p.push({ x: v[0], z: v[1], h: false }); }); end(); }
    const area = () => F.progress(ch, on), line = () => pts.length ? hits / pts.length : 1;
    const tool = (name, r) => ({
      aim: r, slow: name === 'wide' ? 7 : 9, rem: ch === 'cut1' ? 1 : 2, note: ch === 'cut1' ? 'carve' : 'cut2',
      magnet(x, z) { if (name === 'wide') return [x, z]; let b = null, bd = 0.45; for (const p of pts) if (!p.h) { const d = Math.hypot(p.x - x, p.z - z); if (d < bd) { bd = d; b = p; } } if (!b) return [x, z]; const k = 0.35 * (1 - ss(0.12, 0.45, bd)); return [mix(x, b.x, k), mix(z, b.z, k)]; },
      work(a, b, d) {
        if (!onBoard(b.x, b.z)) return; const off = D(b.x, b.z); let nh = 0, g = F.stroke(ch, 'max', 1, a.x, a.z, b.x, b.z, r, { hard: 0.86, rough: 0.12 });
        for (const p of pts) if (!p.h) { const dx = b.x - a.x, dz = b.z - a.z, t = clamp(((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1)); if (Math.hypot(p.x - a.x - dx * t, p.z - a.z - dz * t) < r + 0.04) { p.h = true; hits++; nh++; } }
        if (off > 0.07 || slip && off > 0) { slip += d; g += F.stroke(str, 'max', 1, a.x, a.z, b.x, b.z, clamp(slip * 0.45, 0.06, r * 0.82), { hard: 0.75, rough: 0.22 }); if (slip === d) { S.tick(3000, 0.1, 0.16, 2); vib(10); } } else if (off < 0) slip = 0;
        if (g < 0.002 && !nh) return;
        chip(d); S.rub((name === 'wide' ? 560 : 820) + I.v * (off < 0 ? 24 : 14), 1.05, 0.14, 220, 0.08); if (Math.random() < 0.45) st.puff(b.x, TOP + 0.1, b.z, { k: 'chip', n: 1, color: 0xe0b480, size: 0.3, v: 3.5, up: 5, fl: TOP + 0.03 });
      },
      press() { slip = 0; }, release: shed,
      bot() {
        if (name === 'vtool') { if (!botR || !botR.some((p) => !p.h)) { let b = null, bd = 999; for (const q of runs) for (const p of [q[0], q[q.length - 1]]) if (q.some((v) => !v.h)) { const d = Math.hypot(p.x - I.raw.x, p.z - I.raw.z); if (d < bd) { bd = d; b = [q, p]; } } if (b) { botR = b[0]; if (b[1] !== botR[0]) botR.reverse(); botR.b = 0; botR.up = true; } } if (botR) { const q = botR[Math.min(botR.b, botR.length - 1)], n = Math.hypot(I.tip.x - q.x, I.tip.z - q.z); if (botR.up) { if (n < 0.25) botR.up = false; return { x: q.x, z: q.z, down: false }; } if (n < 0.25) { botR.b++; if (botR.b >= botR.length) { const k = botR.findIndex((v) => !v.h); botR.b = Math.max(0, k); botR.up = true; } } return { x: q.x, z: q.z, down: true, slow: 9 }; } }
        const q = F.nearest(ch, on, I.tip.x, I.tip.z, 40); return q ? { x: q[0] + Math.sin(st.time * 9) * 0.1, z: q[1] + Math.cos(st.time * 11) * 0.1, down: q[2] < 1.2 } : null;
      }
    });
    const way = dash(runs); return { frame: () => { if (line() < 0.985 && G.tool !== 'wide') trail(way); }, tool, line, area, next: (cur) => chips.length > (cur === 'hake' ? 0 : 45) ? 'hake' : line() < 0.985 ? 'vtool' : area() < 0.99 ? 'wide' : chips.length ? 'hake' : cur, done: () => line() > 0.98 && area() > 0.985 && !chips.length, prog: () => 0.5 * line() + 0.5 * area() };
  }
  const brushP = () => ({ foot: 2.4, note: 'brush', work(a, b, d) { if (chips.length) S.rub(1500, 0.6, 0.12); const l = Math.hypot(b.x - a.x, b.z - a.z) || 1, dx = (b.x - a.x) / l, dz = (b.z - a.z) / l; for (const c of chips) if (Math.hypot(c.m.position.x - b.x, c.m.position.z - b.z) < 2.6 && (c.t > 0.12 || c.t === 0)) { kick(c, dx + (Math.random() - 0.5) * 0.4, dz + (Math.random() - 0.5) * 0.4, clamp(I.v * 0.8, 7, 17)); if (Math.random() < 0.4) S.tick(3000, 0.015, 0.07, 1.5); } }, bot() { if (!chips.length) return null; if (!this.c || !chips.includes(this.c) || this.go && I.tip.x * this.s > 9) { this.go = 0; this.c = chips.slice().sort((a, b) => Math.hypot(a.m.position.x - I.tip.x, a.m.position.z - I.tip.z) - Math.hypot(b.m.position.x - I.tip.x, b.m.position.z - I.tip.z))[0]; this.s = this.c.m.position.x < 0 ? -1 : 1; this.z = this.c.m.position.z; } const x = this.c.m.position.x - this.s * 2.2; if (!this.go && Math.hypot(I.tip.x - x, I.tip.z - this.z) < 0.7) this.go = 1; return this.go ? { x: I.raw.x + this.s * 2, z: this.z, down: true } : { x, z: this.z, down: false }; } });
  function carry(sh, o) {
    let sub = 0, from = null, hov = null; const at = { x: 0, z: 0 }, side = () => port() ? { x: 3, z: 13 } : { x: 14.5, z: 5 };
    const land = () => { sub = 2; if (o.land) o.land(); const m = sh.m, x0 = m.position.x, z0 = m.position.z, y0 = m.position.y, r0 = m.rotation.y, k = o.soft || 0.3, d = Math.hypot(x0, z0) || 1, l = Math.min(0.09, d * k) / d; at.x = x0 * l; at.z = z0 * l; if (o.off) o.off.value.set(at.x, at.z); S.tick(900, 0.2, 0.1, 0.5); tween(0.75, (e) => { const q = ease(e); m.position.set(mix(x0, at.x, q), mix(y0, REST, Math.pow(e, 1.6)), mix(z0, at.z, q)); m.rotation.y = r0 * (1 - q); sh.flat(1.3 * (1 - e) * (1 - e * 0.4), 0); }, () => { sh.flat(); S.tick(500, 0.12, 0.3, 0.6); S.tick(2400, 0.08, 0.12, 0.6); vib(12); for (let i = 0; i < 10; i++) st.puff((Math.random() - 0.5) * 18, 1, (Math.random() < 0.5 ? -1 : 1) * 11.5, { k: 'dust', n: 0.7, color: 0xe0d2b4, size: 0.9, a: 0.36 }); sub = 3; }); };
    return {
      note: o.note, goal: o.goal, auto: true, enter() { sh.reset(); sh.m.visible = true; sh.m.castShadow = true; hov = side(); turns.length = 0; turns.push(() => { hov = side(); }); sh.m.position.set(hov.x + 24, 8, hov.z); sh.m.rotation.y = -0.16; },
      press() { if (sub === 0) { sub = 1; from = { x: sh.m.position.x - I.raw.x, z: sh.m.position.z - I.raw.z }; S.tick(2000, 0.1, 0.12, 0.6); } }, release() { if (sub === 1) { if (Math.hypot(sh.m.position.x, sh.m.position.z) < (o.tol || 1.6)) land(); else sub = 0; } },
      frame(dt) {
        if (sub > 1) return; const m = sh.m; let x = hov.x, z = hov.z, y = 5.2 + Math.sin(st.time * 1.7) * 0.25; if (sub === 1) { x = I.raw.x + from.x; z = I.raw.z + from.z; const d = Math.hypot(x, z), k = 0.55 * (1 - ss(0.6, 2.6, d)); x *= 1 - k; z *= 1 - k; y = 2.6 + clamp(d * 0.25, 0, 2.5); }
        const f = damp(sub ? 12 : 4, dt), vx = (x - m.position.x) * f, vz = (z - m.position.z) * f; m.position.x += vx; m.position.z += vz; m.position.y += (y - m.position.y) * damp(7, dt); const d = Math.hypot(m.position.x, m.position.z); m.rotation.y += ((-0.16 * ss(1, 9, d)) - m.rotation.y) * damp(7, dt); m.rotation.z += (clamp(-vx / dt * 0.004, -0.12, 0.12) - m.rotation.z) * damp(6, dt); m.rotation.x += (clamp(vz / dt * 0.004, -0.12, 0.12) - m.rotation.x) * damp(6, dt); sh.flat(0.7 + 0.12 * Math.sin(st.time * 2.3), 0.25 * Math.sin(st.time * 1.3));
      },
      end() { sh.m.rotation.set(0, 0, 0); }, prog: () => sub / 3, done: () => sub === 3, bot() { if (sub === 0) return Math.hypot(sh.m.position.x - hov.x, sh.m.position.z - hov.z) < 0.6 ? { x: hov.x, z: hov.z, snap: true } : { x: hov.x, z: hov.z, down: false }; const d = Math.hypot(sh.m.position.x, sh.m.position.z); return { x: from ? -from.x : 0, z: from ? -from.z : 0, down: sub === 1 && d > 0.3 }; }
    };
  }

  function peel(sh, o) {
    const hw = SW / 2, hh = SH / 2, cx = hw - 0.6, cz = hh - 0.6; let u = null, k = 0, want = 0, from = null, p0 = null, nt = 0, cr = 0; const pm = () => Math.abs(u.x) * hw + Math.abs(u.z) * hh;
    const choose = (mx, mz, l) => { const m = { x: mx / l, z: mz / l }; let ux = -m.x, uz = -m.z; if (Math.hypot(p0.x / hw, p0.z / hh) > 0.35) { const q = Math.hypot(p0.x, p0.z), ex = p0.x / q, ez = p0.z / q; if (m.x * ex + m.z * ez > -0.3) { ux = ex; uz = ez; } else { ux = ux * 0.6 + ex * 0.4; uz = uz * 0.6 + ez * 0.4; } } const q = Math.hypot(ux, uz) || 1; u = { x: ux / q, z: uz / q }; sh.d = [u.x, u.z]; };
    return {
      note: o.note, goal: o.goal, auto: true, enter() { sh.R = o.R || 1.7; },
      press() { const x = I.raw.x, z = I.raw.z; if (Math.abs(x) > hw + 1.8 || Math.abs(z) > hh + 1.8) return; if (k < 0.02) { u = null; k = want = 0; p0 = { x, z }; } from = { x, z, w: want }; S.tick(2000, 0.08, 0.12, 0.6); },
      release() { from = null; if (u) want = want > 0.5 ? 1 : 0; },
      frame(dt) {
        if (G.tip > 0 && !from && k < 0.02) { const c = Math.floor(st.time * 1.3) % 4; ring(c === 0 || c === 3 ? cx : -cx, c < 2 ? cz : -cz, 1.7, 1.1, TOP + 0.2); } else P.ring.material.opacity = 0;
        if (from && I.down) { const mx = I.raw.x - from.x, mz = I.raw.z - from.z, l = Math.hypot(mx, mz); if (!u && l > 0.35) choose(mx, mz, l); if (u) want = clamp(from.w + Math.abs(mx * u.x + mz * u.z) * 1.4 / (2 * pm())); } if (!u) return; if (want > 0.94) want = 1;
        const L = 2 * pm(), ds = clamp((want - k) * damp(10, dt) * 1.4, -30 / L * dt, (o.v || 16) / L * dt); if (Math.abs(ds) < 0.0001) return; k = k + ds > 0.998 ? 1 : Math.max(0, k + ds); sh.curl(mix(pm() + 0.2, -pm() - 1.2, k)); if (o.tick) o.tick(k); if (ds < 0) return;
        I.on = true; S.move(clamp(ds * L / dt, 2, 30), -1, 0, dt); S.rub(1700, 0.7, clamp(ds * L / dt * 0.012, 0.02, 0.12)); if ((cr += ds * L) > 0.5) { cr = 0; S.tick(2600 + Math.random() * 2400, 0.018, 0.13, 2.5); } const n = Math.floor(k * 9); if (o.sing && n > nt) { nt = n; S.note(n, 0.07); }
      },
      prog: () => k, done: () => k >= 1, end() { P.ring.material.opacity = 0; sh.turn(); if (o.end) o.end(); }, bot: () => from ? { x: I.raw.x - cx * 0.5, z: I.raw.z - cz * 0.5, down: true, slow: 11 } : { x: cx, z: cz, snap: true }
    };
  }
  const hq = new T.Quaternion(), hv = V();
  function hero(sh, D = 26) { const c = st.cam, a = st.aspect, h = 2 * D * Math.tan(c.fov * Math.PI / 360), k = Math.min(h * 0.86 / SH, h * a * 0.86 / SW); hv.set(0, 0, -1).applyQuaternion(c.quaternion).multiplyScalar(D).add(c.position); hq.copy(c.quaternion).multiply(Q0); return k; }
  function show(sh, hold, next) {
    const m = sh.m, p0 = m.position.clone(), q0 = m.quaternion.clone(), s0 = m.scale.x; m.castShadow = false; let t = 0; tween(1.15, (e) => { G.lit = Math.max(G.lit, e); const k = hero(sh), q = ease(e); m.position.lerpVectors(p0, hv, q); m.quaternion.slerpQuaternions(q0, hq, q); m.scale.setScalar(mix(s0, k, q)); if (e > 0.5) sh.flat(0.3 * (1 - e) + 0.06); }, () => { flash(sh); tween(hold, (e) => { const k = hero(sh); m.position.copy(hv); m.quaternion.copy(hq); m.scale.setScalar(k); }, next); });
  }
  const flash = (sh) => tween(1.1, (e) => { sh.V.uSh.value = -3 + 32 * e; }, () => { sh.V.uSh.value = -9; });

  const Z0 = {};
  function seq(ph, fin) {
    let i = -1, p = null, w = 0, on = false, cur = null, hot = null, list = [], got = -9;
    const u = () => p && p.tools ? (cur ? p.tools[cur] : Z0) : p || Z0, sup = () => u().sup, act = () => on && !p.wait && !s.over, val = (f, d) => typeof f === 'function' ? f() : f ?? d;
    const toolAt = (x, z) => { let b = null, bd = 1.9; for (const n of list) { const d = slotAt(n, x, z); if (d < bd) { bd = d; b = n; } } return b; };
    const s = { ph, y: () => val(u().y, TOP), planeY: () => val(u().planeY, TOP), tapY: () => p && p.tools ? 1 : s.planeY() };
    const body = () => {
      G.did = false; F.clip();
      if (!p.wait) { list.forEach((n) => { if (!(p.tools && p.tools[n])) stow(n); }); list = p.tools ? Object.keys(p.tools) : []; cur = null; place(p.props || []); hold(null); list.forEach((n, k) => lay(n, k, list.length)); if (i) G.idle = 0; }
      if (p.enter) p.enter(); I.fresh = false; on = true;
    };
    const enter = () => { p = ph[++i]; w = 0; on = false; if (!p.wait) look(p.zone || null); if (st.cutting) st.cut(body); else body(); };
    const next = () => { if (s.over) return; if (p.end) p.end(); I.over = null; I.on = false; P.ring.material.opacity = 0; if (i === ph.length - 1) { if (!s.over) { s.over = true; list.forEach(stow); list = []; hold(null); done(0.2); } return; } if (!s.over) enter(); };
    const take = (n) => { I.down = false; if (n === cur && st.time - got < 0.5) return; got = st.time; if (cur) lay(cur, list.indexOf(cur), list.length); if (n === cur) { cur = null; G.tool = null; } else { cur = n; takeUp(n); } G.idle = 0; };
    s.start = enter; s.slowOf = () => u().slow; s.locked = () => !on || p.wait > 0 || !!(sup() && sup().busy); s.hint = () => !!(act() && p.big);
    s.at = (x, z) => !!(act() && (!p.tools || toolAt(x, z) || sup() && sup().hot(x, z)));
    s.magnet = (x, z) => { const m = u().magnet; return !on || !m ? [x, z] : m.call(u(), x, z); };
    s.press = () => { I.fresh = true; if (!act()) return; const n = toolAt(I.raw.x, I.raw.z); if (n) { take(n); return; } const q = u(); if (q.press) q.press(); if (p.tools && !cur) S.tick(420, 0.07, 0.12, 0.8); }; s.release = () => { const q = u(); if (q.release) q.release(); };
    s.work = (a, b, d) => { const q = u(); if (!q.work || !act() || q.sup && !q.sup.ok()) return; I.fresh = false; q.work(a, b, d); if (Math.abs(b.x) < 11 && Math.abs(b.z) < 13) G.did = true; };
    s.canEnd = () => !!(act() && !p.auto && G.did); s.accept = () => { if (s.canEnd()) { S.note(6, 0.08); next(); } }; s.full = () => !!(p && on && (!p.done || p.done()));
    s.cursor = () => !on ? 'default' : hot ? 'pointer' : G.tool ? 'none' : p.press ? I.down ? 'grabbing' : 'grab' : 'default';
    s.frame = (dt) => {
      dots.count = 0; if (!on) return; P.ring.material.opacity = 0; hot = I.down || !I.raw || !list.length || I.touch ? null : toolAt(I.raw.x, I.raw.z);
      for (const n of list) { const g = X[n], d = g.userData; if (n !== cur && d.lay && d.rest) { d.up += ((hot === n ? 0.55 : 0) - d.up) * damp(14, dt); g.position.y = d.y1 + d.up; } }
      const q = u(); U.uRem.value = q.rem || p.rem || 0; if (q.sup) q.sup.frame(dt); if (p.tools && q.frame) q.frame(dt); if (p.frame) p.frame(dt);
      if (G.tip > 0 && p.tools) { const n = p.next(cur); if (n && n !== cur) ringLaid(n); }
      if (p.wait) { w = Math.min(p.wait, w + dt); if (w >= p.wait) next(); return; }
      if (p.auto && p.done()) next();
    };
    s.goal = () => p && p.goal;
    s.note = () => { if (p && p.wait) return null; const q = u(); return p && p.tell ? p.tell(cur) : q.sup && q.sup.need() ? [q.sup.note()] : p && p.tools && !cur ? [p.pick || 'pickup'] : [q.note || p && p.note]; };
    s.foot = () => { const q = u(); return !on || p.wait || hot || !G.tool ? null : q.sup && !q.sup.ok() ? { r: 0.3 } : q.aim ? { a: q.aim } : q.blade ? { b: q.blade } : q.foot ? { r: q.foot } : null; };
    s.bot = () => { if (s.over || !p || !on || p.wait) return null; const q = u(), r = { x: I.raw.x, z: I.raw.z, down: false }; if (p.tools) { if (s.full()) return r; const n = p.next(cur); if (n && n !== cur) return { x: laid[n].x + laid[n].dx, z: laid[n].z + laid[n].dz, snap: true, keep: true }; } if (q.sup && q.sup.need()) { const a = q.sup.at(); return { x: a[0], z: a[1], snap: true, keep: true }; } return q.sup && q.sup.busy ? null : q.bot && q.bot() || r; };
    s.prog = () => s.over ? 1 : (i + (p.wait ? w / p.wait : on ? p.prog() : 0)) / ph.length; s.end = () => { list.forEach(stow); list = []; U.uRem.value = 0; if (fin) fin(); }; return s;
  }
  const dots = dotMesh(0.068, 4000), dotM = new T.Matrix4(); dots.renderOrder = 37; st.scene.add(dots);
  const dash = (runs) => runs.flatMap((r) => { const o = []; let l = 0, nx = 0; for (let i = 1; i < r.length; i++) { const a = r[i - 1], b = r[i], d = Math.hypot(b.x - a.x, b.z - a.z); while (nx <= l + d) { if (nx % 0.75 < 0.46) { const k = (nx - l) / (d || 1); o.push([mix(a.x, b.x, k), mix(a.z, b.z, k), k < 0.5 ? a : b]); } nx += 0.12; } l += d; } return o; });
  const trail = (list) => { for (const [x, z, p] of list) if (!p.h && dots.count < 4000) dots.setMatrixAt(dots.count++, dotM.makeTranslation(x, TOP + 0.05, z)); dots.instanceMatrix.needsUpdate = true; };

  function footFrame() { const s = G.step, f = P.foot, u = f.userData, q = s && !G.closing && s.foot ? s.foot() : null, see = !!q && !!I.raw && !I.over && (!I.touch || I.down); f.visible = see && !q.a; aimG.visible = see && !!q.a; if (aimG.visible) { aimG.position.set(I.tip.x, TOP + 0.1, I.tip.z); aimG.scale.set(q.a, 1, q.a); } if (!f.visible) return; u.C.visible = !!q.r; u.B.visible = !!q.b; f.position.set(I.tip.x, s.y() + 0.09, I.tip.z); if (q.r) { f.rotation.y = 0; f.scale.set(q.r, 1, q.r); } else { f.rotation.y = -I.yaw; f.scale.set(1, 1, 1); u.bars[0].scale.x = u.bars[1].scale.x = 2 * q.b; u.bars[2].position.x = -q.b; u.bars[3].position.x = q.b; } u.a.opacity = I.down ? 0.5 : 0.95; u.b.opacity = I.down ? 0.2 : 0.45; }
  function hold(n) { const o = G.tool; if (o === n) return; if (o && !X[o].userData.lay) { const g = X[o], p = g.position.clone(); g.userData.held = false; tween(0.45, (e) => { if (g.userData.held || g.userData.lay) return; g.position.set(p.x + 26 * e * e, p.y + 6 * Math.sin(e * 3), p.z + 6 * e); }, () => { if (!g.userData.held && !g.userData.lay) g.visible = false; }); } G.tool = n; if (n) { const g = X[n]; g.visible = true; g.userData.held = true; g.userData.lay = false; I.lift = 1; I.fly = 1; } }
  const tall = {}, ringAt = (n, x, z, r, a, y) => { const p = P[n]; if (!p) { ring(x, z, r, a, y); return; } if (!tall[n]) { const b = new T.Box3().setFromObject(p); tall[n] = b.max.y / (p.scale.y || 1); } const c = st.cam.position, t = (c.y - y) / (c.y - Math.max(y, tall[n] * p.scale.y * 0.5)); ring(c.x + (x - c.x) * t, c.z + (z - c.z) * t, r, a, y); };
  const ring = (x, z, r, a = 1, y = TOP + 0.1, rz = r) => { P.ring.position.set(x, y, z); const k = 1 + 0.08 * Math.sin(st.time * 5); P.ring.scale.set(r * k, 1, rz * k); P.ring.material.opacity = a * (0.55 + 0.35 * Math.sin(st.time * 5)); };
  const vib = (n) => { if (I.touch && navigator.vibrate && S.on) try { navigator.vibrate(n); } catch (_) {} };
  const fit = (area, sec, lo, hi, v = V0) => clamp(area * 1.35 / (2 * v * Math.max(1, sec)), lo, hi), passes = (t, w, area, v = V0) => Math.max(0.5, t * w * v / (area * 1.35));
  function drop(m, x, y, z, vx, vy, vz) { m.position.set(x, y, z); st.scene.add(m); chips.push({ m, v: V(vx, vy, vz), w: V(Math.random() * 14 - 7, Math.random() * 6 - 3, Math.random() * 14 - 7), t: 0 }); if (chips.length > 150) st.scene.remove(chips.shift().m); }
  const onB = (c) => Math.abs(c.m.position.x) < 8.3 && Math.abs(c.m.position.z) < 10.3, kick = (c, dx, dz, v) => { c.t = 0; c.v.set(dx * v, 4 + Math.random() * 4, dz * v); };
  const clearAll = () => { chips.forEach((c) => st.scene.remove(c.m)); chips.length = 0; emptyTrash(); };


  const one = (tool, o, goal, props = []) => ({ tools: { [tool]: o }, goal, props, big: true, next: () => tool, prog: o.prog, done: o.done });
  const inkP = (n, t) => {
    const can = 'can' + n, ch = 'ink' + n, roll = 'roll' + n, col = INK[n - 1], ku = X.inkknife.userData, n1 = passes(t * 0.2, 4.3, 59), n2 = passes(t * 0.42, 4.3, 320), cap = 255; let acc = 0, rl = 0, refill = true; const amt = lumps.map(() => 0);
    const sl = () => spot.slab || [99, 99], on = (x, z, m = 0) => Math.abs(x - sl()[0]) < 4.2 + m && Math.abs(z - sl()[1]) < 3.5 + m, film = () => SF.progress('film'), stock = () => amt.reduce((a, b) => a + b, 0), over = () => on(I.tip.x, I.tip.z, 1.2), rawOver = () => I.raw && on(I.raw.x, I.raw.z, 1.2);
    const ld = () => { const r = X[roll].userData.rub; r.color.set(0x3a3634).lerp(col, clamp(rl * 1.6)); r.clearcoat = 0.2 + 0.8 * rl; };
    const dab = supply({ at: can, need: can, time: 1.2, path: (q) => [0.4 * Math.sin(q * 9), q < 0.5 ? mix(5, 1.5, ease(q * 2)) : mix(1.5, 6, ease(q * 2 - 1)), 0.2], show: (l) => { ku.goo.visible = l > 0; ku.goo.scale.setScalar(Math.max(0.01, 0.45 + 0.55 * l)); }, on: () => { S.tick(320, 0.16, 0.3, 0.6); S.thump(130, 0.1, 0.2); } });
    const cover = coat({ ch, blade: 2.1, full: 0.975, amt: (d) => (0.4 + 1.5 * rl) * d / (n2 * 0.8) }), low = { y: () => over() ? 0.45 : TOP, planeY: () => rawOver() || I.raw && Math.abs(I.raw.x) > 10.6 ? 0.45 : TOP };
    return {
      goal: ch, props: ['slab', can], big: true, next: (cur) => chips.length ? 'hake' : stock() + film() * 2 < 1.4 ? 'inkknife' : roll, prog: () => F.progress(ch), done: cover.done,
      tell: (cur) => { const few = stock() + film() * 2 < 1.4; return [cur === 'hake' && chips.length ? 'brush' : cur === 'inkknife' ? !few ? 'takeroll' : dab.need() ? can : 'dab' : cur !== roll ? few ? 'takeknife' : 'takeroll' : stock() > 0 && film() < 0.6 && (rl < 0.1 || over()) ? 'charge' : rl > 0.1 ? 'roll' : film() < 0.1 ? 'takeknife' : 'reload']; },
      enter() { SF.clear(); ku.goo.visible = false; pl.slabCol.copy(col); ku.gm.color.copy(col); lumps.forEach((m) => { m.visible = false; m.material.color.copy(col); }); U.uWet.value = 1; ld(); },
      frame() { lumps.forEach((m, i) => { const k = amt[i]; m.visible = k > 0.02; if (m.visible) m.scale.set(1.25 * (0.5 + 0.5 * k), 0.5 * k + 0.02, 0.8 * (0.5 + 0.5 * k)); }); },
      end() { lumps.forEach((m) => { m.visible = false; }); chips.forEach((c) => { const q = c.m.position; F.stroke(ch, 'sub', 1, q.x, q.z, q.x + 0.1, q.z, 0.5, { hard: 0.6 }); }); },
      tools: {
        ...(chips.length ? { hake: brushP() } : {}),
        inkknife: Object.assign({ sup: dab, foot: 0.7, frame() { if (G.tip > 0 && !dab.need()) ring(sl()[0], sl()[1], 4.4, 1.1, 0.6); }, work(a, b, d) { if (!on(b.x, b.z)) return; const p = sl(); acc += d; S.rub(600, 0.8, 0.12); if (acc < 0.9) return; acc = 0; let i = amt.findIndex((v) => v < 0.05); if (i < 0) i = amt.indexOf(Math.min(...amt)); amt[i] = 1; const q = lumps[i]; q.position.set(b.x - p[0], 0.45, b.z - p[1]); q.rotation.y = i * 2; SF.stroke('film', 'max', 0.7, a.x - p[0], a.z - p[1], b.x - p[0], b.z - p[1], 0.7, { rough: 0.5 }); S.tick(420, 0.09, 0.24, 0.7); vib(8); dab.use(0.125); }, bot: () => ({ x: sl()[0] + Math.sin(st.time * 2.2) * 2.8, z: sl()[1], down: true }) }, low),
        [roll]: Object.assign({
          blade: 2.1, magnet(x, z) { return rawOver() ? [x, z] : cover.magnet(x, z); },
          work(a, b, d) {
            if (on(b.x, b.z)) {
              const p = sl(); if (stock() > 0) { let i = -1, bd = 99; amt.forEach((v, j) => { if (v < 0.01) return; const q = lumps[j].position, e = Math.hypot(q.x + p[0] - b.x, q.z + p[1] - b.z); if (e < bd) { bd = e; i = j; } }); amt[i] = Math.max(0, amt[i] - d * 0.022); const m = Math.max(1, Math.ceil(d / 0.45)); for (let j = 1; j <= m; j++) SF.blade('film', 'add', d / m * 2 / (n1 * 0.8), mix(a.x, b.x, j / m) - p[0], mix(a.z, b.z, j / m) - p[1], 2.1, 0.4, I.yaw); }
              const f = film(); if (rl < 1 && f > 0.03) { rl = Math.min(1, rl + d * 0.07 * f); if (stock() <= 0) SF.flood('film', 'sub', d * 0.0035); S.rub(2100, 0.7, 0.13, 420, 0.03); } else if (stock() > 0) S.rub(2100, 0.7, 0.13, 420, 0.03); if (f > 0.05 && Math.random() < d * 0.5) S.tick(4200, 0.012, 0.1, 2);
            } else if (Math.abs(b.x) < 9.6 && Math.abs(b.z) < 11.6) {
              if (rl <= 0.004) { S.rub(1400, 0.5, 0.05); return; } if (cover.work(a, b, d) < 0.002) return; if (onBoard(b.x, b.z)) rl = Math.max(0, rl - d / cap); S.rub(2500 - 500 * rl, 0.7, 0.14, 380, 0.03); if (Math.random() < d * 0.6) S.tick(4600, 0.012, 0.09, 2);
            } ld();
          },
          frame() { if (G.tip > 0 && rl < 0.1) ring(sl()[0], sl()[1], 4.4, 1.1, 0.6); },
          bot() { if (rl < 0.12) refill = true; if (rl > 0.95) refill = false; const p = sl(); return refill ? { x: p[0] + Math.sin(st.time * 0.9) * 2, z: p[1] + Math.sin(st.time * 5) * 2.6, down: true } : cover.bot(); }
        }, low)
      }
    };
  };
  const spoon = (ch, sec) => { const r = fit(320, sec, 1.1, 2.6), n = passes(sec, 2 * r, 320); return one('spoon', coat({ ch, r, note: 'spoon', hard: 0.35, rough: 0.2, amt: (d) => d / (n * 1.25 * r), fx() { S.rub(1150, 0.9, 0.11, 520, 0.02); } }), 'spoon'); };
  const away = (sh) => { const m = sh.m, p = m.position.clone(), l = G.lit; tween(0.9, (e) => { G.lit = l * (1 - e); m.position.set(p.x - 34 * e * e, p.y + 7 * Math.sin(e * 2.5), p.z - 5 * e); }, () => { m.visible = false; }); };
  const mat = () => { chips.splice(0).forEach((c) => tween(0.3, (e) => { c.m.scale.y = Math.max(0.02, 1 - e); }, () => st.scene.remove(c.m))); };

  const copy = (t, ch, n) => { const r = fit(320, t * 0.5, 0.8, 2.4), q = passes(t * 0.5, 2 * r, 320); return [carry(trace, { note: 'lay' + n, goal: 'lay' + n, tol: 2.2 }), one('pencil', coat({ ch, r, note: 'pencil', hard: 0.4, rough: 0.4, amt: (d) => d / (q * 1.25 * r), fx() { S.rub(3100, 0.8, 0.1); } }), 'pencil'), peel(trace, { note: 'lift', goal: 'lift', v: 24, end: () => away(trace) })]; };
  function swap() {
    const B = pl.board; S.tick(500, 0.12, 0.2, 0.6); tween(0.7, (e) => { const q = e * e; B.position.set(-36 * q, 3 * Math.sin(Math.min(1, e * 1.6) * 1.57), 0); B.rotation.z = 0.06 * Math.sin(e * 3.14); }, () => {
      U.uBd.value = 2; U.uWet.value = 1; tween(0.8, (e) => { const q = out(e); B.position.set(36 * (1 - q), 3 * (1 - ease(clamp(e * 1.5 - 0.5))), 0); B.rotation.z = -0.05 * (1 - q); }, () => { B.position.set(0, 0, 0); B.rotation.z = 0; S.thump(150, 0.14, 0.4); S.tick(420, 0.1, 0.2, 0.7); vib(14); for (let i = 0; i < 12; i++) st.puff((Math.random() - 0.5) * 17, 0.9, (Math.random() < 0.5 ? -1 : 1) * 10.6, { k: 'dust', n: 0.7, color: 0xd0ba96, size: 0.8, a: 0.36 }); });
    });
  }

  const mk = {
    trace: (t) => seq(copy(t, 'chalk', '')),
    cut1() {
      const c = carve('cut1', 'aW'), sharp = { wide: 0, vtool: 0 }, need = 26, edge = (n) => ({ note: 'strop', foot: 0.5, planeY: 0.7, y: () => { const p = spot.strop || [99, 99]; return Math.abs(I.tip.x - p[0]) < (port() ? 6.4 : 2.2) && Math.abs(I.tip.z - p[1]) < (port() ? 2.2 : 6.4) ? 0.68 : 0.2; }, magnet(x, z) { const p = spot.strop, po = port(); if (Math.abs(x - p[0]) > 7 || Math.abs(z - p[1]) > 7) return [x, z]; return po ? [x, mix(z, p[1], 0.5)] : [mix(x, p[0], 0.5), z]; }, work(a, b, d) { const p = spot.strop, po = port(); if (Math.abs((po ? b.x : b.z) - (po ? p[0] : p[1])) > 5.8 || Math.abs((po ? b.z : b.x) - (po ? p[1] : p[0])) > 2) return; G.did = true; const k0 = sharp[n]; sharp[n] = Math.min(need, k0 + d); X[n].userData.sh.roughness = mix(0.6, 0.14, sharp[n] / need); if (k0 < need) S.rub(1500, 0.9, 0.13, 700, 0.02); if (k0 < need && sharp[n] >= need) { S.clink(0.12); S.note(6, 0.08); vib(12); } }, bot: () => { const p = spot.strop, a = Math.sin(st.time * 3) * 4.4; return port() ? { x: p[0] + a, z: p[1], down: true } : { x: p[0], z: p[1] + a, down: true }; } });
      return seq([{ goal: 'strop', pick: 'strop', props: ['strop'], tools: { vtool: edge('vtool'), wide: edge('wide') }, enter() { for (const n in sharp) X[n].userData.sh.roughness = 0.6; }, next: () => sharp.vtool < need ? 'vtool' : 'wide', prog: () => (sharp.vtool + sharp.wide) / need / 2, done: () => sharp.vtool >= need && sharp.wide >= need, end() { for (const n in sharp) X[n].userData.sh.roughness = 0.2; } },
        { goal: 'cut1', pick: 'pickcut', big: true, props: ['trash'], rem: 1, tools: { vtool: c.tool('vtool', 0.2), wide: c.tool('wide', 0.5), hake: brushP() }, frame: c.frame, next: c.next, prog: c.prog, done: c.done }]);
    },
    ink1: (t) => seq([inkP(1, t)]),
    print1: (t) => seq([carry(paper, { note: 'paper', goal: 'paper', tol: 1.9, off: paper.V.uO1, land: mat }), Object.assign(spoon('rub1', t * 0.55), { enter() { paper.V.uPr.value.set(1, 0); } }), peel(paper, { note: 'peel', goal: 'peel', v: 200 / t + 3, sing: 1, tick: (k) => { U.uWet.value = 1 - 0.6 * k; } }), { wait: 3.6, enter() { show(paper, 1.5, () => away(paper)); S.done(5); } }]),
    cut2(t) {
      const c = carve('cut2', 'aL');
      return seq([{ wait: 1.7, enter: swap }, ...copy(20, 'chalk2', '2'), { goal: 'cut2', pick: 'pickcut', big: true, props: ['trash'], rem: 2, tools: { vtool: c.tool('vtool', 0.22), wide: c.tool('wide', 0.8), hake: brushP() }, frame: c.frame, next: c.next, prog: c.prog, done: c.done }]);
    },
    ink2: (t) => seq([inkP(2, t)]),
    print2: (t) => seq([carry(paper, { note: 'reg', goal: 'reg', tol: 1.1, soft: 0.16, off: paper.V.uO2, land: mat }), Object.assign(spoon('rub2', t * 0.6), { enter() { paper.V.uPr.value.set(1, 1); } })]),
    reveal: (t) => seq([peel(paper, { note: 'peel2', goal: 'peel', v: 58 / t + 1.4, R: 2.1, sing: 1, tick: (k) => { U.uWet.value = 1 - 0.6 * k; } }), { wait: 3.4, enter() { show(paper, 6, null); S.finale(); vib([20, 40, 30]); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28; st.puff(Math.cos(a) * 9, 3, Math.sin(a) * 11, { k: 'spark', n: 0.45, up: 1.6, life: 1.6, wait: 0.9 }); } } }]),
    hang() {
      let sub = 0, from = null, sway = 0, sv = 0; const m = paper.m, pins = [0, 0], px = [-3.7, 3.7], top = LY + SH * LS / 2; hold(null); place([]); m.castShadow = true; tw.length = 0; noteSide = port() ? 'b' : 'l'; const h = V(LX - (port() ? 0 : 7), LY - 9, LZ + 9);
      st.cut(() => { st.C.b = 'wall'; st.still(); G.wall = 1; G.lit = 1; m.position.copy(h); m.quaternion.copy(Q0); m.scale.setScalar(LS); sub = 1; });
      const snap = () => { sub = 3; const a = m.position.clone(); S.tick(1500, 0.1, 0.16, 0.7); tween(0.45, (e) => { m.position.set(mix(a.x, LX, ease(e)), mix(a.y, LY, ease(e)), mix(a.z, LZ, ease(e))); }, () => { sub = 4; }); };
      return {
        wall: true, goal: () => sub < 3 ? 'hang' : 'pins', cursor: () => sub === 4 ? 'pointer' : I.down ? 'grabbing' : 'grab', locked: () => sub === 0 || sub === 3 || sub > 4, y: () => TOP, magnet: (x, z) => [x, z], note: () => sub < 3 ? sub ? ['carry'] : [null] : sub < 5 ? ['pins'] : [null],
        press() { if (sub === 1) { sub = 2; from = { x: m.position.x - I.raw.x, z: m.position.y - I.raw.z }; } else if (sub === 4) { let b = -1, bd = 4.5; px.forEach((x, i) => { const d = Math.hypot(I.raw.x - LX - x, I.raw.z - top); if (!pins[i] && d < bd) { bd = d; b = i; } }); if (b >= 0) { pins[b] = 0.01; const g = P.pins[b]; g.visible = true; g.scale.setScalar(0.95); tween(0.32, (e) => { g.position.set(LX + px[b], top + 0.7 + 5 * (1 - ease(e)), LZ + 0.35); }, () => { S.crack(0.4); S.thump(240, 0.07, 0.3); sv += (b ? -1 : 1) * 1.6; vib(14); pins[b] = 1; if (pins[0] === 1 && pins[1] === 1) finale(); }); } } },
        release() { if (sub === 2) { if (Math.hypot(m.position.x - LX, m.position.y - LY) < 4) snap(); else sub = 1; from = null; } },
        frame(dt) {
          if (sub === 2) { let x = I.raw.x + from.x, y = I.raw.z + from.z; const d = Math.hypot(x - LX, y - LY), k = 0.6 * (1 - ss(1, 4, d)); x = mix(x, LX, k); y = mix(y, LY, k); const f = damp(12, dt); sv += (x - m.position.x) * f * 0.12; m.position.x += (x - m.position.x) * f; m.position.y += (y - m.position.y) * f; m.position.z = mix(LZ + 9, LZ + 1.5, 1 - ss(1, 12, d)); } if (sub === 1) m.position.y += (LY - 9 + Math.sin(st.time * 1.6) * 0.2 - m.position.y) * damp(3, dt);
          if (sub > 0) { sv += (-sway * 26 - sv * 2.2) * dt; sway += sv * dt; const one = (pins[0] === 1) - (pins[1] === 1); m.quaternion.setFromEuler(new T.Euler(0, 0, sway * 0.12 - one * 0.05)).multiply(Q0); }
          if (sub === 4) { const i = pins[0] ? 1 : 0; if (!pins[i] && G.tip > 0) { P.ring.position.set(LX + px[i], top, LZ + 0.8); P.ring.rotation.x = Math.PI / 2; const k = 1.3 + 0.12 * Math.sin(st.time * 5); P.ring.scale.set(k, 1, k); P.ring.material.opacity = 0.8; } else P.ring.material.opacity = 0; }
        },
        prog: () => sub < 3 ? sub * 0.2 : 0.6 + 0.2 * (pins[0] + pins[1]), end() { P.ring.rotation.x = 0; }, bot() { if (sub === 1) return { x: h.x, z: LY - 9, snap: true }; if (sub === 2) { const o = Math.hypot(m.position.x - LX, m.position.y - LY); return { x: LX - from.x, z: LY - from.z, down: o > 0.6 }; } if (sub === 4) { const i = pins[0] ? 1 : 0; if (pins[i] || I.down) return { x: LX + px[i], z: top, down: false }; return { x: LX + px[i], z: top, snap: true }; } return null; }
      };
      function finale() { sub = 5; ev.time(); G.finale = true; P.ring.material.opacity = 0; P.ring.rotation.x = 0; tween(0.35, () => {}, () => { S.finale(); flash(paper); vib([20, 40, 30]); tween(1.4, (e) => { G.lit = 1 + 0.35 * ease(e); }); for (let i = 0; i < 30; i++) { const a = i / 30 * 6.28; st.puff(LX + Math.cos(a) * 6.5, LY + Math.sin(a) * 8, LZ + 2, { k: 'spark', n: 0.4, size: 0.5, up: 0.8, life: 1.6, wait: 0.9 }); } tween(1.7, () => {}, () => ev.finale()); }); }
    }
  };

  function done(wait = 0.4) { if (G.closing) return; G.closing = 0.001; G.wait = wait; ev.time(); S.done(G.i); vib([22, 45, 30]); P.ring.material.opacity = 0; }
  function skipTo(i) {
    if (G.step && G.step.end) G.step.end(); G.step = null; tw.length = 0; aimG.visible = false; pl.clear(); clearAll(); G.finale = false; G.wall = 0; G.lit = i > 7 ? 1 : 0; I.over = null; live.len = 0; if (gap) gap.visible = false; P.pins.forEach((p) => { p.visible = false; }); for (const s of [trace, paper]) { s.reset(); s.m.visible = false; s.V.uSh.value = -9; s.V.uPr.value.set(0, 0); s.V.uO1.value.set(0, 0); s.V.uO2.value.set(0, 0); }
    if (G.tool) G.tool = null; for (const k in X) { X[k].visible = false; X[k].userData.lay = X[k].userData.held = false; } for (const k of PROPS) P[k].visible = false; spot.now = []; view = null; P.card.visible = P.foot.visible = P.guide.visible = false; dots.count = 0; P.ring.material.opacity = 0; P.ring.rotation.x = 0; lumps.forEach((m) => { m.visible = false; });
    const full = (c) => F.flood(c, 'max', 1, true); if (i > 0) full('chalk'); if (i > 1) full('cut1'); if (i === 3 || i === 4) full('ink1'); if (i > 3) { full('rub1'); paper.V.uPr.value.x = 1; paper.V.uO1.value.set(0.03, -0.02); if (i === 4) U.uWet.value = 0.4; } if (i > 4) { U.uBd.value = 2; full('chalk2'); full('cut2'); } if (i > 5) full('ink2'); if (i > 6) { full('rub2'); paper.V.uPr.value.y = 1; paper.V.uO2.value.set(-0.04, 0.03); paper.m.visible = true; paper.m.position.set(-0.04, REST, 0.03); } if (i > 7) { U.uWet.value = 0.4; paper.m.position.set(0, 12, 6); }
  }
  function begin(i) { G.i = i; G.closing = 0; G.felt = false; G.touched = false; G.did = false; G.tip = 0; G.idle = 1.2; U.uGlow.value = 0; U.uRem.value = 0; I.over = null; I.fresh = false; layout(); emptyTrash(); G.step = mk[STEPS[i].id](G.times[i]); if (G.step.start) G.step.start(); if (ev.auto()) st.setDay(DAYS[i]); ev.begin(i); }
  function go(i) { skipTo(i); st.shot('back', 0); begin(i); st.C.t = 1; if (ev.auto()) st.setDay(DAYS[i], true); }
  function idle() { skipTo(0); G.i = -1; st.shot('room', 0); if (ev.auto()) st.setDay(0, true); }
  function start() { S.tone(196, 0.07, 0.6, 'sine', 0, 294); st.shot('back', 2.2); layout(); tween(1.7, () => {}, () => begin(0)); }

  function press() { G.touched = true; G.idle = 0; if (!G.step || G.closing || (G.step.locked && G.step.locked())) return; I.down = true; aim(); if (I.touch && !I.over) { I.tip.x = I.want.x; I.tip.z = I.want.z; } if (G.step.press) G.step.press(); }
  function release() { if (!I.down) return; I.down = false; I.on = false; if (G.step && G.step.release) G.step.release(); }
  function aim() { if (!I.raw || !G.step) return; const [x, z] = G.step.magnet(I.raw.x, I.raw.z); I.want.x = clamp(x, -26, 26); I.want.z = clamp(z, -22, 24); }
  const planeY = () => G.step ? (G.step.planeY ? G.step.planeY() : TOP) : 0;

  const e1 = V(), e2 = V(), e3 = V(), mt = new T.Matrix4(), tq = new T.Quaternion(), axw = V();
  function frame(dt) {
    if (port() !== stood) turned();
    for (let i = tw.length - 1; i >= 0; i--) { const t = tw[i]; if (!t) continue; t.t += dt; if (t.t < 0) continue; const k = Math.min(1, t.t / t.d); t.f(k); if (k >= 1) { const j = tw.indexOf(t); if (j >= 0) tw.splice(j, 1); if (t.end) t.end(); } }
    const s = G.step; if (s && !G.felt && !G.closing && s.full && s.canEnd && s.canEnd() && s.full()) { G.felt = true; vib(18); } if (s) {
      G.idle = I.down && I.v > 1 ? 0 : G.idle + dt; aim(); const px = I.tip.x, pz = I.tip.z; let tx = I.want.x, tz = I.want.z, k = I.down ? 18 : 22; if (I.over) { tx = I.over.x; tz = I.over.z; k = I.over.k || 20; } else if (!I.raw) { tx = 11; tz = 6; k = 6; }
      const f = damp(k, dt); let dx = (tx - px) * f, dz = (tz - pz) * f, d = Math.hypot(dx, dz); const sl = s.slowOf ? s.slowOf() : 0, vm = sl && I.down && !I.over ? sl * 1.9 * dt : 1e9; if (d > vm) { dx *= vm / d; dz *= vm / d; d = vm; } I.tip.x += dx; I.tip.z += dz; I.v += (d / dt - I.v) * damp(14, dt); if (I.on) S.move(I.v, dx, dz, dt); else S.move(0, 0, 0, dt);
      if (d > 0.004) { const w = 1 - Math.exp(-d * 1.6); I.dir.x += (dx / d - I.dir.x) * w; I.dir.z += (dz / d - I.dir.z) * w; const l = Math.hypot(I.dir.x, I.dir.z) || 1; I.dir.x /= l; I.dir.z /= l; }
      I.lift += ((I.down && !I.over ? 0 : 1) - I.lift) * damp(I.down ? 26 : 12, dt); I.on = I.down && I.lift < 0.45 && !I.over && !G.closing && !(s.locked && s.locked());
      if (I.on && d > 0.002 && s.work) { const m = Math.max(1, Math.ceil(d / 0.7)); for (let i = 0; i < m; i++) s.work({ x: px + dx * i / m, z: pz + dz * i / m }, { x: px + dx * (i + 1) / m, z: pz + dz * (i + 1) / m }, d / m); }
      s.frame(dt); const u = G.tool && X[G.tool].userData; if (u && u.dr && (I.on || I.over)) u.dr.rotation.x += (dx * -Math.sin(I.yaw) + dz * Math.cos(I.yaw)) / 0.72;
      if (G.closing) { G.closing += dt; if (G.closing > 0.6 + G.wait) { if (s.end) s.end(); release(); if (G.i < STEPS.length - 1) begin(G.i + 1); } }
      const gl = G.closing ? 0 : G.tip > 0 ? 0.6 + 0.4 * Math.sin(st.time * 5) : 0; G.tip = Math.max(0, G.tip - dt); U.uGlow.value = clamp(U.uGlow.value + (gl - U.uGlow.value) * damp(5, dt));
    }
    footFrame();
    if (G.tool && !X[G.tool].userData.lay) {
      const g = X[G.tool], u = g.userData; g.visible = true; let yaw = 0; if (u.flat) { let a = Math.atan2(I.dir.z, I.dir.x) - Math.PI / 2; while (a > Math.PI / 2) a -= Math.PI; while (a < -Math.PI / 2) a += Math.PI; if (u.full) { if (Math.abs(a + Math.PI - I.yaw) < Math.abs(a - I.yaw)) a += Math.PI; else if (Math.abs(a - Math.PI - I.yaw) < Math.abs(a - I.yaw)) a -= Math.PI; yaw = clamp(a, -1.75, 1.75); } else { if (a > 0.6) a -= Math.PI; yaw = clamp(a, -1.2, 0.6); } } if ((I.down || I.over) && I.v > 2) I.yaw += (yaw - I.yaw) * damp(u.full ? 13 : 9, dt); else if (!u.flat) I.yaw = 0;
      if (u.straight) { axw.set(0, 1, 0); e1.set(1, 0, 0); } else if (u.flat) { e1.set(Math.cos(I.yaw), 0, Math.sin(I.yaw)); const ln = u.lean || 0.55; axw.set(-Math.sin(I.yaw) * ln, 0.85, Math.cos(I.yaw) * ln).normalize(); } else if (u.push) { axw.set(0.22 - I.dir.x * 0.62, 0.66, 0.3 - I.dir.z * 0.5).normalize(); e1.set(-I.dir.z, 0, I.dir.x).normalize(); } else { axw.set(0.55 - I.dir.x * 0.12, 0.72, 0.5 - I.dir.z * 0.12).normalize(); e1.set(1, 0, -0.6).normalize(); }
      I.ax.lerp(axw, damp(12, dt)).normalize(); e2.copy(I.ax); e1.addScaledVector(e2, -e1.dot(e2)).normalize(); e3.crossVectors(e1, e2); mt.makeBasis(e1, e2, e3); tq.setFromRotationMatrix(mt); if (u.push) g.quaternion.slerp(tq, damp(16, dt)); else g.quaternion.copy(tq);
      const by = I.over && I.over.y != null ? I.over.y : (s ? s.y() : TOP) + 0.03 + I.lift * 1.3 + (I.lift > 0.5 ? Math.sin(st.time * 2) * 0.08 : 0); I.y = I.fly ? by + 12 : I.y == null ? by : I.y + (by - I.y) * damp(24, dt); if (I.fly) { I.fly = Math.max(0, I.fly - dt * 2.6); I.y = by + I.fly * I.fly * 9; } g.position.set(I.tip.x + (I.fly || 0) ** 2 * 10, I.y, I.tip.z);
      if (u.bend) { const a = clamp(I.v / 40) * (1 - I.lift), dd = I.dir.x * -Math.sin(I.yaw) + I.dir.z * Math.cos(I.yaw); u.b = (u.b || 0) + (a * dd * 0.7 - (u.b || 0)) * damp(14, dt); u.bend.rotation.x = u.b; }
    }
    { const m = K.live, push = G.tool && X[G.tool].userData.push && I.down && !I.over && live.len > 0.1; m.visible = !!push; if (push) { const w = G.tool === 'wide' ? 2.1 : 1.05, k = clamp(live.len / 3, 0.15, 1); m.material = w > 2 ? K.curlW : K.curlM; m.scale.set(w * 1.2, w * (0.35 + 0.65 * k), w * (0.35 + 0.65 * k)); m.position.set(I.tip.x + I.dir.x * 0.12, TOP + 0.02, I.tip.z + I.dir.z * 0.12); m.rotation.set(-live.len * 1.1, Math.atan2(I.dir.x, I.dir.z), 0, 'YXZ'); } }
    for (let n = chips.length - 1; n >= 0; n--) { const c = chips[n]; if (!onB(c)) { chips.splice(n, 1); const q = c.m.position; if (P.trash.visible) bin(c.m, q.x, q.y, q.z); else { const v = c.v.clone(), s = c.m.scale.x; tween(0.4, (e) => { c.m.position.set(q.x + v.x * 0.02 * (1 - e), q.y, q.z + v.z * 0.02 * (1 - e)); c.m.scale.setScalar(Math.max(0.01, s * (1 - e))); }, () => st.scene.remove(c.m)); } continue; } if (c.t > 3) continue; c.t += dt; c.v.y -= 38 * dt; const p = c.m.position; p.addScaledVector(c.v, dt); const fl = TOP + 0.12; if (p.y < fl && c.v.y < 0) { p.y = fl; c.v.y *= -0.24; c.v.x *= 0.5; c.v.z *= 0.5; c.w.multiplyScalar(0.3); if (Math.abs(c.v.y) < 1.2) { c.t = 9; c.m.rotation.x *= 0.15; c.m.rotation.z *= 0.15; } else S.tick(3400, 0.012, 0.03); } else { c.m.rotation.x += c.w.x * dt; c.m.rotation.y += c.w.y * dt; c.m.rotation.z += c.w.z * dt; } }
    S.frame();
  }
  const cp = V(), cl = V(), cq = new T.Quaternion(), cm = new T.Matrix4(), up = V(0, 1, 0);
  function lamp() { const c = st.cam.position, m = paper.m.position; if (!G.lit) { st.pic.intensity = 0; return; } st.pic.position.set(c.x - 9, c.y + 9, c.z); st.pic.target.position.copy(m); st.pic.target.updateMatrixWorld(); st.pic.intensity = 0.3 * G.lit * st.pic.position.distanceToSquared(m); }
  function camera() { over.forEach((o) => { o.visible = st.cam.position.y < 56; }); if (!G.wall) { lamp(); return; } const c = st.cam, k = G.wall, d = 44 * Math.max(1, 0.72 / st.aspect); cp.set(LX - 2, LY + 1, LZ + d); cl.set(LX, LY - 1.6 - (port() ? 3 : 0), LZ); cm.lookAt(cp, cl, up); cq.setFromRotationMatrix(cm); c.position.lerp(cp, k); c.quaternion.slerp(cq, k); c.fov = mix(c.fov, 32, k); c.updateProjectionMatrix(); c.updateMatrixWorld(); lamp(); }
  const note = () => { const s = G.step; if (G.i < 0 || !s || G.closing || !s.note) return null; const k = s.note(); return k && k[0] !== null ? { goal: s.goal && s.goal() || STEPS[G.i].id, need: k[0], tip: G.tip > 0 ? k[0] : null, btn: s.canEnd && s.canEnd() ? 'done' : null } : null; };
  const at = (x, z) => !!(G.step && !G.closing && G.step.at && G.step.at(x, z)), tapY = () => G.step && G.step.tapY ? G.step.tapY() : TOP;
  layout(); idle();
  const heat = () => [K.curlM, K.curlW].map((m) => { const q = new T.SphereGeometry(0.4, 12, 8); q.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 3).fill(1), 3)); return mesh(q, m, 0, 4, 0); });
  return { heat, at, tapY, tip(t = 6) { G.tip = t; S.tick(1900, 0.05, 0.14, 0.7); }, get full() { return !!(G.step && G.step.full && G.step.full()); }, get ready() { return !!(G.step && !G.closing && G.step.canEnd && G.step.canEnd()); }, accept() { G.tip = 0; if (G.step && G.step.accept) G.step.accept(); }, get hint() { return !!(G.step && !G.closing && G.step.hint && G.step.hint()); }, cursor: () => !G.step || G.closing ? 'default' : G.step.cursor ? G.step.cursor() : G.tool ? 'none' : 'default', G, I, go, start, idle, press, release, frame, note, camera, chips, get wall() { return !!(G.step && G.step.wall); }, LZ, get side() { return noteSide; }, planeY, layout, days: DAYS, get prog() { return G.step ? clamp(G.step.prog()) : 0; }, bot: () => G.step && G.step.bot ? G.step.bot() : null };
}
