import { T, V, clamp, mix, ss, damp, std, mesh, cyl, box, tube, lumpy, blob, rested } from './lib.js';
import { PW, PH, HALF, LOSS, OVER, TEAR, WS, wall, seat, poseStand, liftStand, createRacks } from './painting.js';
import { ART } from './scenes.js';
import { EXTRA, createExtra } from './extra.js';
import { PIG } from './tools.js';
import S from './sound.js';

const BASE = [
  { id: 'nails', name: 'Рама и гвозди', t: 20 }, { id: 'tear', name: 'Разрыв с изнанки', t: 55 }, { id: 'dust', name: 'Пыль', t: 24 }, { id: 'dirt', name: 'Грязь тампоном', t: 75 }, { id: 'varn', name: 'Жёлтый лак', t: 110 }, { id: 'over', name: 'Чужая запись', t: 40 },
  { id: 'fill', name: 'Шпаклёвка', t: 35 }, { id: 'tone', name: 'Цвет и утраты', t: 55 }, { id: 'lacquer', name: 'Новый лак', t: 30 }, { id: 'frame', name: 'Рама, до и после', t: 15 }
];
export const STEPS = BASE.slice();
const DAY = { nails: 0, tear: 0, dust: 0.1, dirt: 0.28, varn: 0.46, over: 0.52, fill: 0.62, tone: 0.78, lacquer: 0.92, frame: 1 }, DAYS = [], plan = (k) => { const e = ART[k].extra; STEPS.splice(0, 99, ...BASE.slice(0, 3), ...(e ? [EXTRA[e]] : []), ...BASE.slice(3)); DAYS.splice(0, 99, ...STEPS.map((q) => DAY[q.id] ?? 0.2)); }, V0 = 15, A0 = PW * PH, TOPY = 1.9, BY = 1.28;

export function createGame(st, pt, K, ev) {
  const { X, P } = K, U = pt.U, tw = [];
  const I = { raw: null, down: false, touch: false, tip: { x: 20, z: 4 }, want: { x: 20, z: 4 }, dir: { x: 0, z: 1 }, lift: 1, v: 0, ax: V(0.5, 0.75, 0.5).normalize(), yaw: 0, over: null, planeY: TOPY };
  const G = { i: -1, step: null, tool: null, times: STEPS.map((q) => q.t), art: 0, busy: false, closing: 0, touched: false, did: false, tip: 0, idle: 0, finale: false };
  const tween = (d, f, end, delay = 0) => { tw.push({ t: -delay, d, f, end }); };
  const ease = (k) => k * k * (3 - 2 * k), out = (k) => 1 - Math.pow(1 - k, 3), back = (k) => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);

  const pad = mesh(box(PW + 3, 0.3, PH + 3, 0.1), st.M.felt, 0, 0, 0); st.scene.add(pad, blob(PW + 3, PH + 3, 1, 0.6));
  const nailG = new T.Group(); st.scene.add(nailG);
  const spot = { now: [] }; let home = true;
  function layout() {
const port = st.aspect < 0.9; Object.assign(spot, G.i < 0 && home ? { bottle: [38, 6], brushes: [37, -1] } : port ? { bottle: [14.4, -20], brushes: [-14.4, -20] } : { bottle: [14.4, -14.5], brushes: [19, -16.5] });
    for (const k of ['bottle', 'brushes']) { P[k].position.x = spot[k][0]; P[k].position.z = spot[k][1]; }
  }
  const PROPS = ['bowl', 'jar', 'trash', 'cotton', 'palette', 'rag', 'gelpot', 'glue', 'lacq', 'putty', 'spool'];
  const back3 = (e) => Math.max(0.01, back(e));
  const lossZone = (k) => { const x = LOSS[k][0] * PW - PW / 2, z = PH / 2 - LOSS[k][1] * PH, R = LOSS[k][2], tx = [TEAR.a[0], TEAR.b[0]].map((v) => v - PW / 2), tz = [TEAR.a[1], TEAR.b[1]].map((v) => PH / 2 - v), e = [x - R - 1.1, z - R - 1.1, x + R + 1.1, z + R + 1.1], c = k ? e : [Math.min(e[0], tx[0] - 0.8, tx[1] - 0.8), Math.min(e[1], tz[0] - 0.9, tz[1] - 0.9), Math.min(8.3, Math.max(e[2], tx[0] + 0.8, tx[1] + 0.8)), Math.max(e[3], tz[0] + 0.9, tz[1] + 0.9)], q = { x: (c[0] + c[2]) / 2, z: (c[1] + c[3]) / 2, hw: (c[2] - c[0]) / 2, hh: (c[3] - c[1]) / 2, side: x < 0 ? -1 : 1 }; return { clip: c, zone: { ...q, deep: 20.5 }, pal: q }; };
  let view = null, noteSide = 'l';
  function emptyTrash() { const u = P.trash.userData; u.items.forEach((m) => { if (m.parent) m.parent.remove(m); }); u.items.length = 0; u.h = u.n = 0; u.dust.visible = false; u.dust.scale.y = 0.01; }
  function fit(m, tx, tz) {
    const J = P.trash, inv = new T.Matrix4(), q = new T.Matrix4(), v = V(), pts = []; J.updateWorldMatrix(true, true); inv.copy(J.matrixWorld).invert(); m.traverse((o) => { if (!o.isMesh) return; const p = o.geometry.attributes.position; q.multiplyMatrices(inv, o.matrixWorld); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(q); pts.push([v.x, v.y, v.z]); } }); if (!pts.length) return;
    const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const p of pts) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p[i]); hi[i] = Math.max(hi[i], p[i]); } const c = lo.map((a, i) => (a + hi[i]) / 2); let rr = 0; for (const p of pts) rr = Math.max(rr, Math.hypot(p[0] - c[0], p[2] - c[2]));
    const s = Math.min(1, 1.5 / rr), o = m.position, R = Math.max(0, 1.78 - rr * s), d = Math.hypot(tx, tz) || 1, f = Math.min(1, R / d), h = (hi[1] - lo[1]) * s / 2; m.scale.multiplyScalar(s); o.set(tx * f + (o.x - c[0]) * s, clamp(o.y, 0.42 + h, Math.max(0.42 + h, 4.8 - h)) + (o.y - c[1]) * s, tz * f + (o.z - c[2]) * s);
  }
  function bin(m, x, y, z, k = 0.6, vol = 0.05, snd) {
    const J = P.trash, u = J.userData, i = u.n++, a = i * 2.4, r = 0.2 + 0.85 * ((i * 7) % 5) / 5, ty = 0.45 + u.h + 0.12 * (i % 3), tx = Math.cos(a) * r, tz = Math.sin(a) * r, s0 = m.scale.clone(), q = 1 / J.scale.x; u.h = Math.min(3.3, u.h + vol); st.scene.add(m); m.position.set(x, y, z);
    const rx = Math.random() * 9 - 4, ry = Math.random() * 6 - 3, top = 9 + Math.random() * 2; u.items.push(m); if (u.items.length > 150) { const o = u.items.shift(); o.parent && o.parent.remove(o); }
    tween(0.5 + Math.random() * 0.12, (e) => { if (m.parent === J || !m.parent) return; const w = J.scale.x, X1 = J.position.x + tx * w, Z1 = J.position.z + tz * w, up = clamp(e / 0.75), dn = clamp((e - 0.75) / 0.25); m.scale.copy(s0).multiplyScalar(mix(1, k * (w > 0.5 ? 1 : w), up)); m.position.set(mix(x, X1, up), dn > 0 ? mix(top * 0.72, ty * w, dn) : mix(y, top * 0.72, up) + 2.4 * Math.sin(up * 3.14), mix(z, Z1, up)); m.rotation.x += rx * 0.03; m.rotation.y += ry * 0.03; }, () => { if (!m.parent) return; J.add(m); m.scale.copy(s0).multiplyScalar(k * (J.scale.x > 0.5 ? q : 1)); m.position.set(tx, ty, tz); fit(m, tx, tz); if (snd) snd(); else S.tick(2400 + Math.random() * 900, 0.03, 0.09, 1.5); });
  }
  const chips = [], floorY = (x, z) => pt.G.rotation.z > 1 ? Math.abs(x) > 6.3 || Math.abs(z) > 8.3 || Math.abs(z) < 0.75 ? TOPY + 0.02 : BY : TOPY, onP3 = (p) => Math.abs(p.x) < PW / 2 + 0.3 && Math.abs(p.z) < PH / 2 + 0.3;
  function strew(m, x, y, z, k = 0.8, vol = 0.05, e = 2.2) { m.position.set(x, y, z); st.scene.add(m); chips.push({ m, k, vol, v: V((Math.random() - 0.5) * e * 2, 3 + Math.random() * 2, (Math.random() - 0.5) * e * 2), w: V(Math.random() * 12 - 6, Math.random() * 6 - 3, Math.random() * 12 - 6), t: 0.2 }); if (chips.length > 140) st.scene.remove(chips.shift().m); }
  function fade() { chips.splice(0).forEach((c) => { const s = c.m.scale.clone(); tween(0.4, (e) => c.m.scale.copy(s).multiplyScalar(Math.max(0.01, 1 - e)), () => st.scene.remove(c.m)); }); }
  function chipFrame(dt) {
    for (let n = chips.length - 1; n >= 0; n--) { const c = chips[n], p = c.m.position; if (!onP3(p)) { chips.splice(n, 1); bin(c.m, p.x, p.y, p.z, c.k, c.vol); continue; } if (c.t > 3) continue; c.t += dt; c.v.y -= 38 * dt; p.addScaledVector(c.v, dt); const fl = floorY(p.x, p.z) + 0.1; if (p.y < fl) { p.y = fl; if (c.v.y < 0) c.v.y *= -0.24; c.v.x *= 0.5; c.v.z *= 0.5; c.w.multiplyScalar(0.3); if (Math.abs(c.v.y) < 1.2) { c.t = 9; c.m.rotation.x *= 0.15; c.m.rotation.z *= 0.15; } } else { c.m.rotation.x += c.w.x * dt; c.m.rotation.y += c.w.y * dt; c.m.rotation.z += c.w.z * dt; } }
  }
  const broom = () => ({ scale: 0.6, foot: 1.4, note: 'brushoff', work(a, b) {
    const l = Math.hypot(b.x - a.x, b.z - a.z) || 1, dx = (b.x - a.x) / l, dz = (b.z - a.z) / l; if (chips.length) S.rub(1500, 0.6, clamp(I.v / 90, 0.02, 0.12)); for (const c of chips) if (Math.hypot(c.m.position.x - b.x, c.m.position.z - b.z) < 1.7 && (c.t > 0.14)) { const v = clamp(I.v * 0.8, 7, 16); c.t = 0; c.v.set((dx + (Math.random() - 0.5) * 0.4) * v, 4 + Math.random() * 3, (dz + (Math.random() - 0.5) * 0.4) * v); if (Math.random() < 0.4) S.tick(3000, 0.015, 0.07, 1.5); }
  }, bot() {
    if (!chips.length) return null; const s = view && view.side || 1; if (!this.c || !chips.includes(this.c) || this.go && I.tip.x * s > 9) { this.go = 0; this.c = chips.slice().sort((a, b) => a.m.position.x * s - b.m.position.x * s)[0]; this.z = this.c.m.position.z; } const x = this.c.m.position.x - s * 1.6; if (!this.go && Math.hypot(I.tip.x - x, I.tip.z - this.z) < 0.7) this.go = 1; return this.go ? { x: I.raw.x + s * 2, z: this.z, down: true } : { x, z: this.z, down: false };
  } });
  const layout3 = (n, z) => {
    const port = st.aspect < 0.9, pal = n === -1, dish = n === -2; if (pal || dish) n = 1;
    return (i) => { const o = i - (n - 1) / 2; if (pal) return port ? [0, 15.5, 1.15] : [15, 2, 1]; if (dish) return port ? [0, 18, 1] : [16.4, 2, 1]; if (!z) return port ? [o * 5.2, 14.6, 1] : [15, 2 + o * 5.2, 1]; const sg = z.z < 0 ? -1 : 1, zc = clamp(z.z, -7, 7); return port ? [z.x + o * 3.1, sg * 12.4, 0.66] : [z.side * (10.7 + (i % 2) * 3.9), zc - (n > 2 ? 5 : 3.2) + Math.floor(i / 2) * 3.9, 0.8]; };
  };
  function place(names, z) {
    const n = names.length, pal = names[0] === 'palette', at = layout3(pal ? -1 : names[0] === 'bowl' ? -2 : n, z); if (names.includes('trash') && !P.trash.visible) emptyTrash();
    names.forEach((k, i) => { const [x, y, s] = !z && n > 1 && names.includes('trash') ? st.aspect < 0.9 ? [k === 'trash' ? -6 : 3.6 + (i - n / 2) * 4.8, 14.6, 1] : k === 'trash' ? [-14.6, 0.3, 1] : [15, 2 + (i - n / 2) * 5.2, 1] : at(i), p = P[k], a = p.position.clone(), s0 = p.scale.x, was = p.visible; spot[k] = [x, y]; if (was && Math.hypot(a.x - x, a.z - y) > 0.1) { if (st.cutting) { p.position.set(x, 0, y); p.scale.setScalar(s); } else tween(0.5, (e) => { e = ease(e); p.position.set(mix(a.x, x, e), Math.sin(e * Math.PI) * 2.5, mix(a.z, y, e)); p.scale.setScalar(mix(s0, s, e)); }, () => p.position.set(x, 0, y)); } else if (!was) { p.visible = true; p.position.set(x, 0, y); p.scale.setScalar(0.01); tween(0.5, (e) => p.scale.setScalar(s * back3(e))); } });
    for (const k of PROPS) if (!names.includes(k)) { delete spot[k]; if (P[k].visible) { const s0 = P[k].scale.x; tween(0.3, (e) => { if (!spot.now.includes(k)) P[k].scale.setScalar(Math.max(0.01, s0 * (1 - e))); }, () => { if (!spot.now.includes(k)) P[k].visible = false; }); } } spot.now = names.slice();
    P.slip.visible = pal; if (pal) { const [x, y] = spot.palette, port = st.aspect < 0.9; P.slip.position.set(x, port ? 0.95 : 0.12, y - (port ? 4.6 : 4.1)); P.slip.scale.setScalar(port ? 1.15 : 1); P.slip.rotation.y = 0.012; }
  }
  function look(z, d = 1.4) {
    if (!z) { if (view !== 'all') st.shot('work', d); view = 'all'; noteSide = 'l'; return; } const port = st.aspect < 0.9; if (view === z) return; view = z;
    if (port) { const s = z.z < 0 ? -1 : 1, a = s * (z.deep || (s < 0 ? 19.4 : 19.2)), b = z.z - s * (z.hh + (z.hh > 4 ? 4.8 : 3.4)), w = Math.max(z.hw + 0.8, 4.7); st.zoom(z.x - w, Math.min(a, b), z.x + w, Math.max(a, b), d); noteSide = s < 0 ? 'b' : 't'; }
    else { const s = z.side, a = s * (z.out || 16.4), b = z.x - s * (z.hw + 2.2), h = Math.max(z.hh + 0.8, 3.8); st.zoom(Math.min(a, b), z.z - h, Math.max(a, b), z.z + h, d, 0.115); noteSide = s < 0 ? 'sr' : 'sl'; }
  }

  const laid = {};
  function lay(n, slot = 0, cnt = 1) {
    const g = X[n], port = st.aspect < 0.9, z = view && view.hw ? view : null, o = slot - (cnt - 1) / 2, sg = z && z.z < 0 ? -1 : 1, x = port ? (z ? z.x : 0) + o * (z ? 2.7 : cnt > 2 ? 4.4 : 5) : z ? z.side * (cnt > 3 ? 9.4 + slot * 2.3 : 9.6 + slot * 2.5) : -11.4, y = port ? (z ? sg * 15 : 18.6) : z ? clamp(z.z, -7, 7) + 2.2 : cnt > 2 ? 3.4 + slot * 3.2 : 4.4 + slot * 3.4, dx = port || z ? 0 : -1, dz = port ? sg : z ? 1 : 0;
    laid[n] = { slot, cnt, x, z: y, dx, dz }; g.userData.held = false; g.userData.lay = true; g.userData.up = 0; const p0 = g.visible ? g.position.clone() : V(x + dx * 14, 6, y + dz * 14), q0 = g.quaternion.clone(), q1 = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), n === 'cloth' ? V(0, 1, 0) : V(dx, 0.03, dz).normalize()); if (n !== 'cloth' && dz > 0) q1.multiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI)); const rs = n === 'cloth' ? null : rested(g, q1, dx + ':' + dz); if (rs) q1.copy(rs.q); g.visible = true;
    const y1 = rs ? rs.y : 0.1, fin = (e) => { if (!g.userData.lay) return; g.position.set(mix(p0.x, x, e), mix(p0.y, y1, e) + Math.sin(e * 3.14) * 1.5, mix(p0.z, y, e)); g.quaternion.slerpQuaternions(q0, q1, e); }; g.userData.y1 = y1; g.userData.rest = false;
    if (st.cutting) { fin(1); g.userData.rest = true; } else tween(0.4, (e) => fin(ease(e)), () => { g.userData.rest = true; S.tick(700, 0.08, 0.12, 0.7); });
  }
  let stood = st.aspect < 0.9;
  function turned() {
    stood = st.aspect < 0.9; if (G.i < 0 || !G.step || G.finale) return; layout(); const v = view; if (v) { view = null; look(v === 'all' ? null : v, -1); } place(spot.now.slice(), v && v !== 'all' ? v : null);
    for (const n in laid) if (X[n].userData.lay) lay(n, laid[n].slot, laid[n].cnt);
  }
  const slotAt = (n, x, z) => { const q = laid[n]; if (!q) return 9; const t = clamp(((x - q.x) * q.dx + (z - q.z) * q.dz) / 8, 0, 1) * (n === 'cloth' ? 0 : 8); return Math.hypot(x - q.x - q.dx * t, z - q.z - q.dz * t); };
  const rb = new T.Box3(), rc = V(), rs = V(), ringLaid = (n, a = 1.1) => { const g = X[n]; if (!laid[n] || !g.userData.rest) return; rb.setFromObject(g); rb.getCenter(rc); rb.getSize(rs); let rx = rs.x / 2 + 0.6, rz = rs.z / 2 + 0.6; rx = Math.max(rx, rz * 0.5); rz = Math.max(rz, rx * 0.5); const c = st.cam.position, t = (c.y - 0.35) / (c.y - Math.max(0.35, rb.max.y * 0.5)); ring(c.x + (rc.x - c.x) * t, c.z + (rc.z - c.z) * t, rx, a, 0.35, rz); };
  function takeUp(n) { hold(n); I.fly = 0; I.y = 0.6; X[n].userData.lay = false; S.tick(1500, 0.06, 0.2, 0.8); vib(8); }
  function stow(n) { const g = X[n], p = g.position.clone(), q = laid[n] || { dx: -1, dz: 0 }; g.userData.lay = false; g.userData.held = false; if (G.tool === n) G.tool = null; tween(0.4, (e) => { if (g.userData.held || g.userData.lay) return; g.position.set(p.x + q.dx * 16 * e * e, p.y + 3 * e, p.z + q.dz * 16 * e * e); }, () => { if (!g.userData.held && !g.userData.lay) g.visible = false; }); }
  function wob(n) { const g = P[n]; if (!g || g.userData.wob) return; g.userData.wob = true; tween(0.45, (e) => { g.rotation.z = Math.sin(e * 19) * 0.09 * (1 - e); }, () => { g.rotation.z = 0; g.userData.wob = false; }); }

  function supply(o) {
    const acts = o.acts || { [o.at]: o }, names = Object.keys(acts); let hit = false, tk = 0, dry = false, cur = null;
    const can = (n) => acts[n].can ? acts[n].can() : s.load < 0.97;
    const s = { load: o.start || 0, busy: 0, ok: () => s.load > 0.001 && !s.busy && (!o.ok || o.ok()), use(a) { s.load = Math.max(0, s.load - a / (o.cap * (o.exact ? 1 : 2.7))); if (s.load < 0.02) s.load = 0; }, empty() { s.load = 0; s.busy = 0; s.show(0); }, fill() { s.load = 1; s.show(1); }, next: () => s.busy ? null : o.next ? o.next() : s.load <= 0.001 ? names[0] : null, need: () => !!s.next(), note: () => acts[s.next() || names[0]].need, at: () => spot[s.next() || names[0]], show: o.show || (() => {}) };
    s.near = (x, z) => { let b = null, bd = 9; for (const n of names) { const p = spot[n]; if (!p) continue; const d = Math.hypot(x - p[0], z - p[1]); if (d < Math.min(bd, (o.reach || 3) * P[n].scale.x)) { bd = d; b = n; } } return b; };
    s.hot = (x, z) => { const n = s.near(x, z); return !!n && !s.busy && can(n); };
    s.frame = (dt) => {
      s.show(s.load);
      if (!s.busy) { const w = s.next(); if (G.tip > 0 && w && spot[w]) ringAt(w, spot[w][0], spot[w][1], 2.9 * P[w].scale.x, 1.1, 0.35); if (I.down && I.fresh && I.raw) { const n = s.near(I.raw.x, I.raw.z); if (n && can(n)) go(n); else if (!n && w && !dry) { dry = true; S.tick(420, 0.07, 0.14, 0.8); wob(w); } } if (!I.down) dry = false; if (s.busy) I.fresh = false; return; }
      const c = acts[cur], p = spot[cur]; if (!p) { s.busy = 0; I.over = null; return; }
      s.busy += dt; const q = clamp(s.busy / c.time), f = c.path(q), k = P[cur].scale.x; I.over = { x: p[0] + f[0] * k, z: p[1] + f[2] * k, y: f[1] * k + 0.2, k: 15 }; if (c.tick && (tk += dt) > c.tick) { tk = 0; c.onTick(p); } if (q > 0.5 && !hit) { hit = true; G.did = true; if (c.fillTo) c.fillTo(); else s.load = 1; if (c.on) c.on(p); vib(10); } if (q >= 1) { s.busy = 0; I.over = null; I.on = false; G.idle = 0; cur = null; }
    };
    const go = (n) => { cur = n; s.busy = 0.001; hit = false; tk = 0; P.ring.material.opacity = 0; S.tick(1200, 0.05, 0.16); }; return s;
  }
  function cottonSupply(cap) {
    const ud = X.swab.userData, has = () => ud.cot.visible; let wet = false;
    const s = supply({ cap, start: 1, ok: () => has() && wet, next: () => !has() ? 'cotton' : s.load <= 0.001 ? 'trash' : !wet ? 'jar' : null, acts: {
      jar: { need: 'cottonwet', can: () => has() && s.load > 0.001 && !wet, time: 0.8, path: (q) => [0, q < 0.45 ? 7.5 - 5.5 * q : 5 + 4 * ss(0.6, 1, q), 0], fillTo() { wet = true; }, on: () => S.tone(420, 0.12, 0.16, 'sine', 0, 180) },
      trash: { need: 'trash', can: has, time: 0.8, path: (q) => [0, 7.2 - 0.9 * Math.sin(q * 3.14), 0], fillTo() {}, on(p) { const m = mesh(ud.cot.children[0].geometry, std({ color: ud.cm.color.clone(), roughness: 1 })); m.scale.set(1.1, 1.4, 1.1); ud.cot.visible = false; wet = false; bin(m, p[0], 7.4 * P.trash.scale.x, p[1], 0.72, 0.5, () => { S.tone(210, 0.1, 0.16, 'sine', 0, 120); S.tick(900, 0.08, 0.14, 0.6); }); } },
      cotton: { need: 'cotton2', can: () => !has(), time: 0.8, path: (q) => [0, 5.4 - 3.3 * Math.sin(q * 3.14), 0], fillTo() { s.load = 1; wet = false; }, on() { ud.cot.visible = true; ud.cm.color.set(0xf4efe4); tween(0.3, (e) => ud.cot.scale.setScalar(0.4 + 0.6 * back(e))); S.tick(2600, 0.05, 0.12, 0.7); } }
    } }); s.empty = () => { s.load = 1; s.busy = 0; wet = false; ud.cot.visible = true; ud.cot.scale.setScalar(1); ud.cm.color.set(0xf4efe4); }; return s;
  }
  const dryM = std({ color: 0xc9a864, roughness: 0.35, transparent: true, opacity: 0.9, side: T.DoubleSide });
  const gooM = std({ color: 0xa85c0c, roughness: 0.14, clearcoat: 1, transparent: true, opacity: 0.88 });

  function coat(o) {
    const on = o.on, R = o.pull || 1.9, lim = o.lim || 0.9, M = o.mx || 1, raw = () => pt.progress(o.ch, on); return Object.assign({
      foot: o.blade ? null : o.r, magnet(x, z) { if (raw() < 0.8) return [x, z]; const q = pt.nearest(o.ch, on, x * M, z, R, false, lim); if (!q) return [x, z]; const k = 0.15 * (1 - ss(R * 0.5, R, q[2])); return [mix(x, q[0] * M, k), mix(z, q[1], k)]; },
      prog: raw, done: () => raw() >= (o.full || 0.985),
      bot() {
        if (on === 'all') { const w = { x: 0, z: 0, hw: 8, hh: 10 }, r = o.blade || o.r, n = Math.max(1, Math.ceil(w.hh / (o.blade ? 0.5 : r * 0.62))), sw = this.sw || (this.sw = { i: 0 }); if (sw.i < (n + 1) * 8 && raw() < 0.93) { const k = Math.floor(sw.i / 2) % (n + 1), a = (sw.i + 1 >> 1) % 2 ? 1 : -1, tx = w.x + a * (w.hw - r * 0.4), tz = w.z - w.hh + 2 * w.hh * k / n; if (Math.hypot(I.raw.x - tx, I.raw.z - tz) < 0.1) sw.i++; return { x: tx, z: tz, down: true }; } }
        const q = pt.nearest(o.ch, on, I.tip.x * M, I.tip.z, 40, false, lim); return q ? { x: q[0] * M + Math.sin(st.time * 9) * 0.45, z: q[1] + Math.cos(st.time * 11) * 0.45, down: true } : { x: I.raw.x, z: I.raw.z, down: false };
      }
    }, o);
  }
  const marks = [0, 1, 2].map(() => { const m = P.ring.clone(); m.material = P.ring.material.clone(); st.scene.add(m); return m; }), lossC = (k) => [LOSS[k][0] * PW - PW / 2, PH / 2 - LOSS[k][1] * PH, LOSS[k][2] + 0.7];
  const Z0 = {}, near1 = new T.Color();
  function seq(t, ph, fin) {
    let i = -1, p = null, w = 0, on = false, cur = null, hot = null, list = [], got = -9;
    const u = () => p && p.tools ? (cur ? p.tools[cur] : Z0) : p || Z0, sup = () => u().sup, act = () => on && !p.wait && !s.over;
    const toolAt = (x, z) => { let b = null, bd = view && view.hw ? 1.35 : 1.9; for (const n of list) { const d = slotAt(n, x, z); if (d < bd) { bd = d; b = n; } } return b; };
    const s = { shot: 'work', ph, y: () => p && p.y ? p.y() : TOPY, planeY: () => p && p.planeY ? p.planeY() : p && p.y ? p.y() : TOPY, tapY: () => p && p.tapY ? p.tapY() : 1.2 };
    const body = () => {
      G.did = false;
      if (!p.wait) { list.forEach((n) => { if (!(p.tools && p.tools[n])) stow(n); }); list = p.tools ? Object.keys(p.tools) : []; cur = null; place(p.props || [], p.zone || null); if (p.clip) pt.clip(...p.clip); else pt.clip(); if (p.tools) { list.forEach((n, k) => { const q = p.tools[n]; if (q.scale) X[n].scale.setScalar(q.scale); if (q.size) q.size(); lay(n, k, list.length); }); hold(null); } else { if (p.scale) X[p.tool].scale.setScalar(p.scale); hold(p.tool || null); } if (i) G.idle = 0; }
      if (p.enter) p.enter(); I.fresh = false; on = true;
    };
    const enter = () => { p = ph[++i]; w = 0; on = false; if (!p.wait && p.zone !== undefined || p.free || !i) look(p.zone || null); if (st.cutting) st.cut(body); else body(); };
    const next = () => { if (s.over) return; if (p.end) p.end(); I.over = null; I.on = false; P.ring.material.opacity = 0; if (i === ph.length - 1) { if (!s.over) { s.over = true; list.forEach(stow); list = []; hold(null); pt.clip(); done(0.2); } return; } if (!s.over) enter(); };
    const take = (n) => { I.down = false; if (n === cur && st.time - got < 0.5) return; got = st.time; if (n === cur) { lay(cur, list.indexOf(cur), list.length); cur = null; G.tool = null; } else { if (cur) lay(cur, list.indexOf(cur), list.length); cur = n; takeUp(n); if (p.tools[n].took) p.tools[n].took(); } G.idle = 0; };
    const rest = () => ({ x: I.raw.x, z: I.raw.z, down: false });
    s.start = enter; s.slowOf = () => u().slow; s.locked = () => !on || p.wait > 0 || !!(sup() && sup().busy); s.hint = () => !!(act() && p.big);
    s.at = (x, z) => !!(act() && (p.at ? p.at(x, z) : toolAt(x, z) || sup() && sup().hot(x, z)));
    s.magnet = (x, z) => { const m = u().magnet; return !on || I.tap && !p.at || !m ? [x, z] : m.call(u(), x, z); };
    s.press = () => { I.fresh = true; if (!act()) return; const n = toolAt(I.raw.x, I.raw.z); if (n) { take(n); return; } const q = u(); if (q.press) q.press(); else if (p.press) p.press(); if (p.tools && !cur) S.tick(420, 0.07, 0.12, 0.8); }; s.release = () => { const q = u(); if (q.release) q.release(); };
    s.work = (a, b, d) => { const q = u(); if (!q.work || !act() || q.sup && !q.sup.ok()) return; I.fresh = false; G.did = true; q.work(a, b, d); };
    s.canEnd = () => !!(act() && (!p.auto || p.ready) && (p.ready ? p.ready() : G.did)); s.accept = () => { if (s.canEnd()) { S.note(6, 0.08); next(); } }; s.full = () => !!(p && on && (!p.done || p.done()));
    s.cursor = () => !on ? 'default' : hot ? 'pointer' : p.cursor ? p.cursor() : G.tool ? 'none' : 'default';
    s.frame = (dt) => {
      if (!on) return; P.ring.material.opacity = 0; hot = I.down || !I.raw || !list.length ? null : toolAt(I.raw.x, I.raw.z); if (I.touch && !I.down) hot = null;
      for (const n of list) { const g = X[n], d = g.userData; if (n !== cur && d.lay && d.rest) { d.up += ((hot === n ? 0.55 : 0) - d.up) * damp(14, dt); g.position.y = d.y1 + d.up; } }
      const q = u(); U.uRem.value = q.rem || p.rem || 0; if (q.sup) q.sup.frame(dt); if (p.tools && q.frame) q.frame(dt); if (p.frame) p.frame(dt);
      if (G.tip > 0 && p.tools) { const n = p.next(cur) || (cur ? null : list[0]); if (n && n !== cur) ringLaid(n); }
      if (p.wait) { w = Math.min(p.wait, w + dt); if (p.tick) p.tick(w / p.wait, dt); if (w >= p.wait) next(); return; }
      if (p.auto && p.auto()) next();
    };
    s.goal = () => p && (typeof p.goal === 'function' ? p.goal(cur) : p.goal); s.btn = () => p && p.btn || 'done';
    s.note = () => { const q = u(), h = p.tell && cur && p.tell(cur); if (h && /^(take|to)/.test(h[0])) return h; return q.sup && q.sup.need() ? [q.sup.note()] : p.tell ? p.tell(cur) : p.tools && !cur ? ['pickup'] : [q.note || p.note]; };
    s.foot = () => { const q = u(); return !on || p.wait || hot || !G.tool ? null : q.sup && !q.sup.ok() ? { r: 0.3 } : q.blade ? { b: q.blade } : q.foot ? { r: q.foot } : null; }; s.guide = () => on && u().guide || null;
    s.bot = () => { if (s.over || !p || !on || p.wait) return null; const q = u(); if (p.tools) { const n = p.next(cur); if (n && n !== cur) return { x: laid[n].x + laid[n].dx, z: laid[n].z + laid[n].dz, snap: true, keep: true }; } if (s.full() && !p.auto) return rest(); if (q.sup && q.sup.need()) { const a = q.sup.at(); return { x: a[0], z: a[1], snap: true, keep: true }; } return q.sup && q.sup.busy ? null : (q.bot || p.bot).call(q) || rest(); };
    s.prog = () => s.over ? 1 : (i + (p.wait ? w / p.wait : on ? p.prog() : 0)) / ph.length; s.end = () => { list.forEach(stow); list = []; pt.clip(); marks.forEach((m) => { m.material.opacity = 0; }); P.slip.visible = false; U.uRem.value = 0; if (fin) fin(); }; return s;
  }
  const cv3 = V();
  function footFrame() {
    const s = G.step, f = P.foot, u = f.userData, q = s && !G.closing && s.foot ? s.foot() : null; f.visible = !!q && !!I.raw && !I.over && (!I.touch || I.down); if (f.visible) { u.C.visible = !!q.r; u.B.visible = !!q.b; f.position.set(I.tip.x, s.y() + 0.06, I.tip.z); if (q.r) { f.rotation.y = 0; f.scale.set(q.r, 1, q.r); } else { f.rotation.y = -I.yaw; f.scale.set(1, 1, 1); u.bars[0].scale.x = u.bars[1].scale.x = 2 * q.b; u.bars[2].position.x = -q.b; u.bars[3].position.x = q.b; } u.a.opacity = I.down ? 0.5 : 0.95; u.b.opacity = I.down ? 0.2 : 0.45; }
    const g = P.guide, ch = s && !G.closing && s.guide ? s.guide() : null; g.visible = !!ch; if (ch) g.children.forEach((k, i) => { const a = (i + 0.5) / 15, p = pt.tearAt(a), n = pt.tearAt(a + 0.02), o = pt.value(ch, p[0], p[1]) > 0.5; k.visible = !o; k.position.set(-p[0], BY + 0.12, p[1]); k.rotation.y = Math.atan2(n[1] - p[1], n[0] - p[0]); });
  }
  function hold(n) {
    const o = G.tool; if (o === n) return; if (o && !X[o].userData.lay) { const g = X[o], p = g.position.clone(); g.userData.held = false; tween(0.45, (e) => { if (g.userData.held || g.userData.lay) return; g.position.set(p.x + 26 * e * e, p.y + 6 * Math.sin(e * 3), p.z + 6 * e); }, () => { if (!g.userData.held && !g.userData.lay) g.visible = false; }); }
    G.tool = n; if (n) { const g = X[n]; g.visible = true; g.userData.held = true; g.userData.lay = false; I.lift = 1; I.fly = 1; }
  }
  const tall = {}, ringAt = (n, x, z, r, a, y) => { const p = P[n]; if (!p) { ring(x, z, r, a, y); return; } if (!tall[n]) { const b = new T.Box3().setFromObject(p); tall[n] = b.max.y / (p.scale.y || 1); } const c = st.cam.position, t = (c.y - y) / (c.y - Math.max(y, tall[n] * p.scale.y * 0.5)); ring(c.x + (x - c.x) * t, c.z + (z - c.z) * t, r, a, y); };
  const ring = (x, z, r, a = 1, y = TOPY + 0.1, rz = r) => { P.ring.position.set(x, y, z); const k = 1 + 0.08 * Math.sin(st.time * 5); P.ring.scale.set(r * k, 1, rz * k); P.ring.material.opacity = a * (0.55 + 0.35 * Math.sin(st.time * 5)); };
  const vib = (n) => { if (I.touch && navigator.vibrate && S.on) try { navigator.vibrate(n); } catch (_) {} };
  const passes = (t, r, area, v = V0) => Math.max(0.4, t * 2 * r * v / (area * 1.35));
  const rate = (n, r, d) => d / (n * 1.45 * r);
  const flash = () => tween(0.9, (e) => { U.uShine.value = -2 + 28 * e; }, () => { U.uShine.value = -9; });

  const clearChips = () => { chips.splice(0).forEach((c) => st.scene.remove(c.m)); emptyTrash(); pt.sewn.forEach((m) => pt.G.remove(m)); pt.sewn.length = 0; };

  const mk = {
    nails(t) {
      const n = clamp(Math.round((t - 4) / 2), 3, 14), nails = [], per = []; const L = [[0, -1], [1, 0], [0, 1], [-1, 0]], cnt = [0, 0, 0, 0]; for (let i = 0; i < n; i++) cnt[[1, 3, 0, 2][i % 4]]++;
      nailG.clear(); const y = 4.35;
      L.forEach(([ax, az], s) => { for (let i = 0; i < cnt[s]; i++) { const u = (i + 1) / (cnt[s] + 1) * 2 - 1, x = ax ? ax * (PW / 2 - 0.15) : u * (PW / 2 - 0.8), z = az ? az * (PH / 2 - 0.15) : u * (PH / 2 - 0.8), g = new T.Group(); g.add(mesh(cyl(0.1, 0.06, 2.2, 10), st.M.iron, 0, 1.1, 0), mesh(cyl(0.27, 0.24, 0.13, 16), st.M.iron, 0, 2.2, 0)); const d = V(-ax, 0.34 + 0.2 * Math.sin(i * 7 + s), -az).add(V(az, 0, ax).multiplyScalar(0.25 * Math.sin(i * 5 + s))).normalize(); g.quaternion.setFromUnitVectors(V(0, 1, 0), d); g.position.set(x, y - 0.55, z); nailG.add(g); nails.push({ g, d, q: g.quaternion.clone(), p: g.position.clone(), h: g.position.clone().addScaledVector(d, 2.2), pull: 0, out: false }); } });
      let cur = null, from = null, lift = 0, sub = -1, turn = 0, way = 1, go = false;
      const pose = () => { const a = way * Math.PI * turn, b = a - way * Math.PI, h = mix(1.1, 2.7, turn) + Math.sin(turn * Math.PI) * 13; pt.G.rotation.z = pt.frame.rotation.z = a; pt.G.position.y = pt.frame.position.y = h; nailG.rotation.z = b; nailG.position.set(2.7 * Math.sin(b), h - 2.7 * Math.cos(b), 0); };
      const landed = () => { sub = 0; from = null; faceDown(); nailG.rotation.z = 0; nailG.position.set(0, 0, 0); S.thump(95, 0.22, 0.5); vib(16); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28; st.puff(Math.cos(a) * 10, 0.6, Math.sin(a) * 12, { k: 'dust', n: 1, color: 0xb8ad9c, v: 2, size: 1.3, a: 0.4, dx: Math.cos(a) * 9, dz: Math.sin(a) * 9 }); } hold('pliers'); G.idle = 9; };
      const next = () => { let b = null, bd = 99; for (const k of nails) if (!k.out) { const d = Math.hypot(k.h.x - I.tip.x, k.h.z - I.tip.z); if (d < bd) { bd = d; b = k; } } return b; };
      const pop = (k) => { k.out = true; cur = null; S.crack(0.35); S.thump(190, 0.08, 0.25); vib(14); st.puff(k.p.x, y, k.p.z, { k: 'chip', n: 5, color: 0x9a7448, size: 0.18 }); const p0 = k.g.position.clone(), b = spot.bowl, e0 = nails.filter((q) => q.out).length, lv = Math.floor((e0 - 1) / 4), sl = (e0 - 1) % 4, an = lv * 1.25 + 0.5 + 0.22 * Math.sin(e0 * 5), dv = V(Math.cos(an) * (sl % 2 ? -1 : 1), 0.02, Math.sin(an) * (sl % 2 ? -1 : 1)).normalize(), of = [-0.28, 0.3, 0.85, -0.82][sl], ey = 0.74 + lv * 0.36, tx = b[0] - Math.sin(an) * of - dv.x * 1.1, tz = b[1] + Math.cos(an) * of - dv.z * 1.1, q1 = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), dv), qa = new T.Quaternion(); tween(0.6, (e) => { k.g.position.set(mix(p0.x, tx, e), mix(p0.y, ey, e) + 9 * Math.sin(e * Math.PI) * (1 - e * 0.3), mix(p0.z, tz, e)); if (e < 0.6) { k.g.rotation.x += 0.22; k.g.rotation.z += 0.17; qa.copy(k.g.quaternion); } else k.g.quaternion.slerpQuaternions(qa, q1, ease((e - 0.6) / 0.4)); }, () => { k.g.quaternion.copy(q1); k.g.position.set(tx, ey, tz); S.clink(0.17); P.bowl.attach(k.g); }); if (nails.every((q) => q.out)) { sub = 1; from = null; setTimeout(() => hold(null), 250); G.idle = 9; } };
      P.bowl.children.filter((c) => c.userData.nail).forEach((c) => P.bowl.remove(c)); nails.forEach((k) => { k.g.userData.nail = true; }); hold(null); pose(); view = 'back'; noteSide = 'l'; place(['bowl'], null); const grabs = () => sub ? (I.down ? 'grabbing' : 'grab') : 'none';
      return {
        shot: 'back', plane: 5, y: () => 4.9, cursor: grabs, goal: () => sub < 0 ? 'flip' : sub ? 'lift' : 'nails', note: () => [sub < 0 ? 'turn' : sub ? 'lift' : 'nails'], foot: () => sub ? null : { r: 0.55 },
        magnet(x, z) { if (sub) return [x, z]; if (cur) return [x, z]; const k = next(); if (!k) return [x, z]; const d = Math.hypot(k.h.x - x, k.h.z - z), s = 0.8 * (1 - ss(1.4, 3.4, d)); return [mix(x, k.h.x, s), mix(z, k.h.z, s)]; },
        press() { if (sub < 0) { if (!go) { from = { x: I.raw.x, z: I.raw.z, k: turn }; S.tick(700, 0.1, 0.16, 0.6); } return; } if (sub) { from = { x: I.raw.x, z: I.raw.z }; return; } const k = next(); if (k && Math.hypot(k.h.x - I.want.x, k.h.z - I.want.z) < 2.6) { cur = k; from = { x: I.raw.x, z: I.raw.z }; S.tick(3200, 0.03, 0.3); } },
        release() { if (sub < 0) { from = null; if (!go && turn > 0.45) go = true; return; } if (cur && cur.pull < 1) { const k = cur, a = k.pull; tween(0.18, (e) => { k.pull = a * (1 - e * 0.7); }); } cur = null; from = null; },
        frame(dt) {
          if (sub < 0) {
            I.over = null; const t0 = turn; if (from) { const dx = I.raw.x - from.x, d = Math.hypot(dx, I.raw.z - from.z); if (turn < 0.03 && d > 0.3) way = dx > 0 ? -1 : 1; turn += (clamp(from.k + (dx * way > 0.3 ? -d : d) / 11, 0, 0.96) - turn) * damp(12, dt); } else if (go) turn = Math.min(1, turn + dt * 1.5); else turn = Math.max(0, turn - dt * 1.2);
            if (t0 < 0.06 && turn >= 0.06) S.rub(500, 0.6, 0.15); if (!from && !go && t0 > 0.05 && turn <= 0.05) S.thump(110, 0.12, 0.25); pose(); if (turn >= 1) landed(); return;
          }
          if (cur && from) { const d = Math.hypot(I.raw.x - from.x, I.raw.z - from.z), w = clamp(d / 3.6); if (w > cur.pull + 0.004) { cur.pull += (w - cur.pull) * damp(9, dt); if (Math.random() < 0.3) S.tick(500 + 500 * cur.pull, 0.04, 0.16, 5); } if (cur.pull > 0.93) pop(cur); }
          for (const k of nails) if (!k.out) { const j = k === cur ? 0.05 * Math.sin(st.time * 60) * k.pull : 0; k.g.position.copy(k.p).addScaledVector(k.d, k.pull * 1.7); k.g.position.y += k.pull * 0.4; k.g.quaternion.copy(k.q); k.g.rotateX(j + k.pull * 0.12); }
          if (cur) { const h = cur.g.position.clone().addScaledVector(cur.d, 2.2); I.over = { x: h.x, z: h.z, y: h.y - 0.3, k: 40 }; } else I.over = null;
          if (sub === 1 && from) { const w = clamp(Math.hypot(I.raw.x - from.x, I.raw.z - from.z) / 6); lift = Math.max(lift, lift + (w - lift) * damp(12, dt)); pt.G.position.y = 2.7 + lift * 4; pt.G.rotation.x = -lift * 0.35; if (lift > 0.8) { sub = 2; S.rub(400, 0.6, 0.2); reveal(); } }
        },
        bot() { if (sub < 0) return from ? { x: from.x - 11 * 0.6, z: 0, down: turn < 0.5, slow: 9 } : go ? null : { x: 4, z: 0, snap: true }; if (sub) return from ? { x: 0, z: -9, down: true } : { x: 0, z: 4, down: false, snap: true }; const k = cur || next(); if (!k) return { x: 0, z: 0, down: false }; if (cur) return { x: k.h.x + k.d.x * 5, z: k.h.z + k.d.z * 5, down: true }; return { x: k.h.x, z: k.h.z, down: false, snap: true }; },
        prog: () => (nails.filter((k) => k.out).length + lift + (sub < 0 ? turn : 1)) / (nails.length + 2)
      };
      function reveal() {
        const y0 = pt.G.position.y, x0 = pt.G.rotation.x; S.tone(220, 0.08, 0.5, 'sine', 0, 330);
        tween(0.7, (e) => { e = ease(e); pt.G.position.y = mix(y0, 11, e); pt.G.rotation.x = x0 * (1 - e); }, () => {
          tween(0.7, (e) => { pt.frame.position.x = -46 * e * e; }, () => { pt.frame.visible = false; });
          tween(0.6, (e) => { pt.G.position.y = mix(11, 1.1, e * e); }, () => { pt.G.position.y = 1.1; S.thump(95, 0.22, 0.5); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28; st.puff(Math.cos(a) * 9, 0.6, Math.sin(a) * 11, { k: 'dust', n: 1, color: 0xb8ad9c, v: 2, size: 1.3, a: 0.4, dx: Math.cos(a) * 9, dz: Math.sin(a) * 9 }); } done(0.4); }, 0.6);
        });
      }
    },

    dust(t) {
      const r = 2.1, n = passes(t * 0.62, r, A0, V0), D = P.trash.userData, sp = supply({ cap: A0 / Math.max(1, Math.round(t / 9)), start: 1, show: (l) => X.hake.userData.mat.color.setRGB(0.55 + 0.45 * l, 0.55 + 0.45 * l, 0.56 + 0.44 * l), acts: { trash: { need: 'shake', time: 1.1, path: (q) => [Math.sin(q * 34) * 1.1, 6 + 0.5 * Math.abs(Math.sin(q * 34)), 0], tick: 0.16, onTick: (s) => { S.tick(1500, 0.05, 0.2, 0.7); st.puff(s[0], 5.4, s[1], { k: 'dust', n: 2, color: 0xcfc7b8, size: 0.8, v: 1.4, up: 0.8 }); }, on() { D.dust.visible = true; const a = D.dust.scale.y, b = Math.min(0.75, a + 0.11); D.h = Math.max(D.h, b * 1.8); tween(0.5, (e) => { D.dust.scale.y = mix(a, b, e); }); } } } }); let acc = 0;
      return seq(t, [coat({ tool: 'hake', scale: 1, props: ['trash'], big: true, ch: 'dust', rem: 1, r, on: 'all', note: 'dust', sup: sp, work(a, b, d) { const got = pt.stroke('dust', 'add', rate(n, r, d), a.x, a.z, b.x, b.z, r, { hard: 0.35, rough: 0.35 }); sp.use(got); acc += got; if (acc > 0.5) { const k = Math.min(5, Math.ceil(acc * 0.8)); acc = 0; st.puff(b.x + I.dir.x * 1.6, TOPY + 0.2, b.z + I.dir.z * 1.6, { k: 'dust', n: Math.min(3, k), color: 0xcfc7b8, size: 1.3, up: 1.6, a: 0.6, life: 1.1, dx: I.dir.x * 10, dz: I.dir.z * 10, spread: 1.6, grain: 2.5 }); } if (got > 0.002) S.rub(2700, 0.5, clamp(I.v / 80, 0.03, 0.2)); } })]);
    },

    dirt(t) {
      const r = 1.25, n = Math.max(1.4, passes(t * 0.72, r, A0, 11)), ud = X.swab.userData, sw = Math.max(1, Math.round(t / 18)); let spin = 0;
      const clean = new T.Color(0xf4efe4), foul = new T.Color(0x3a2714), sp = cottonSupply(A0 / (sw * 0.94));
      return seq(t, [coat({ tool: 'swab', scale: 1.4, props: ['trash', 'jar', 'cotton'], big: true, ch: 'dirt', rem: 2, r, on: 'all', note: 'dirt', sup: sp, enter() { sp.empty(); }, work(a, b, d) { const got = pt.stroke('dirt', 'add', rate(n, r, d), a.x, a.z, b.x, b.z, r, { hard: 0.45, rough: 0.3 }); pt.stroke('wet', 'max', 0.9, a.x, a.z, b.x, b.z, r * 1.05, { hard: 0.5 }); sp.use(got); spin += d * 0.5; if (got > 0.002) S.rub(900 - 250 * (1 - sp.load), 0.8, clamp(I.v / 45, 0.02, 0.2), 340, clamp(I.v / 260, 0, 0.04)); }, frame() { ud.cot.rotation.y = spin; ud.cm.color.copy(clean).lerp(foul, Math.pow(1 - sp.load, 0.7)); } })], () => { ud.cot.visible = true; ud.cm.color.copy(clean); });
    },

    varn(t) {
      const r1 = 1.7, half = 1.7, r3 = 1.6, sc = X.scraper.userData, n3 = Math.max(0.8, passes(t * 0.2, r3, A0, 11)), g = pt.grid, N = g.varn.length, NM = ['gel', 'scraper', 'cloth']; let need = { gel: 1, scraper: 0, cloth: 0 }, tk = 0, goop = 0;
      const amber = new T.Color(0xc98a2a), bare = new T.Color(0xffffff);
      const gp = supply({ at: 'gelpot', cap: A0 / Math.max(2, Math.round(t / 22)), need: 'gelpot', time: 1.0, path: (q) => [0, q < 0.35 ? 5 - 9 * q : 1.9 + 4 * ss(0.6, 1, q), 0], on: () => S.tone(240, 0.14, 0.2, 'sine', 0, 130), show: (l) => X.gel.userData.mat.color.copy(bare).lerp(amber, clamp(l * 1.4)) });
      const gw = supply({ at: 'trash', exact: true, cap: A0 / Math.max(2, Math.round(t / 22)), start: 1, need: 'goo', time: 0.9, path: (q) => [mix(-1.9, 1.4, q), 5.3, 0], on: (s) => { S.tone(160, 0.14, 0.2, 'sine', 0, 80); const m = mesh(lumpy(0.9, 0.2, Math.floor(Math.random() * 99), 18), gooM); m.scale.set(1.25, 0.55, 1.1); bin(m, s[0], 5.2 * P.trash.scale.x, s[1], 1, 0.42, () => S.tone(120, 0.12, 0.2, 'sine', 0, 70)); } });
      const kind = { gel: (k) => g.varn[k] < 0.4 && g.gel[k] < 0.35, scraper: (k) => g.gel[k] >= 0.35, cloth: (k) => g.varn[k] >= 0.4 && g.varn[k] < 0.88 };
      const count = () => { const c = { gel: 0, scraper: 0, cloth: 0 }; for (let k = 0; k < N; k++) for (const n of NM) if (kind[n](k)) { c[n]++; break; } for (const n of NM) need[n] = c[n] / N; };
      const next = (act) => !act ? (need.gel > 0.004 ? 'gel' : need.scraper > 0.004 ? 'scraper' : need.cloth > 0 ? 'cloth' : null) : act === 'gel' && need.gel < 0.012 && need.scraper > 0.004 ? 'scraper' : act === 'scraper' && need.scraper < 0.012 && need.gel < 0.004 && need.cloth > 0 ? 'cloth' : act !== 'gel' && need[act] < 0.012 && need.gel > 0.004 ? 'gel' : act !== 'cloth' && need[act] < 0.004 && need.cloth > 0 ? 'cloth' : act !== 'scraper' && need[act] < 0.004 && need.scraper > 0 ? 'scraper' : null;
      const bot = (n) => () => { let b = null, bd = 99; const f = kind[n]; for (let k = 0; k < N; k++) if (f(k)) { const x = (k % 64 + 0.5) / 64 * PW - 8, z = (Math.floor(k / 64) + 0.5) / 80 * PH - 10, d = Math.hypot(x - I.tip.x, z - I.tip.z) + Math.abs(x) * 0.02; if (d < bd) { bd = d; b = [x, z]; } } return b ? { x: b[0] + Math.sin(st.time * 5) * 0.9, z: b[1] + Math.cos(st.time * 7) * 0.7, down: true } : null; };
      return seq(t, [{
        props: ['trash', 'gelpot'], big: true, rem: 4, next, goal: (c) => c === 'scraper' && need.scraper > 0.012 ? 'scrape' : need.gel > 0.02 ? 'gel' : need.scraper > 0.012 ? 'scrape' : 'wipe',
        tools: {
          gel: { foot: r1, sup: gp, note: 'gel', size() { X.gel.scale.setScalar(1.15); }, bot: bot('gel'), work(a, b) { const got = pt.stroke('gel', 'max', 1, a.x, a.z, b.x, b.z, r1, { hard: 0.72, rough: 0.22 }); gp.use(got * 0.8); if (got > 0.002) S.rub(520, 1.1, clamp(I.v / 50, 0.02, 0.16), 260, 0.05); } },
          scraper: { blade: half, slow: 14, sup: gw, note: 'scrape', size() { X.scraper.scale.set(half, 1.25, 1.25); X.scraper.children[2].scale.x = 1.25 / half; }, bot: bot('scraper'), work(a, b, d) { const m = Math.max(1, Math.ceil(d / 0.22)), c = Math.cos(I.yaw), s = Math.sin(I.yaw); let got = 0; for (let j = 1; j <= m; j++) for (let q = -2; q <= 2; q++) { const o = q * half * 0.4, x = mix(a.x, b.x, j / m) + c * o, z = mix(a.z, b.z, j / m) + s * o; if (pt.value('gel', x, z) < 0.25 && pt.value('varn', x, z) < 0.5) continue; pt.blade('varn', 'max', 1, x, z, half * 0.25, 0.24, I.yaw); got += pt.blade('gel', 'sub', 1, x, z, half * 0.25, 0.24, I.yaw); } if (got > 0.002) { gw.use(got * 0.8); S.rub(1150 + 250 * gw.load, 0.9, clamp(I.v / 34, 0.08, 0.34), 380, clamp(I.v / 90, 0.03, 0.14)); if ((goop += d) > 0.8) { goop = 0; S.tick(420 + Math.random() * 380, 0.07, 0.16, 2.4); S.tone(190 + Math.random() * 90, 0.05, 0.08, 'sine', 0, 110); } } } },
          cloth: { foot: r3, note: 'cloth', size() { X.cloth.scale.setScalar(0.95); }, bot: bot('cloth'), work(a, b, d) { const v = pt.value('varn', b.x, b.z) > 0.3, q = pt.value('gel', b.x, b.z) > 0.1; if (v) { pt.stroke('varn', 'add', rate(n3, r3, d) * 0.6, a.x, a.z, b.x, b.z, r3, { hard: 0.5, rough: 0.2 }); pt.stroke('wet', 'max', 0.6, a.x, a.z, b.x, b.z, r3, { hard: 0.3 }); } if (v || q) pt.stroke('gel', 'sub', rate(n3, r3, d) * 0.7, a.x, a.z, b.x, b.z, r3, { hard: 0.5 }); if (v || q) S.rub(1700, 0.5, clamp(I.v / 50, 0.02, 0.17)); } }
        },
        enter() { gp.empty(); gw.fill(); U.uSwell.value = 0; count(); }, tell(c) { const n = next(c); return [c && n && n !== c ? { scraper: 'toscraper', cloth: 'tocloth', gel: 'togel' }[n] : c ? { gel: 'gel', scraper: 'scrape', cloth: 'cloth' }[c] : 'pickgel']; },
        frame(dt) { if ((tk += dt) > 0.3) { tk = 0; count(); } const w = need.gel < 0.995 ? 1 : 0; U.uSwell.value = clamp(U.uSwell.value + (w ? dt / 1.8 : -dt)); if (w && need.scraper > 0.02 && U.uSwell.value < 0.98 && Math.random() < 0.2) S.tone(300 + Math.random() * 500, 0.03, 0.06, 'sine', 0, 700); const go = (1 - gw.load) * 1.5; sc.goo.visible = go > 0.05; const q = 0.3 + go * 0.75; sc.goo.scale.set(0.92, q, q); sc.goo.rotation.x += I.on && G.tool === 'scraper' ? I.v * dt * 1.2 : 0; },
        prog: () => pt.progress('varn'), done: () => need.scraper < 0.01 && (pt.progress('varn') >= 0.985 || need.gel < 0.005 && !need.cloth)
      }]);
    },

    over(t) {
      const n = clamp(Math.round(t / 0.95), 10, 80), F = pt.flakes(n), total = F.length, per = clamp(8 * 0.34 * t / total, 0.7, 5), zn = { x: OVER.x * PW - PW / 2, z: PH / 2 - OVER.y * PH, hw: OVER.rx * 1.12 + 0.3, hh: OVER.ry * 1.12, side: OVER.x > 0.5 ? 1 : -1, deep: 20.5, out: 17.6 }; F.forEach((f) => { f.soft = 0; pt.G.add(f.m); }); U.uOverOn.value = 0; let out = 0;
      const shape = (f) => { const p = f.m.geometry.attributes.position, w = f.m.geometry.attributes.aS, b = f.base, k = f.lift; for (let i = 0; i < p.count; i++) { const x = b[i * 3], z = b[i * 3 + 2], u = clamp((-(x * f.dir[0] + z * f.dir[1]) / f.r + 1) / 2), e = Math.hypot(x, z) / f.r; p.setY(i, k * (0.1 + 0.85 * u * u * f.r) + 0.24 * f.soft * e * e * f.r * (1 - k)); w.setX(i, f.soft * (0.18 + 0.7 * e * e * e)); } w.needsUpdate = true; p.needsUpdate = true; f.m.geometry.computeVertexNormals(); };
      const pop = (f) => { f.gone = true; out++; pt.G.remove(f.m); strew(f.m, f.x, TOPY + 0.2, f.z, 0.8 / Math.max(0.8, f.r), 0.06, 1.4); S.crack(0.42); S.note(5 + out % 6, 0.028); vib(9); st.puff(f.x, TOPY + 0.2, f.z, { k: 'chip', n: 5, color: 0x8a7c5c, size: 0.17, v: 5 }); };
      const near = (x, z, ok) => { let b = null, bd = 99; for (const f of F) if (ok(f)) { const d = Math.hypot(f.x - x, f.z - z); if (d < bd) { bd = d; b = f; } } return [b, bd]; }, dry = () => F.some((f) => !f.gone && f.soft < 1), ripe = () => F.some((f) => !f.gone && f.soft >= 1);
      const sp = supply({ at: 'jar', cap: 26, need: 'softpot', time: 0.9, path: (q) => [0, q < 0.4 ? 7.5 - 6 * q : 5.1 + 3 * ss(0.6, 1, q), 0], on: () => { S.tone(420, 0.12, 0.16, 'sine', 0, 180); }, show: (l) => X.swab.userData.cm.color.set(0xf4efe4).multiplyScalar(1 - 0.22 * l) });
      return seq(t, [{
        props: ['jar', 'trash'], zone: zn, next: (c) => c === 'scalpel' && ripe() ? c : dry() ? 'swab' : F.every((f) => f.gone) ? 'hake' : 'scalpel', end: fade, tell: (c) => [!c ? 'pickswab' : c === 'scalpel' && ripe() ? 'flake' : c === 'hake' && chips.length ? 'brushoff' : dry() ? c === 'swab' ? 'soft' : 'takeswab' : F.some((f) => !f.gone) ? 'takescalpel' : c === 'hake' ? 'brushoff' : chips.length ? 'takebrush' : 'flake'],
        tools: {
          swab: { scale: 1, foot: 0.8, note: 'soft', sup: sp, work(a, b, d) { for (const f of F) if (!f.gone && f.soft < 1) { const q = Math.hypot(f.x - b.x, f.z - b.z); if (q < f.r + 0.6) { f.soft = Math.min(1, f.soft + d / (1.3 * f.r + 0.6)); shape(f); if (f.soft >= 1) S.tick(900 + Math.random() * 500, 0.05, 0.1, 2); } } sp.use(d * 0.8); pt.stroke('wet', 'max', 0.8, a.x, a.z, b.x, b.z, 0.8, { hard: 0.4 }); S.rub(800, 0.8, clamp(I.v / 45, 0.02, 0.18) * (F.some((f) => !f.gone && Math.hypot(f.x - b.x, f.z - b.z) < f.r + 0.6 && f.soft < 1) ? 1 : 0.15), 320, 0.03); }, bot() { const [f] = near(I.tip.x, I.tip.z, (q) => !q.gone && q.soft < 1); return f ? { x: f.x + Math.sin(st.time * 9) * 0.6, z: f.z + Math.cos(st.time * 11) * 0.5, down: true } : null; } },
          scalpel: { foot: 0.35, note: 'flake', magnet(x, z) { const [f, d] = near(x, z, (q) => !q.gone); if (!f || d > 2 || d < f.r * 0.6) return [x, z]; const k = 0.3 * (1 - ss(0.9, 2, d)); return [mix(x, f.x, k), mix(z, f.z, k)]; }, work(a, b, d) { for (const f of F) { if (f.gone) continue; const q = Math.hypot(f.x - b.x, f.z - b.z); if (q < f.r * 0.95 + 0.12) { if (!f.lift) f.dir = [I.dir.x, I.dir.z]; f.lift = Math.min(1, f.lift + d / per * (1.5 - q / (f.r + 0.12)) * (0.22 + 0.78 * f.soft)); shape(f); if (f.lift >= 1) pop(f); else if (Math.random() < 0.25) S.tick(2600 + Math.random() * 1500, 0.02, 0.13, 3); } } S.rub(3400, 1.6, clamp(I.v / 150, 0.01, 0.07)); }, bot() { const [f] = near(I.tip.x, I.tip.z, (q) => !q.gone); return f ? { x: f.x + Math.sin(st.time * 7) * f.r * 0.8, z: f.z + Math.cos(st.time * 9) * f.r * 0.6, down: true } : null; } },
          hake: broom()
        },
        enter() { sp.empty(); X.swab.userData.cot.visible = true; X.swab.userData.cot.scale.setScalar(1); }, prog: () => out / total * (chips.length ? 0.95 : 1), done: () => F.every((f) => f.gone) && !chips.length
      }], () => { F.forEach((f) => { if (!f.gone) pt.sewn.push(f.m); }); U.uOverOn.value = 0; });
    },

    tear(t) {
      const n = clamp(Math.round(t * 0.3 / 1.9), 4, 14), W = [], tm = std({ color: 0xe6d8b8, roughness: 0.8 }), y = BY + 0.1, dots = [], zn = { x: PW / 2 - (TEAR.a[0] + TEAR.b[0]) / 2, z: PH / 2 - (TEAR.a[1] + TEAR.b[1]) / 2, hw: Math.abs(TEAR.b[0] - TEAR.a[0]) / 2 + 0.9, hh: Math.abs(TEAR.b[1] - TEAR.a[1]) / 2 + 1.15, side: 1, deep: 20.5, out: 18.2 }, TA = (s, o) => { const p = pt.tearAt(s, o); return [-p[0], p[1]]; }; for (let i = 0; i < n; i++) { const s = 0.05 + 0.9 * (i + 0.5) / n; W.push({ s, a: TA(s, 0.72), b: TA(s, -0.72), ok: false, m: null }); }
      const thr = new T.Group(), tg = cyl(0.05, 0.05, 1, 6), gm = new T.MeshBasicMaterial({ color: 0xf3e2b8, transparent: true, opacity: 0.4, depthWrite: false }), hint = []; for (let i = 0; i < n; i++) { const m = mesh(tg, tm); m.rotation.x = Math.PI / 2; m.rotation.z = 0.05 * Math.sin(i * 5); thr.add(m); } st.scene.add(thr);
      const stock = () => { const s = spot.spool; thr.visible = !!s; if (!s) return; const po = st.aspect < 0.9, left = n - W.filter((w) => w.ok).length - Math.round(tp.load * 3), gx = po ? 0.34 : 0.3; thr.position.set(po ? s[0] : s[0] - 0.2, po ? 0.42 : 0.08, po ? -11.75 : s[1] + 3.5); thr.children.forEach((m, i) => { m.visible = i < left; m.scale.y = po ? 1.25 : 2.3; m.position.set((i - (n - 1) / 2) * gx, 0.05, 0.05 * Math.sin(i * 3)); }); gm.opacity = 0.3 + 0.4 * U.uGlow.value; hint.forEach((m, i) => { m.visible = !W[i].ok && cur !== W[i]; }); };
      let cur = null, side = 1, moved = false; const want = new Float32Array(32).fill(1); W.forEach((w) => { for (const p of [w.a, w.b]) { const d = mesh(new T.SphereGeometry(0.085, 12, 8), tm, p[0], y, p[1]); st.scene.add(d); dots.push(d); } const g = new T.Group(), q = V(w.b[0] - w.a[0], 0, w.b[1] - w.a[1]); for (let i = 0; i < 5; i++) { const m = new T.Mesh(tg, gm); m.quaternion.setFromUnitVectors(V(0, 1, 0), q.clone().normalize()); m.scale.y = q.length() * 0.11; m.position.set(w.a[0] + q.x * (0.14 + i * 0.18), y + 0.05, w.a[1] + q.z * (0.14 + i * 0.18)); g.add(m); } st.scene.add(g); hint.push(g); }); pt.glueTop.visible = true;
      const line = (w, p, q, sag) => { const g = tube([[p[0], y, p[1]], [(p[0] + q[0]) / 2, y + sag, (p[1] + q[1]) / 2], [q[0], y + (sag ? 0.3 : 0), q[1]]], 0.06, 12, 7); if (!w.m) { w.m = mesh(g, tm); st.scene.add(w.m); } else { w.m.geometry.dispose(); w.m.geometry = g; } };
      const pick = (x, z) => { let b = null, bd = 99, sd = 1; for (const w of W) if (!w.ok) { const d1 = Math.hypot(w.a[0] - x, w.a[1] - z), d2 = Math.hypot(w.b[0] - x, w.b[1] - z); if (d1 < bd) { bd = d1; b = w; sd = 1; } if (d2 < bd) { bd = d2; b = w; sd = -1; } } return [b, sd, bd]; };
      const tp = supply({ at: 'spool', exact: true, cap: 3, need: 'thread', time: 0.7, path: (q) => [1.2 * q, 2.6 + 2 * Math.sin(q * 3), 1.2 * q], on: () => { S.tick(3400, 0.05, 0.16, 2); S.tick(2600, 0.05, 0.1, 2, 0.07); }, show: (l) => X.tweezers.userData.th.children.forEach((c, i) => { c.visible = l * 3 > i + 0.5; }) });
      const gap = (dt) => { let ch = false; for (let i = 0; i < 32; i++) { const o = pt.gap[i], k = o + (want[i] - o) * damp(7, dt); if (Math.abs(k - o) > 0.0005) { pt.gap[i] = k; ch = true; } } if (ch) pt.syncGap(); };
      const r2 = 0.84, half = 0.9, sc = X.scraper.userData, gl = supply({ at: 'glue', cap: pt.count('seam') / Math.max(1, Math.round(t / 26)) * 1.02, need: 'gluepot', time: 0.9, path: (q) => [0, q < 0.4 ? 4 - 5 * q : 2 + 4 * ss(0.6, 1, q), 0], on: () => S.tone(300, 0.1, 0.16, 'sine', 0, 170), show: (l) => { const m = X.fine.userData.dab; m.visible = l > 0.02; m.material.color.set(0xf2eee2); } });
      const n2 = passes(t * 0.12, r2, pt.count('seam') * 1.8, 5);
      const tie = () => { if (moved) return; moved = true; st.scene.remove(thr); hint.forEach((g) => st.scene.remove(g)); W.forEach((w) => { if (w.m) { pt.G.attach(w.m); pt.sewn.push(w.m); } }); dots.forEach((d) => { pt.G.attach(d); pt.sewn.push(d); }); };
      let crumb = 0, turn = 0, from = null, go = false, area = -1; const pose = () => { pt.G.rotation.z = Math.PI * (1 - turn); pt.G.position.y = 1.1 + 8.2 * Math.sin(Math.PI * turn); };
      const mark = () => { const a = pt.area.glued; for (let k = 0; k < a.length; k++) a[k] = pt.area.wide[k] && pt.grid.glue[k] > 0.35 ? 1 : 0; }, sewn = () => W.every((k) => k.ok), glued = () => pt.progress('glue', 'seam') >= 0.97, flat = () => { if (area < 0) return 0; return pt.progress('iron', 'glued'); };
      return seq(t, [{
        props: ['trash', 'spool', 'glue'], zone: zn, y: () => y, next: () => !sewn() ? 'tweezers' : !glued() ? 'fine' : chips.length && flat() >= 0.96 ? 'hake' : U.uDry.value > 0.7 || !G.tool ? 'scraper' : null, end: fade, tell: (c) => [!c ? 'picktweezers' : c === 'hake' && chips.length ? 'brushoff' : !sewn() ? c === 'tweezers' ? 'stitch' : 'taketweezers' : !glued() ? c === 'fine' ? 'glue' : 'takefine' : U.uDry.value < 0.7 ? 'dry' : flat() < 0.96 ? c === 'scraper' ? 'unglue' : 'takescraper' : c === 'hake' ? 'brushoff' : chips.length ? 'takebrush' : 'unglue'],
        tools: {
          tweezers: { scale: 0.9, foot: 0.22, note: 'stitch', sup: tp,
            magnet(x, z) { const p = cur ? (side > 0 ? cur.b : cur.a) : null; if (p) { const d = Math.hypot(p[0] - x, p[1] - z), k = 0.75 * (1 - ss(0.5, 1.4, d)); return [mix(x, p[0], k), mix(z, p[1], k)]; } const [w, sd, d] = pick(x, z); if (!w) return [x, z]; const q = sd > 0 ? w.a : w.b, k = 0.75 * (1 - ss(0.6, 1.4, d)); return [mix(x, q[0], k), mix(z, q[1], k)]; },
            press() { if (!tp.ok()) return; const [w, sd, d] = pick(I.want.x, I.want.z); if (w && d < 1.1) { cur = w; side = sd; S.tick(3000, 0.02, 0.2); } }, release() { if (cur && !cur.ok) { const w = cur; if (w.m) { st.scene.remove(w.m); w.m = null; } cur = null; } },
            frame() { if (!cur || !I.down) return; const p = side > 0 ? cur.a : cur.b, q = side > 0 ? cur.b : cur.a, d = Math.hypot(I.tip.x - q[0], I.tip.z - q[1]); line(cur, p, [I.tip.x, I.tip.z], 0.25); if (d < 0.38) { const w = cur; w.ok = true; G.did = true; cur = null; line(w, w.a, w.b, 0); tp.use(1); S.crack(0.16); S.note(2 + W.filter((k) => k.ok).length % 8, 0.07); vib(10); for (let i = 0; i < 32; i++) { const e = Math.abs(i / 31 - w.s); want[i] = Math.min(want[i], 0.42 + 0.58 * ss(0.4 / n, 1.5 / n, e)); } if (sewn()) want.fill(0.36); } },
            bot() { if (cur) { const q = side > 0 ? cur.b : cur.a; return { x: q[0], z: q[1], down: true }; } const w = W.find((k) => !k.ok); return w ? { x: w.a[0], z: w.a[1], down: false, snap: true } : null; } },
          fine: coat({ scale: 0.9, mx: -1, ch: 'glue', rem: 9, r: r2, on: 'seam', note: 'glue', guide: 'glue', sup: gl, magnet: (x, z) => [x, z], work(a, b, d) { const g = pt.stroke('glue', 'add', rate(n2, r2, d) * 1.4, -a.x, a.z, -b.x, b.z, r2, { hard: 0.8, rough: 0.2, on: 'seam' }); if (pt.value('iron', -b.x, b.z) > 0.05) pt.stroke('iron', 'sub', 0.5, -a.x, a.z, -b.x, b.z, r2, { hard: 0.6 }); gl.use(g); area = 1; mark(); U.uDry.value = Math.max(0, U.uDry.value - d * 0.6); if (g > 0.001) S.rub(640, 1.2, clamp(I.v / 60, 0.01, 0.12), 240, 0.05); } }),
          scraper: coat({ mx: -1, ch: 'iron', guide: 'iron', rem: 10, blade: half, on: 'glued', note: 'unglue', slow: 9, size() { X.scraper.scale.set(half, 0.85, 0.85); X.scraper.children[2].scale.x = 0.85 / half; sc.goo.visible = false; }, work(a, b, d) { if (area < 0) return; const wet = U.uDry.value < 0.5, m = Math.max(1, Math.ceil(d / 0.18)); let g = 0; for (let i = 1; i <= m; i++) g += pt.blade('iron', 'add', wet ? 0.12 : 0.4, -mix(a.x, b.x, i / m), mix(a.z, b.z, i / m), half, 0.24, -I.yaw, 'glued'); crumb += g; if (crumb > 0.2) { crumb = 0; const c = shaving(dryM); strew(c, b.x, y + 0.4, b.z, 0.8, 0.05); S.tick(2200 + Math.random() * 1200, 0.03, 0.1, 2); } if (g > 0) S.rub(wet ? 700 : 1900, 1.1, clamp(I.v / 60, 0.01, 0.16)); } }),
          hake: broom()
        },
        enter() { tp.empty(); gl.empty(); U.uDry.value = 0; }, frame(dt) { stock(); gap(dt); if (area > 0 && !(I.on && G.tool === 'fine')) U.uDry.value = Math.min(1, U.uDry.value + dt / 3.4); },
        prog: () => (W.filter((k) => k.ok).length / n + pt.progress('glue', 'seam') + flat()) / 3, done: () => sewn() && glued() && flat() >= 0.96 && !chips.length
      },
      { free: true, props: [], goal: 'flip', note: 'flip', auto: () => turn >= 1, cursor: () => I.down ? 'grabbing' : 'grab', y: () => 3, planeY: () => 2, enter: tie, press() { if (!go) { from = { x: I.raw.x, k: turn }; S.tick(700, 0.1, 0.16, 0.6); } }, release() { from = null; if (!go && turn > 0.45) go = true; }, frame(dt) { if (from) turn += (clamp(from.k + Math.abs(I.raw.x - from.x) / 11, 0, 0.96) - turn) * damp(12, dt); else if (go) turn = Math.min(1, turn + dt * 1.5); else turn = Math.max(0, turn - dt * 1.2); pose(); if (turn >= 1 && go && !this.hit) { this.hit = true; S.thump(95, 0.2, 0.5); vib(14); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28; st.puff(Math.cos(a) * 9, 0.6, Math.sin(a) * 11, { k: 'dust', n: 1, color: 0xb8ad9c, v: 2, size: 1.3, a: 0.4, dx: Math.cos(a) * 9, dz: Math.sin(a) * 9 }); } } }, prog: () => turn, done: () => turn >= 1, bot: () => from ? { x: from.x + 11 * 0.6, z: 0, down: turn < 0.5, slow: 9 } : go ? null : { x: -4, z: 0, snap: true } }
      ], () => { tie(); turn = 1; pose(); for (let i = 0; i < 32; i++) { const e = i / 31, q = pt.tearAt(e), a = W.every((w) => w.ok || Math.abs(w.s - e) > 0.6 / n), b = pt.value('glue', q[0], q[1]) > 0.5; pt.gap[i] = a && b ? 0 : a ? 0.36 : 1; } pt.syncGap(); U.uIron.value = sewn() ? 0 : 0.6; U.uFG.value = 1; U.uDry.value = 1; pt.glueTop.visible = false; });
    },

    fill(t) {
      const a = pt.count('loss'), r = 0.55, half = 0.72, n1 = passes(t * 0.36, r, a, 6) * 0.42, n2 = passes(t * 0.36, half, a, 6) * 0.42, ud = X.knife.userData, sc = X.scraper.userData, on = 'loss', F = () => pt.progress('fill', on), V1 = () => pt.progress('level', on); let acc = 0;
      const sp = supply({ at: 'putty', cap: a / Math.max(3, Math.round(t / 9)), need: 'putpot', time: 0.9, path: (q) => [0, q < 0.4 ? 4 - 5 * q : 2 + 4 * ss(0.6, 1, q), 0.6 * Math.sin(q * 6)], on: () => { S.tick(700, 0.12, 0.2, 0.8); }, show: (l) => { ud.putty.visible = l > 0.02; ud.putty.scale.set(0.4 + 0.7 * l, 0.25 + 0.45 * l, 0.3 + 0.3 * l); } });
      const work = {
        props: ['trash', 'putty'], big: true, next: (c) => c === 'scraper' && V1() < F() - 0.04 ? c : F() < 0.98 ? 'knife' : V1() >= 0.98 && chips.length ? 'hake' : 'scraper', end: fade, tell: (c) => [!c ? 'pickknife' : c === 'scraper' && V1() < F() - 0.04 ? 'level' : c === 'hake' && chips.length ? 'brushoff' : F() < 0.98 ? c === 'knife' ? 'putty' : 'takeknife' : V1() < 0.98 ? c === 'scraper' ? 'level' : 'takescraper' : c === 'hake' ? 'brushoff' : chips.length ? 'takebrush' : 'level'],
        tools: {
          knife: coat({ scale: 0.85, ch: 'fill', rem: 5, r, on, note: 'putty', pull: 2, sup: sp, slow: 11, work(p, q, d) { const g = pt.stroke('fill', 'add', rate(n1, r, d), p.x, p.z, q.x, q.z, r, { hard: 0.5, rough: 0.35, on }); if (pt.value('level', q.x, q.z) > 0.2) pt.stroke('level', 'sub', 0.5, p.x, p.z, q.x, q.z, r * 0.8, { hard: 0.5, on }); sp.use(Math.max(g, d * 0.004)); if (g > 0.001) S.rub(1050, 0.6, clamp(I.v / 80, 0.01, 0.11)); } }),
          scraper: coat({ ch: 'level', rem: 6, blade: half, on, note: 'level', pull: 2, slow: 11, size() { X.scraper.scale.set(half, 0.85, 0.85); X.scraper.children[2].scale.x = 0.85 / half; sc.goo.visible = false; }, work(p, q, d) { const m = Math.max(1, Math.ceil(d / 0.16)); let g = 0; if (F() > 0.03) for (let i = 1; i <= m; i++) { const x = mix(p.x, q.x, i / m), z = mix(p.z, q.z, i / m); let f = 0; for (const o of [-1, -0.5, 0, 0.5, 1]) f = Math.max(f, pt.value('fill', x + Math.cos(I.yaw) * o * half, z + Math.sin(I.yaw) * o * half)); if (f > 0.4) g += pt.blade('level', 'add', 0.2 / (n2 * 0.5), x, z, half, 0.2, I.yaw, on); } acc += g; if (acc > 0.22) { acc = 0; strew(shaving(), q.x, TOPY + 0.3, q.z, 0.85, 0.05); st.puff(q.x, TOPY + 0.2, q.z, { k: 'dust', n: 1, color: 0xf0ebdf, size: 0.5, grain: 3 }); } if (g > 0) S.rub(3000, 0.5, clamp(I.v / 90, 0.01, 0.1)); } }),
          hake: broom()
        },
        enter() { sp.empty(); }, prog: () => (F() + V1()) / 2, done: () => F() >= 0.98 && V1() >= 0.98 && !chips.length
      };
      return seq(t, [work], () => { sp.empty(); });
    },

    tone(t) {
      const r = 0.4, ud = P.palette.userData, dab = X.fine.userData.dab, pig = PIG.map((c) => new T.Color(c)), tot = pt.count('l0') + pt.count('l1') + pt.count('l2'), n = passes(t * 0.42, r, tot, 6) * 0.34, bc = new T.Color(), tc = new T.Color(); let ids = [0, 1, 2, 3, 4];
      const target = (k) => { const o = pt.lossCol[k], l = o.r * 0.3 + o.g * 0.5 + o.b * 0.2; return ['r', 'g', 'b'].map((q) => mix(o[q], l, 0.2) * 0.8 + 0.021); }, arr = (o) => [o.r, o.g, o.b], back = (tt, p, g) => tt.map((v, i) => (v - g * p[i]) / (1 - g)), dist = (a, b) => Math.hypot(...a.map((v, i) => Math.cbrt(Math.max(0, v)) - Math.cbrt(Math.max(0, b[i])))), used = [];
      const base = (k) => { const tt = target(k); let best = null, bs = -9; pig.forEach((p, j) => [0.35, 0.45, 0.55].forEach((g) => { const c = back(tt, arr(p), g), s = Math.min(0.42, dist(c, tt)) - c.reduce((q, v) => q + Math.max(0, 0.004 - v) * 54 + Math.max(0, v - 0.8) * 18, 0) - (used.includes(j) ? 0.12 : 0); if (s > bs) { bs = s; best = { c, j }; } })); used.push(best.j); return best.c.map((v) => clamp(v, 0.004, 0.9)); };
      const goal = [0, 1, 2].map(target), mixed = [0, 1, 2].map(base).map((c) => new T.Color(...c)); goal.forEach((q, k) => U.uTgt.value[k].set(...q));
      const pal = (x, z) => [(x - P.palette.position.x) / P.palette.scale.x, (z - P.palette.position.z) / P.palette.scale.x], wp = (px, pz) => [P.palette.position.x + px * P.palette.scale.x, P.palette.position.z + pz * P.palette.scale.x], Y = () => 0.62 * P.palette.scale.x, kit = (k) => { const j = used[k], q = pig.map((p, i) => [i, i === j ? 9 : Math.min(...[0.12, 0.25, 0.4].map((g) => dist(arr(tc.copy(mixed[k]).lerp(p, g)), goal[k])))]).sort((a, b) => a[1] - b[1])[0][0]; return [j, q].sort((a, b) => a - b); }, dp = (i) => { const q = ids.indexOf(i); return q < 0 ? [99, 99] : [(q - (ids.length - 1) / 2) * 1.5, -1.65]; }, onP = (x, z) => { const [a, b] = pal(x, z); return Math.hypot(a / 4.4, b / 3.4) < 1; }, pud = (a, b) => Math.hypot(a / 3.1, (b - 0.45) / 1.45) < 1, cx = (a) => (a + 3) / 6 * 512, cy = (b) => (b + 1.3) / 3 * 256;
      const puddle = (c, a) => { const x = ud.x; x.save(); x.globalAlpha = a; x.fillStyle = c.getStyle(); x.beginPath(); for (let i = 0; i <= 40; i++) { const w = i / 40 * 6.283, q = 1 + 0.05 * Math.sin(w * 3 + 1) + 0.04 * Math.sin(w * 5), X1 = 256 + Math.cos(w) * 214 * q, Y1 = 146 + Math.sin(w) * 92 * q; i ? x.lineTo(X1, Y1) : x.moveTo(X1, Y1); } x.closePath(); x.fill(); x.restore(); ud.tx.needsUpdate = true; };
      const sp = { load: 0, cap: tot / 3 * 1.7 };
      const T1 = new T.Color(), seen = [false, false, false], left = (q) => pt.progress('ret', 'l' + q) < 0.975, spotAt = (x, z) => { const [q, td] = pt.near(x, z), [a, b, m] = lossC(q); return td < 0.9 || Math.hypot(x - a, z - b) < m ? q : -1; }, all = () => (pt.progress('ret', 'l0') + pt.progress('ret', 'l1') + pt.progress('ret', 'l2')) / 3;
      let k = 0, on = 'l0', c = mixed[0], tt = goal[0], pl = 0, pi = 0, last = null, hit = false, tone = 0, idle = 0; const ok = () => dist(arr(c), tt) < 0.035;
      const want = () => { let b = 0, bs = 9; pig.forEach((p, i) => { if (ids.includes(i)) for (const g of [0.12, 0.25, 0.4]) { const d = dist(arr(tc.copy(c).lerp(p, g)), tt); if (d < bs) { bs = d; b = i; } } }); return b; };
      const pickSpot = (q) => { U.uPrevK.value[k] = 0; marks[k].material.opacity = 0; k = q; on = 'l' + q; c = mixed[q]; tt = goal[q]; T1.setRGB(...tt); pl = tone = idle = 0; last = null; hit = false; sp.load = 0; bc.setRGB(0.6, 0.5, 0.4); pt.clip(...lossZone(q).clip); ids = kit(q); ud.dabs.forEach((m, i) => { const o = dp(i); m.visible = ids.includes(i); if (m.visible) { m.position.x = o[0]; m.position.z = o[1]; } }); ud.x.clearRect(0, 0, 512, 256); puddle(c, 1); };
      const swap = (q) => { pickSpot(q); wob('palette'); S.tick(1500, 0.06, 0.2, 0.8); S.tone(330, 0.07, 0.2, 'sine', 0, 440); vib(8); };
      const work = coat({
          tool: 'fine', scale: 1, props: ['palette'], big: true, ch: 'ret', rem: 7, r, on: 'l0', at: (x, z) => onP(x, z), tapY: Y, y: () => I.raw && onP(I.raw.x, I.raw.z) ? Y() : TOPY, planeY: () => TOPY,
          enter() { ud.A.visible = ud.B.visible = false; pickSpot(0); }, tell: () => sp.load > 0 && ok() ? ['paint'] : pl > 0.12 ? ['mix'] : sp.load > 0 ? ['tryout'] : ok() && seen[k] ? ['paintpot'] : ['pick'],
          magnet(x, z) { const [a, b] = pal(x, z); if (I.down) return [x, z]; for (let i = 0; i < 5; i++) { const q = dp(i), d = Math.hypot(a - q[0], b - q[1]); if (d < 0.6) return wp(mix(a, q[0], 0.5), mix(b, q[1], 0.5)); } return [x, z]; },
          press() { last = null; if (!onP(I.want.x, I.want.z)) { const q = spotAt(I.want.x, I.want.z); if (q >= 0 && q !== k && left(q)) { swap(q); return; } } const [a, b] = pal(I.want.x, I.want.z); let j = -1, bd = 0.62; for (let i = 0; i < 5; i++) { const q = dp(i), d = Math.hypot(a - q[0], b - q[1]); if (d < bd) { bd = d; j = i; } } if (j >= 0) { pi = j; pl = 1; sp.load = 0; bc.copy(pig[j]); hit = false; S.tone(500 + j * 40, 0.1, 0.12, 'sine', 0, 260); S.tick(900, 0.05, 0.14); vib(8); G.did = true; } else if (pud(a, b)) { if (pl < 0.12) { sp.load = 1; bc.copy(c); S.rub(620, 1.2, 0.08); } } else if (sp.load <= 0 && !onP(I.want.x, I.want.z)) { S.tick(420, 0.07, 0.14, 0.8); wob('palette'); } },
          work(p, q, d) {
            if (onP(q.x, q.z)) {
              const [a, b] = pal(q.x, q.z); if (!pud(a, b)) { last = null; return; } const e = d / P.palette.scale.x, near = dist(arr(c), tt), hold2 = near < 0.03 ? 0.12 : 1, x = ud.x;
              c.lerp(pig[pi], 1 - Math.exp(-e * 0.1 * pl * hold2)); c.lerp(T1, 1 - Math.exp(-e * (near < 0.11 ? 0.3 : 0.07))); if (ok() && !hit) { hit = true; S.note(6, 0.09); vib(12); } else if (!ok()) hit = false; pl *= Math.exp(-e * 0.22); if (pl < 0.05) pl = 0; bc.lerp(c, 1 - Math.exp(-e * 0.7)); sp.load = 1; seen[k] = true; puddle(c, clamp(e * 0.2, 0.03, 0.5));
              const X1 = cx(a), Y1 = cy(b); if (last) { x.lineCap = 'round'; for (let i = -9; i <= 9; i++) { const h = Math.sin(i * 12.9) * 43.7, w = h - Math.floor(h), o = (w - 0.5) * 26; x.strokeStyle = (w < pl * 0.75 ? bc : c).getStyle(); x.globalAlpha = 0.25 + 0.7 * w * (1 - Math.abs(i) / 14); x.lineWidth = 2.4 + 2.6 * w; x.beginPath(); x.moveTo(last[0] + o, last[1] + i * 2.7); x.lineTo(X1 + o, Y1 + i * 2.7); x.stroke(); } x.globalAlpha = 1; ud.tx.needsUpdate = true; } last = [X1, Y1]; S.rub(620, 1.2, clamp(I.v / 60, 0.01, 0.1), 240, 0.04); return;
            }
            last = null; if (sp.load <= 0) return; const g = pt.stroke('ret', 'add', rate(n, r, d), p.x, p.z, q.x, q.z, r, { hard: 0.4, rough: 0.3, on }); if (pt.inArea(on, q.x, q.z)) { pt.tint(near1.copy(bc).lerp(T1, dist(arr(bc), tt) < 0.05 ? 0.85 : 0), clamp(d * 1.8, 0.12, 1), p, q, r * 1.15); sp.load = Math.max(0, sp.load - (g + d * 0.02) / sp.cap); if (sp.load < 0.02) sp.load = 0; } if (g > 0.0005) S.rub(1500, 0.8, clamp(I.v / 70, 0.01, 0.12));
          },
          frame(dt) { const o = !!(I.raw && onP(I.raw.x, I.raw.z)); if (seen[k]) tone += ((o ? 1 : 0) - tone) * damp(o ? 9 : 3, dt); U.uPrev.value[k].set(c.r, c.g, c.b); U.uPrevK.value[k] = tone; const h = I.raw && !o ? spotAt(I.raw.x, I.raw.z) : -1; marks.forEach((m, q) => { const [x, z, w] = lossC(q), f = (1 + 0.04 * Math.sin(st.time * 4)) * w, to = I.down || !left(q) ? 0 : q === k ? 0.75 : q === h ? 0.5 : 0; m.position.set(x, TOPY + 0.1, z); m.scale.set(f, 1, f); m.material.opacity += (to - m.material.opacity) * damp(10, dt); }); idle = !left(k) && !I.down ? idle + dt : 0; if (idle > 0.5) { const [x, z] = lossC(k), q = [0, 1, 2].filter(left).sort((a, b) => Math.hypot(lossC(a)[0] - x, lossC(a)[1] - z) - Math.hypot(lossC(b)[0] - x, lossC(b)[1] - z))[0]; if (q != null) { swap(q); return; } } dab.visible = sp.load > 0.03 || pl > 0; dab.material.color.copy(bc); if (G.tip > 0) { if (sp.load > 0 && ok()) return; if (pl > 0.12 || sp.load <= 0 && ok()) { const w = wp(0, 0.45); ring(w[0], w[1], 2 * P.palette.scale.x, 1.1, 0.95); } else if (!ok()) { const w = wp(...dp(want())); ring(w[0], w[1], 0.62 * P.palette.scale.x, 1.2, 0.95); } } },
          end() { U.uPrevK.value[k] = 0; marks.forEach((m) => { m.material.opacity = 0; }); }, prog: all, done: () => ![0, 1, 2].some(left),
          bot() { if (!ok()) { if (pl < 0.12) { const w = wp(...dp(want())); return { x: w[0], z: w[1], snap: true, keep: true }; } const w = wp(Math.sin(st.time * 3) * 2, 0.45 + Math.cos(st.time * 4) * 0.7); if (I.down && !seen[k] && !onP(I.tip.x, I.tip.z)) return { x: w[0], z: w[1], down: false }; return { x: w[0], z: w[1], down: true, slow: 9, keep: true }; } if (sp.load <= 0 || pl > 0) { pl = 0; const w = wp(0.3, 0.5); return { x: w[0], z: w[1], snap: true, keep: true }; } if (I.raw && onP(I.raw.x, I.raw.z) && I.down) return { x: I.raw.x, z: I.raw.z, down: false }; const q = pt.nearest('ret', on, I.tip.x, I.tip.z, 40, false, 0.9); return q ? { x: q[0] + Math.sin(st.time * 9) * 0.3, z: q[1] + Math.cos(st.time * 11) * 0.3, down: !onP(I.raw.x, I.raw.z) } : null; }
      }); Object.defineProperty(work, 'foot', { get: () => I.raw && onP(I.raw.x, I.raw.z) ? 0.25 : r });
      return seq(t, [work], () => { P.ring.material.opacity = 0; ud.dabs.forEach((m, i) => { m.visible = true; m.position.x = -2 + i; m.position.z = -1.75 + Math.abs(i - 2) * 0.22; }); ud.A.visible = ud.B.visible = true; dab.visible = false; U.uPrevK.value = [0, 0, 0]; });
    },

    lacquer(t) {
      const r = 2, n = passes(t * 0.62, r, A0), amber = new T.Color(0xc99a52), bare = new T.Color(0xffffff), sp = supply({ at: 'lacq', cap: A0 / Math.max(2, Math.round(t / 8)), need: 'lacpot', time: 1.0, path: (q) => [0, q < 0.4 ? 5.5 - 7 * q : 2.7 + 5 * ss(0.6, 1, q), 0], on: () => S.tone(260, 0.12, 0.2, 'sine', 0, 140), show: (l) => X.varnish.userData.mat.color.copy(bare).lerp(amber, clamp(l * 1.3)) });
      return seq(t, [coat({ tool: 'varnish', props: ['lacq'], big: true, ch: 'fin', rem: 8, r, on: 'all', note: 'lac', sup: sp, enter() { sp.empty(); }, work(a, b, d) { const g = pt.stroke('fin', 'add', rate(n, r, d), a.x, a.z, b.x, b.z, r, { hard: 0.6, rough: 0.2 }); sp.use(g); pt.stroke('wet', 'max', 0.6, a.x, a.z, b.x, b.z, r, { hard: 0.6 }); if (g > 0.002) S.rub(840, 0.8, clamp(I.v / 80, 0.02, 0.17), 300, clamp(I.v / 400, 0, 0.04)); } })], flash);
    },

    frame(t) {
      let sub = 0, from = null, k = 0, acc = 0, lx = null, sp = -0.05; hold(null); place([], null); view = 'back'; noteSide = 'l'; const need = 40 * t / 15; pt.frame.visible = true; pt.frame.rotation.z = 0; tween(0.9, (e) => { if (!sub) pt.frame.position.set(0, mix(34, 8, out(e)), mix(-14, 0, out(e))); if (e === 1) down = true; }); let down = false; st.shot('back', 1.6); I.planeY = 3;
      const bar = new T.Mesh(new T.BoxGeometry(0.07, 0.1, PH - 0.9), new T.MeshBasicMaterial({ color: 0xffe2ae, toneMapped: false })), kn = mesh(new T.SphereGeometry(0.5, 24, 16), st.M.brass); bar.add(kn); bar.visible = false; st.scene.add(bar);
      const land = () => { sub = 1; S.thump(80, 0.28, 0.7); S.tick(700, 0.08, 0.3); vib(24); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.28; st.puff(Math.cos(a) * 11.5, 0.5, Math.sin(a) * 13.5, { k: 'dust', n: 1, color: 0xc8b496, size: 1.2, a: 0.4, dx: Math.cos(a) * 7, dz: Math.sin(a) * 7 }); } tween(0.9, (e) => { sp = mix(-0.05, 0.5, ease(e)); bar.visible = true; }, () => { sub = 2; G.idle = 9; G.touched = false; }, 0.5); };
      return {
        shot: 'back', goal: () => sub < 2 ? null : 'split', btn: () => 'hang', canEnd: () => sub === 2 && acc > 0, accept() { if (sub === 2 && acc > 0) { S.note(6, 0.08); from = null; go(); } }, full: () => acc > need, cursor: () => sub === 1 || sub > 2 ? 'default' : I.down ? 'grabbing' : 'grab', locked: () => !down, y: () => 3, planeY: () => 3, note: () => sub < 2 ? ['frame'] : sub === 2 ? ['split'] : null, magnet: (x, z) => [x, z], press() { from = { x: I.raw.x, z: I.raw.z }; lx = null; }, release() { from = null; lx = null; },
        frame(dt) {
          if (sub === 0) { if (from) k = Math.max(k, clamp((I.raw.z - from.z) / 5, k, 1)); else if (k > 0.5) k = Math.min(1, k + dt * 3); const y = 8 - 6.9 * k * k; if (k > 0) pt.frame.position.y += (y - pt.frame.position.y) * damp(14, dt); if (k >= 0.97) { pt.frame.position.set(0, 1.1, 0); land(); } }
          if (sub === 2 && I.down) { if (lx != null) { const d = Math.abs(I.raw.x - lx); acc += d; if (d > 0.02) S.rub(1300, 1.4, clamp(d * 0.12, 0.01, 0.09)); } lx = I.raw.x; sp += (clamp((I.raw.x + 8) / 16, -0.02, 1.02) - sp) * damp(16, dt); }
          U.uSplit.value = sub ? sp : -0.05; bar.position.set(sp * 16 - 8, 2.02, 0); bar.visible = sub > 0 && sub < 3 && sp > 0.02 && sp < 0.98; kn.position.z = 9.2;
        },
        bot() { if (sub === 0) return from ? { x: 0, z: 8, down: true } : { x: 0, z: -2, down: false, snap: true }; if (sub === 2) return acc > need ? { x: Math.sin(st.time * 2.2) * 7.5, z: 3, down: false } : { x: Math.sin(st.time * 2.2) * 7.5, z: 3, down: true }; return { x: 0, z: 3, down: false }; },
        prog: () => sub < 1 ? 0.3 * k : 0.3 + 0.7 * clamp(acc / need), end() { st.scene.remove(bar); }
      };
      function go() { sub = 3; const a = sp; tween(0.6, (e) => { sp = mix(a, -0.05, ease(e)); }, () => { flash(); hang(); }); }
    }
  };

  X.knife.userData.putty.visible = X.fine.userData.dab.visible = false;
  const kits = {}; ART.forEach((A) => { if (A.extra) kits[A.extra] = null; });
  const flatQ = new T.Quaternion(); st.gallery();
  const racks = st.stands ? st.stands.racks : createRacks(st); if (!st.stands) racks.children.forEach((g, k) => { pt.stands[k].rack = g; });
  const done1 = new Set(), stands = pt.stands; let hover = -1, fly = -1;
  function showroom() { const rm = st.C.b === 'room', wl = st.C.b === 'wall'; racks.visible = rm; for (const o of stands) o.g.visible = o.k === fly || (rm ? true : wl && done1.has(o.k) && o.k !== G.art); pt.root.visible = !home; pad.visible = !home || rm; }
  const ray = new T.Raycaster(), nd = new T.Vector2();
  function pickArt(x, y) { if (!home || fly >= 0) return -1; const b = st.cv.getBoundingClientRect(); nd.set((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2); ray.setFromCamera(nd, st.cam); const h = ray.intersectObjects(stands.map((o) => o.hit), false)[0]; return h ? h.object.userData.k : -1; }
  function setArt(k) { G.art = k; plan(k); pt.load(k); G.times = STEPS.map((q) => ev.plan(q)); for (const n in kits) if (kits[n]) kits[n].hide(); if (ev.art) ev.art(k); }
  const kit0 = () => { const n = ART[G.art].extra; return n ? kits[n] : null; }, idx = (id) => STEPS.findIndex((q) => q.id === id);
  function carry(k) { if (!home || fly >= 0) return false; fly = k; hover = -1; const o = stands[k], p0 = o.g.position.clone(), q0 = o.g.quaternion.clone(), s0 = o.g.scale.x, p1 = V(0, 1.1, 0), w = done1.has(k); S.tick(900, 0.1, 0.2, 0.6); S.rub(420, 0.6, 0.12); tween(1.25, (e) => { const a = ease(e); if (w && e > 0.45) o.clean(false); o.g.position.lerpVectors(p0, p1, a); o.g.position.y += Math.sin(a * Math.PI) * (p0.y < 0 ? 24 : 12); o.g.position.z += Math.sin(a * Math.PI) * (p0.z > 20 ? 14 : 0); o.g.quaternion.slerpQuaternions(q0, flatQ, ss(0.1, 0.95, e)); o.g.scale.setScalar(mix(s0, 1, a)); }, () => { S.thump(90, 0.22, 0.5); vib(16); for (let i = 0; i < 22; i++) { const a = i / 22 * 6.28; st.puff(Math.cos(a) * 11, 0.5, Math.sin(a) * 13, { k: 'dust', n: 1, color: 0xc4b8a4, size: 1.2, a: 0.4, dx: Math.cos(a) * 7, dz: Math.sin(a) * 7 }); } start(k); }); return true; }

  function hang() {
    ev.time(); G.finale = true; const R = pt.root, q0 = R.quaternion.clone(), q1 = new T.Quaternion().setFromEuler(new T.Euler(Math.PI / 2, 0, 0)), p1 = wall(G.art), m = V(-6, 34, -20), p = V(); pad.visible = false; st.hangAt(p1.x, p1.y); st.shot('wall', 2.8); G.step.end(); G.step = null; hold(null);
    st.pic.position.set(p1.x - 10, p1.y + 30, -56); st.pic.target.position.copy(p1);
    tween(2.6, (e) => { e = ease(e); p.set(0, 0, 0).multiplyScalar((1 - e) * (1 - e)).addScaledVector(m, 2 * e * (1 - e)).addScaledVector(p1, e * e); R.position.copy(p); R.quaternion.slerpQuaternions(q0, q1, ss(0.1, 0.9, e)); R.scale.setScalar(mix(1, WS, e)); }, () => { S.thump(150, 0.12, 0.4); S.finale(); vib([20, 40, 30]); tween(1.4, (e) => { st.pic.intensity = 620 * ease(e); }); flash(); for (let i = 0; i < 36; i++) { const a = i / 36 * 6.28; st.puff(p1.x + Math.cos(a) * 9, p1.y + Math.sin(a) * 11, -80, { k: 'spark', n: 0.4, size: 0.8, up: 0.8, life: 1.8, wait: 0.9 }); } tween(1.6, () => {}, () => ev.finale()); }, 0.35);
  }

  function shaving(mt = st.M.white) { const g = tube(Array.from({ length: 9 }, (_, i) => { const a = i * 0.75, r = 0.16 + i * 0.022; return [Math.cos(a) * r, Math.sin(a) * r, i * 0.05]; }), 0.05, 22, 5); return mesh(g, mt); }

  function done(wait = 0.4) { if (G.closing) return; G.closing = 0.001; G.wait = wait; ev.time(); S.done(G.i); vib([22, 45, 30]); P.ring.material.opacity = 0; }
  function skipTo(i) {
    I.down = I.on = false; pt.clear(); clearChips(); nailG.clear(); tw.length = 0; pt.root.position.set(0, 0, 0); pt.root.rotation.set(0, 0, 0); pt.root.scale.setScalar(1); pt.G.rotation.set(0, 0, 0); pt.frame.rotation.set(0, 0, 0); pt.frame.position.set(0, 0, 0); pt.G.position.set(0, 1.1, 0); pt.frame.visible = i <= 0; pad.visible = true; st.pic.intensity = 0; G.finale = false; I.over = null;
    if (G.step && G.step.end) G.step.end(); G.step = null; tw.length = 0; pt.clear(); clearChips(); X.cloth.scale.setScalar(0.62); X.iron.scale.setScalar(0.85); if (G.tool) { X[G.tool].visible = false; G.tool = null; } for (const k in X) X[k].visible = false; for (const k of PROPS) P[k].visible = false; spot.now = []; view = null; P.slip.visible = false; pt.glueTop.visible = false; P.foot.visible = P.guide.visible = false; X.swab.userData.cot.visible = true; X.swab.userData.cot.scale.setScalar(1); P.ring.material.opacity = 0;
    for (const k in X) X[k].userData.lay = false; X.swab.scale.setScalar(1); X.gel.scale.setScalar(1); const E = kit0(), past = (id) => i > idx(id); if (E) E.reset(i <= idx(E.kind)); if (past('tear')) { U.uIron.value = 0; U.uFG.value = 0; U.uDry.value = 1; pt.gap.fill(0.36); pt.syncGap(); pt.flood('iron', 'max', 1); pt.flood('glue', 'max', 1); } if (past('dust')) pt.flood('dust', 'max', 1); if (past('dirt')) pt.flood('dirt', 'max', 1); if (past('varn')) pt.flood('varn', 'max', 1); if (past('over')) U.uOverOn.value = 0; if (past('fill')) { pt.flood('fill', 'max', 1); pt.flood('level', 'max', 1); } if (past('tone')) pt.flood('ret', 'max', 1); if (past('lacquer')) pt.flood('fin', 'max', 1);
  }
  const faceDown = (alone) => { pt.G.rotation.z = Math.PI; if (alone) return; pt.frame.rotation.z = Math.PI; pt.G.position.y = pt.frame.position.y = 2.7; };
  function begin(i) { G.i = i; G.closing = 0; G.felt = false; G.touched = false; G.did = false; G.tip = 0; G.idle = 1.2; U.uGlow.value = 0; U.uRem.value = 0; I.over = null; I.fresh = false; layout(); emptyTrash(); P.trash.visible = false; { const E = kit0(), id = STEPS[i].id; G.step = E && E.kind === id ? E.step(G.times[i]) : mk[id](G.times[i]); } if (G.step.start) G.step.start(); else st.shot(G.step.shot, 1.5); if (ev.auto()) st.setDay(DAYS[i]); ev.begin(i); }
  function go(i) { home = false; fly = -1; skipTo(i); if (i === 1) faceDown(true); begin(i); if (G.step.start) st.C.t = 1; else st.shot(G.step.shot, 0); if (ev.auto()) st.setDay(DAYS[i], true); }
  function idle() { skipTo(0); if (kit0()) kit0().hide(); home = true; fly = -1; pt.G.position.y = 1.1; pt.frame.position.y = 1.1; G.i = -1; layout(); stands.forEach((o) => poseStand(o, done1.has(o.k))); st.shot('room', 0); if (ev.auto()) st.setDay(0, true); }
  function start(k) { S.tone(196, 0.07, 0.6, 'sine', 0, 294); st.shot('back', 2.2); st.cut(() => { setArt(k); skipTo(0); pt.G.position.y = pt.frame.position.y = 1.1; home = false; fly = -1; layout(); tween(1.5, () => {}, () => begin(0)); }); }

  function press() { G.touched = true; G.idle = 0; if (!G.step || G.closing || (G.step.locked && G.step.locked())) return; I.down = true; aim(); if (I.touch && !I.over) { I.tip.x = I.want.x; I.tip.z = I.want.z; } if (G.step.press) G.step.press(); }
  function release() { if (!I.down) return; I.down = false; I.on = false; if (G.step && G.step.release) G.step.release(); }
  function aim() { if (!I.raw || !G.step) return; const [x, z] = G.step.magnet(I.raw.x, I.raw.z); I.want.x = clamp(x, -26, 26); I.want.z = clamp(z, -22, 24); }
  const planeY = () => G.step ? (G.step.planeY ? G.step.planeY() : G.step.plane || TOPY) : 0;

  const e1 = V(), e2 = V(), e3 = V(), mt = new T.Matrix4(), tq = new T.Quaternion(), axw = V();
  function frame(dt) {
    if (st.aspect < 0.9 !== stood) turned();
    for (let i = tw.length - 1; i >= 0; i--) { const t = tw[i]; if (!t) continue; t.t += dt; if (t.t < 0) continue; const k = Math.min(1, t.t / t.d); t.f(k); if (k >= 1) { const j = tw.indexOf(t); if (j >= 0) tw.splice(j, 1); if (t.end) t.end(); } }
    showroom(); st.noteUp = !home && pt.frame.visible ? 5.2 : 0; if (home && fly < 0) for (const o of stands) liftStand(o, done1.has(o.k), hover === o.k, dt);
    chipFrame(dt); const s = G.step; if (s && !G.felt && !G.closing && s.full && s.canEnd && s.canEnd() && s.full()) { G.felt = true; vib(18); } if (s) {
      G.idle = I.down && I.v > 1 ? 0 : G.idle + dt; aim(); const px = I.tip.x, pz = I.tip.z; let tx = I.want.x, tz = I.want.z, k = I.down ? 18 : 22; if (I.over) { tx = I.over.x; tz = I.over.z; k = I.over.k || 20; } else if (!I.raw) { tx = 11; tz = 6; k = 6; }
      const f = damp(k, dt); let dx = (tx - px) * f, dz = (tz - pz) * f, d = Math.hypot(dx, dz); const sl = s.slowOf ? s.slowOf() : 0, vm = sl && I.down && !I.over ? sl * 1.9 * dt : 1e9; if (d > vm) { dx *= vm / d; dz *= vm / d; d = vm; } I.tip.x += dx; I.tip.z += dz; I.v += (d / dt - I.v) * damp(14, dt); if (I.on) S.move(I.v, dx, dz, dt); else S.move(0, 0, 0, dt);
      if (d > 0.004) { const w = 1 - Math.exp(-d * 1.6); I.dir.x += (dx / d - I.dir.x) * w; I.dir.z += (dz / d - I.dir.z) * w; const l = Math.hypot(I.dir.x, I.dir.z) || 1; I.dir.x /= l; I.dir.z /= l; }
      I.lift += ((I.down && !I.over ? 0 : 1) - I.lift) * damp(I.down ? 26 : 12, dt); I.on = I.down && I.lift < 0.45 && !I.over && !G.closing && !(s.locked && s.locked());
      if (I.on && d > 0.002 && s.work) { const m = Math.max(1, Math.ceil(d / 0.7)); for (let i = 0; i < m; i++) s.work({ x: px + dx * i / m, z: pz + dz * i / m }, { x: px + dx * (i + 1) / m, z: pz + dz * (i + 1) / m }, d / m); }
      pt.flood('wet', 'sub', Math.max(1 / 255, dt * 0.4), true); s.frame(dt);
      if (G.closing) { G.closing += dt; if (G.close) G.close(clamp(G.closing / 0.55)); if (G.closing > 0.6 + G.wait) { G.close = null; if (s.end) s.end(); release(); if (G.i < STEPS.length - 1) begin(G.i + 1); } }
      const gl = G.closing ? 0 : G.tip > 0 ? 0.6 + 0.4 * Math.sin(st.time * 5) : 0; G.tip = Math.max(0, G.tip - dt); U.uGlow.value = clamp(U.uGlow.value + (gl - U.uGlow.value) * damp(5, dt));
    }
    footFrame();
    if (G.tool && !X[G.tool].userData.lay) {
      const g = X[G.tool], u = g.userData; g.visible = true; if (u.live) u.live(dt, I); let yaw = 0; if (u.flat) { let a = Math.atan2(I.dir.z, I.dir.x) - Math.PI / 2; while (a > Math.PI / 2) a -= Math.PI; while (a < -Math.PI / 2) a += Math.PI; if (a > 0.6) a -= Math.PI; yaw = clamp(a, -1.2, 0.6); } if (I.down && I.v > 2) I.yaw += (yaw - I.yaw) * damp(9, dt); else if (!u.flat) I.yaw = 0;
      if (u.straight) { axw.set(0, 1, 0); e1.set(1, 0, 0); } else if (u.flat) { e1.set(Math.cos(I.yaw), 0, Math.sin(I.yaw)); const ln = u.lean || 0.55; axw.set(-Math.sin(I.yaw) * ln, 0.85, Math.cos(I.yaw) * ln).normalize(); } else { axw.set(0.55 - I.dir.x * 0.12, 0.72, 0.5 - I.dir.z * 0.12).normalize(); e1.set(1, 0, -0.6).normalize(); }
      I.ax.lerp(axw, damp(12, dt)).normalize(); e2.copy(I.ax); e1.addScaledVector(e2, -e1.dot(e2)).normalize(); e3.crossVectors(e1, e2); mt.makeBasis(e1, e2, e3); tq.setFromRotationMatrix(mt); g.quaternion.copy(tq); if (u.straight) g.rotateZ(Math.sin(st.time * 3) * 0.02 - I.dir.x * 0.06 * Math.min(1, I.v / 20));
      const by = I.over && I.over.y != null ? I.over.y : (s ? s.y() : TOPY) + 0.03 + I.lift * 1.3 + (I.lift > 0.5 ? Math.sin(st.time * 2) * 0.08 : 0); I.y = I.fly ? by + 12 : I.y == null ? by : I.y + (by - I.y) * damp(24, dt); if (I.fly) { I.fly = Math.max(0, I.fly - dt * 2.6); I.y = by + I.fly * I.fly * 9; } g.position.set(I.tip.x + (I.fly || 0) ** 2 * 10, I.y, I.tip.z);
      if (u.bend) { const a = clamp(I.v / 40) * (1 - I.lift), dd = I.dir.x * -Math.sin(I.yaw) + I.dir.z * Math.cos(I.yaw); u.b = (u.b || 0) + (a * dd * 0.7 - (u.b || 0)) * damp(14, dt); u.bend.rotation.x = u.b; }
    }
    S.frame();
  }
  const note = () => { const s = G.step; if (G.i < 0 || !s || G.closing || !s.note) return null; const k = s.note(); return k ? { goal: s.goal && s.goal() || STEPS[G.i].id, need: k[0], tip: G.tip > 0 ? k[0] : null, btn: s.canEnd && s.canEnd() ? s.btn ? s.btn() : 'done' : null } : null; };
  const at = (x, z) => !!(G.step && !G.closing && G.step.at && G.step.at(x, z)), tapY = () => G.step && G.step.tapY ? G.step.tapY() : 1.2;
  for (const n in kits) kits[n] = createExtra(n, { pt, st, I, G, X, P, seq, supply, broom, fade, bin, strew, tween, vib, chips, TOPY }); plan(0); for (const k of ev.done()) done1.add(k); idle();
  const heat = () => [mesh(new T.SphereGeometry(0.4, 12, 8), dryM, 0, 4, 0), mesh(new T.SphereGeometry(0.4, 12, 8), gooM, 2, 4, 0)];
  return { heat, G, I, go, start, idle, choose: carry, setArt, pickArt, hover(k) { if (k !== hover) { hover = k; if (k >= 0) S.tick(1500, 0.05, 0.08, 0.8); } }, mark(k) { done1.add(k); }, get home() { return home; }, press, release, frame, note, at, tapY, tip(t = 6) { G.tip = t; S.tick(1900, 0.05, 0.14, 0.7); }, get full() { return !!(G.step && G.step.full && G.step.full()); }, get side() { return noteSide; }, get noteLow() { return noteSide === 'b' && !P.palette.visible; }, get ready() { return !!(G.step && !G.closing && G.step.canEnd && G.step.canEnd()); }, accept() { G.tip = 0; if (G.step && G.step.accept) G.step.accept(); }, get hint() { return !!(G.step && !G.closing && G.step.hint && G.step.hint()); }, get free() { return !!(G.step && G.step.phase && G.step.phase()); }, cursor: () => !G.step || G.closing ? 'default' : G.step.cursor ? G.step.cursor() : G.tool ? 'none' : 'default', get busy() { return !!(G.step && G.step.locked && G.step.locked()); }, planeY, layout, days: DAYS, get prog() { return G.step ? clamp(G.step.prog()) : 0; }, bot: () => G.step && G.step.bot ? G.step.bot() : null };
}
