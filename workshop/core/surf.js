import { T, std, NOISE } from '../game/lib.js';
const seen = new Map();
export function surf(o) {
  const m = std({ roughness: 0.8, clearcoat: o.coat ? 1 : 0, clearcoatRoughness: 0.25, side: o.side || T.FrontSide, transparent: !!o.transparent, specularIntensity: o.spec ?? 0.6, ...(o.mat || {}) }), src = JSON.stringify({ ...o, uniforms: 0, mat: 0 }), [ox, oz] = o.off; if (!seen.has(src)) seen.set(src, 'surf-' + seen.size); const key = seen.get(src);
  m.customProgramCacheKey = () => key;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, o.uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 rq;varying vec2 vB;varying float vR;varying vec3 vX,vY,vZ;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvB=${o.rq ? 'rq' : 'position'}.xz+vec2(${ox.toFixed(3)},${oz.toFixed(3)});vR=${o.rq ? 'rq.y' : '0.'};vX=normalize(normalMatrix*vec3(1,0,0));vY=normalize(normalMatrix*vec3(0,1,0));vZ=normalize(normalMatrix*vec3(0,0,1));`);
    let f = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vB;varying float vR;varying vec3 vX,vY,vZ;${NOISE}${o.head}\nfloat gR,gC,gM;`)
      .replace('#include <map_fragment>', `vec2 P=vB;gR=.8;gC=0.;gM=0.;vec4 col=vec4(1.);${o.map}\ndiffuseColor=vec4(col.rgb,col.a*diffuseColor.a);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gM;');
    if (o.bump) f = f.replace('#include <normal_fragment_maps>', `{float ee=${(o.eps || 0.022).toFixed(4)};float h0=Hh(P),hx=Hh(P+vec2(ee,0.)),hz=Hh(P+vec2(0.,ee));vec2 gg=vec2(hx-h0,hz-h0)/ee;${o.grad || ''}${o.rq ? 'vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 b0=dFdx(P),b1=dFdy(P);vec3 r1=cross(q1,normal),r2=cross(normal,q0);float dt=dot(q0,r1);vec3 gd=sign(dt)*((b0.x*gg.x+b0.y*gg.y)*r1+(b1.x*gg.x+b1.y*gg.y)*r2);normal=normalize(abs(dt)*normal-gd);' : 'normal=normalize(normal-(vX*gg.x+vZ*gg.y));'}}`);
    if (o.coat) f = f.replace('#include <clearcoat_normal_fragment_maps>', '#include <clearcoat_normal_fragment_maps>\nclearcoatNormal=normal;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat=gC;');
    if (o.emit) f = f.replace('#include <opaque_fragment>', `${o.emit}\n#include <opaque_fragment>`);
    s.fragmentShader = f;
  }; return m;
}
export function makeSheet(st, W, H, mat, nx = 40, nz = 50) {
  const g = new T.PlaneGeometry(W, H, nx, nz).rotateX(-Math.PI / 2), rest = g.attributes.position.array.slice(), p = g.attributes.position; g.setAttribute('rq', new T.BufferAttribute(rest.slice(), 3));
  const k = new T.Mesh(g, mat); k.castShadow = true; k.receiveShadow = true; k.frustumCulled = false; k.visible = false; st.scene.add(k); const o = { m: k, d: [0.76, 0.65], s: 99, R: 1.6, rest, W, H };
  o.set = (f) => { const v = [0, 0, 0]; for (let i = 0; i < p.count; i++) { f(rest[i * 3], rest[i * 3 + 2], v); p.setXYZ(i, v[0], v[1], v[2]); } p.needsUpdate = true; g.computeVertexNormals(); };
  o.flat = (bow = 0, tw = 0) => o.set((x, z, v) => { const a = x / W * 2, b = z / H * 2; v[0] = x; v[1] = bow * (a * a * 1.1 + b * b * 0.7) + tw * Math.sin(b * 2.2 + tw * 3) * 0.5 + 0.004 * Math.sin(x * 1.3 + z); v[2] = z; });
  o.curl = (s, R = o.R, d = o.d) => { o.s = s; o.set((x, z, v) => { const q = x * d[0] + z * d[1]; if (q <= s) { v[0] = x; v[1] = 0; v[2] = z; return; } const a = (q - s) / R; let n, y; if (a < Math.PI) { n = s + R * Math.sin(a); y = R * (1 - Math.cos(a)); } else { const e = q - s - Math.PI * R; n = s - e; y = 2 * R + e * 0.05; } v[0] = x + (n - q) * d[0]; v[1] = y; v[2] = z + (n - q) * d[1]; }); };
  o.reset = () => { k.position.set(0, 0, 0); k.quaternion.identity(); k.scale.setScalar(1); o.s = 99; o.flat(); }; o.flat(); return o;
}
export function sdf(dw, dh, W, H, draw, blurless) {
  const c = document.createElement('canvas'); c.width = dw; c.height = dh; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; x.fillRect(0, 0, dw, dh); x.setTransform(dw / W, 0, 0, dh / H, 0, 0); x.fillStyle = x.strokeStyle = '#fff'; x.lineCap = x.lineJoin = 'round'; draw(x); const d = x.getImageData(0, 0, dw, dh).data, n = dw * dh, INF = 1e9;
  const edt = (inside) => { const f = new Float64Array(n); for (let i = 0; i < n; i++) { const a = d[i * 4] / 255, v = inside ? a : 1 - a; f[i] = v >= 1 ? 0 : v <= 0 ? INF : Math.pow(Math.max(0, 0.5 - v), 2); } const m = Math.max(dw, dh), g = new Float64Array(m), v = new Int32Array(m), z = new Float64Array(m + 1), run = (off, st, l) => { let k = 0; for (let q = 0; q < l; q++) g[q] = f[off + q * st]; v[0] = 0; z[0] = -INF * 9; z[1] = INF * 9; for (let q = 1; q < l; q++) { let s; do { const r = v[k]; s = (g[q] - g[r] + q * q - r * r) / (2 * (q - r)); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF * 9; } k = 0; for (let q = 0; q < l; q++) { while (z[k + 1] < q) k++; const r = v[k]; f[off + q * st] = g[r] + (q - r) * (q - r); } }; for (let i = 0; i < dw; i++) run(i, dw, dh); for (let j = 0; j < dh; j++) run(j * dw, 1, dw); return f; };
  const A = edt(true), B = edt(false), k = W / dw, o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = (Math.sqrt(A[i]) - Math.sqrt(B[i])) * k;
  const at = (px, pz) => { const u = Math.min(dw - 1.001, Math.max(0, px / W * dw - 0.5)), v = Math.min(dh - 1.001, Math.max(0, pz / H * dh - 0.5)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, q = j * dw + i; return (o[q] * (1 - a) + o[q + 1] * a) * (1 - b) + (o[q + dw] * (1 - a) + o[q + dw + 1] * a) * b; };
  return { d: o, at, w: dw, h: dh, W, H };
}
export function sdfTex(list) { const a = list[0], n = a.w * a.h, h = new Uint16Array(n * 4); for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) h[i * 4 + k] = T.DataUtils.toHalfFloat(list[k] ? Math.max(-6, Math.min(6, list[k].d[i])) : 6); const t = new T.DataTexture(h, a.w, a.h, T.RGBAFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t; }
