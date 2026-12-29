import { T } from './lib.js';

const NUM = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, DIM = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }, LIB = {};
export const ROOM = ['M01', 'M02', 'M03', 'M04', 'M05', 'M06'];

let busy = 0; const line = [];
export async function bytes(url) {
  if (busy >= 5) await new Promise((f) => line.push(f)); else busy++;
  try { for (let i = 0; ; i++) try { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return await r.arrayBuffer(); } catch (e) { if (i > 4) throw e; await new Promise((f) => setTimeout(f, 300 * (i + 1))); } }
  finally { const f = line.shift(); if (f) f(); else busy--; }
}
async function read(url, max) {
  const b = await bytes(url), n = new DataView(b).getUint32(12, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 20, n))), base = 28 + n;
  const acc = (i) => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], d = DIM[a.type], N = NUM[a.componentType], o = base + (v.byteOffset || 0) + (a.byteOffset || 0); return new T.BufferAttribute(new N(b.slice(o, o + a.count * d * N.BYTES_PER_ELEMENT)), d); };
  const done = {}, tex = (r, srgb) => { if (!r) return null; const k = j.textures[r.index].source; return done[k + srgb] || (done[k + srgb] = (async () => {
    const im = j.images[k], v = j.bufferViews[im.bufferView], o = { colorSpaceConversion: 'none' }, q = new Blob([new Uint8Array(b, base + (v.byteOffset || 0), v.byteLength)], { type: im.mimeType }); let bm = await createImageBitmap(q, o);
    if (max && bm.width > max) { const s = bm; bm = await createImageBitmap(s, { ...o, resizeWidth: max, resizeHeight: Math.round(max * s.height / s.width), resizeQuality: 'high' }); s.close(); }
    const t = new T.Texture(bm); t.flipY = false; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t;
  })()); };
  const raw = j.meshes.every((q) => q.primitives[0].attributes.TANGENT === undefined), mats = await Promise.all(j.materials.map(async (m) => { const q = m.pbrMetallicRoughness, [map, mr, normalMap] = await Promise.all([tex(q.baseColorTexture, true), tex(q.metallicRoughnessTexture, false), tex(m.normalTexture, false)]); return new T.MeshStandardMaterial({ map, metalnessMap: mr, roughnessMap: mr, metalness: mr ? 1 : 0, roughness: mr ? 1 : q.roughnessFactor ?? 1, normalMap, normalScale: new T.Vector2(1, raw ? -1 : 1), side: m.doubleSided ? T.DoubleSide : T.FrontSide }); }));
  return j.nodes.filter((o) => o.mesh !== undefined).map((o) => { const p = j.meshes[o.mesh].primitives[0], g = new T.BufferGeometry(), a = p.attributes; g.setAttribute('position', acc(a.POSITION)); g.setAttribute('normal', acc(a.NORMAL)); if (a.TEXCOORD_0 !== undefined) g.setAttribute('uv', acc(a.TEXCOORD_0)); if (a.TANGENT !== undefined) g.setAttribute('tangent', acc(a.TANGENT)); g.setIndex(acc(p.indices)); return { name: o.name || '', g, m: mats[p.material], t: o.translation, r: o.rotation, s: o.scale }; });
}
export async function models(ids, on, big = {}) {
  let n = 0; const url = (id) => new URL(`../models/${id}.glb`, import.meta.url).href;
  await Promise.all(ids.map(async (id) => { LIB[id] = await read(url(id), big[id] || 512); await on(++n / ids.length); }));
}
export async function skin(id) {
  const at = (e) => new URL(`../models/${id}.${e}`, import.meta.url).href, [a, b] = await Promise.all([bytes(at('bin')), bytes(at('webp'))]);
  const t = new T.Texture(await createImageBitmap(new Blob([b], { type: 'image/webp' }), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })); t.flipY = false; t.wrapS = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 8; t.needsUpdate = true;
  LIB[id] = { tab: Float32Array.from(new Int16Array(a), (v) => v / 2000), tex: t };
}
export const skinOf = (id) => LIB[id];
let only = null; export const use = (ids) => { only = ids && new Set(ids); };
export const has = (id) => !!LIB[id] && (!only || only.has(id));
export function model(id, { own = false, cast = true } = {}) {
  const g = new T.Group(), part = {}; for (const o of LIB[id]) { const k = new T.Mesh(o.g, own ? o.m.clone() : o.m); k.name = o.name; k.castShadow = cast; k.receiveShadow = true; if (o.t) k.position.fromArray(o.t); if (o.r) k.quaternion.fromArray(o.r); if (o.s) k.scale.fromArray(o.s); g.add(k); part[o.name] = k; }
  return { g, part, mesh: g.children[0] };
}
