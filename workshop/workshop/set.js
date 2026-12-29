import { T, clamp, mix, ss, damp } from '../game/lib.js';
import { ART } from '../game/scenes.js';

const MOODS = ['day', 'warm', 'night'], VERT = 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}', FRAG = `precision highp float;varying vec2 vU;uniform sampler2D tA,tB,tD;uniform float uK,uT,uGo,uDay,uMove;uniform vec2 uC,uS,uP,uPx,uAt;uniform vec4 uBox;uniform float uOn;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float dust(vec2 p,float s,float t){vec2 g=p*s,i=floor(g),f=fract(g);float r=h1(i),q=h1(i+7.7);if(r<.72)return 0.;vec2 c=vec2(.5)+.32*vec2(sin(t*(.13+.2*q)+r*40.),cos(t*(.1+.17*r)+q*40.));float d=length(f-c)*uPx.y/s;return smoothstep(1.7,.25,d)*(.35+.65*sin(t*(.5+q)+r*30.)*sin(t*(.5+q)+r*30.));}
void main(){
vec2 z=(vU-.5)*uS*mix(1.,.62,uGo)+mix(uC,mix(uC,uAt,.8),uGo);
float d0=texture2D(tD,z).r;vec2 u=z+uP*(d0-.27);float d=texture2D(tD,u).r;u=z+uP*(mix(d0,d,.5)-.27);
vec3 m=texture2D(tD,u).rgb;float o=smoothstep(.75,1.,m.g)*uMove;
vec2 w=vec2(sin(uT*.9+u.y*21.+u.x*9.)+.6*sin(uT*1.7+u.y*47.+3.*sin(uT*.23)),cos(uT*.7+u.x*26.)*.5)*(.6+.4*sin(uT*.31+u.x*5.));
vec2 k=u+w*o*vec2(.00055,.00055)*vec2(1.,uPx.x/uPx.y);
vec3 c=mix(texture2D(tA,k).rgb,texture2D(tB,k).rgb,uK);
c*=1.-.14*smoothstep(.75,1.,m.g)*(1.-clamp(uDay*2.,0.,1.));
vec2 b=(u-uBox.xy)/(uBox.zw-uBox.xy);float e=uOn*smoothstep(-.02,.02,min(min(b.x,1.-b.x),min(b.y,1.-b.y)));c=mix(c,1.-(1.-c)*(1.-c*.42),e*.75);
vec2 p=vU*vec2(uPx.x/uPx.y,1.);float a=dust(p+vec2(uT*.0035,-uT*.0022),13.,uT)+.6*dust(p*1.3+vec2(-uT*.002,-uT*.003)+4.,21.,uT);float lit=dot(c,vec3(.3,.6,.1)),beam=smoothstep(1.05,.1,abs(u.x*1.1+u.y*.35-.55)*1.6);
c+=a*beam*uMove*mix(vec3(1.,.93,.8),vec3(1.,.72,.42),clamp(uDay*2.,0.,1.))*(.10+.2*lit)*mix(1.,.3,clamp(uDay*2.-1.,0.,1.));
vec2 q=vU-.5;c*=1.-.1*smoothstep(.25,.95,dot(q,q)*2.2);c+=(h1(gl_FragCoord.xy+fract(uT)*61.)-.5)*.018;
gl_FragColor=vec4(c,1.);}`;

const again = async (f) => { for (let n = 0; ; n++) { try { return await f(n); } catch (e) { if (n > 3 || e.gone) throw e; await new Promise((r) => setTimeout(r, 150 * (n + 1))); } } };
const pic = (u) => again(async (n) => { const i = new Image(); i.src = n ? u + '?' + n : u; await i.decode(); return i; });

export async function createSet(st, name, step = () => {}) {
  const base = new URL(`../sets/${name}/`, import.meta.url).href, META = await again(async () => { const q = await fetch(base + 'set.json'); if (q.status === 404) throw Object.assign(new Error('no set'), { gone: true }); return q.json(); }), scene = new T.Scene(), cam = new T.Camera(), sets = {}, still = matchMedia('(prefers-reduced-motion:reduce)');
  const U = { tA: { value: null }, tB: { value: null }, tD: { value: null }, uK: { value: 0 }, uT: { value: 0 }, uGo: { value: 0 }, uDay: { value: 0 }, uMove: { value: 1 }, uC: { value: new T.Vector2(0.5, 0.5) }, uS: { value: new T.Vector2(1, 1) }, uP: { value: new T.Vector2() }, uPx: { value: new T.Vector2(1, 1) }, uAt: { value: new T.Vector2(0.5, 0.5) }, uBox: { value: new T.Vector4(0, 0, 0, 0) }, uOn: { value: 0 } };
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false, toneMapped: false })); quad.frustumCulled = false; scene.add(quad);
  const tex = (i) => { const t = new T.Texture(i); t.colorSpace = T.NoColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; };
  const solo = !!META.wide.hero, LAY = solo ? ['a', 'b'] : ['a', 'b', 'c', 'e'], MAIN = solo ? 'hero' : 'easel', box = (s, n) => solo ? s.m.hero : s.m.slots[n].box; let ahead = 0;
  let view = null, state = '', want = null, sway = 0, hot = null, on = 0, done = [], at = 0, soft = null;
  async function load(v, f = () => {}) {
    if (sets[v]) return sets[v].wait; const s = sets[v] = { v, m: META[v], ok: false }; let n = 0; const get = async (k) => { const i = await pic(base + k + '.webp'); f(++n / (1 + 3 * LAY.length)); return i; };
    s.wait = (async () => { const [d, ...p] = await Promise.all([get(v + '-depth'), ...MOODS.flatMap((m) => LAY.map((k) => get(`${v}-${m}-${k}`)))]); s.depth = tex(d); s.depth.generateMipmaps = false; s.depth.minFilter = T.LinearFilter; s.moods = MOODS.map((m, i) => { const q = p.slice(i * LAY.length); return { a: q[0], b: q[1], c0: q[2], e: q[3], c: null, x: null, t: null, s: '' }; }); s.ok = true; })(); return s.wait;
  }
  function patch(x, img, sx, sy, X, Y, W, H, f, left = f) { soft = soft || document.createElement('canvas'); if (soft.width < W || soft.height < H) { soft.width = Math.max(soft.width, W); soft.height = Math.max(soft.height, H); } const q = soft.getContext('2d'); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, soft.width, soft.height); q.drawImage(img, sx, sy, W, H, 0, 0, W, H); q.globalCompositeOperation = 'destination-in'; for (const [c, d, a, b] of [[W, 0, X < 6, X + W > x.canvas.width - 6], [0, H, Y < 6, Y + H > x.canvas.height - 6]]) { const g = q.createLinearGradient(0, 0, c, d), k = f / (c || d); g.addColorStop(0, a ? '#000' : '#0000'); g.addColorStop(c ? left / c : k, '#000'); g.addColorStop(1 - k, '#000'); g.addColorStop(1, b ? '#000' : '#0000'); q.fillStyle = g; q.fillRect(0, 0, W, H); } x.drawImage(soft, 0, 0, W, H, X, Y, W, H); }
  function compose(s, i) {
    const M = s.moods[i], key = done.map((v) => +v).join('') + at; if (M.s === key) return false; M.s = key; if (!M.c) { M.c = document.createElement('canvas'); [M.c.width, M.c.height] = s.m.size; M.x = M.c.getContext('2d', { alpha: false }); M.t = tex(M.c); }
    if (solo) { const q = s.m.b, w = Math.round(s.m.size[0] * 0.02); M.x.drawImage(M.a, 0, 0); if (done[0]) for (const p of s.m.page || [[...q, w, w]]) patch(M.x, M.b, p[0] - q[0], p[1] - q[1], p[0], p[1], p[2] - p[0], p[3] - p[1], p[5] || 10, p[4] || 10); M.t.needsUpdate = true; return true; }
    const { size: [W, H], b, e, slots } = s.m, x = M.x, px = (n) => { const q = slots[n].box; return [Math.floor(q[0] * W), Math.floor(q[1] * H), Math.ceil(q[2] * W), Math.ceil(q[3] * H)]; }, on = ART.map((_, k) => k), gone = (k) => done[k] || k === at; x.drawImage(M.a, 0, 0);
    const f = Math.round(W * (s.v === 'tall' ? 0.01 : 0.006)), area = (g, n, m, r, near) => {
      const q = px(n); let X = Math.max(b[0], q[0] - m), Y = Math.max(b[1], q[1] - m), R = Math.min(b[2], q[2] + r), B = Math.min(b[3], q[3] + m);
      for (const z of near) { const w = g === M.b, up = z[1] < q[3] && z[3] > q[1] - f * 3; if (z[0] >= q[2]) { if (up) R = Math.max(q[2], Math.min(R, z[0] - (w ? 4 : 0))); } else if (z[2] <= q[0]) { if (up) X = Math.min(q[0], Math.max(X, z[2] + (w ? f * 2 : 0))); } else if (z[1] >= q[3]) B = Math.max(q[3], Math.min(B, z[1] - (w ? 4 : 0))); else if (z[3] <= q[1]) Y = Math.min(q[1], Math.max(Y, z[3] + (w ? f * 3 : 0))); }
      patch(x, g, X - b[0], Y - b[1], X, Y, R - X, B - Y, f); if (g === M.b) x.drawImage(g, q[0] - b[0], q[1] - b[1], q[2] - q[0], q[3] - q[1], q[0], q[1], q[2] - q[0], q[3] - q[1]); else patch(x, g, q[0] - b[0] - 3, q[1] - b[1] - 3, q[0] - 3, q[1] - 3, q[2] - q[0] + 6, q[3] - q[1] + 6, 3);
    };
    const stay = on.filter((k) => k && !gone(k)).map((k) => px('todo' + k)), bare = on.filter((k) => !done[k]).map((k) => px('done' + k)); for (const k of on) if (k && gone(k)) area(M.c0, 'todo' + k, f * 2, f * 3, stay); for (const k of on) if (done[k]) area(M.b, 'done' + k, f * 2, f * 3, bare);
    if (at < 0) area(M.c0, 'easel', f * 3, f * 3, []); else if (at > 0) patch(x, M.e, (at - 1) * e[2], 0, e[0], e[1], e[2], e[3], f * 2); M.t.needsUpdate = true; return true;
  }
  const pick = () => { const v = st.aspect < 1 ? 'tall' : 'wide'; if (want !== v) { want = v; load(v).then(() => { if (want === v) view = v; }).catch(() => { delete sets[v]; want = null; }); } if (sets[v] && sets[v].ok) view = v; return view && sets[view]; };
  const fit = (s) => { const a = s.m.size[0] / s.m.size[1], w = st.aspect, k = 0.985; U.uS.value.set(w > a ? k : k * w / a, w > a ? k * a / w : k); const e = box(s, MAIN), cx = (e[0] + e[2]) / 2, m = U.uS.value.x / 2; U.uC.value.set(clamp(mix(0.5, cx + (view === 'wide' ? 0.1 : 0.12), clamp((k - U.uS.value.x) * 5)), m + 0.0075, 1 - m - 0.0075), 0.5 - (k - U.uS.value.y) * 0.12); };
  await load(st.aspect < 1 ? 'tall' : 'wide', step);
  const names = () => { if (solo) return [['hero', 0]]; const l = []; if (at >= 0) l.push(['easel', at]); for (let k = 1; k < ART.length; k++) if (!done[k] && k !== at) l.push(['todo' + k, k]); for (let k = 0; k < ART.length; k++) if (done[k]) l.push(['done' + k, k]); return l; };
  return {
    scene, get ready() { return !!pick(); }, set(d) { if (solo) { done = [!!d]; return; } done = ART.map((A) => d.includes(A.id)); at = done.indexOf(false); },
    rest() { hot = null; on = 0; ahead = 0; for (const v in sets) { const s = sets[v]; if (!s.ok) continue; s.depth.dispose(); for (const M of s.moods) if (M.c) { M.t.dispose(); M.c.width = M.c.height = 0; M.c = M.x = M.t = null; M.s = ''; } } }, look(x) { sway = x; }, hover(k) { hot = k; },
    warm() { const s = pick(); for (const i of [0, 1, 2]) { compose(s, i); st.r.initTexture(s.moods[i].t); } st.r.initTexture(s.depth); },
    pick(x, y) { const s = pick(); if (!s) return null; fit(s); const b = st.cv.getBoundingClientRect(), u = ((x - b.left) / b.width - 0.5) * U.uS.value.x + U.uC.value.x, v = 1 - ((0.5 - (y - b.top) / b.height) * U.uS.value.y + U.uC.value.y); for (const [n, k] of names()) { const q = box(s, n); if (u > q[0] - 0.006 && u < q[2] + 0.006 && v > q[1] - 0.008 && v < q[3] + 0.008) return k; } return null; },
    aim(k) { const s = pick(), n = names().find((q) => q[1] === k); if (!s || !n) return; const q = box(s, n[0]); U.uAt.value.set((q[0] + q[2]) / 2, 1 - (q[1] + q[3]) / 2); },
    draw(dt, tm, go) {
      const s = pick(); if (!s) return false; fit(s); const d = clamp(st.D.day) * 2, i = Math.min(1, Math.floor(d)), k = d - i; let busy = k < 1 && compose(s, i); if (k > 0) busy = compose(s, i + 1) || busy; ahead = busy ? 0 : ahead + 1; if (ahead > 90 && ahead % 20 === 0) for (const j of [0, 1, 2]) if (compose(s, j)) { st.r.initTexture(s.moods[j].t); break; } U.tA.value = s.moods[i].t || s.moods[i + 1].t; U.tB.value = s.moods[i + 1].t || s.moods[i].t; U.uK.value = ss(0, 1, k); U.tD.value = s.depth; U.uDay.value = st.D.day; U.uT.value = tm % 1000; U.uGo.value = ss(0, 1, go); U.uMove.value = still.matches ? 0 : 1; U.uPx.value.set(st.W, st.HT);
      const p = U.uP.value; p.x += ((still.matches ? 0 : sway * 0.02 + 0.003 * Math.sin(tm * 0.21)) - p.x) * damp(3, dt); p.y = still.matches ? 0 : 0.002 * Math.sin(tm * 0.17); on += ((hot === null ? 0 : 1) - on) * damp(10, dt); U.uOn.value = on; if (hot !== null) { const n = names().find((q) => q[1] === hot); if (n) { const q = box(s, n[0]); U.uBox.value.set(q[0], 1 - q[3], q[2], 1 - q[1]); } } st.r.render(scene, cam); return true;
    }
  };
}
