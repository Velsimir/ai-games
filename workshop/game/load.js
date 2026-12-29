import { T } from './lib.js';

const el = document.querySelector('#load'); let ink = [...document.querySelectorAll('#load .k')], at = 0, turn = 0, hooked = false;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await Promise.race([document.fonts.load('700 48px Neucha', 'Готово').catch(() => {}), wait(5000)]);
export const pause = () => Promise.race([new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))), wait(70)]);
export function reopen(html) { turn++; at = 0; el.style.transition = 'none'; el.style.setProperty('--p', 0); el.querySelector('div').innerHTML = html; ink = [...el.querySelectorAll('.k')]; if (!el.isConnected) document.body.append(el); el.style.transition = 'none'; el.offsetWidth; el.style.transition = ''; el.classList.remove('bye'); }
export function close() { const n = turn; el.classList.add('bye'); setTimeout(() => { if (n === turn) el.remove(); }, 800); }
export async function step(k) { at = Math.max(at, k); el.style.setProperty('--p', at); ink.forEach((p, i) => { p.style.strokeDashoffset = 1 - Math.min(1, Math.max(0, at * ink.length - i)); }); el.setAttribute('aria-valuenow', Math.round(at * 100)); await pause(); }

const bare = (st, f) => {
  const was = []; st.scene.traverse((o) => { if (o.isLight) return; was.push([o, o.visible, o.frustumCulled]); o.visible = true; o.frustumCulled = false; });
  try { return f(); } finally { for (const [o, v, c] of was) { o.visible = v; o.frustumCulled = c; } }
};
const casters = () => {
  const o = new T.Group(), q = new T.BoxGeometry(0.01, 0.01, 0.01), t = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.needsUpdate = true;
  for (const side of [T.FrontSide, T.DoubleSide]) for (const map of [null, t]) for (const n of [1, 0, 2, 0]) { const m = new T.MeshBasicMaterial({ side, map }), k = n ? new T.InstancedMesh(q, m, 1) : new T.Mesh(q, m); if (n > 1) k.setColorAt(0, new T.Color(1, 1, 1)); k.castShadow = true; o.add(k); } return o;
};
export async function warm(st, g, n, dev, from = 0.55, last = null) {
  const r = st.r, gl = r.getContext(), px = new Uint8Array(4), cam = new T.PerspectiveCamera(90, 1, 0.1, 900); cam.position.set(0, 60, 40); cam.lookAt(0, 0, 0);
  const extra = g.heat ? g.heat() : []; extra.push(casters()); extra.forEach((o) => st.scene.add(o));
  try { await Promise.race([bare(st, () => r.compileAsync(st.scene, st.cam)), wait(9000)]); } catch (e) { console.warn('warm', e); }
  await step(from + 0.15);
  for (let i = 0; i < n; i++) {
    g.go(i); for (let k = 0; k < 3; k++) { g.frame(1 / 60); st.sim(0.7); }
    bare(st, () => { r.render(st.scene, st.cam); r.render(st.scene, cam); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }); await step(from + 0.15 + (0.98 - from - 0.15) * (i + 1) / n);
  }
  extra.forEach((o) => st.scene.remove(o)); g.idle(); g.frame(1 / 60); st.frame(1 / 60, 0); if (st.quality && !st.quality.probed) st.quality.probe(); await step(1); await wait(260);
  if (dev) window.__late = []; if (dev && !hooked) { hooked = true; const f = gl.linkProgram; gl.linkProgram = function (p) { window.__late.push([g.G.i, (gl.getAttachedShaders(p) || []).map((s) => (gl.getShaderSource(s).match(/#define SHADER_NAME .*/) || [''])[0] + gl.getShaderSource(s).length).join('|')]); return f.call(gl, p); }; }
  if (last) last(); close(); document.body.classList.add('ready');
}
