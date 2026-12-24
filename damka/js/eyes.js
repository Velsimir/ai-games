import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const Z = new THREE.Vector3(0, 0, 1), M = new THREE.Matrix4(), SPIN = new THREE.Matrix4();
export const TYPES = ['pawn', 'rook', 'bishop', 'knight', 'queen'];
export const CLEAN = { pawn: 1.57, rook: 0, bishop: -1.45, knight: 0.95, queen: 1.57 };
const plain = (y, z, s, skin = 0) => ({ on: true, turn: 0, skin, ahead: 0.5, size: s, small: 1, out: 0, pupil: 0.5, look: [-0.15, -0.1], eyes: [-1, 1].map((k) => ({ p: [k * 1.1 * s, y, z], n: [0, 0, 1] })) });
export const EYES = {
  pawn: plain(0.79, 0.185, 0.0725), rook: plain(0.5, 0.19, 0.08, 1.05), bishop: plain(0.86, 0.185, 0.076), queen: plain(1.04, 0.21, 0.0736),
  knight: { ...plain(0.9, 0.2, 0.062), turn: 0.8, ahead: 0.15, look: [0.1, -0.05], eyes: [-1, 1].map((k) => ({ p: [k * 0.115, 0.915, 0.17], n: [k * 0.8, 0.28, 0.53] })) }
};
export const old = ([y, z, s, turn = 0]) => ({ ...plain(y, z, s), turn });
const sound = (c) => c && [c.turn, c.skin, c.ahead, c.size, c.small, c.out, c.pupil, ...(c.look || [NaN]), ...(c.eyes?.length === 2 ? c.eyes.flatMap((e) => [...(e.p || [NaN]), ...(e.n || [NaN])]) : [NaN])].every(Number.isFinite);
export const settle = (saved) => Object.fromEntries(TYPES.map((t) => [t, structuredClone(sound(saved?.[t]) ? saved[t] : EYES[t])]));
export const readSaved = async () => ({"eyes":{"pawn":{"on":true,"turn":0,"skin":0,"ahead":0.5,"size":0.0725,"small":1,"out":0,"pupil":0.5,"look":[-0.15,-0.1],"eyes":[{"p":[-0.0773,0.8056,0.1797],"n":[-0.3924,0.115,0.9126]},{"p":[0.0773,0.8056,0.1797],"n":[0.3924,0.115,0.9126]}]},"rook":{"on":true,"turn":0,"skin":1.05,"ahead":0.5,"size":0.08,"small":1,"out":0,"pupil":0.5,"look":[-0.15,-0.1],"eyes":[{"p":[-0.096,0.7937,0.2708],"n":[-0.3335,-0.0681,0.9403]},{"p":[0.096,0.7937,0.2708],"n":[0.3335,-0.0681,0.9403]}]},"bishop":{"on":true,"turn":0,"skin":0,"ahead":0.5,"size":0.076,"small":1,"out":0,"pupil":0.5,"look":[-0.15,-0.1],"eyes":[{"p":[-0.0883,0.9206,0.1635],"n":[-0.4656,0.2049,0.8609]},{"p":[0.0883,0.9206,0.1635],"n":[0.4656,0.2049,0.8609]}]},"knight":{"on":true,"turn":0.8,"skin":0,"ahead":0.15,"size":0.062,"small":1,"out":0,"pupil":0.5,"look":[0.1,-0.05],"eyes":[{"p":[-0.1393,0.8562,0.1578],"n":[-0.9106,0.0276,0.4125]},{"p":[0.1393,0.8562,0.1578],"n":[0.9106,0.0276,0.4125]}]},"queen":{"on":true,"turn":0,"skin":0,"ahead":0.5,"size":0.0736,"small":1,"out":0,"pupil":0.5,"look":[-0.15,-0.1],"eyes":[{"p":[-0.0815,1.0305,0.1925],"n":[-0.3537,-0.3127,0.8815]},{"p":[0.0815,1.0305,0.1925],"n":[0.3537,-0.3127,0.8815]}]}}});

const paint = (g, f) => {
  const n = g.attributes.position, c = new Float32Array(n.count * 3);
  for (let i = 0; i < n.count; i++) c.set(f(n.getX(i), n.getY(i), n.getZ(i)), i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g;
};
const L = THREE.MathUtils.lerp, clamp = THREE.MathUtils.clamp, near = (r, dt) => 1 - Math.exp(-r * dt), rnd = (a, b) => a + Math.random() * (b - a);
const aim = (x, y, out = new THREE.Vector3()) => { const k = Math.min(1, 0.85 / Math.max(0.01, Math.hypot(x, y))); out.set(x * k, y * k, 0); out.z = Math.sqrt(1 - out.x * out.x - out.y * out.y); return out; };
const whiteGeo = (seg) => paint(new THREE.SphereGeometry(1, seg, Math.ceil(seg * 0.7)), (x, y, z) => { const S = THREE.MathUtils.smoothstep, e = S(z, 0.15, 0.75), d = 0.92 + 0.08 * S(-y, -1, 0.2); return [L(0.16, 1, e) * d, L(0.25, 1, e) * d, L(0.55, 1, e)]; });
const dotGeo = (c, seg) => paint(new THREE.SphereGeometry(1.035, seg, Math.max(3, Math.round(seg / 5)), 0, Math.PI * 2, 0, Math.asin(Math.min(0.95, c.pupil))), () => [0.02, 0.02, 0.02]).rotateX(Math.PI / 2);
const lidGeo = (seg, low) => paint(new THREE.SphereGeometry(1.1, seg, Math.ceil(seg / 3), 0, Math.PI * 2, 0, Math.PI / 2), (x, y) => (y < 0.13 ? [0.008, 0.02, 0.13] : [L(0.03, 0.1, y), L(0.09, 0.22, y), L(0.48, 0.74, y)])).rotateX(low ? Math.PI : 0);
const raw = (c, side, seg) => [whiteGeo(seg), dotGeo(c, seg).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Z, aim(side * c.look[0], c.look[1])))];
export const eyeball = (c, side, seg) => mergeGeometries(raw(c, side, seg)).scale(1, 1, 0.6);
export const pose = (c, i, o, small = 1) => {
  const e = c.eyes[i], n = new THREE.Vector3(...e.n).normalize(), d = n.clone().lerp(Z, c.ahead), s = c.size * small;
  if (d.lengthSq() < 1e-4) d.copy(n);
  d.normalize();
  o.position.set(...e.p).addScaledVector(n, c.out * s);
  o.rotation.set(-Math.asin(d.y), Math.atan2(d.x, d.z), 0, 'YXZ');
  o.scale.setScalar(s);
  return o;
};
export const pair = (c, seg) => {
  const o = new THREE.Object3D();
  SPIN.makeRotationY(c.turn);
  return mergeGeometries([0, 1].map((i) => { pose(c, i, o, c.small).updateMatrix(); return eyeball(c, i ? 1 : -1, seg).applyMatrix4(M.multiplyMatrices(SPIN, o.matrix)); }));
};
export const crowdMat = () => {
  const own = { eyeAt: { value: [new THREE.Matrix4(), new THREE.Matrix4()] } }, m = new THREE.MeshBasicMaterial({ vertexColors: true });
  m.userData.own = own;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, own);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec2 tag; attribute vec4 mood; uniform mat4 eyeAt[2]; varying vec3 ball; varying vec3 lids;`)
      .replace('#include <begin_vertex>', `vec3 u = position;
      if (tag.y > 0.5) { float a = cos(mood.x), b = sin(mood.x), e = cos(mood.y), f = sin(mood.y); u = vec3(u.x * a + u.z * b, u.y, u.z * a - u.x * b); u = vec3(u.x, u.y * e + u.z * f, u.z * e - u.y * f); }
      ball = u; lids = vec3(max(0.0, mood.z), mood.w, tag.x * 2.0 - 1.0);
      vec4 seat = vec4(u * vec3(1.0, 1.0, 0.6) * (1.0 + max(0.0, -mood.z)), 1.0);
      vec3 transformed = (tag.x > 0.5 ? eyeAt[1] * seat : eyeAt[0] * seat).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 ball; varying vec3 lids;')
      .replace('#include <color_fragment>', `#include <color_fragment>
      float edge = ball.y - (1.15 - 2.3 * lids.x + lids.y * lids.z * ball.x);
      if (lids.x > 0.01 && edge > 0.0) diffuseColor.rgb = edge < 0.16 ? vec3(0.008, 0.02, 0.13) : vec3(0.05, 0.13, 0.58);`);
  };
  return m;
};
export const crowd = (mesh, c, seg) => {
  const o = new THREE.Object3D(), n = mesh.instanceMatrix.count, both = [0, 1].map((i) => {
    pose(c, i, o, c.small).updateMatrix();
    mesh.material.userData.own.eyeAt.value[i].makeRotationY(c.turn).multiply(o.matrix);
    return mergeGeometries(raw(c, i ? 1 : -1, seg).map((g, k) => g.setAttribute('tag', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2).map((_, q) => (q % 2 ? k : i)), 2))));
  });
  mesh.geometry = mergeGeometries(both);
  mesh.geometry.setAttribute('mood', new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage));
};
const T = new THREE.Vector3(), D = new THREE.Vector3();
export class Gaze extends THREE.Group {
  constructor(material) {
    super();
    this.rotation.order = 'YXZ';
    const mesh = () => new THREE.Mesh(new THREE.BufferGeometry(), material);
    this.parts = [0, 1].map(() => {
      const h = new THREE.Group(), m = new THREE.Group(), flat = new THREE.Group(), lids = new THREE.Group(), white = mesh(), dot = mesh(), up = mesh(), low = mesh();
      flat.scale.z = 0.6;
      lids.add(up, low);
      flat.add(white, dot, lids);
      m.add(flat);
      h.add(m);
      this.add(h);
      return { h, m, white, dot, up, low, lids, base: new THREE.Vector3(0, 0, 1), dir: new THREE.Vector3(0, 0, 1), k: { up: 0, low: 0, roll: 0, dot: 1, wide: 1 } };
    });
    this.balls = this.parts.map((e) => e.m);
    this.rest();
  }
  rest() { Object.assign(this, { time: 0, blink: rnd(0.8, 3), shut: 0, ouch: 0, side: 0, jolt: 0, smug: 0, joy: 0, flare: 0, stray: 0, ax: 0, ay: 0 }); }
  wear(c, seg = 40) {
    this.rotation.y = c.turn;
    this.on = c.on;
    this.rest();
    this.parts.forEach((e, i) => {
      for (const [m, g] of [[e.white, whiteGeo(seg)], [e.dot, dotGeo(c, seg)], [e.up, lidGeo(seg)], [e.low, lidGeo(seg, true)]]) { m.geometry.dispose(); m.geometry = g; }
      pose(c, i, e.h);
      e.m.rotation.z = 0;
      aim((i ? 1 : -1) * c.look[0], c.look[1], e.base);
      e.dir.copy(e.base);
      Object.assign(e.k, { up: 0, low: 0, roll: 0, dot: 1, wide: 1 });
      this.set(e, i);
    });
  }
  hit(n) {
    this.ouch = Math.min(1.25, 1 + n * 0.02);
    this.jolt = 1;
    this.side = Math.random() < 0.5 ? 0 : 1;
  }
  stun() { this.parts.forEach((e, i) => { Object.assign(e.k, { up: 0, low: 0, roll: 0, dot: 0.55, wide: 1.12 }); e.dir.copy(e.base); this.set(e, i); }); }
  set(e, i) {
    const k = e.k, up = clamp(k.up, 0, 1), low = clamp(k.low, 0, 1.06 - up);
    e.up.rotation.x = (up - 0.5) * 2.9;
    e.low.rotation.x = (0.5 - low) * 2.9;
    e.up.scale.setScalar(up > 0.03 ? 1 : 0.88);
    e.low.scale.setScalar(low > 0.03 ? 1 : 0.88);
    e.lids.rotation.z = (i ? 1 : -1) * k.roll;
    e.dot.quaternion.setFromUnitVectors(Z, e.dir);
    e.dot.scale.set(k.dot, k.dot, 1);
    e.m.scale.setScalar(k.wide);
  }
  live(dt, q) {
    if (!(dt > 0)) return;
    for (const k of ['smug', 'joy', 'flare']) this[k] = Math.max(0, this[k] - dt);
    this.time += dt;
    this.ouch = Math.max(0, this.ouch - dt * 2.4);
    this.jolt = Math.max(0, this.jolt - dt * 7);
    this.blink -= dt;
    this.shut = Math.max(0, this.shut - dt);
    if (this.blink < 0) { this.shut = 0.16; this.blink = q.mad ? rnd(3, 6) : q.fear ? rnd(0.5, 1.4) : rnd(1.4, 4); }
    this.stray -= dt;
    if (this.stray < 0) {
      const off = !q.mad && !q.wind && Math.random() < (q.fear ? 0.5 : 0.3);
      this.ax = off ? rnd(0.25, 0.5) * (Math.random() < 0.5 ? -1 : 1) : 0;
      this.ay = off ? rnd(-0.1, 0.3) : 0;
      this.stray = off ? rnd(0.25, 0.6) : rnd(0.9, 2.4);
    }
    const mad = q.mad ? Math.min(1, 0.8 + q.mad * 0.1) : 0, wind = q.wind, pain = this.ouch > 0.55, after = this.ouch > 0 && !pain, wink = this.shut ? Math.sin((1 - this.shut / 0.16) * Math.PI) : 0;
    this.updateWorldMatrix(true, true);
    this.parts.forEach((e, i) => {
      const w = { up: 0.13, low: 0, roll: 0, dot: 1, wide: 1 };
      if (q.fear) Object.assign(w, { up: 0.04, roll: -0.3, dot: 0.62, wide: 1.1 });
      if (wind) Object.assign(w, { up: L(0.13, 0.36, wind), low: 0.16 * wind, roll: 0.34 * wind, dot: 0.9 });
      if (mad) Object.assign(w, { up: 0.33 + 0.06 * mad, low: 0.17, roll: 0.5 * mad, dot: 0.8, wide: 1.04 });
      if (this.smug && !mad) Object.assign(w, { up: 0.42, low: 0.2, roll: -0.08 });
      if (this.joy && !mad) Object.assign(w, { up: 0.1, low: 0.42, roll: -0.12, wide: 1.05 });
      if (after) Object.assign(w, mad ? { up: 0.26, wide: 1.08 } : { up: 0, low: 0, roll: -0.2, dot: 0.66, wide: 1.15 });
      if (pain) Object.assign(w, mad ? { up: 0.5, low: 0.34, roll: 0.55, wide: 0.98 } : { up: this.side === i ? 0.62 : 0.52, low: this.side === i ? 0.44 : 0.36, roll: this.side === i ? 0.3 : 0.12, wide: 0.96 });
      if (this.flare) Object.assign(w, { up: 0, low: 0, roll: 0.2, dot: 0.6, wide: 1.2 });
      const fast = near(pain || this.flare ? 48 : 20, dt);
      for (const k in w) e.k[k] = L(e.k[k], w[k], fast);
      e.h.worldToLocal(T.copy(q.at)).normalize();
      const cone = Math.hypot(T.x, T.y), lim = cone > 0.62 || T.z < 0 ? 0.62 / Math.max(cone, 0.01) : 1, fear = q.fear ? 0.05 : 0;
      aim(T.x * lim + e.base.x * 0.7 + this.ax + Math.sin(this.time * 47 + i) * (fear + this.jolt * 0.2), T.y * lim + this.ay + Math.cos(this.time * 53) * (fear + this.jolt * 0.2), D);
      e.dir.lerp(D, near(mad ? 30 : 18, dt)).normalize();
      const up = e.k.up;
      e.k.up = Math.max(up, wink);
      this.set(e, i);
      e.k.up = up;
      e.m.position.set(Math.sin(this.time * 71 + i) * this.jolt * 0.12, this.jolt * 0.1, 0);
    });
  }
}
