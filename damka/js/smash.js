import * as THREE from 'three';
import { Gaze } from './eyes.js';

const LIFE = 1.9, THICK = 0.035;
const bend = (x, y, z) => [x + 0.07 * Math.sin(y * 9) + 0.035 * Math.sin(z * 23 + 1), y + 0.07 * Math.sin(z * 9) + 0.035 * Math.sin(x * 23 + 1), z + 0.07 * Math.sin(x * 9) + 0.035 * Math.sin(y * 23 + 1)];
const frame = () => new Promise((r) => { requestAnimationFrame(r); setTimeout(r, 40); });
export const pieces = async (g, seeds, yaw, budget = 2) => {
  let due = performance.now() + budget;
  const rest = async () => { await frame(); due = performance.now() + budget; };
  const I = g.index.array, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, [scale, base] = seeds, ns = (seeds.length - 2) / 3, c = Math.cos(yaw), s = Math.sin(yaw), far = new Float32Array(P.count * ns), cell = new Uint8Array(P.count);
  for (let i = 0; i < P.count; i++) {
    if (i % 32 === 0 && performance.now() > due) await rest();
    const X = P.getX(i), Z = P.getZ(i), w = bend((X * c - Z * s) / scale, P.getY(i) / scale + base, (X * s + Z * c) / scale);
    let best = Infinity;
    for (let k = 0; k < ns; k++) {
      const d = (far[i * ns + k] = (w[0] - seeds[2 + k * 3]) ** 2 + (w[1] - seeds[3 + k * 3]) ** 2 + (w[2] - seeds[4 + k * 3]) ** 2);
      if (d < best) { best = d; cell[i] = k; }
    }
  }
  const pos = [], nor = [], uv = [], own = [], mid = Array.from({ length: ns }, () => [0, 0, 0, 0]);
  const vert = (i) => [P.getX(i), P.getY(i), P.getZ(i), N.getX(i), N.getY(i), N.getZ(i), U.getX(i), U.getY(i)];
  const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
  const put = (v, deep, n, k, raw) => { pos.push(v[0] - v[3] * deep, v[1] - v[4] * deep, v[2] - v[5] * deep); nor.push(...n); uv.push(v[6], v[7]); own.push(k, raw); };
  const tri = (a, b, d, k) => {
    for (const v of [a, b, d]) { put(v, 0, v.slice(3, 6), k, 0); const m = mid[k]; m[0] += v[0]; m[1] += v[1]; m[2] += v[2]; m[3]++; }
    for (const v of [a, d, b]) put(v, THICK, [-v[3], -v[4], -v[5]], k, 1);
  };
  const poly = (list, k) => { for (let i = 1; i < list.length - 1; i++) tri(list[0], list[i], list[i + 1], k); };
  const wall = (a, b, k) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], n = [a[4] * e[2] - a[5] * e[1], a[5] * e[0] - a[3] * e[2], a[3] * e[1] - a[4] * e[0]], l = Math.hypot(...n) || 1, m = n.map((v) => -v / l);
    for (const [v, d] of [[a, 0], [a, THICK], [b, 0], [b, 0], [a, THICK], [b, THICK]]) put(v, d, m, k, 1);
  };
  const cross = (i, j) => { const a = cell[i], b = cell[j], f = far[i * ns + a] - far[i * ns + b], h = far[j * ns + a] - far[j * ns + b]; return mix(vert(i), vert(j), Math.min(0.999, Math.max(0.001, f / (f - h || -1e-9)))); };
  for (let t = 0; t < I.length; t += 3) {
    if (t % 48 === 0 && performance.now() > due) await rest();
    const q = [I[t], I[t + 1], I[t + 2]], k = q.map((i) => cell[i]);
    if (k[0] === k[1] && k[1] === k[2]) { tri(vert(q[0]), vert(q[1]), vert(q[2]), k[0]); continue; }
    if (k[0] !== k[1] && k[1] !== k[2] && k[0] !== k[2]) {
      const e = [0, 1, 2].map((i) => cross(q[i], q[(i + 1) % 3])), o = mix(mix(e[0], e[1], 0.5), e[2], 1 / 3);
      for (let i = 0; i < 3; i++) { const l = e[(i + 2) % 3]; poly([vert(q[i]), e[i], o, l], k[i]); wall(e[i], o, k[i]); wall(o, l, k[i]); }
      continue;
    }
    const x = k[0] === k[1] ? 2 : k[1] === k[2] ? 0 : 1, A = q[x], B = q[(x + 1) % 3], D = q[(x + 2) % 3], l = cross(A, B), r = cross(A, D);
    tri(vert(A), l, r, cell[A]);
    poly([l, vert(B), vert(D), r], cell[B]);
    wall(l, r, cell[A]);
    wall(r, l, cell[B]);
  }
  await rest();
  const count = own.length / 2, heart = new Float32Array(count * 3), luck = new Float32Array(count * 2), dice = mid.map(() => Math.random());
  for (let i = 0; i < count; i++) {
    if (i % 256 === 0 && performance.now() > due) await rest();
    const k = own[i * 2], m = mid[k];
    heart.set([m[0] / m[3], m[1] / m[3], m[2] / m[3]], i * 3);
    luck.set([dice[k], own[i * 2 + 1]], i * 2);
  }
  const o = new THREE.BufferGeometry();
  for (const [name, list, size] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['heart', heart, 3], ['luck', luck, 2]]) { await rest(); o.setAttribute(name, new THREE.BufferAttribute(list instanceof Float32Array ? list : new Float32Array(list), size)); }
  return o;
};

export class Smash {
  constructor(scene, material) {
    this.time = { value: 0 };
    this.tall = { value: 1 };
    this.m = material;
    material.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { smashT: this.time, tall: this.tall });
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        attribute vec3 heart; attribute vec2 luck; uniform float smashT; uniform float tall; varying float raw;
        float pick(float k) { return fract(sin(luck.x * 91.7 + k * 17.3) * 4375.5); }
        vec3 spin(vec3 v) { vec3 k = normalize(vec3(pick(1.0) - 0.5, pick(2.0) - 0.5, pick(3.0) - 0.5) + 0.001); float a = smashT * (0.5 + 3.0 * pick(4.0)), c = cos(a); return v * c + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - c); }`)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = spin(normal);')
        .replace('#include <begin_vertex>', `raw = luck.y;
        vec3 away = normalize(heart - vec3(0.0, tall * 0.45, -0.12));
        vec3 fly = away * (0.45 + 0.65 * pick(5.0)) + vec3((pick(6.0) - 0.5) * 0.3, 0.35 + 0.5 * pick(7.0), 0.0);
        fly.z = min(fly.z, 0.0) + max(fly.z, 0.0) * 0.3;
        float left = 1.0 - smoothstep(1.2, 1.85, smashT);
        vec3 transformed = heart + spin(position - heart) * left + fly * smashT + vec3(0.0, -0.95 * smashT * smashT, 0.0);`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float raw;')
        .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.70, 0.86), step(0.5, raw));');
    };
    this.g = new THREE.Group();
    this.body = new THREE.Mesh(new THREE.BufferGeometry(), material);
    this.body.frustumCulled = false;
    this.eyes = new Gaze(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
    this.g.add(this.body, this.eyes);
    this.g.visible = false;
    scene.add(this.g);
  }
  start(from, part, map, gaze, eyes, tall, camU, stay) {
    this.time.value = 0;
    this.tall.value = tall;
    this.g.position.copy(from.position);
    this.g.quaternion.copy(from.quaternion);
    this.g.scale.setScalar(from.scale.y);
    this.off = stay ? null : from.position.z + camU;
    this.body.geometry = part;
    this.m.map = map;
    this.eyes.wear(gaze);
    this.eyes.stun();
    this.eyes.visible = eyes && gaze.on;
    this.size = gaze.size;
    this.home = this.eyes.balls.map((m) => m.parent.position.clone());
    this.g.visible = true;
  }
  stop() { this.g.visible = false; }
  tick(dt, camU) {
    if (!this.g.visible) return;
    const t = (this.time.value += dt);
    if (t > LIFE) { this.stop(); return; }
    if (this.off !== null) this.g.position.z = this.off - camU;
    this.eyes.balls.forEach((m, i) => {
      const s = i ? 1 : -1, p = m.parent.position;
      p.copy(this.home[i]);
      p.x += s * 0.28 * t;
      p.y += 0.95 * t - 0.95 * t * t;
      p.z += 0.25 * t;
      m.parent.scale.setScalar(this.size * (1 - THREE.MathUtils.smoothstep(t, 1.2, 1.85)));
      m.rotation.z = -s * t * 5;
    });
  }
}
