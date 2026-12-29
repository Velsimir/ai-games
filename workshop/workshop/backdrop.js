import { T, clamp } from '../game/lib.js';

const MOODS = ['day', 'warm', 'night'], FRAME = { shoes: [0, 28, -80, 200, 112.5], cloth: [-6, 30, -80, 200, 112.5] };
const VERT = 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', FRAG = `varying vec2 vU;uniform sampler2D tA,tB;uniform float uK;
void main(){gl_FragColor=vec4(mix(texture2D(tA,vU).rgb,texture2D(tB,vU).rgb,uK),1.);
#include <colorspace_fragment>
}`;

export async function createBackdrop(st) {
  const pics = {}, U = { tA: { value: null }, tB: { value: null }, uK: { value: 0 } }, m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, toneMapped: false })), hid = []; let on = null;
  m.visible = false; m.name = 'backdrop'; st.scene.add(m);
  for (const n in FRAME) try {
    pics[n] = await Promise.all(MOODS.map(async (k) => { const i = new Image(); i.src = new URL(`../sets/${n}/back-${k}.webp`, import.meta.url).href; await i.decode(); const t = new T.Texture(i); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter; t.needsUpdate = true; st.r.initTexture(t); return t; }));
    U.tA.value = U.tB.value = pics[n][0];
  } catch (e) { delete pics[n]; console.warn('back', n, e); }
  const keep = new Set([...st.room.children.slice(0, 7), ...st.near]);
  return {
    set(id) {
      on = pics[id] || null; m.visible = !!on; for (const [o, v] of hid) o.visible = v; hid.length = 0; if (!id) return; const drop = (o) => { hid.push([o, o.visible]); o.visible = false; }; if (!on) { st.goods.forEach(drop); return; }
      const [x, y, z, w, h] = FRAME[id]; m.position.set(x, y, z); m.scale.set(w, h, 1); for (const o of st.room.children) if (!keep.has(o)) drop(o);
    },
    frame() { for (const [o] of hid) o.visible = false; if (!on) return; const d = clamp(st.D.day) * 2, i = Math.min(1, Math.floor(d)); U.tA.value = on[i]; U.tB.value = on[i + 1]; U.uK.value = d - i; }
  };
}
