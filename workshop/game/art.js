import { T, pass, target } from './lib.js';
import { bytes } from './models.js';
import { tr } from './lang.js';

const PIC = {}, RAW = ['D04', 'D05'];
export const DECOR = ['X01', 'X02', 'X03', 'X04', 'X05', 'X09', 'D02', 'D03', 'D04', 'D05', 'E01'];
export async function art(ids, on = () => {}) {
  let n = 0;
  await Promise.all(ids.map(async (id) => {
    const raw = RAW.includes(id), b = await bytes(new URL(`../art/${id}.webp`, import.meta.url).href), im = await createImageBitmap(new Blob([b], { type: 'image/webp' }), { imageOrientation: raw ? 'none' : 'flipY', colorSpaceConversion: 'none', premultiplyAlpha: raw ? 'default' : 'none' });
    if (raw) PIC[id] = im; else { const t = new T.Texture(im); t.flipY = false; t.anisotropy = 8; if (id[0] === 'X' || id === 'D01') t.wrapS = t.wrapT = T.RepeatWrapping; if (id[0] !== 'A') t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; PIC[id] = t; }
    await on(++n / ids.length);
  }));
}
export const pic = (id) => PIC[id];
export function relief(r, id, k, ro, w = 1024, h = w) {
  const u = { tS: { value: PIC[id] }, uK: { value: new T.Vector4(k, ro[0], ro[1], 1) }, uE: { value: new T.Vector2(1 / w, 1 / h) } }, o = { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, anisotropy: 8 }, head = 'uniform sampler2D tS;uniform vec4 uK;uniform vec2 uE;float L(vec2 u){return sqrt(dot(texture2D(tS,u).rgb,vec3(.3,.5,.2)));}void main(){float a=L(vU);';
  return { map: PIC[id], normalMap: pass(r, target(w, h, o), head + 'gl_FragColor=vec4(normalize(vec3((a-L(vU+vec2(uE.x,0.)))*uK.x,(a-L(vU+vec2(0.,uE.y)))*uK.x,1.))*.5+.5,1.);}', u).texture, roughnessMap: pass(r, target(w >> 1, h >> 1, o), head + 'gl_FragColor=vec4(1.,mix(uK.y,uK.z,a),0.,1.);}', u).texture };
}
export function stamp(x, i, s, a, b, w, h, f) {
  x.drawImage(PIC.D04, (i % 2) * 512, (i >> 1) * 512, [375, 512, 512, 512][i], [512, 373, 511, 380][i], a, b, w, h); x.fillStyle = '#4a3626'; x.font = `700 ${f}px Neucha,"Segoe Print","Bradley Hand","Noteworthy","Comic Sans MS",cursive`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(tr(s), a + w / 2, b + h / 2, w * 0.7);
}
export function label(i, s) {
  const c = document.createElement('canvas'), w = [375, 512, 512, 512][i], h = [512, 373, 511, 380][i]; c.width = w; c.height = h; stamp(c.getContext('2d'), i, s, 0, 0, w, h, 104); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return new T.MeshPhysicalMaterial({ map: t, roughness: 0.85, transparent: true });
}
