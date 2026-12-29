import * as T from '../vendor/three.module.min.js';
export { T };
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, k) => a + (b - a) * k;
export const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (k, dt) => 1 - Math.exp(-k * dt);
export const TAU = Math.PI * 2;
export const rnd = (s) => { let a = s >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

export const NOISE = `
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
vec2 cell(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=vec2(hh(n+g),hh(n+g+31.7));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
`;

const QV = 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}';
const qGeo = new T.PlaneGeometry(2, 2), qCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);

export function pass(r, rt, frag, uniforms = {}) {
  const m = new T.ShaderMaterial({ uniforms, vertexShader: QV, fragmentShader: `precision highp float;varying vec2 vU;${NOISE}${frag}`, depthTest: false, depthWrite: false, toneMapped: false });
  const s = new T.Scene(), q = new T.Mesh(qGeo, m); q.frustumCulled = false; s.add(q);
  const old = r.getRenderTarget(), ac = r.autoClear; r.autoClear = false; r.setRenderTarget(rt); r.render(s, qCam); r.setRenderTarget(old); r.autoClear = ac; m.dispose(); return rt;
}
export function painter(r, frag) {
  const m = new T.ShaderMaterial({ vertexShader: QV, fragmentShader: `precision highp float;varying vec2 vU;${NOISE}${frag}`, depthTest: false, depthWrite: false, toneMapped: false }), s = new T.Scene(), q = new T.Mesh(qGeo, m); q.frustumCulled = false; s.add(q);
  const f = (rt, u) => { for (const k in u) { if (m.uniforms[k]) m.uniforms[k].value = u[k]; else m.uniforms[k] = { value: u[k] }; } const old = r.getRenderTarget(), ac = r.autoClear; r.autoClear = false; r.setRenderTarget(rt); r.render(s, qCam); r.setRenderTarget(old); r.autoClear = ac; };
  f.free = () => m.dispose(); return f;
}
export const target = (w, h, o = {}) => new T.WebGLRenderTarget(w, h, { depthBuffer: false, generateMipmaps: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, ...o });

export const std = (o) => new T.MeshPhysicalMaterial(o);
const GR = 16;
export const grain = (g) => {
  if (g.userData.grain) return g; g.userData.grain = 1; g.computeBoundingBox(); const b = g.boundingBox, s = [0, 1, 2].map((i) => b.max.getComponent(i) - b.min.getComponent(i)), L = s.indexOf(Math.max(...s)), [A, B] = [0, 1, 2].filter((i) => i !== L), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, h = Math.abs(Math.sin(s[0] * 12.9 + s[1] * 7.1 + s[2] * 3.3) * 437) % 1, round = /Lathe|Cylinder/.test(g.type) && L === 1, w = Math.PI * (s[0] + s[2]) / 2;
  for (let i = 0; i < p.count; i++) { let a = p.getComponent(i, L), c; if (round) c = u.getX(i) * w; else if (Math.max(Math.abs(n.getComponent(i, A)), Math.abs(n.getComponent(i, B))) < 0.5) { a = p.getComponent(i, A); c = p.getComponent(i, B); } else c = p.getComponent(i, Math.abs(n.getComponent(i, A)) > Math.abs(n.getComponent(i, B)) ? B : A); u.setXY(i, a / GR + h, c / GR + h * 7); } return g;
};
export const mesh = (g, m, x = 0, y = 0, z = 0, cast = true) => { if (m && m.userData && m.userData.wood) grain(g); const k = new T.Mesh(g, m); k.position.set(x, y, z); k.castShadow = cast; k.receiveShadow = true; return k; };
export const box = (w, h, d, b = 0.12) => { b = Math.min(b, w / 2.2, h / 2.2, d / 2.2); const s = new T.Shape(), x = w / 2 - b, z = d / 2 - b; s.moveTo(-x, -z); s.lineTo(x, -z); s.lineTo(x, z); s.lineTo(-x, z); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: h - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2 }); g.rotateX(-Math.PI / 2); g.translate(0, b, 0); return g; };
export const lathe = (pts, seg = 36, sm = 40) => new T.LatheGeometry(sm ? new T.SplineCurve(pts.map(([a, b]) => new T.Vector2(a, b))).getPoints(sm).map((p) => new T.Vector2(Math.max(0, p.x), p.y)) : pts.map(([a, b]) => new T.Vector2(a, b)), seg);
export const cyl = (a, b, h, n = 24) => new T.CylinderGeometry(a, b, h, n);
export const tube = (p, rad, n = 40, m = 10) => new T.TubeGeometry(new T.CatmullRomCurve3(p.map((q) => V(...q))), n, rad, m);
export const uvScale = (g, x, y = x) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * x, u.getY(i) * y); return g; };
export const lumpy = (r, amp, seed = 1, seg = 28) => { const g = new T.SphereGeometry(r, seg, Math.round(seg * 0.7)), p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(), k = 1 + amp * (Math.sin(n.x * 5 + seed) * Math.sin(n.y * 6 + seed * 2) + 0.6 * Math.sin(n.z * 9 + n.x * 7 + seed * 3) + 0.4 * Math.sin(n.y * 17 + n.z * 13)); v.multiplyScalar(k); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
const blobs = {};
let dotT = null;
export const dotMesh = (r, n) => {
  if (!dotT) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 17, 32, 32, 31); g.addColorStop(0, 'rgba(58,32,6,.75)'); g.addColorStop(1, 'rgba(58,32,6,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); x.fillStyle = '#ffc93c'; x.beginPath(); x.arc(32, 32, 20, 0, 7); x.fill(); dotT = new T.CanvasTexture(c); dotT.colorSpace = T.SRGBColorSpace; }
  const dm = new T.MeshBasicMaterial({ map: dotT, transparent: true, depthWrite: false, toneMapped: false }); dm.customProgramCacheKey = () => 'dot'; dm.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n{vec4 q=projectionMatrix*(mvPosition+vec4(0.,0.,.5,0.));gl_Position.z=q.z/q.w*gl_Position.w;}'); }; const m = new T.InstancedMesh(new T.PlaneGeometry(r * 3.2, r * 3.2).rotateX(-Math.PI / 2), dm, n); m.count = 0; m.frustumCulled = false; return m;
};
export const blob = (w, d, soft, a) => {
  const key = [w, d, soft].join(), pw = w + soft * 4, pd = d + soft * 4;
  if (!blobs[key]) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.shadowBlur = soft / Math.max(pw, pd) * 512; x.shadowColor = '#000'; x.shadowOffsetX = 600; x.fillRect(-600 + 128 - w / pw * 128, 128 - d / pd * 128, w / pw * 256, d / pd * 256); blobs[key] = new T.CanvasTexture(c); }
  const m = new T.Mesh(new T.PlaneGeometry(pw, pd), new T.MeshBasicMaterial({ map: blobs[key], transparent: true, opacity: a, depthWrite: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.02; m.renderOrder = 1; return m;
};
const restB = new T.Box3();
export const rested = (g, q1, key) => { const u = g.userData, c = u.rst || (u.rst = {}); if (c[key]) return c[key]; const p = g.position.clone(), q = g.quaternion.clone(), k = g.scale.clone(), size = (t) => { g.position.set(0, 0, 0); g.quaternion.copy(t); g.updateMatrixWorld(true); restB.setFromObject(g, true); return [restB.max.y - restB.min.y, restB.min.y]; }, a = size(q1), q2 = q1.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), Math.PI / 2)), b = size(q2), r = a[0] > b[0] * 1.25 ? { q: q2, y: 0.07 - b[1] } : { q: q1.clone(), y: 0.07 - a[1] }; g.position.copy(p); g.quaternion.copy(q); g.scale.copy(k); g.updateMatrixWorld(true); return (c[key] = r); };
