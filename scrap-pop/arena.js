import * as THREE from 'three';
import { Builder, inkGroup, vcMat, rbox, rrShape, lathe, glsl, U, SUN_DIR } from './style.js';

const PI = Math.PI;

const groundMat = new THREE.ShaderMaterial({
  fog: true,
  uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uDot: U.uDot, uSun: { value: SUN_DIR.clone() } }]),
  vertexShader: `
    varying vec3 vW;
    #include <fog_pars_vertex>
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0);
      vW = w.xyz;
      vec4 mvPosition = viewMatrix * w;
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,
  fragmentShader: `
    uniform float uDot; uniform vec3 uSun;
    varying vec3 vW;
    #include <fog_pars_fragment>
    float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
    float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 3; i++) { s += a * vn(p); p = p * 2.03 + vec2(17.3, 9.1); a *= 0.5; } return s; }
    void main() {
      vec2 p = vW.xz;
      float tone = fbm(p * 0.33) * 0.65 + fbm(p * 1.9) * 0.35;
      vec3 col = tone < 0.4 ? ${glsl(0x4a3a36)} : tone < 0.56 ? ${glsl(0x6b5648)} : ${glsl(0x8a7160)};
      vec2 gp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (uDot * 1.1);
      float dk = step(length(fract(gp) - 0.5), 0.3) * step(tone, 0.4);
      col = mix(col, col * vec3(0.55, 0.5, 0.7), dk);
      float mud = fbm(p * 0.55 + 40.0);
      col = mix(col, ${glsl(0x3a2c2c)}, step(0.58, mud));
      col = mix(col, ${glsl(0x14101f)}, 1.0 - smoothstep(0.004, 0.009, abs(mud - 0.58)));
      float rs = fbm(p * 0.45 + 90.0);
      col = mix(col, ${glsl(0xa8512c)}, step(0.64, rs) * 0.85);
      float cr = fbm(p * 0.8 + 300.0);
      col = mix(col, ${glsl(0x2a2024)}, 1.0 - smoothstep(0.0035, 0.008, abs(cr - 0.5)));
      float o = fbm(p * 0.27 + 200.0);
      if (o > 0.625) {
        vec3 oc = ${glsl(0x120f1f)};
        if (o < 0.65) oc = ${glsl(0x4a3a78)};
        else if (o < 0.675) oc = ${glsl(0x2a7f86)};
        else if (o < 0.7) oc = ${glsl(0x1d1633)};
        float o2 = fbm((p + normalize(uSun.xz) * 0.6) * 0.27 + 200.0);
        oc = mix(oc, ${glsl(0xff9a3a)}, step(o, 0.8) * (1.0 - step(0.625, o2)) * 0.9 * step(0.7, o));
        col = oc;
        col = mix(col, ${glsl(0x14101f)}, 1.0 - smoothstep(0.003, 0.008, abs(o - 0.625)));
      }
      vec2 cell = floor(p * 7.0);
      float pb = step(0.9, h2(cell)) * step(length(fract(p * 7.0) - 0.5), 0.16);
      col = mix(col, ${glsl(0x2a2024)}, pb);
      col *= mix(0.9, 1.12, clamp(dot(normalize(p + 0.001), normalize(uSun.xz)) * 0.5 + 0.5, 0.0, 1.0));
      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`,
});

groundMat.uniforms.uDot = U.uDot;


function waveGeo(w, h, t, periods, amp) {
  const s = new THREE.Shape();
  const n = periods * 4;
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w - w / 2;
    const y = Math.sin((i / n) * periods * PI * 2) * amp;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  for (let i = n; i >= 0; i--) {
    const x = (i / n) * w - w / 2;
    s.lineTo(x, Math.sin((i / n) * periods * PI * 2) * amp - t);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 1 });
  g.rotateX(-PI / 2);
  return g;
}

const CAR_COLS = [0xa8452e, 0x4f8a8b, 0xd9a441, 0x5a6f8c, 0xcfc7b4, 0x7a3b52];
const DRUM_COLS = [0xb2362a, 0x2f5f9e, 0xc99a2e, 0x4a7c59, 0xb8b2a0];
const CONT_COLS = [0x3f6f8c, 0xa8452e, 0x6a8a5a, 0xc99a2e];

function carShape(L) {
  const s = new THREE.Shape();
  s.moveTo(-L / 2, 0);
  s.lineTo(L / 2, 0);
  s.lineTo(L / 2, 0.26);
  s.lineTo(L * 0.3, 0.36);
  s.lineTo(L * 0.13, 0.62);
  s.lineTo(-L * 0.2, 0.62);
  s.lineTo(-L * 0.33, 0.36);
  s.lineTo(-L / 2, 0.28);
  s.lineTo(-L / 2, 0);
  return s;
}

const winShape = (L) => {
  const sh = new THREE.Shape();
  sh.moveTo(-L * 0.17, 0.4); sh.lineTo(-L * 0.08 - 0.02, 0.58); sh.lineTo(L * 0.1, 0.58); sh.lineTo(L * 0.2, 0.4);
  return new THREE.ShapeGeometry(sh);
};

function addCar(b, x, y, z, L, W, ry, col, seed) {
  const g = new THREE.ExtrudeGeometry(carShape(L), { depth: W - 0.12, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 1, curveSegments: 3 });
  g.translate(0, 0, -(W - 0.12) / 2);
  b.add(g, col, { p: [x, y, z], r: [0, ry, 0], rust: 0.8, seed, jit: 0.12, grime: 0.3, grimeH: 0.5, dent: 0.07, flat: true });
  const c = Math.cos(ry), s = Math.sin(ry);
  const at = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
  const win = winShape(L);
  [-1, 1].forEach((sd) => {
    const [wx, wz] = at(0, sd * (W / 2 + 0.003));
    b.add(win, 0x1f2338, { p: [wx, y, wz], r: [0, ry + (sd < 0 ? PI : 0), 0], hull: false, jit: 0, rust: 0 });
    [-0.31, 0.31].forEach((k) => {
      const [tx, tz] = at(k * L, sd * (W / 2 - 0.02));
      b.add(new THREE.TorusGeometry(0.17, 0.085, 5, 9), 0x2a2a34, { p: [tx, y + 0.1, tz], r: [0, ry, 0], jit: 0.2, hull: false });
    });
  });
}

function addDrum(b, x, y, z, col, seed) {
  const pts = [[0.001, 0], [0.31, 0], [0.36, 0.04], [0.36, 0.3], [0.335, 0.34], [0.36, 0.38], [0.36, 0.58], [0.335, 0.62], [0.36, 0.66], [0.36, 0.9], [0.31, 0.95], [0.001, 0.95]];
  b.add(lathe(pts, 10), col, { p: [x, y, z], rust: 0.6, seed, jit: 0.1, fn: (px, py) => (((py - y) > 0.4 && (py - y) < 0.52) ? 0xe9e4d0 : col) });
}

function addWindows(b, x, z, along, W, L, y, n, h) {
  const sh = rrShape(0.5, h, 0.06);
  const frame = new THREE.ShapeGeometry(sh);
  const glass = new THREE.ShapeGeometry(rrShape(0.4, h - 0.1, 0.05));
  [-1, 1].forEach((sd) => {
    for (let k = 0; k < n; k++) {
      const t = (k - (n - 1) / 2) * (L / n);
      const px = along ? x + sd * (W / 2 + 0.012) : x + t;
      const pz = along ? z + t : z + sd * (W / 2 + 0.012);
      const ry = along ? (sd > 0 ? PI / 2 : -PI / 2) : (sd > 0 ? 0 : PI);
      b.add(frame, 0xe6dcc0, { p: [px, y, pz], r: [0, ry, 0], hull: false, jit: 0 });
      b.add(glass, 0x1f2a44, { p: [px + (along ? sd * 0.004 : 0), y, pz + (along ? 0 : sd * 0.004)], r: [0, ry, 0], hull: false, jit: 0 });
    }
  });
}

export function addContainer(b, x, z, along, W, L, H, y0, col, seed, windows) {
  const cg = rbox(W, H, L, 0.07);
  b.add(cg.rotateY(along ? 0 : PI / 2), col, { p: [x, y0 + H / 2, z], rust: 0.7, seed, jit: 0.1, grime: 0.3 });
  const rib = new THREE.CylinderGeometry(0.03, 0.03, H - 0.2, 4);
  const nRib = Math.floor(L / 0.34);
  [-1, 1].forEach((sd) => {
    for (let k = 0; k < nRib; k++) {
      const t = (k - (nRib - 1) / 2) * 0.34;
      b.add(rib, 0x2f4d63, { p: [along ? x + sd * (W / 2 + 0.005) : x + t, y0 + H / 2, along ? z + t : z + sd * (W / 2 + 0.005)], jit: 0.1, rust: 0.4, seed: k, hull: false });
    }
  });
  if (windows) addWindows(b, x, z, along, W, L, y0 + H * 0.58, 3, 0.4);
}

export function buildCover(b, o, i) {
  const { x, z, w, d } = o;
  const seed = i * 7 + 1;
  const kind = o.style;
  b.add(new THREE.CircleGeometry(Math.max(w, d) * 0.62, 8).rotateX(-PI / 2), 0x2a2024, { p: [x, 0.015, z], hull: false, jit: 0 });
  const along = w >= d;
  const L = (along ? w : d), W = (along ? d : w);
  if (kind === 'cars') {
    for (let k = 0; k < 3; k++) addCar(b, x + (k - 1) * 0.04, k * 0.7 + 0.02, z + (k === 1 ? 0.04 : 0), L + 0.1 - k * 0.15, W + 0.05, (along ? 0 : PI / 2) + (k - 1) * 0.04, CAR_COLS[(i + k * 2) % CAR_COLS.length], seed + k);
  } else if (kind === 'drums') {
    const n = Math.round(w / 0.8);
    for (let ix = 0; ix < n; ix++) for (let iz = 0; iz < n; iz++) {
      const px = x + (ix - (n - 1) / 2) * 0.8, pz = z + (iz - (n - 1) / 2) * 0.8;
      addDrum(b, px, 0, pz, DRUM_COLS[(ix * 2 + iz + i) % 5], seed + ix * 3 + iz);
      addDrum(b, px, 0.95, pz, DRUM_COLS[(ix + iz * 2 + i + 1) % 5], seed + 11 + ix + iz);
    }
    b.add(new THREE.TorusGeometry(0.34, 0.15, 5, 10).rotateX(PI / 2), 0x34343e, { p: [x, 1.98, z], jit: 0.2 });
  } else if (kind === 'tires') {
    for (let ix = 0; ix < 2; ix++) for (let iz = 0; iz < 2; iz++) {
      const px = x + (ix - 0.5) * 1.0, pz = z + (iz - 0.5) * 1.0;
      for (let k = 0; k < 6; k++) b.add(new THREE.TorusGeometry(0.34, 0.17, 5, 10).rotateX(PI / 2), 0x34343e, { p: [px + (((k * 7 + ix) % 3) - 1) * 0.02, 0.17 + k * 0.34, pz], jit: 0.25, seed: seed + k + ix * 5, hull: false });
      b.addHull(new THREE.CylinderGeometry(0.5, 0.5, 2.04, 9), { p: [px, 1.02, pz] });
    }
  } else if (kind === 'container') {
    addContainer(b, x, z, !along, W, L, 1.35, 0, CONT_COLS[i % 4], seed, true);
    const lg = !along;
    addCar(b, x, 1.39, z, Math.min(L, 2.6), Math.min(W, 1.15), (lg ? PI / 2 : 0) + 0.08, CAR_COLS[(i + 3) % CAR_COLS.length], seed + 40);
  } else if (kind === 'press') {
    const baseH = 0.7;
    b.add(rbox(L, baseH, W, 0.06), 0x4a5163, { p: [x, baseH / 2, z], rust: 0.5, seed, grime: 0.3 });
    const scrap = [0xa8452e, 0x4f8a8b, 0xd9a441, 0x5a6f8c];
    b.add(rbox(L * 0.34, 1.0, W * 0.8, 0.1), 0x7a6a50, { p: [x, baseH + 0.5, z], rust: 0.9, seed: seed + 2, dent: 0.12, flat: true, fn: (px, py) => scrap[Math.floor(py * 6) % 4] });
    [-1, 1].forEach((sd) => b.add(new THREE.CylinderGeometry(0.1, 0.1, 2.2 - baseH, 6), 0xe9b92f, { p: [x + sd * L * 0.4, baseH + (2.2 - baseH) / 2, z], rust: 0.3, seed: sd + 4, fn: (px, py) => (Math.floor(py * 5) % 2 ? 0xe9b92f : 0x2b2d42) }));
    b.add(rbox(L * 0.88, 0.32, W * 0.9, 0.05), 0x3a4152, { p: [x, 2.04, z], rust: 0.4, seed });
    b.add(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 8), 0xd8dde3, { p: [x, 1.7, z] });
    b.add(new THREE.CylinderGeometry(0.38, 0.38, 0.12, 10), 0x4a5163, { p: [x, 1.5, z] });
  } else {
    addContainer(b, x, z, !along, W, L, 1.0, 0, 0x8a4a3a, seed, false);
    const cabW = Math.min(W, 1.0), cabL = Math.min(L, 1.5);
    const cy = 1.0 + 0.55;
    b.add(rbox(along ? cabL : cabW, 1.1, along ? cabW : cabL, 0.08), 0xd9a441, { p: [x + (along ? -L * 0.2 : 0), cy, z + (along ? 0 : -L * 0.2)], rust: 0.5, seed: seed + 3, grime: 0.2 });
    const gx = x + (along ? -L * 0.2 + cabL / 2 + 0.005 : 0), gz = z + (along ? 0 : -L * 0.2 + cabL / 2 + 0.005);
    const ry = along ? PI / 2 : 0;
    b.add(new THREE.ShapeGeometry(rrShape(0.8, 0.6, 0.08)), 0x1f2a44, { p: [gx, cy + 0.1, gz], r: [0, ry, 0], hull: false, jit: 0 });
    b.add(new THREE.ShapeGeometry(rrShape(0.8, 0.6, 0.08)), 0x1f2a44, { p: [gx - (along ? cabL + 0.01 : 0), cy + 0.1, gz - (along ? 0 : cabL + 0.01)], r: [0, ry + PI, 0], hull: false, jit: 0 });
    b.add(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 5).rotateZ(along ? 0 : PI / 2).rotateX(along ? PI / 2 : 0), 0x2a2a34, { p: [x + (along ? -L * 0.2 : 0), cy + 0.75, z + (along ? 0 : -L * 0.2)], hull: false });
  }
}

export function buildFence(A) {
  const sides = [new Builder(), new Builder(), new Builder(), new Builder()];
  const edge = A - 0.3;
  let seed = 3;
  const pw = 2.0;
  const n = Math.round((A * 2) / pw);
  const cols = [0x7d8088, 0x6a7a80, 0x8a5a44, 0x7a6e58, 0x8c7a4a, 0x66705e];
  for (let side = 0; side < 4; side++) {
    const b = sides[side];
    const ang = (side * PI) / 2;
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) * pw - A;
      const h = 3.0 + ((k * 37 + side * 11) % 7) * 0.13;
      const col = cols[(k * 3 + side) % cols.length];
      const lean = (((k * 13 + side) % 5) - 2) * 0.008;
      const x = side === 0 ? t : side === 1 ? edge : side === 2 ? -t : -edge;
      const z = side === 0 ? edge : side === 1 ? -t : side === 2 ? -edge : t;
      b.add(waveGeo(pw - 0.02, h, 0.05, 3, 0.05), col, { p: [x, 0, z], r: [lean, -ang + PI, 0], rust: 0.85, seed: seed++, jit: 0.1, grime: 0.45, grimeH: 1.8, hull: false });
      const horiz = side % 2 === 0;
      b.addHull(new THREE.BoxGeometry(horiz ? pw - 0.02 : 0.12, h, horiz ? 0.12 : pw - 0.02), { p: [x, h / 2, z] });
      if (k % 4 === 0) {
        const bx = side === 0 ? x - pw / 2 : side === 1 ? x : side === 2 ? x + pw / 2 : x;
        const bz = side === 0 ? z : side === 1 ? z + pw / 2 : side === 2 ? z : z - pw / 2;
        const inward = side === 0 ? [0, -0.25] : side === 1 ? [-0.25, 0] : side === 2 ? [0, 0.25] : [0.25, 0];
        b.add(new THREE.CylinderGeometry(0.09, 0.1, h + 0.5, 6), 0x3a3f4d, { p: [bx + inward[0], (h + 0.5) / 2, bz + inward[1]], rust: 0.5, seed: k });
        b.add(new THREE.SphereGeometry(0.13, 6, 4), 0x3a3f4d, { p: [bx + inward[0], h + 0.5, bz + inward[1]], jit: 0.15, hull: false });
      }
    }
  }
  return sides;
}

export function createGround(A) {
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), groundMat);
  ground.rotation.x = -PI / 2;
  return ground;
}
