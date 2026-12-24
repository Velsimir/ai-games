import * as THREE from 'three';
import { GEO } from './geo.js';
import { S, mat } from './style.js';

export const FX = { kind: 'dust' };
export const KINDS = {
  tetra: { n: 460, count: 1, size: 1, life: [0.55, 1.15], fall: 15, drag: 0 },
  shell: { n: 260, count: 0.7, size: 1.15, life: [0.5, 1], fall: 17, drag: 0.6 },
  dust: { n: 260, count: 0.45, size: 1.3, life: [0.5, 1], fall: 17, drag: 0.6, puffs: 1 },
  glint: { n: 260, count: 0.8, size: 1, life: [0.22, 0.5], fall: 9, drag: 2.2, speed: 1.9, star: 1 },
  petal: { n: 0, strokes: 0.6 }
};
const SPRITES = 180, C = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), W = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), PALE = new THREE.Color('#ffffff'), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const rnd = (a, b) => a + Math.random() * (b - a), any = (l) => l[Math.floor(Math.random() * l.length)];
const canvas = (w, h, draw) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};
const stroke = (x, a, b, w, lo, hi) => {
  const g = x.createLinearGradient(a[0], a[1], b[0], b[1]), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = (-dy / l) * w, ny = (dx / l) * w;
  g.addColorStop(0, hi);
  g.addColorStop(1, lo);
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(a[0], a[1]);
  x.bezierCurveTo(a[0] + dx * 0.35 + nx, a[1] + dy * 0.35 + ny, a[0] + dx * 0.85 + nx, a[1] + dy * 0.85 + ny, b[0], b[1]);
  x.bezierCurveTo(a[0] + dx * 0.95 - nx, a[1] + dy * 0.95 - ny, a[0] + dx * 0.4 - nx * 0.7, a[1] + dy * 0.4 - ny * 0.7, a[0], a[1]);
  x.fill();
};
let glaze, sheet, chip, needle;
const paint = () => (glaze ??= canvas(512, 128, (x) => {
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, 512, 128);
  x.fillStyle = '#1f43bd';
  x.fillRect(128, 38, 128, 24);
  x.fillRect(128, 72, 128, 7);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.28 + 0.3; stroke(x, [320 + Math.cos(a) * 8, 64 + Math.sin(a) * 8], [320 + Math.cos(a) * 52, 64 + Math.sin(a) * 52], 17, '#1b3fb5', '#a9c6f5'); }
  x.fillStyle = '#1f43bd';
  x.fillRect(388, 0, 124, 128);
  stroke(x, [400, 110], [500, 24], 16, '#4f7be0', '#2a50c8');
}));
const chipGeo = () => {
  if (chip) return chip;
  const rim = [[1, 0.1], [0.45, 0.8], [-0.35, 0.95], [-0.9, 0.25], [-0.6, -0.7], [0.4, -0.85]], pos = [], uv = [], at = (p, k, low) => { const r = Math.hypot(p[0], p[1]) * k; return [p[0] * k * 0.17, (0.34 * (1 - r * r) - (low ? 0.24 : 0)) * 0.17, p[1] * k * 0.17]; };
  const put = (list, face) => { for (const [p, k, low] of list) { pos.push(...at(p, k, low)); uv.push(face ? 0.5 + p[0] * k * 0.46 : 0.06, face ? 0.5 + p[1] * k * 0.46 : 0.04); } };
  for (let i = 0; i < 6; i++) {
    const a = rim[i], b = rim[(i + 1) % 6];
    put([[a, 0], [b, 0.55], [a, 0.55]], true);
    put([[a, 0.55], [b, 0.55], [b, 1]], true);
    put([[a, 0.55], [b, 1], [a, 1]], true);
    put([[a, 0, 1], [a, 1, 1], [b, 1, 1]], false);
    put([[a, 1], [b, 1], [b, 1, 1]], false);
    put([[a, 1], [b, 1, 1], [a, 1, 1]], false);
  }
  chip = new THREE.BufferGeometry();
  chip.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  chip.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
  chip.computeVertexNormals();
  return chip;
};
const chipMat = () => {
  const m = new THREE.MeshStandardMaterial({ map: paint(), roughness: 0.18, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float cell;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv.x = (vMapUv.x + cell) * 0.25;');
  };
  return m;
};
const sprites = () => (sheet ??= canvas(1024, 256, (x) => {
  for (const [a, b, r] of [[88, 150, 62], [160, 158, 58], [126, 96, 66], [70, 104, 40], [184, 104, 42]]) { x.fillStyle = '#c9d8f4'; x.beginPath(); x.arc(a, b + 8, r, 0, 7); x.fill(); }
  for (const [a, b, r] of [[86, 138, 54], [156, 146, 50], [122, 88, 58], [72, 100, 32], [178, 98, 34]]) { x.fillStyle = '#ffffff'; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }
  const star = (o, i, f) => { x.fillStyle = f; x.beginPath(); for (let k = 0; k < 16; k++) { const a = (k / 16) * 6.283, r = k % 2 ? i : o * (k % 4 ? 0.62 : 1); x.lineTo(384 + Math.cos(a) * r, 128 + Math.sin(a) * r); } x.fill(); };
  star(124, 40, '#1b3fb5');
  star(104, 32, '#ffffff');
  stroke(x, [528, 226], [738, 44], 56, '#16329c', '#8fb4f2');
  stroke(x, [548, 206], [716, 62], 22, '#3d68d8', '#c4d8fa');
  stroke(x, [784, 226], [994, 44], 60, '#1f43bd', '#1f43bd');
  stroke(x, [796, 216], [980, 58], 44, '#ffffff', '#ffffff');
  stroke(x, [830, 184], [950, 86], 12, '#8fb4f2', '#ffffff');
}));
const spriteMat = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, uniforms: { map: { value: sprites() } },
  vertexShader: `attribute vec4 look; varying vec2 vUv; varying vec3 tint; varying float fade;
    void main() {
      vUv = vec2((uv.x + look.x) * 0.25, uv.y); fade = look.z; tint = instanceColor;
      vec4 p = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0);
      float c = cos(look.y), s = sin(look.y);
      p.xy += mat2(c, s, -s, c) * position.xy * vec2(1.0, look.w) * length(instanceMatrix[0].xyz);
      gl_Position = projectionMatrix * p;
    }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying vec3 tint; varying float fade;
    void main() {
      vec4 c = texture2D(map, vUv);
      if (c.a * fade < 0.01) discard;
      gl_FragColor = vec4(c.rgb * tint, c.a * fade);
      #include <colorspace_fragment>
    }`
});
const needleGeo = () => {
  if (needle) return needle;
  needle = new THREE.OctahedronGeometry(1, 0);
  needle.scale(0.035, 0.3, 0.035);
  return needle;
};
const blank = () => ({ l: 0, m: 1, p: new THREE.Vector3(), v: new THREE.Vector3(), a: new THREE.Vector3(), r: new THREE.Vector3(), z: 1, sx: 1, sz: 1, live: false });

export class Shards {
  constructor(scene, kind = FX.kind) {
    this.kind = kind;
    this.o = KINDS[kind];
    this.all = new THREE.Group();
    this.p = [];
    this.q = [];
    this.i = this.j = 0;
    this.alive = this.flat = 0;
    if (this.o.n) {
      const glint = kind === 'glint', shell = kind === 'shell' || kind === 'dust', g = shell ? chipGeo().clone() : glint ? needleGeo() : GEO.shard;
      if (shell) g.setAttribute('cell', (this.cell = new THREE.InstancedBufferAttribute(new Float32Array(this.o.n), 1)));
      this.mesh = this.make(g, shell ? chipMat() : glint ? new THREE.MeshBasicMaterial() : mat('shard'), this.o.n, this.p);
      this.mesh.castShadow = !glint;
    }
    if (this.o.puffs || this.o.star || this.o.strokes) {
      const g = new THREE.PlaneGeometry(1, 1);
      g.setAttribute('look', (this.look = new THREE.InstancedBufferAttribute(new Float32Array(SPRITES * 4), 4)));
      this.flats = this.make(g, spriteMat(), SPRITES, this.q);
      this.flats.renderOrder = 3;
    }
    scene.add(this.all);
  }
  make(g, m, n, list) {
    const mesh = new THREE.InstancedMesh(g, m, n);
    mesh.frustumCulled = false;
    for (let k = 0; k < n; k++) { mesh.setMatrixAt(k, ZERO); mesh.setColorAt(k, C.set('#fff')); list.push(blank()); }
    this.all.add(mesh);
    return mesh;
  }
  burst(x, y, z, n, power, colors = S.shards, size = 1, spread = 0.15, tall = 0.5) {
    const o = this.o, plain = this.kind === 'tetra', list = plain || colors.length < 3 ? colors : colors.filter((c) => c !== S.gold), pottery = list.includes('#ffffff') && list.length > 2;
    for (let i = 0, m = o.n ? Math.ceil(n * S.fx * o.count) : 0; i < m; i++) {
      const k = this.i++ % o.n, e = this.p[k], a = rnd(0, 6.28), v = rnd(0.3, 1) * power * (o.speed ?? 1);
      e.l = e.m = rnd(...o.life);
      e.live = true;
      e.p.set(x + rnd(-spread, spread), y + rnd(0, tall), z + rnd(-spread, spread));
      e.v.set(Math.cos(a) * v, rnd(0.5, 1.2) * power * (o.speed ? 1.2 : 1), Math.sin(a) * v - power * 0.15);
      e.a.set(rnd(0, 6), rnd(0, 6), 0);
      e.r.set(rnd(-14, 14), rnd(-14, 14), 0);
      e.z = rnd(0.5, 1.5) * size * o.size;
      e.sx = plain ? 1 : rnd(0.7, 1.3);
      e.sz = plain ? 1 : rnd(0.55, 1.1);
      if (this.cell) this.cell.array[k] = pottery ? any([0, 0, 1, 2, 2, 3]) : 0;
      this.mesh.setColorAt(k, C.set(this.cell && pottery ? '#ffffff' : any(list)));
    }
    if (this.mesh) this.mesh.instanceColor.needsUpdate = true;
    if (this.cell) this.cell.needsUpdate = true;
    if (o.puffs && n >= 6) for (let i = 0, m = Math.min(14, Math.round(n / 6) + 1); i < m; i++) this.sprite(x, y, z, 0, pottery ? '#ffffff' : list[0] === '#fff' ? '#ffffff' : C.set(list[0]).lerp(PALE, 0.72), rnd(0.6, 1.1) * (n > 12 ? 0.36 + size * 0.64 : 0.5 + size * 0.35), power * 0.5, rnd(0.35, 0.7), spread + 0.2, tall, 4.5, -0.25);
    if (o.star && n >= 8) this.sprite(x, y + 0.35, z, 1, '#ffffff', 0.9 + size * 0.75 + Math.min(n, 40) * 0.02, 0, 0.16, 0, 0, 0, 0);
    if (o.strokes) for (let i = 0, m = Math.min(46, Math.ceil(n * o.strokes)); i < m; i++) this.sprite(x, y, z, pottery ? any([2, 2, 3]) : 3, pottery ? '#ffffff' : any(list), rnd(0.26, 0.5) * (0.4 + size * 0.75), power * rnd(0.5, 1.15), rnd(0.4, 0.85), spread, tall, 2.4, 7);
  }
  sprite(x, y, z, cell, color, size, power, life, spread, tall, drag, fall) {
    const k = this.j++ % SPRITES, e = this.q[k], a = rnd(0, 6.28);
    e.l = e.m = life;
    e.live = true;
    e.p.set(x + rnd(-spread, spread), y + rnd(0, tall), z + rnd(-spread, spread));
    e.v.set(Math.cos(a) * power, rnd(0.25, 1.1) * power, Math.sin(a) * power * 0.6);
    e.a.set(rnd(0, 6.28), 0, 0);
    e.r.set(cell === 1 ? 0 : rnd(-1, 1) * (cell ? 7 : 1.2), 0, 0);
    e.z = size;
    e.cell = cell;
    e.drag = drag;
    e.fall = fall;
    this.flats.setColorAt(k, C.set(color));
    this.flats.instanceColor.needsUpdate = true;
  }
  tick(dt) {
    let alive = 0, flat = 0;
    const o = this.o, hold = Math.exp(-(o.drag ?? 0) * dt);
    for (let k = 0; k < this.p.length; k++) {
      const e = this.p[k];
      if (!e.live) continue;
      e.l -= dt;
      if (e.l <= 0) { e.live = false; this.mesh.setMatrixAt(k, ZERO); continue; }
      alive++;
      e.v.multiplyScalar(hold);
      e.v.y -= o.fall * dt;
      e.p.addScaledVector(e.v, dt);
      const s = e.z * Math.min(1, (e.l / e.m) * 2.5);
      if (o.star) { const v = e.v.length(); Q.setFromUnitVectors(UP, W.copy(e.v).divideScalar(v || 1)); V.set(s, s * (Math.min(1.5, 0.5 + v * 0.13)), s); }
      else { e.a.addScaledVector(e.r, dt); Q.setFromEuler(E.set(e.a.x, e.a.y, 0)); V.set(s * e.sx, s, s * e.sz); }
      this.mesh.setMatrixAt(k, M.compose(e.p, Q, V));
    }
    for (let k = 0; k < this.q.length; k++) {
      const e = this.q[k];
      if (!e.live) continue;
      e.l -= dt;
      if (e.l <= 0) { e.live = false; this.flats.setMatrixAt(k, ZERO); continue; }
      flat++;
      const t = 1 - e.l / e.m;
      e.v.multiplyScalar(Math.exp(-e.drag * dt));
      e.v.y -= e.fall * dt;
      e.p.addScaledVector(e.v, dt);
      e.a.x += e.r.x * dt;
      const grow = e.cell === 0 ? 0.45 + 0.85 * (1 - (1 - t) ** 3) : e.cell === 1 ? 0.6 + 0.4 * Math.min(1, t * 4) : Math.min(1, t * 9) * Math.min(1, (1 - t) * 3), fade = e.cell === 0 ? 0.95 * (1 - t * t) : e.cell === 1 ? 1 - t ** 4 : 1;
      this.look.array.set([e.cell, e.a.x, fade, e.cell < 2 ? 1 : 0.85], k * 4);
      this.flats.setMatrixAt(k, M.makeScale(e.z * grow, e.z * grow, e.z * grow).setPosition(e.p));
    }
    if (this.mesh && (alive || this.alive)) this.mesh.instanceMatrix.needsUpdate = true;
    if (this.flats && (flat || this.flat)) { this.flats.instanceMatrix.needsUpdate = true; this.look.needsUpdate = true; }
    this.alive = alive;
    this.flat = flat;
  }
}
