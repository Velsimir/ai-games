import * as THREE from 'three';
import { SUN_DIR, glsl, HAZE } from './style.js';

const STOPS = [0xffcf3f, 0xff9a3a, 0xff6b35, 0xe0607e, 0x6a5aa8, 0x2b2d42];
const STOP_T = [0.0, 0.14, 0.3, 0.5, 0.74, 1.0];

function gradFn() {
  let s = 'uniform vec3 uG[6];\nvec3 grad(float t) {\n';
  for (let i = 0; i < STOPS.length - 1; i++) {
    s += `  if (t < ${STOP_T[i + 1].toFixed(3)}) return mix(uG[${i}], uG[${i + 1}], (t - ${STOP_T[i].toFixed(3)}) / ${(STOP_T[i + 1] - STOP_T[i]).toFixed(3)});\n`;
  }
  return `${s}  return uG[${STOPS.length - 1}];\n}\n`;
}

const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  fog: false,
  uniforms: { uSun: { value: SUN_DIR.clone() }, uT: { value: 0 }, uG: { value: STOPS.map((c) => new THREE.Color(c)) } },
  vertexShader: `
    varying vec3 vDir;
    void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `
    uniform vec3 uSun; uniform float uT;
    varying vec3 vDir;
    ${gradFn()}
    float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
    float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.07 + vec2(11.3, 4.7); a *= 0.5; } return s; }
    float cloud(vec2 uv) { return fbm(vec2(uv.x * 1.6 + uT * 0.004, uv.y * 11.0)) - 0.2 * uv.y * 6.0; }
    void main() {
      vec3 d = normalize(vDir);
      float e = clamp(asin(clamp(d.y, -1.0, 1.0)) / 1.5708, 0.0, 1.0);
      float t = pow(e, 0.55);
      const float N = 12.0;
      float s = t * N;
      float i = floor(s);
      float f = fract(s);
      vec3 ca = grad((i + 0.5) / N);
      vec3 cb = grad(min((i + 1.5) / N, 1.0));
      vec2 gp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / 6.0;
      float rad = smoothstep(0.3, 1.0, f) * 0.78;
      vec3 col = mix(ca, cb, step(length(fract(gp) - 0.5), rad));

      float az = atan(d.x, d.z);
      vec2 uv = vec2(az * 2.4, e);
      float cl = cloud(uv);
      float band = smoothstep(0.02, 0.1, e) * (1.0 - smoothstep(0.55, 0.8, e));
      float m = step(0.33, cl) * band;
      float mUp = step(0.33, cloud(uv - vec2(0.0, 0.018))) * band;
      vec3 cc = mix(${glsl(0x4a2d5e)}, ${glsl(0x2b2d42)}, clamp(e * 1.4, 0.0, 1.0));
      float rim = m * (1.0 - mUp);
      float sunSide = pow(clamp(dot(normalize(d.xz), normalize(uSun.xz)) * 0.5 + 0.5, 0.0, 1.0), 2.0);
      cc = mix(cc, ${glsl(0xffcf3f)}, rim * (0.4 + 0.6 * sunSide));
      float lit = step(0.46, cloud(uv + vec2(0.0, 0.03)));
      cc = mix(cc, ${glsl(0xb04a6a)}, m * (1.0 - lit) * 0.6 * (0.3 + sunSide));
      col = mix(col, cc, m);

      float dd = dot(d, uSun);
      if (dd > 0.0) {
        vec3 up = abs(uSun.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(up, uSun));
        vec3 B = cross(uSun, T);
        vec2 q = vec2(dot(d, T), dot(d, B));
        float r = length(q);
        float a = atan(q.y, q.x);
        float lng = step(0.5, fract(a * 8.0 / 6.28318));
        float ray = step(0.5, fract(a * 16.0 / 6.28318)) * step(r, 0.11 + 0.08 * lng) * step(0.09, r);
        col = mix(col, ${glsl(0xffe27a)}, ray * 0.9);
        col = mix(col, ${glsl(0xffe27a)}, (1.0 - smoothstep(0.1, 0.3, r)) * 0.35);
        col = mix(col, ${glsl(0xb8381c)}, step(r, 0.075));
        col = mix(col, ${glsl(0xfff4b8)}, step(r, 0.062));
      }
      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
    }`,
});

function ridge(R, seed, base, peaks, maxH) {
  const N = 320;
  const rnd = (() => { let a = seed; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; })();
  const piles = [];
  for (let i = 0; i < peaks; i++) piles.push({ c: rnd() * Math.PI * 2, w: 0.12 + rnd() * 0.22, h: maxH * (0.35 + rnd() * 0.65) });
  const pos = [], crest = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    let h = base;
    for (const p of piles) {
      let d = Math.abs(a - p.c);
      d = Math.min(d, Math.PI * 2 - d);
      h = Math.max(h, base + p.h * Math.max(0, 1 - d / p.w));
    }
    h += (rnd() - 0.5) * 1.1 + Math.sin(a * 53) * 0.35;
    const x = Math.cos(a) * R, z = Math.sin(a) * R;
    pos.push(x, -4, z, x, h, z);
    crest.push(h, h);
    if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aCrest', new THREE.Float32BufferAttribute(crest, 1));
  g.setIndex(idx);
  return g;
}

function silMat(dark, haze, hazeH, rimAmt) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    fog: false,
    uniforms: { uSun: { value: SUN_DIR.clone() } },
    vertexShader: `
      attribute float aCrest;
      varying float vY; varying float vC; varying vec3 vP;
      void main() { vY = position.y; vC = aCrest; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform vec3 uSun;
      varying float vY; varying float vC; varying vec3 vP;
      void main() {
        vec3 col = mix(${glsl(haze)}, ${glsl(dark)}, smoothstep(-2.0, ${hazeH.toFixed(1)}, vY));
        float sunSide = pow(clamp(dot(normalize(vP.xz), normalize(uSun.xz)) * 0.5 + 0.5, 0.0, 1.0), 3.0);
        float rim = (1.0 - smoothstep(0.0, 1.3, vC - vY)) * sunSide * ${rimAmt.toFixed(2)};
        col = mix(col, ${glsl(0xff8a3a)}, rim);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
}

function strip(arr, ax, ay, bx, by, w) {
  const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1;
  const nx = (-dy / l) * w / 2, ny = (dx / l) * w / 2;
  arr.push(ax + nx, ay + ny, 0, ax - nx, ay - ny, 0, bx + nx, by + ny, 0, ax - nx, ay - ny, 0, bx - nx, by - ny, 0, bx + nx, by + ny, 0);
}

function quad(arr, x0, y0, x1, y1) {
  arr.push(x0, y0, 0, x1, y0, 0, x1, y1, 0, x0, y0, 0, x1, y1, 0, x0, y1, 0);
}

function craneGeo(sc) {
  const a = [];
  const H = 34;
  strip(a, -1.2, 0, -1.2, H, 0.45);
  strip(a, 1.2, 0, 1.2, H, 0.45);
  for (let y = 0; y < H; y += 3) {
    strip(a, -1.2, y, 1.2, y + 3, 0.28);
    strip(a, 1.2, y, -1.2, y + 3, 0.28);
    strip(a, -1.2, y, 1.2, y, 0.3);
  }
  strip(a, -14, H, 32, H, 0.5);
  strip(a, -14, H + 2.4, 32, H + 2.4, 0.4);
  for (let x = -14; x < 32; x += 3) { strip(a, x, H, x + 1.5, H + 2.4, 0.26); strip(a, x + 1.5, H + 2.4, x + 3, H, 0.26); }
  strip(a, 0, H + 11, 31, H + 2.4, 0.2);
  strip(a, 0, H + 11, -13, H + 2.4, 0.2);
  strip(a, -1.2, H, 0, H + 11, 0.4);
  strip(a, 1.2, H, 0, H + 11, 0.4);
  quad(a, -13, H - 3.6, -7, H);
  quad(a, -2, H - 4.4, 2.2, H - 0.6);
  quad(a, -1.8, H - 2.4, -0.4, H - 1.2);
  strip(a, 24, H, 24, 14, 0.14);
  strip(a, 24, 14, 22.2, 11.2, 0.12);
  strip(a, 24, 14, 25.8, 11.2, 0.12);
  const m = [];
  const N = 14;
  for (let i = 0; i < N; i++) {
    const t0 = (i / N) * Math.PI, t1 = ((i + 1) / N) * Math.PI;
    m.push(24, 11, 0, 24 + Math.cos(t0) * 3.2, 11 - Math.sin(t0) * 1.6, 0, 24 + Math.cos(t1) * 3.2, 11 - Math.sin(t1) * 1.6, 0);
  }
  strip(a, 20.8, 11.4, 27.2, 11.4, 0.5);
  const all = a.concat(m);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(all.map((v, i) => (i % 3 === 2 ? v : v * sc)), 3));
  const cr = new Float32Array(all.length / 3).fill(H * sc + 12);
  g.setAttribute('aCrest', new THREE.BufferAttribute(cr, 1));
  return g;
}

function stackGeo() {
  const a = [];
  quad(a, -3, 0, 3, 18);
  quad(a, -3.5, 14, 3.5, 18);
  quad(a, -6, 0, -3, 7);
  quad(a, 3, 0, 8, 5);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3));
  g.setAttribute('aCrest', new THREE.BufferAttribute(new Float32Array(a.length / 3).fill(18), 1));
  return g;
}

export function createSky(scene) {
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), skyMat);
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);
  const far = new THREE.Mesh(ridge(112, 7, 3, 16, 16), silMat(0x6b5486, 0xd9806a, 22, 0.5));
  const near = new THREE.Mesh(ridge(64, 21, 3.5, 12, 15), silMat(0x2f2540, 0x8a5575, 18, 1));
  far.frustumCulled = false;
  near.frustumCulled = false;
  scene.add(far, near);
  const sunAng = Math.atan2(SUN_DIR.z, SUN_DIR.x);
  const mat = silMat(0x261e36, 0x9a5a70, 40, 0.6);
  const put = (geo, R, ang, mt) => {
    const m = new THREE.Mesh(geo, mt);
    m.position.set(Math.cos(ang) * R, 0, Math.sin(ang) * R);
    m.lookAt(0, 0, 0);
    m.frustumCulled = false;
    scene.add(m);
  };
  put(craneGeo(1), 82, sunAng + 0.42, mat);
  put(craneGeo(0.7), 108, sunAng - 0.62, silMat(0x4a3a62, 0xd9806a, 34, 0.5));
  put(stackGeo(), 90, sunAng + 1.9, silMat(0x3a2c4c, 0xa8607a, 20, 0.5));
  return {
    setSpread(k) { far.scale.setScalar(k); near.scale.setScalar(k); },
    setStops(list) { list.forEach((c, i) => skyMat.uniforms.uG.value[i].set(c)); },
    update(camPos, t) {
      sky.position.copy(camPos);
      skyMat.uniforms.uT.value = t;
    },
  };
}
