import * as THREE from 'three';
import { Smash, pieces } from './smash.js';
import { CLEAN, TYPES, crowd, readSaved, settle } from './eyes.js';

const DIR = 'art/3d/';
export const LOOK = { eyes: 'all' };
const bytes = async (n) => {
  for (let k = 0; ; k++) {
    try {
      const r = await fetch(DIR + n, { signal: AbortSignal.timeout(8000 + k * 8000) });
      if (!r.ok) throw new Error(`${n} ${r.status}`);
      return new Uint8Array(await r.arrayBuffer());
    } catch (e) { if (k > 1) throw e; }
  }
};
export const shape = async (n, parts, yaw = 0, size = 1) => {
  const p = await Promise.all(Array.from({ length: parts }, (_, i) => bytes(`${n}.${i}.bin`))), all = new Uint8Array(p.reduce((s, q) => s + q.length, 0));
  let o = 0;
  for (const q of p) { all.set(q, o); o += q.length; }
  const [nv, ni] = new Uint32Array(all.buffer, 0, 2), g = new THREE.BufferGeometry();
  o = 8;
  const pos = Float32Array.from(new Int16Array(all.buffer, o, nv * 3), (v) => (v / 20000) * size);
  o += nv * 6;
  g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(all.buffer.slice(o, o + nv * 4)), 2, true));
  o += nv * 4;
  const nor = Float32Array.from(new Int8Array(all.buffer, o, nv * 3), (v) => v / 127);
  o += nv * 3 + ((nv * 3) % 2);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(all.buffer.slice(o, o + ni * 2)), 1));
  return g.rotateY(yaw);
};
export const picture = async (n, color = true) => {
  const url = URL.createObjectURL(new Blob([await bytes(n + '.webp')], { type: 'image/webp' })), im = new Image();
  im.src = url;
  await im.decode();
  URL.revokeObjectURL(url);
  const t = new THREE.Texture(im);
  t.flipY = false;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
};
export const glazed = (map, o) => new THREE.MeshStandardMaterial({ map, roughness: 0.16, ...o });
const bossMat = () => {
  const own = { crackMap: { value: null }, crackLv: { value: 0 } }, m = glazed(null, { emissive: '#ff1020', emissiveIntensity: 0, fog: false });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, own);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D crackMap;\nuniform float crackLv;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        vec3 crack = texture2D(crackMap, vMapUv).rgb;
        float crackW = (0.08 + 0.1 * crackLv) * (0.75 + 0.5 * crack.g) * smoothstep(0.0, 0.07, crackLv * 1.07 - crack.b) * step(0.001, crackLv);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.004, 0.009, 0.05), 1.0 - smoothstep(crackW * 0.6, crackW * 0.6 + 0.05, crack.r + step(crackW, 0.01)));`);
  };
  m.userData.own = own;
  return m;
};
const rest = () => new Promise((r) => requestAnimationFrame(r));

export const wear = async (v) => {
  const R = v.renderer, seen = {}, gaze = settle((await readSaved()).eyes), turn = (t, big) => (LOOK.eyes === 'none' || (LOOK.eyes === 'boss' && !big) ? CLEAN[t] : gaze[t].turn + gaze[t].skin);
  const one = async (t) => {
    const [lo, small, hi, map, crack, cut] = await Promise.all([t === 'queen' ? null : shape(t, 1, turn(t)), t === 'queen' ? null : picture(t), shape(t + '-boss', 2, turn(t, true)), picture(t + '-boss'), picture(t + '-crack', false), bytes(t + '-cut.bin')]);
    seen[t] = { lo, small, hi, map, crack, cut: new Float32Array(cut.slice().buffer) };
  };
  const [, crown, crownMap, vase, vaseMap, pot, potMap] = await Promise.all([Promise.all(TYPES.map(one)), shape('crown', 1), picture('crown'), shape('vase', 1, 0, 3), picture('vase'), shape('teapot', 1, 0, 2.5), picture('teapot')]);
  for (const t of [...TYPES.flatMap((k) => [seen[k].map, seen[k].crack, seen[k].small].filter(Boolean)), crownMap, vaseMap, potMap]) { R.initTexture(t); await rest(); }
  for (const t in v.foes) { v.foes[t].geometry = seen[t].lo; v.foes[t].material = glazed(seen[t].small); }
  for (const t of TYPES) if (v.eyes[t]) crowd(v.eyes[t], gaze[t], 14);
  for (const b of v.bosses) {
    b.m = b.body.material = bossMat();
    b.m.map = seen.pawn.map;
    b.m.userData.own.crackMap.value = seen.pawn.crack;
    b.n = -1;
  }
  v.art = seen;
  v.crown.geometry = crown;
  v.crown.material = glazed(crownMap, { roughness: 0.3 });
  v.crown.scale.setScalar(1.05);
  v.vases.geometry = vase;
  v.vases.material = glazed(vaseMap, { color: '#c3d3f3', roughness: 0.4 });
  v.pots = v.inst(pot, glazed(potMap, { color: '#c3d3f3', roughness: 0.4 }), 12);
  v.gaze = gaze;
  v.smash = new Smash(v.scene, glazed(seen.pawn.map, { fog: false }));
  v.blind = LOOK.eyes !== 'all';
  v.shut = LOOK.eyes === 'none';
  v.look?.adopt();
  R.compile(v.scene, v.cam);
  await rest();
  const warm = new THREE.Group(), was = v.me.visible;
  for (const t of TYPES) { const q = new THREE.Mesh(seen[t].hi, v.bosses[0].m); q.frustumCulled = false; warm.add(q); }
  for (const g of [crown, pot, ...Object.values(v.foes).map((q) => q.geometry)]) { const q = new THREE.Mesh(g, v.crown.material); q.frustumCulled = false; warm.add(q); }
  warm.scale.setScalar(0.001);
  v.me.visible = true;
  v.scene.add(warm);
  R.render(v.scene, v.cam);
  v.scene.remove(warm);
  v.me.visible = was;
  for (const t of TYPES) {
    const part = await pieces(seen[t].hi, seen[t].cut, turn(t, true)), q = new THREE.Mesh(part, v.smash.m);
    q.frustumCulled = false;
    q.scale.setScalar(0.0001);
    v.scene.add(q);
    await rest();
    await rest();
    v.scene.remove(q);
    seen[t].part = part;
  }
};
