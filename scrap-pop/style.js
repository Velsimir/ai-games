import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { PALETTE } from './config.js';

export const INK = 0x14101f;
export const HAZE = 0xe8905a;
export const SUN_DIR = new THREE.Vector3(-0.5, 0.2, -0.84).normalize();
const clamp = THREE.MathUtils.clamp;

export const U = {
  uRes: { value: new THREE.Vector2(1280, 720) },
  uPx: { value: 2.2 },
  uDot: { value: 5 },
  uInk: { value: new THREE.Color(INK) },
  uHaze: { value: new THREE.Color(HAZE) },
};

export const glsl = (hex) => {
  const c = new THREE.Color(hex);
  return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`;
};

const TOON_PARS = `
uniform float uDot;
vec3 getGradientIrradiance(vec3 normal, vec3 lightDirection) {
  float d = dot(normal, lightDirection);
  float f = fwidth(d) + 0.001;
  float a = smoothstep(-0.05 - f, -0.05 + f, d);
  float b = smoothstep(0.5 - f, 0.5 + f, d);
  return vec3(0.5 * a + 0.5 * b);
}
`;

const HALF = `
{
  float lo = dot(outgoingLight, vec3(0.3333));
  float ld = dot(diffuseColor.rgb, vec3(0.3333)) + 0.0001;
  float inSh = 1.0 - smoothstep(0.55, 0.68, lo / ld);
  vec2 gp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / uDot;
  float dm = step(length(fract(gp) - 0.5), 0.34 * inSh + 0.0001) * inSh;
  outgoingLight = mix(outgoingLight, outgoingLight * vec3(0.5, 0.46, 0.7), dm * DOTAMT);
}
`;

const BALL = `
{
  vec3 V = normalize(vViewPosition);
  float fr = 1.0 - abs(dot(normal, V));
  float hl = smoothstep(0.95, 0.962, dot(normal, normalize(vec3(-0.5, 0.62, 0.6))));
  outgoingLight = mix(outgoingLight, vec3(1.0), hl * 0.92);
  outgoingLight = mix(outgoingLight, uInk, smoothstep(0.5, 0.56, fr));
}
`;

export function toon(o = {}) {
  const m = new THREE.MeshToonMaterial({
    color: o.color ?? 0xffffff,
    vertexColors: !!o.vc,
    emissive: o.emissive ?? 0x000000,
    emissiveIntensity: o.ei ?? 1,
    transparent: !!o.transparent,
    opacity: o.opacity ?? 1,
    depthWrite: o.depthWrite ?? true,
  });
  const ball = !!o.ball;
  const amt = ball ? '0.3' : '0.85';
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uDot = U.uDot;
    sh.uniforms.uInk = U.uInk;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <gradientmap_pars_fragment>', TOON_PARS + (ball ? 'uniform vec3 uInk;\n' : ''))
      .replace('#include <opaque_fragment>', HALF.replace('DOTAMT', amt) + (ball ? BALL : '') + '#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => (ball ? 'toonB' : 'toon');
  return m;
}

export const hullMat = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  uniforms: { uPx: U.uPx, uRes: U.uRes, uInk: U.uInk, uHaze: U.uHaze },
  vertexShader: `
    uniform float uPx; uniform vec2 uRes;
    varying float vD;
    void main() {
      vec4 p = vec4(position, 1.0);
      vec3 n0 = normal;
      #ifdef USE_INSTANCING
        p = instanceMatrix * p;
        n0 = mat3(instanceMatrix) * n0;
      #endif
      vec4 c = projectionMatrix * modelViewMatrix * p;
      vec3 n = normalMatrix * n0;
      vec2 d = (projectionMatrix * vec4(n, 0.0)).xy;
      float l = length(d);
      d = l > 1e-5 ? d / l : vec2(0.0);
      float px = uPx * clamp(14.0 / max(c.w, 0.1), 0.5, 1.4);
      c.xy += d * px * 2.0 / uRes * c.w;
      vD = c.w;
      gl_Position = c;
    }`,
  fragmentShader: `
    uniform vec3 uInk; uniform vec3 uHaze;
    varying float vD;
    void main() {
      gl_FragColor = vec4(mix(uInk, uHaze * 0.45, clamp((vD - 30.0) / 90.0, 0.0, 0.6)), 1.0);
      #include <colorspace_fragment>
    }`,
});

const mkGlass = (horiz) => new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  uniforms: { uInk: U.uInk },
  defines: { HORIZ: horiz ? 1 : 0 },
  vertexShader: `
    varying vec3 vN; varying vec3 vV;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vN = normalMatrix * normal;
      vV = -mv.xyz;
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `
    uniform vec3 uInk;
    varying vec3 vN; varying vec3 vV;
    void main() {
      vec3 N = normalize(vN);
      vec3 V = normalize(vV);
      float fr = 1.0 - abs(dot(N, V));
      if (!gl_FrontFacing) {
        vec3 back = vec3(0.012, 0.01, 0.03);
        gl_FragColor = vec4(back, 0.58 - 0.2 * fr);
      } else {
        #if HORIZ
          float s = N.y;
        #else
          float s = -N.x;
        #endif
        float st = step(0.42, s) * step(s, 0.58) + step(0.66, s) * step(s, 0.7);
        float edge = smoothstep(0.78, 0.92, fr);
        vec3 col = mix(vec3(0.75, 0.9, 1.0), uInk, edge);
        float a = max(max(st * 0.75, edge * 0.95), smoothstep(0.55, 0.8, fr) * 0.32);
        gl_FragColor = vec4(mix(col, vec3(1.0), st * 0.8), a);
      }
      #include <colorspace_fragment>
    }`,
});
export const glassV = mkGlass(false);
export const glassH = mkGlass(true);

export const ballMats = PALETTE.map((c) => toon({ color: c, emissive: c, ei: 0.3, ball: true }));
export const ballHiMats = PALETTE.map((c) => toon({ color: c, emissive: c, ei: 1.3, ball: true }));
export const projMats = PALETTE.map((c) => toon({ color: c, emissive: c, ei: 0.6, ball: true }));
export const magMats = PALETTE.map((c) => toon({ color: c, emissive: c, ei: 0.3, ball: true }));
export const magHiMats = PALETTE.map((c) => toon({ color: c, emissive: c, ei: 0.9, ball: true }));
export const ghostMats = PALETTE.map((c) => toon({ color: c, emissive: c, ei: 0.8, ball: true, transparent: true, opacity: 0.62, depthWrite: false }));
export const ghostFullMat = toon({ color: 0x888888, emissive: 0x444444, ball: true, transparent: true, opacity: 0.5, depthWrite: false });

export const vcMat = () => toon({ vc: true });

const tM = new THREE.Matrix4(), tQ = new THREE.Quaternion(), tE = new THREE.Euler(), tV = new THREE.Vector3(), tS = new THREE.Vector3();
const tC = new THREE.Color(), tR = new THREE.Color(), tB = new THREE.Color();
const hsh = (x, y, z) => { const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return n - Math.floor(n); };
const sm = (t) => t * t * (3 - 2 * t);
export function vnoise(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const fx = sm(x - ix), fy = sm(y - iy), fz = sm(z - iz);
  const l = (a, b, t) => a + (b - a) * t;
  return l(
    l(l(hsh(ix, iy, iz), hsh(ix + 1, iy, iz), fx), l(hsh(ix, iy + 1, iz), hsh(ix + 1, iy + 1, iz), fx), fy),
    l(l(hsh(ix, iy, iz + 1), hsh(ix + 1, iy, iz + 1), fx), l(hsh(ix, iy + 1, iz + 1), hsh(ix + 1, iy + 1, iz + 1), fx), fy),
    fz,
  );
}

export function bake(geo, color, o = {}) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const p = o.p ?? [0, 0, 0], r = o.r ?? [0, 0, 0], s = o.s ?? [1, 1, 1];
  tM.compose(tV.set(p[0], p[1], p[2]), tQ.setFromEuler(tE.set(r[0], r[1], r[2])), tS.set(s[0], s[1], s[2]));
  g.applyMatrix4(tM);
  const pos = g.attributes.position;
  const n = pos.count;
  if (o.dent) {
    for (let i = 0; i < n; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      pos.setXYZ(i, x + (vnoise(x * 3 + 5, y * 3, z * 3) - 0.5) * o.dent, y + (vnoise(x * 3, y * 3 + 7, z * 3) - 0.5) * o.dent, z + (vnoise(x * 3, y * 3, z * 3 + 11) - 0.5) * o.dent);
    }
    if (o.flat) g.computeVertexNormals();
  }
  const col = new Float32Array(n * 3);
  tB.set(color);
  tR.set(o.rustColor ?? 0x9a4a24);
  const jit = o.jit ?? 0.1, rust = o.rust ?? 0, seed = o.seed ?? 0, grime = o.grime ?? 0;
  for (let i = 0; i < n; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    if (o.fn) tC.set(o.fn(x, y, z)); else tC.copy(tB);
    tC.multiplyScalar(1 + jit * (vnoise(x * 4 + seed, y * 4, z * 4) * 2 - 1));
    if (rust > 0) {
      const w = rust * clamp((vnoise(x * 1.9 + seed * 3.1, y * 1.9 + 9, z * 1.9) - 0.5) / 0.12, 0, 1);
      tC.lerp(tR, w);
    }
    if (grime > 0) tC.multiplyScalar(1 - grime * clamp(1 - y / (o.grimeH ?? 1.2), 0, 1));
    col[i * 3] = tC.r; col[i * 3 + 1] = tC.g; col[i * 3 + 2] = tC.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

export class Builder {
  constructor() { this.fills = []; this.hulls = []; }
  add(geo, color, o = {}) {
    const g = bake(geo, color, o);
    this.fills.push(g);
    if (o.hull !== false) {
      const h = new THREE.BufferGeometry();
      h.setAttribute('position', g.getAttribute('position'));
      this.hulls.push(h);
    }
    return this;
  }
  addHull(geo, o = {}) {
    const g = bake(geo, 0xffffff, o);
    const h = new THREE.BufferGeometry();
    h.setAttribute('position', g.getAttribute('position'));
    this.hulls.push(h);
    return this;
  }
  build() {
    const fill = mergeGeometries(this.fills);
    const hg = mergeGeometries(this.hulls);
    const merged = mergeVertices(hg, 0.002);
    merged.computeVertexNormals();
    fill.computeBoundingSphere();
    merged.computeBoundingSphere();
    this.fills.forEach((g) => g.dispose());
    return { fill, hull: merged };
  }
}

export function inkGroup(parts, mat, hull = true) {
  const g = new THREE.Group();
  const f = new THREE.Mesh(parts.fill, mat);
  g.add(f);
  let h = null;
  if (hull) { h = new THREE.Mesh(parts.hull, hullMat); g.add(h); }
  g.userData.fill = f;
  g.userData.hull = h;
  return g;
}

export function rrShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export function extrude(shape, depth, bev = 0.02, seg = 6) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: Math.max(0.001, depth - bev * 2), bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: seg });
  g.translate(0, 0, -(depth - bev * 2) / 2);
  return g;
}

export function rbox(w, h, d, r = 0.05) {
  return extrude(rrShape(Math.max(0.01, w - 2 * r), Math.max(0.01, h - 2 * r), Math.min(r * 0.8, 0.2)), d, r, 3);
}

export function lathe(pts, seg = 16) {
  return new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
}

export function tube(pts, r, seg = 24, rad = 6) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]))), seg, r, rad, false);
}

export const lights = {
  amb: new THREE.AmbientLight(0xa8b4e0, 0.48 * Math.PI),
  key: new THREE.DirectionalLight(0xfff0c8, 0.5 * Math.PI),
  sun: new THREE.DirectionalLight(0xff8a4a, 0.24 * Math.PI),
};

export function initStyle(scene) {
  scene.children.filter((c) => c.isLight).forEach((c) => scene.remove(c));
  scene.fog = new THREE.Fog(HAZE, 22, 110);
  scene.add(lights.amb, lights.key, lights.sun);
  lights.sun.position.copy(SUN_DIR).multiplyScalar(10);
}

export function setMood(scene, m) {
  scene.fog.near = m.near ?? 22;
  scene.fog.far = m.far ?? 110;
  scene.fog.color.set(m.fog);
  U.uHaze.value.set(m.fog);
  lights.amb.color.set(m.amb);
  lights.key.color.set(m.key);
  lights.sun.color.set(m.sun);
}

const kv = new THREE.Vector3();
export function styleFrame(renderer, yaw) {
  renderer.getDrawingBufferSize(U.uRes.value);
  const pr = renderer.getPixelRatio();
  const hs = clamp(innerHeight / 800, 0.8, 1.6);
  U.uPx.value = 2.0 * pr * hs;
  U.uDot.value = 4.6 * pr * clamp(hs, 0.8, 1.3);
  kv.set(-0.5, 0.8, 0.65).normalize();
  kv.applyAxisAngle(THREE.Object3D.DEFAULT_UP, yaw);
  lights.key.position.copy(kv).multiplyScalar(10);
}
