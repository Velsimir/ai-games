import { T, V, clamp, mix, ss, std, mesh, cyl, lathe, tube, blob } from '../game/lib.js';

const curve = (p) => {
  const n = p.length, h = [], s = [], m = []; for (let i = 0; i < n - 1; i++) { h[i] = p[i + 1][0] - p[i][0]; s[i] = (p[i + 1][1] - p[i][1]) / h[i]; }
  m[0] = s[0]; m[n - 1] = s[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]);
  return (x) => { if (x <= p[0][0]) return p[0][1]; if (x >= p[n - 1][0]) return p[n - 1][1]; let i = 0; while (x > p[i + 1][0]) i++; const t = (x - p[i][0]) / h[i], a = t * t, b = a * t; return (2 * b - 3 * a + 1) * p[i][1] + (b - 2 * a + t) * h[i] * m[i] + (3 * a - 2 * b) * p[i + 1][1] + (b - a) * h[i] * m[i + 1]; };
};
const RX = curve([[11.2, 2.5], [11.7, 3.0], [12.9, 3.3], [14.3, 2.86], [15.7, 2.34], [17, 2.62], [18.4, 3.06], [19.6, 3.12], [20.5, 3.04], [21.1, 2.78], [21.6, 2.2], [22, 1.56], [22.45, 1.12], [23.1, 1.0], [24, 1.0], [24.6, 0.9], [25.3, 0.3], [25.6, 0]]);
const RZ = curve([[11.2, 1.8], [11.7, 2.25], [12.9, 2.5], [14.3, 2.15], [15.7, 1.8], [17, 2.12], [18.4, 2.44], [19.6, 2.12], [20.5, 1.72], [21.1, 1.46], [21.6, 1.24], [22, 1.1], [22.45, 0.98], [23.1, 0.94], [24, 0.94], [24.6, 0.85], [25.3, 0.3], [25.6, 0]]);
export const WAIST = 15.7;
const ARM = 18.2, HEM = 5.0, GAP = 0.09;
const shoulder = (x) => { let a = 20.6, b = 22.45; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (RX(m) > x) a = m; else b = m; } return (a + b) / 2; };

const LO = 10.9, SK = 64, SKIN = Array.from({ length: 1000 }, (_, i) => {
  const y = LO + i / SK, w = 0.1 * (1 - ss(20.4, 20.8, y)); let a = 0, b = 0; for (const e of [-w, 0, w]) { a = Math.max(a, RX(y + e)); b = Math.max(b, RZ(y + e)); }
  if (y > 23.6 && y < 24.05) { a = Math.max(a, 1.09); b = Math.max(b, 1.04); } return [a + 0.06, b + 0.06];
});

export function createDoll(st, cfg) {
  const { M } = st, man = new T.Group(); st.scene.add(man); man.visible = false;
  const lin = M.linen.clone(); lin.color.set(0xe2cda8);
  { const A = 72, B = 90, g = new T.PlaneGeometry(1, 1, A, B), p = g.attributes.position, u = g.attributes.uv; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const n = j * (A + 1) + i, a = i / A * Math.PI * 2 + Math.PI, y = mix(23.75, 11.2, j / B); p.setXYZ(n, Math.sin(a) * RX(y), y, Math.cos(a) * RZ(y)); u.setXY(n, i / A * 4, j / B * 3.4); } g.computeVertexNormals(); const q = g.attributes.normal; for (let j = 0; j <= B; j++) { const a = j * (A + 1), b = a + A, v = V(q.getX(a) + q.getX(b), q.getY(a) + q.getY(b), q.getZ(a) + q.getZ(b)).normalize(); q.setXYZ(a, v.x, v.y, v.z); q.setXYZ(b, v.x, v.y, v.z); } man.add(mesh(g, lin)); }
  const seamM = std({ color: 0x9c8258, roughness: 0.95 }), line = (a, y0, y1) => man.add(mesh(tube(Array.from({ length: 22 }, (_, i) => { const y = mix(y0, y1, i / 21); return [Math.sin(a) * (RX(y) + 0.005), y, Math.cos(a) * (RZ(y) + 0.005)]; }), 0.028, 60, 5), seamM, 0, 0, 0, false));
  for (const a of [0, 0.75, -0.75, Math.PI / 2, -Math.PI / 2, Math.PI]) line(a, 11.6, 22.9);
  const cap = (y, k) => { const m = mesh(lathe([[0, 0], [1.05, 0], [1.08, 0.12], [0.98, 0.22], [0, 0.24]], 40, 0), M.handle, 0, y, 0); m.scale.set(k, 1, k * 0.94); return m; };
  man.add(cap(23.7, 0.98), mesh(lathe([[0, 0], [0.42, 0], [0.34, 0.3], [0.56, 0.75], [0.44, 1.2], [0, 1.34]], 32, 30), M.handle, 0, 23.9, 0), mesh(lathe([[0, 0], [2.5, 0], [2.5, 0.2], [0, 0.2]], 44, 0), M.handle, 0, 11.05, 0), mesh(cyl(0.34, 0.4, 10.2, 22), M.handle, 0, 6, 0), mesh(lathe([[0.4, 0], [0.62, 0.1], [0.62, 0.5], [0.4, 0.62]], 30, 0), M.brass, 0, 9.9, 0), mesh(lathe([[0, 0], [4.5, 0], [4.6, 0.35], [4.3, 0.6], [1.4, 0.95], [0.7, 1.6], [0.45, 2.3], [0, 2.3]], 56, 0), M.handle), blob(9, 9, 1.4, 0.6));

  const edge = [...cfg.arm, ...cfg.side], hw = (z) => { for (let i = 1; i < edge.length; i++) if (z <= edge[i][1]) { const a = edge[i - 1], b = edge[i]; return mix(a[0], b[0], clamp((z - a[1]) / (b[1] - a[1] || 1))); } return edge[edge.length - 1][0]; };
  const NU = 92, R0 = []; for (let i = 0; i < 20; i++) R0.push(mix(-8.4, -4.9, i / 20)); for (let i = 0; i < 9; i++) R0.push(mix(-4.9, -2.4, i / 9)); for (let i = 0; i <= 36; i++) R0.push(mix(-2.4, 8.8, Math.pow(i / 36, 1.25)));
  const NV = R0.length - 1, N1 = (NU + 1) * (NV + 1), N = N1 * 2, pos = new Float32Array(N * 3), rq = new Float32Array(N * 3), uv = new Float32Array(N * 2), rest = new Float32Array(N * 3), info = new Float32Array(N * 5), idx = [];
  const body = (y, q) => q <= 0 ? [RX(y) + GAP, RZ(y) + GAP] : [mix(RX(WAIST) + GAP, 6.1, Math.pow(q, 0.82)), mix(RZ(WAIST) + GAP, 5.5, Math.pow(q, 0.82))];
  const fold = (a) => { const w = a * 13 + 0.9 * Math.sin(2 * a + 1) + 0.5 * Math.sin(5 * a); return (2 * Math.pow(0.5 + 0.5 * Math.sin(w), 0.72) - 1.15) * (0.78 + 0.22 * Math.sin(3 * a + 2)); };
  const at = (u, z0) => {
    if (z0 < -4.9) { const t = (-4.9 - z0) / 3.5, X = hw(z0) * mix((RX(ARM) + GAP) / hw(-4.9), 1.02, ss(0, 0.5, t)) * mix(Math.sin(u * Math.PI / 2), u, ss(0, 0.45, t)), y = mix(ARM, shoulder(Math.max(1.25, Math.abs(X))) + 0.07, t), a = RX(y) + GAP, b = RZ(y) + GAP; return [X, y, t >= 1 ? 0 : b * Math.sqrt(Math.max(0, 1 - X * X / a / a)), 0, 0]; }
    const y = z0 < -2.4 ? mix(ARM, WAIST, (z0 + 4.9) / 2.5) : mix(WAIST, HEM, (z0 + 2.4) / 11.2), q = clamp((WAIST - y) / (WAIST - HEM)), [a, b] = body(y, q), s = u * Math.PI / 2; return [Math.sin(s) * a, y, Math.cos(s) * b, q, s];
  };
  for (let k = 0; k < 2; k++) for (let j = 0; j <= NV; j++) {
    const z0 = R0[j], dn = ss(-2.4, 8.8, z0), hz = hw(z0 - 0.9 * dn), arc = new Float32Array(NU + 1); let p = null, l = 0; for (let i = 0; i <= NU; i++) { const c = at(i / NU * 2 - 1, z0); if (p) l += Math.hypot(c[0] - p[0], c[2] - p[2]); arc[i] = l; p = c; }
    for (let i = 0; i <= NU; i++) { const n = k * N1 + j * (NU + 1) + i, u = i / NU * 2 - 1, c = at(u, z0), s = k ? -1 : 1, x = u * hz, a = k ? Math.PI - c[4] : c[4]; rest.set([c[0], c[1], c[2] * s], n * 3); rq.set([x, arc[i] - l / 2 + k * 3.3, z0 - 0.0213 * x * x * dn], n * 3); uv.set([u, j / NV], n * 2); const y = c[1], bx = c[3] > 0 ? 0 : RX(y) + GAP, bz = c[3] > 0 ? 0 : RZ(y) + GAP; void bx; void bz; info.set([c[3], c[3] > 0 ? fold(a) : 0, Math.sin(a * 46) * (0.6 + 0.4 * Math.sin(a * 7)), Math.sin(a), Math.cos(a)], n * 5); if (i < NU && j < NV) { const e = n + NU + 1; if (k) idx.push(n, n + 1, e, e, n + 1, e + 1); else idx.push(n, e, n + 1, n + 1, e, e + 1); } }
  }
  const geo = new T.BufferGeometry(); geo.setIndex(idx); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('rq', new T.BufferAttribute(rq, 3)); geo.setAttribute('uv', new T.BufferAttribute(uv, 2));
  const dress = mesh(geo, cfg.mat); dress.customDepthMaterial = cfg.depth; dress.frustumCulled = false; man.add(dress);
  const now = { off: 13, e: 0 }, D = { k: 0, tw: 0, fl: 0, sx: 0, cin: 0 };
  function wear(t = 0) {
    const e = clamp(D.k), off = (1 - e) * 13, open = mix(0.66, 1, ss(0.2, 1, e)); now.off = off; const ex = [], row = (y) => { const h = Math.round(y * 24); return ex[h] || (ex[h] = [RX(y) + GAP, RZ(y) + GAP]); };
    for (let n = 0, a = 0, b = 0; n < N; n++, a += 3, b += 5) {
      const q = info[b], y = rest[a + 1] + off; let x = rest[a], z = rest[a + 2], yy = y;
      if (q > 0) {
        const lift = D.fl * q * q, w = mix(1, open, ss(0, 0.5, q)) * (1 + 0.34 * lift), f = info[b + 1] * (0.04 + 0.78 * Math.pow(q, 0.8)) * (1 - 0.45 * lift) * ss(0.02, 0.12, q) + info[b + 2] * 0.085 * ss(0.025, 0.06, q) * Math.exp(-q * 9) * (0.4 + 0.6 * D.cin); let rx = w, B = null;
        if (off > 0.02 && y > 11.1) { B = row(y); const g = body(rest[a + 1], q); rx = Math.max(w, B[0] / g[0] * 1.02); x *= rx; z *= Math.max(w, B[1] / g[1] * 1.02); } else { x *= w; z *= w; }
        x += info[b + 3] * f; z += info[b + 4] * f; const c = D.tw * Math.pow(q, 1.3), cs = Math.cos(c), sn = Math.sin(c), x0 = x; x = x0 * cs + z * sn; z = -x0 * sn + z * cs; x += D.sx * q * q * (1 + 0.15 * Math.sin(t * 5 + y)); yy = y + 2.6 * lift * q + 0.2 * q * info[b + 1] * (1 - lift);
      } else if (off > 0.02) { const B = row(y), A = row(rest[a + 1]); x *= Math.max(1, B[0] / A[0]); z *= Math.max(1, B[1] / A[1]); }
      const sk = SKIN[Math.round((yy - LO) * SK)]; if (sk) { const r = Math.hypot(x / sk[0], z / sk[1]); if (r < 1 && r > 0.05) { x /= r; z /= r; } }
      pos[a] = x; pos[a + 1] = yy; pos[a + 2] = z;
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); const nn = geo.attributes.normal; for (let j = 19; j <= NV; j++) for (const i of [0, NU]) { const a = j * (NU + 1) + i, b = a + N1, v = V(nn.getX(a) + nn.getX(b), nn.getY(a) + nn.getY(b), nn.getZ(a) + nn.getZ(b)).normalize(); nn.setXYZ(a, v.x, v.y, v.z); nn.setXYZ(b, v.x, v.y, v.z); }
    knobs.forEach((b, i) => { const c = B0[i], w = row(c[1] + off), r = row(c[1]); b.position.set(0, c[1] + off, c[2] * Math.max(1, w[1] / r[1]) + 0.07); });
  }
  const B0 = cfg.buttons.map((z) => at(0, z)), knobs = cfg.buttons.map((z, i) => { const b = cfg.button(), p = at(0, z - 0.4), q = at(0, z + 0.4); b.rotation.x = Math.PI / 2 - Math.atan2(q[2] - p[2], p[1] - q[1]); b.userData.x.visible = true; b.scale.setScalar(0.72); void i; man.add(b); return b; });

  const satin = std({ color: 0xefe3c8, roughness: 0.42, sheen: 0.6, sheenColor: new T.Color(0xfff2d8), side: T.DoubleSide, specularIntensity: 0.5 });
  const ribbon = (pts, wid, dir, n = 40, m = 6) => { const c = new T.CatmullRomCurve3(pts.map((p) => V(...p))), g = new T.PlaneGeometry(1, 1, m, n), p = g.attributes.position; for (let j = 0; j <= n; j++) { const t = j / n, a = c.getPoint(t), d = dir(t), tn = c.getTangent(t), up = V().crossVectors(tn, d).normalize(), w = wid(t); for (let i = 0; i <= m; i++) { const s = i / m - 0.5, r = 0.06 * w * Math.cos(s * 9); p.setXYZ(j * (m + 1) + i, a.x + d.x * s * w + up.x * r, a.y + d.y * s * w + up.y * r, a.z + d.z * s * w + up.z * r); } } g.computeVertexNormals(); return mesh(g, satin); };
  const belt = new T.Group(); { const g = new T.PlaneGeometry(1, 1, 90, 6), p = g.attributes.position; for (let j = 0; j <= 6; j++) for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2 + Math.PI, s = 0.5 - j / 6, y = s * 0.74, r = 0.15 + 0.035 * Math.cos(s * 9) + (s < 0 ? -s * 0.6 : s * 0.1); p.setXYZ(j * 91 + i, Math.sin(a) * (RX(WAIST) + r), y, Math.cos(a) * (RZ(WAIST) + r)); } g.computeVertexNormals(); belt.add(mesh(g, satin)); } belt.position.y = WAIST; man.add(belt);
  const bow = new T.Group(), loops = [], tails = []; for (const k of [-1, 1]) {
    const l = new T.Group(); l.add(ribbon([[0, 0, 0], [0.5 * k, 0.12, 0.34], [1.15 * k, 0.24, 0.42], [1.62 * k, 0.26, 0.12], [1.2 * k, 0.2, -0.12], [0.5 * k, 0.08, -0.1], [0, 0, -0.04]], (t) => 0.26 + 0.92 * Math.pow(Math.sin(Math.PI * t), 0.8), () => V(-0.12 * k, 1, 0).normalize())); loops.push(l);
    const q = new T.Group(); q.add(ribbon([[0, 0, 0.04], [0.28 * k, -0.7, 0.42], [0.5 * k, -1.7, 0.98], [0.86 * k, -2.9, 1.52]], (t) => mix(0.24, 0.72, ss(0, 0.5, t)), () => V(1, 0.22 * k, 0).normalize(), 30)); tails.push(q); bow.add(l, q);
  }
  { const k = mesh(new T.SphereGeometry(0.27, 20, 14), satin); k.scale.set(0.9, 1.15, 0.75); k.position.z = 0.1; bow.add(k); } bow.position.set(0, WAIST, RZ(WAIST) + 0.3); man.add(bow);
  function tie(k) { D.cin = k; const s = mix(1.3, 1, k); belt.scale.set(s, mix(0.8, 1, k), s); bow.position.z = (RZ(WAIST) + 0.18) * s + 0.18; bow.position.y = WAIST - 0.35 * (1 - k); loops.forEach((l, i) => { l.scale.setScalar(mix(0.42, 1.06, k)); l.rotation.z = (i ? -1 : 1) * 0.5 * (1 - k); }); tails.forEach((q) => { q.scale.set(1, mix(1.32, 1, k), mix(1.12, 1, k)); }); }
  const S = { a: 0, v: 0, tl: 0, tv: 0 }; let calm = true;
  function spin(dt, t) {
    S.a += S.v * dt; S.v *= Math.exp(-dt * 0.85); man.rotation.y = S.a; const acc = -S.v * 0.085; S.tv += ((acc - S.tl) * 60 - S.tv * 6.5) * dt; S.tl += S.tv * dt; const f = clamp(S.v * S.v * 0.0105, 0, 1); D.fl += (f - D.fl) * (1 - Math.exp(-dt * 4)); D.tw = clamp(S.tl, -0.9, 0.9); D.sx *= Math.exp(-dt * 2.4); const still = Math.abs(S.v) < 0.004 && D.fl < 0.002 && Math.abs(S.tl) < 0.002 && Math.abs(S.tv) < 0.01 && Math.abs(D.sx) < 0.003; if (!still || !calm) wear(t); calm = still;
  }
  function reset() { Object.assign(S, { a: 0, v: 0, tl: 0, tv: 0 }); Object.assign(D, { k: 0, tw: 0, fl: 0, sx: 0, cin: 0 }); man.rotation.y = 0; man.visible = belt.visible = bow.visible = false; calm = true; }
  reset(); wear(0); tie(1); D.cin = 0;
  return { man, dress, wear, tie, spin, belt, bow, knobs, D, S, reset, get off() { return now.off; } };
}
