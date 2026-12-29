export const PW = 16, PH = 20, QX = 48, NX = PW * QX, NY = PH * QX;
const lerp = (a, b, k) => a + (b - a) * k, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function spline(p, closed, step = 0.07) {
  const n = p.length, o = [], at = (i) => closed ? p[(i + n) % n] : p[cl(i, 0, n - 1)];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), m = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let k = 0; k < m; k++) { const t = k / m, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); }
  }
  if (!closed) o.push(p[n - 1].slice()); return o;
}

function edt(g, w, h) {
  const n = Math.max(w, h), f = new Float64Array(n), v = new Uint16Array(n), z = new Float64Array(n + 1);
  const run = (o, s, l) => { v[0] = 0; z[0] = -1e20; z[1] = 1e20; f[0] = g[o]; for (let q = 1, k = 0, s2 = 0; q < l; q++) { f[q] = g[o + q * s]; const q2 = q * q; do { const r = v[k]; s2 = (f[q] - f[r] + q2 - r * r) / (q - r) / 2; } while (s2 <= z[k] && --k > -1); k++; v[k] = q; z[k] = s2; z[k + 1] = 1e20; } for (let q = 0, k = 0; q < l; q++) { while (z[k + 1] < q) k++; const r = v[k], d = q - r; g[o + q * s] = f[r] + d * d; } };
  for (let x = 0; x < w; x++) run(x, w, h); for (let y = 0; y < h; y++) run(y * w, 1, w);
}
function sdf(px, w, h) {
  const A = new Float64Array(w * h), B = new Float64Array(w * h), o = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) { const a = px[i * 4] / 255, d = 0.5 - a; A[i] = a >= 0.999 ? 0 : a <= 0.001 ? 1e10 : Math.max(0, d) ** 2; B[i] = a <= 0.001 ? 0 : a >= 0.999 ? 1e10 : Math.max(0, -d) ** 2; }
  edt(A, w, h); edt(B, w, h); for (let i = 0; i < w * h; i++) o[i] = (Math.sqrt(A[i]) - Math.sqrt(B[i])) / QX; return o;
}

export function createArt(kind = 'whale') {
  const mk = () => { const c = document.createElement('canvas'); c.width = NX; c.height = NY; const x = c.getContext('2d', { willReadFrequently: true }); x.scale(QX, QX); x.lineJoin = x.lineCap = 'round'; return x; };
  const w = mk(), l = mk(), rails = [];
  const both = (c, f) => { w.fillStyle = w.strokeStyle = c === 'W' ? '#fff' : '#000'; l.fillStyle = l.strokeStyle = c === 'K' ? '#000' : '#fff'; f(w); f(l); };
  const poly = (p, c) => both(c, (x) => { x.beginPath(); p.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.closePath(); x.fill(); });
  const rect = (a, b, c, d, k) => poly([[a, b], [c, b], [c, d], [a, d]], k);
  const blob = (p, c) => { const s = spline(p, true); poly(s, c); return s; };
  const disc = (a, b, r, c, s = r) => { both(c, (x) => { x.beginPath(); x.ellipse(a, b, r, s, 0, 0, 7); x.fill(); }); };
  const arc = (a, b, r, t0, t1, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const t = lerp(t0, t1, i / n); return [a + r * Math.cos(t), b + r * Math.sin(t)]; });
  function cut(p, wd, c = 'W', o = {}) {
    const s = o.raw ? p : spline(p), n = s.length, L = [], R = [], pr = (t) => Math.max(0.12, Math.min(1, Math.pow(Math.min(t / (o.a ?? 0.22), (1 - t) / (o.b ?? 0.35)), 0.7)));
    for (let i = 0; i < n; i++) { const a = s[Math.max(0, i - 1)], b = s[Math.min(n - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, h = wd / 2 * pr(i / (n - 1)), nx = -(b[1] - a[1]) / q * h, ny = (b[0] - a[0]) / q * h; L.push([s[i][0] + nx, s[i][1] + ny]); R.push([s[i][0] - nx, s[i][1] - ny]); }
    poly([...L, ...R.reverse()], c); if (c !== 'K') rails.push({ p: s, w: wd, c });
  }
  function halo(p, h, on = true) {
    both('W', (x) => { x.lineWidth = h * 2; x.beginPath(); p.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.closePath(); x.stroke(); });
    if (!on) return; let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } const sg = a > 0 ? 1 : -1;
    rails.push({ p: p.concat([p[0]]).map((q, i, m) => { const u = m[Math.max(0, i - 1)], v = m[Math.min(m.length - 1, i + 1)], d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return [q[0] + (v[1] - u[1]) / d * sg * h * 0.55, q[1] - (v[0] - u[0]) / d * sg * h * 0.55]; }), w: h, c: 'W', edge: true });
  }

  function cat() {
  rect(0, 0, 16, 20, 'K'); rect(1.7, 0.9, 14.3, 14.4, 'R');
  const MX = 11.15, MY = 4.55, MR = 1.75;
  disc(MX, MY, MR, 'W'); disc(MX - 0.55, MY - 0.35, 0.3, 'R', 0.24); disc(MX + 0.5, MY + 0.55, 0.42, 'R', 0.32); disc(MX + 0.55, MY - 0.75, 0.2, 'R', 0.16);
  rails.push({ p: arc(MX, MY, MR - 0.13, -1.2, 5.083, 90), w: 0.26, c: 'W', edge: true });
  [[2.3, 11, 0.1], [2.95, 13, 0.5], [3.65, 15, 0.2], [4.4, 17, 0.7]].forEach(([r, n, o]) => { for (let i = 0; i < n; i++) { const a = o + i / n * 6.283, e = a + 6.283 / n * 0.66, m = [MX + r * Math.cos((a + e) / 2), MY + r * Math.sin((a + e) / 2)]; if (m[0] < 8.65 || m[0] > 13.75 || m[1] < 1.2 || m[1] > 10.2 || Math.abs(m[1] - 7.55) < 0.45) continue; cut(arc(MX, MY, r, a, e, 6), 0.17); } });
  [[6.35, 2.0, 0.36], [3.65, 6.55, 0.24], [7.15, 3.5, 0.2], [5.3, 3.3, 0.18]].forEach(([x, y, r]) => { cut([[x - r, y], [x + r, y]], 0.12, 'W', { a: 0.5, b: 0.5 }); cut([[x, y - r * 1.3], [x, y + r * 1.3]], 0.12, 'W', { a: 0.5, b: 0.5 }); });

  poly([[1.7, 14.4], [1.7, 11.5], [2.7, 11.5], [2.7, 10.7], [3.3, 10.2], [3.9, 10.7], [3.9, 11.9], [5, 11.9], [5, 11.1], [8.7, 11.1], [8.7, 12.1], [9.4, 12.1], [9.4, 10.6], [9.9, 10.6], [9.9, 9.9], [10.3, 9.9], [10.3, 10.6], [10.9, 10.6], [10.9, 11.7], [12, 11.7], [12.8, 10.9], [13.6, 11.7], [14.6, 11.7], [14.6, 14.4]], 'K');
  for (const [x, y] of [[2.1, 12.1], [3.1, 11.4], [3.1, 12.5], [2.1, 13.2], [9.8, 11.3], [9.8, 12.4], [10.45, 11.9], [11.3, 12.5], [9.2, 13.1]]) cut([[x, y], [x, y + 0.55]], 0.24, 'W', { a: 0.02, b: 0.02 });
  rect(7.78, 0.9, 8.22, 14.4, 'K'); rect(1.7, 7.35, 14.3, 7.75, 'K');

  const cl1 = spline([[0, 0], [5.3, 0], [4.9, 2.6], [3.7, 5.6], [2.2, 8.3], [2.35, 9.2], [2.9, 11.5], [3.0, 14.4], [0, 14.4]], false); poly([...cl1, [0, 14.4]], 'K');
  [[[4.5, 0.4], [4.1, 2.8], [3.0, 5.5], [1.75, 8.0]], [[3.6, 0.3], [3.2, 2.9], [2.3, 5.5], [1.45, 7.9]], [[2.65, 0.4], [2.3, 3.0], [1.7, 5.4], [1.15, 7.8]], [[1.7, 0.3], [1.45, 3.1], [1.15, 5.5], [0.85, 7.7]], [[0.8, 0.4], [0.7, 3.2], [0.6, 5.6], [0.5, 7.6]]].forEach((p) => cut(p, 0.23));
  cut([[0.2, 8.15], [1.2, 8.55], [2.15, 8.6]], 0.3, 'R', { a: 0.05, b: 0.05 });
  [[[1.95, 9.2], [2.3, 11.2], [2.5, 13.9]], [[1.5, 9.2], [1.7, 11.4], [1.8, 13.9]], [[1.05, 9.2], [1.1, 11.4], [1.1, 13.9]], [[0.55, 9.2], [0.5, 11.4], [0.45, 13.9]]].forEach((p) => cut(p, 0.2));
  poly([...spline([[16, 0], [14.0, 0], [14.2, 4], [14.6, 8.6], [14.35, 14.4], [16, 14.4]], false)], 'K');
  [[[14.65, 0.3], [14.75, 4], [15.05, 8.6], [14.9, 13.9]], [[15.35, 0.3], [15.4, 4.4], [15.55, 8.6], [15.45, 13.9]]].forEach((p) => cut(p, 0.2));

  rect(0, 14.4, 16, 15.85, 'W'); rect(0, 15.85, 16, 16.15, 'K');
  cut([[9.6, 14.95], [12, 15.05], [15.2, 14.9]], 0.09, 'K'); cut([[0.4, 15.3], [2, 15.22], [3.6, 15.32]], 0.09, 'K'); cut([[10.6, 15.45], [13, 15.5], [15.6, 15.4]], 0.08, 'K');
  rect(0, 16.15, 16, 20, 'W');
  for (let j = 0; j < 3; j++) for (let i = -1; i < 7; i++) { const x = 1.35 + i * 2.65 + (j % 2) * 1.32, y = 17.0 + j * 1.18; if (x > 6.7 && x < 10.2 || x < 0.2 || x > 15.7) continue; cut([[x, y + 0.42], [x + 0.04, y - 0.38]], 0.09, 'K', { a: 0.1 }); for (const s of [-1, 1]) for (const q of [0.12, -0.16]) { const a = [x, y + q + 0.1], b = [x + s * 0.4, y + q - 0.2]; blob([a, [lerp(a[0], b[0], 0.5), a[1] - 0.24], b, [lerp(a[0], b[0], 0.6), a[1] + 0.02]], 'K'); } disc(x + 0.04, y - 0.52, 0.13, 'R'); }

  const px = 12.55;
  const lv = [[[px - 0.1, 13.0], [px - 1.0, 12.2], [px - 1.75, 10.6], [px - 0.7, 11.2]], [[px + 0.1, 13.0], [px + 1.0, 12.1], [px + 1.5, 10.5], [px + 0.55, 11.3]], [[px, 13.0], [px - 0.62, 11.2], [px - 0.35, 9.2], [px + 0.35, 11.1]], [[px + 0.1, 13.0], [px + 0.42, 11.4], [px + 0.95, 9.7], [px + 0.95, 11.5]]].map((p) => spline(p, true));
  lv.forEach((p, i) => halo(p, 0.15, i === 2)); lv.forEach((p) => poly(p, 'K'));
  [[[px - 0.2, 12.7], [px - 0.85, 11.9], [px - 1.45, 10.95]], [[px + 0.15, 12.7], [px + 0.85, 11.8], [px + 1.3, 10.95]], [[px - 0.02, 12.7], [px - 0.12, 11.2], [px - 0.27, 9.8]]].forEach((p) => cut(p, 0.12));
  const pot = [[px - 1.15, 13.0], [px + 1.15, 13.0], [px + 0.82, 15.2], [px - 0.82, 15.2]]; both('K', (x) => { x.lineWidth = 0.2; x.beginPath(); pot.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.closePath(); x.stroke(); }); poly(pot, 'R'); rect(px - 1.3, 12.85, px + 1.3, 13.4, 'K'); rect(px - 1.18, 12.97, px + 1.18, 13.28, 'R'); cut([[px + 0.55, 13.7], [px + 0.42, 14.9]], 0.16);

  const cx = 6.35, body = spline([[cx - 1.1, 8.9], [cx - 1.75, 10.5], [cx - 2.35, 12.4], [cx - 2.45, 14.0], [cx - 1.9, 15.1], [cx, 15.3], [cx + 1.9, 15.1], [cx + 2.45, 14.0], [cx + 2.35, 12.4], [cx + 1.75, 10.5], [cx + 1.1, 8.9]], true);
  const head = spline([[cx - 0.75, 5.75], [cx - 1.45, 4.35], [cx - 1.95, 5.95], [cx - 2.1, 7.3], [cx - 1.55, 8.65], [cx, 9.35], [cx + 1.55, 8.65], [cx + 2.1, 7.3], [cx + 1.95, 5.95], [cx + 1.45, 4.35], [cx + 0.75, 5.75], [cx, 5.6]], true);
  const tail = (() => { const s = spline([[cx + 1.4, 14.6], [cx + 2.7, 15.0], [cx + 3.35, 16.1], [cx + 2.95, 17.6], [cx + 1.75, 18.45], [cx + 0.85, 18.0], [cx + 0.95, 17.3]]), n = s.length, a = [], b = []; s.forEach((q, i) => { const u = s[Math.max(0, i - 1)], v = s[Math.min(n - 1, i + 1)], d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, t = i / (n - 1), h = 0.44 * Math.sqrt(Math.min(1, (1 - t) * 11)); a.push([q[0] - (v[1] - u[1]) / d * h, q[1] + (v[0] - u[0]) / d * h]); b.push([q[0] + (v[1] - u[1]) / d * h, q[1] - (v[0] - u[0]) / d * h]); }); return [...a, ...b.reverse()]; })();
  halo(tail, 0.18, false); halo(body, 0.2); halo(head, 0.2); poly(body, 'K'); poly(tail, 'K');
  const sy = (f) => { f(-1); f(1); };
  sy((s) => { [[[cx + s * 1.95, 11.3], [cx + s * 1.35, 11.55], [cx + s * 1.05, 12.0]], [[cx + s * 2.2, 12.4], [cx + s * 1.6, 12.6], [cx + s * 1.25, 13.05]], [[cx + s * 2.25, 13.5], [cx + s * 1.75, 13.6], [cx + s * 1.35, 13.95]]].forEach((p) => cut(p, 0.26, 'R', { a: 0.1 })); });
  [[cx + 3.0, 15.5], [cx + 3.35, 16.5], [cx + 2.85, 17.55], [cx + 2.0, 18.25]].forEach(([x, y], i) => { const a = [-0.5, 0.05, 0.75, 1.25][i], c = Math.cos(a), d = Math.sin(a); cut([[x - 0.34 * c, y - 0.34 * d], [x + 0.34 * c, y + 0.34 * d]], 0.2, 'R', { a: 0.1, b: 0.1 }); });
  for (let r = 0; r < 5; r++) { const n = [2, 3, 4, 3, 2][r], y = 9.75 + r * 0.72; for (let i = 0; i < n; i++) { const x = cx + (i - (n - 1) / 2) * 0.46; cut([[x, y], [x + (x - cx) * 0.06, y + 0.52]], 0.14, 'W', { a: 0.15, b: 0.6 }); } }
  cut([[cx, 13.15], [cx, 14.95]], 0.13); sy((s) => { cut([[cx + s * 1.2, 13.4], [cx + s * 1.02, 14.35], [cx + s * 1.2, 15.0]], 0.13); cut([[cx + s * 0.42, 14.62], [cx + s * 0.42, 15.05]], 0.1, 'W', { a: 0.3 }); cut([[cx + s * 0.76, 14.62], [cx + s * 0.78, 15.05]], 0.1, 'W', { a: 0.3 }); });
  poly(head, 'K'); cut(arc(cx, 6.9, 2.32, 2.25, 0.9, 12), 0.26, 'R', { a: 0.12, b: 0.12 }); disc(cx, 9.55, 0.24, 'W'); disc(cx, 9.55, 0.11, 'K');
  sy((s) => {
    cut([[cx + s * 1.42, 4.95], [cx + s * 1.28, 5.5], [cx + s * 1.18, 6.0]], 0.24, 'R', { a: 0.3, b: 0.2 }); cut([[cx + s * 1.7, 5.7], [cx + s * 1.62, 6.15]], 0.1);
    const e = spline([[cx + s * 0.3, 7.2], [cx + s * 0.75, 6.72], [cx + s * 1.32, 6.8], [cx + s * 1.22, 7.25], [cx + s * 0.75, 7.44]], true); poly(e, 'W'); disc(cx + s * 0.82, 7.06, 0.3, 'R', 0.33); disc(cx + s * 0.8, 7.06, 0.1, 'K', 0.31);
    rails.push({ p: e.concat([e[0]]), w: 0.16, c: 'W', edge: true });
    [[[0.55, 7.95], [1.7, 7.72], [3.05, 7.05]], [[0.55, 8.1], [1.8, 8.12], [3.2, 7.95]], [[0.5, 8.25], [1.6, 8.48], [2.85, 8.75]]].forEach((p) => cut(p.map(([a, b]) => [cx + s * a, b]), 0.1, 'W', { a: 0.12, b: 0.8 }));
    cut([[cx + s * 1.95, 7.55], [cx + s * 1.5, 7.62]], 0.13); cut([[cx + s * 0.02, 8.02], [cx + s * 0.16, 8.32], [cx + s * 0.46, 8.36]], 0.1, 'W', { a: 0.05 });
  });
  poly([[cx - 0.19, 7.72], [cx + 0.19, 7.72], [cx, 7.98]], 'R'); [[-0.38, 6.05, -0.3, 6.6], [0, 5.92, 0, 6.6], [0.38, 6.05, 0.3, 6.6]].forEach(([a, b, c, d]) => cut([[cx + a, b], [cx + c, d]], 0.15, 'W', { a: 0.3, b: 0.4 }));
  }
  function whale() {
    const line = (p, wd, c, o) => cut(p, wd, c, { a: 0.1, b: 0.14, ...o }), band = (p, c) => poly([...spline(p), [16, 20], [0, 20]], c);
    rect(0, 0, 16, 20, 'R');
    const MX = 8.7, MY = 3.55, MR = 2.35; disc(MX, MY, MR, 'W');
    rails.push({ p: arc(MX, MY, MR - 0.14, -1.2, 5.083, 90), w: 0.26, c: 'W', edge: true });
    [[2.0, 1.7, 0.42], [14.2, 1.5, 0.34], [5.0, 1.15, 0.26], [1.2, 4.3, 0.26], [14.9, 9.6, 0.3]].forEach(([x, y, r]) => { cut([[x - r, y], [x + r, y]], 0.17, 'W', { a: 0.5, b: 0.5 }); cut([[x, y - r * 1.3], [x, y + r * 1.3]], 0.17, 'W', { a: 0.5, b: 0.5 }); });
    line([[4.0, 5.0], [3.75, 3.9], [2.9, 3.25], [2.2, 3.6]], 0.26, 'W'); line([[4.35, 5.0], [4.45, 3.7], [5.2, 2.95], [5.95, 3.3]], 0.26, 'W');
    const body = spline([[1.35, 8.3], [1.75, 6.75], [3.3, 5.75], [5.6, 5.3], [8.2, 5.6], [10.4, 6.5], [12.0, 7.0], [12.85, 6.35], [12.6, 5.2], [11.35, 4.2], [11.3, 3.75], [12.6, 3.75], [13.6, 4.75], [14.35, 3.6], [15.5, 3.1], [15.65, 3.6], [15.0, 4.9], [14.25, 6.0], [14.0, 7.5], [12.6, 9.2], [10.2, 10.6], [7.2, 11.2], [4.2, 10.7], [2.1, 9.7]], true);
    halo(body, 0.17); poly(body, 'K');
    [[[2.0, 8.75], [4.6, 9.05], [8.0, 9.05], [11.4, 8.1]], [[2.25, 9.2], [4.8, 9.6], [8.0, 9.58], [10.9, 8.75]], [[2.8, 9.7], [5.2, 10.13], [7.9, 10.1], [10.2, 9.4]], [[3.8, 10.25], [5.6, 10.6], [7.6, 10.6], [9.2, 10.15]]].forEach((p) => line(p, 0.3, 'W'));
    line([[1.75, 8.2], [3.4, 8.25], [5.3, 7.95]], 0.16, 'W'); { const e = spline([[4.85, 7.3], [5.25, 7.02], [5.7, 7.25], [5.3, 7.5]], true); poly(e, 'W'); disc(5.27, 7.27, 0.15, 'K'); rails.push({ p: e.concat([e[0]]), w: 0.16, c: 'W', edge: true }); }
    line([[3.0, 6.55], [5.6, 5.98], [8.1, 6.25], [10.6, 7.25]], 0.24, 'R'); line([[6.6, 6.7], [8.6, 6.95], [10.4, 7.6]], 0.2, 'R'); line([[13.3, 6.9], [13.45, 5.9], [13.35, 5.35]], 0.22, 'R'); line([[13.95, 5.2], [14.5, 4.4], [15.1, 3.75]], 0.2, 'R'); line([[13.1, 5.0], [12.5, 4.4], [11.9, 4.05]], 0.2, 'R');
    const fin = spline([[6.0, 9.0], [7.4, 8.8], [8.4, 9.9], [9.3, 11.5], [9.5, 12.5], [8.3, 12.1], [6.9, 10.9]], true); halo(fin, 0.16); poly(fin, 'K'); line([[7.0, 9.55], [7.85, 10.6], [8.75, 11.85]], 0.2, 'R');
    const w1 = [[-1, 13.5], [1.6, 13.1], [4.6, 13.7], [7.8, 13.2], [11, 13.75], [14.2, 13.15], [17, 13.6]], sh = (p, d, k = 0) => p.map(([x, y], i) => [x, y + d + k * (i % 2 ? 1 : -1)]);
    band(w1, 'W'); band(sh(w1, 0.42), 'K'); band(sh(w1, 1.75, 0.18), 'W'); band(sh(w1, 2.95, -0.1), 'K'); band(sh(w1, 5.15, 0.16), 'W'); band(sh(w1, 5.55, 0.16), 'K');
    rails.push({ p: spline(sh(w1, 0.21)), w: 0.34, c: 'W' }, { p: spline(sh(w1, 5.35, 0.16)), w: 0.34, c: 'W' });
    line(sh(w1, 1.05).map(([x, y]) => [x + 0.5, y]), 0.26, 'R'); line(sh(w1, 3.7).map(([x, y]) => [x + 0.3, y]), 0.28, 'R'); line(sh(w1, 4.4).map(([x, y]) => [x - 0.3, y]), 0.26, 'R');
  }
  ({ cat, whale })[kind]();

  const gw = w.getImageData(0, 0, NX, NY).data, gl = l.getImageData(0, 0, NX, NY).data, dW = sdf(gw, NX, NY), dL = sdf(gl, NX, NY);
  const at = (d, x, y) => { const i = cl(Math.floor(x * QX), 0, NX - 1), j = cl(Math.floor(y * QX), 0, NY - 1); return d[j * NX + i]; };
  const runs = []; for (const r of rails) { const ok = (q) => q[0] > 0.1 && q[0] < 15.9 && q[1] > 0.1 && q[1] < 19.9 && (r.c === 'W' ? at(dW, ...q) < 0.02 : at(dL, ...q) < 0.02 && at(dW, ...q) > 0); let c = null; for (const q of r.p) { if (ok(q)) { if (!c) { c = []; runs.push({ p: c, w: r.w, c: r.c, edge: !!r.edge }); } c.push([PW / 2 - q[0], q[1] - PH / 2]); } else c = null; } }
  return { dW, dL, rails: runs.filter((r) => r.p.length > 3), W: (x, z) => at(dW, PW / 2 - x, z + PH / 2), L: (x, z) => at(dL, PW / 2 - x, z + PH / 2), preview(c1 = '#b9533a', c2 = '#1f1a24', c0 = '#efe6d2') { const c = document.createElement('canvas'); c.width = NX; c.height = NY; const x = c.getContext('2d'), im = x.createImageData(NX, NY), h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = h(c0), B = h(c1), K = h(c2); for (let i = 0; i < NX * NY; i++) { const a = gw[i * 4] / 255, b = gl[i * 4] / 255; for (let k = 0; k < 3; k++) im.data[i * 4 + k] = lerp(K[k], lerp(B[k], A[k], a), Math.max(a, b)); im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); return c; } };
}
