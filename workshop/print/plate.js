import { T, V, clamp, ss, NOISE, target, std, mesh, box, blob } from '../game/lib.js';
import { createArt, PW, PH, NX, NY } from './art.js';

export { PW, PH };
export const TOP = 1.9, SW = 18, SH = 23;
export const INK = [new T.Color(0xb9482c), new T.Color(0x1f1a24)];

export function field(r, W, H, rx, groups, GX, GZ) {
  const ry = Math.round(rx * H / W), RT = groups.map(() => target(rx, ry, { type: T.HalfFloatType })), CH = {}, grid = {}, area = { all: new Uint8Array(GX * GZ).fill(1) }, win = new Uint8Array(GX * GZ).fill(1);
  groups.forEach((g, i) => g.forEach((n, j) => { CH[n] = [i, j]; grid[n] = new Float32Array(GX * GZ); }));
  const FULL = new T.Vector4(-9, -9, W + 9, H + 9), uWin = { value: FULL.clone() }, sU = { s: { value: new T.Vector4() }, p: { value: new T.Vector4() }, c: { value: new T.Vector4() }, k: { value: FULL.clone() }, kn: { value: 0 }, sz: { value: new T.Vector2(W, H) } }; let K = null;
  const mk = (eq) => new T.ShaderMaterial({ uniforms: sU, depthTest: false, depthWrite: false, transparent: true, toneMapped: false, blending: T.CustomBlending, blendEquation: eq, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendEquationAlpha: eq, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor,
    vertexShader: 'varying vec2 vP;uniform vec4 s,p;uniform vec2 sz;void main(){vec2 lo=min(s.xy,s.zw)-p.x-p.y,hi=max(s.xy,s.zw)+p.x+p.y;vP=mix(lo,hi,uv);gl_Position=vec4(vP/sz*2.-1.,0.,1.);}',
    fragmentShader: `precision highp float;varying vec2 vP;uniform vec4 s,p,c,k;uniform float kn;${NOISE}float inK(vec2 v){float e=min(min(v.x-k.x,v.y-k.y),min(k.z-v.x,k.w-v.y))+(vn(v*1.7)-.5)*kn+(vn(v*6.)-.5)*kn*.4;return smoothstep(-.02,.03,e);}void main(){float d;if(p.w>.5){vec2 q=vP-s.xy;float a=p.z;q=vec2(cos(a)*q.x+sin(a)*q.y,-sin(a)*q.x+cos(a)*q.y);d=max(abs(q.x)-p.x,abs(q.y)-p.y);d=1.-smoothstep(-.12,.06,d+(vn(vP*4.)-.5)*.10);}else{vec2 e=s.zw-s.xy,q=vP-s.xy;float t=clamp(dot(q,e)/max(dot(e,e),1e-6),0.,1.);float kk=length(q-e*t)/p.x;kk+=(vn(vP*3.2/max(p.x,.5)+fract(s.xy*7.3)*40.)-.5)*p.z;d=1.-smoothstep(p.y,1.,kk);}gl_FragColor=c*d*inK(vP);}` });
  const eqs = { add: mk(T.AddEquation), max: mk(T.MaxEquation), sub: mk(T.ReverseSubtractEquation) }, q = new T.Mesh(new T.PlaneGeometry(2, 2), eqs.add), sc = new T.Scene(), oc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); q.frustumCulled = false; sc.add(q);
  const gx = (i) => (i + 0.5) / GX * W - W / 2, gz = (j) => (j + 0.5) / GZ * H - H / 2, cell = W * H / GX / GZ;
  function gpu(ch, mode, amt, s, par, free) { sU.k.value.copy(K && !free ? K : FULL); const [t, c] = CH[ch]; sU.s.value.set(s[0] + W / 2, s[1] + H / 2, s[2] + W / 2, s[3] + H / 2); sU.p.value.set(...par); sU.c.value.set(0, 0, 0, 0).setComponent(c, amt); q.material = eqs[mode]; const o = r.getRenderTarget(), ac = r.autoClear; r.autoClear = false; r.setRenderTarget(RT[t]); r.render(sc, oc); r.setRenderTarget(o); r.autoClear = ac; }
  function cpu(ch, mode, amt, on, f, x0, x1, z0, z1) { const g = grid[ch], A = area[on], a = Math.max(0, Math.floor((x0 / W + 0.5) * GX)), b = Math.min(GX - 1, Math.ceil((x1 / W + 0.5) * GX)), c = Math.max(0, Math.floor((z0 / H + 0.5) * GZ)), d = Math.min(GZ - 1, Math.ceil((z1 / H + 0.5) * GZ)); let n = 0; for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { const k = j * GX + i; if (!win[k]) continue; const v = f(gx(i), gz(j)) * amt; if (v <= 0) continue; const o = g[k]; g[k] = mode === 'add' ? Math.min(1, o + v) : mode === 'max' ? Math.max(o, v) : Math.max(0, o - v); if (A[k]) n += Math.abs(g[k] - o); } return n * cell; }
  function stroke(ch, mode, amt, x0, z0, x1, z1, rad, o = {}) { const { hard = 0.55, rough = 0.25, on = 'all' } = o; gpu(ch, mode, amt, [x0, z0, x1, z1], [rad, hard, rough, 0]); const dx = x1 - x0, dz = z1 - z0, L = dx * dx + dz * dz || 1e-6; return cpu(ch, mode, amt, on, (x, z) => { const t = clamp(((x - x0) * dx + (z - z0) * dz) / L); return 1 - ss(hard, 1, Math.hypot(x - x0 - dx * t, z - z0 - dz * t) / rad); }, Math.min(x0, x1) - rad, Math.max(x0, x1) + rad, Math.min(z0, z1) - rad, Math.max(z0, z1) + rad); }
  function blade(ch, mode, amt, x, z, half, thick, ang, on = 'all') { gpu(ch, mode, amt, [x, z, x, z], [half, thick, ang, 1]); const R = half + thick, c = Math.cos(ang), s = Math.sin(ang); return cpu(ch, mode, amt, on, (px, pz) => { const a = (px - x) * c + (pz - z) * s, b = -(px - x) * s + (pz - z) * c; return Math.abs(a) < half && Math.abs(b) < Math.max(thick, 0.2) ? 1 : 0; }, x - R, x + R, z - R, z + R); }
  function flood(ch, mode, amt, free) { gpu(ch, mode, amt, [-W / 2, -H / 2, W / 2, H / 2], [W * 3, 0.9, 0, 0], free); const g = grid[ch]; for (let k = 0; k < g.length; k++) if (free || win[k]) g[k] = mode === 'add' ? Math.min(1, g[k] + amt) : mode === 'max' ? Math.max(g[k], amt) : Math.max(0, g[k] - amt); }
  function progress(ch, on = 'all', inv, vis = 0.9) { const g = grid[ch], a = area[on]; let s = 0, n = 0; for (let k = 0; k < g.length; k++) if (a[k] && win[k]) { n++; s += inv ? 1 - g[k] : Math.min(1, g[k] / vis); } return n ? s / n : 1; }
  function size(on) { let n = 0; const a = area[on]; for (let k = 0; k < a.length; k++) if (a[k] && win[k]) n++; return n * cell; }
  function clip(x0, z0, x1, z1, n = 0) { if (x0 == null) { K = null; win.fill(1); uWin.value.copy(FULL); return; } K = new T.Vector4(x0 + W / 2, z0 + H / 2, x1 + W / 2, z1 + H / 2); sU.kn.value = n; uWin.value.copy(K); for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) { const x = gx(i), z = gz(j); win[j * GX + i] = x > x0 && x < x1 && z > z0 && z < z1 ? 1 : 0; } }
  function nearest(ch, on, x, z, R, inv, lim = 0.85) { const g = grid[ch], a = area[on]; let b = null, bd = R; for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) { const k = j * GX + i; if (!a[k] || !win[k] || (inv ? g[k] < 1 - lim : g[k] > lim)) continue; const d = Math.hypot(gx(i) - x, gz(j) - z); if (d < bd) { bd = d; b = [gx(i), gz(j), d]; } } return b; }
  function mask(n, f) { const a = area[n] = new Uint8Array(GX * GZ); for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) if (f(gx(i), gz(j))) a[j * GX + i] = 1; }
  function clear(names) { const o = r.getRenderTarget(), cc = r.getClearColor(new T.Color()).clone(), ca = r.getClearAlpha(); if (!names) { r.setClearColor(0, 0); RT.forEach((t) => { r.setRenderTarget(t); r.clear(true, false, false); }); r.setClearColor(cc, ca); r.setRenderTarget(o); for (const k in grid) grid[k].fill(0); } else names.forEach((n) => flood(n, 'sub', 1, true)); }
  const val = (ch, x, z) => { const i = Math.floor((x / W + 0.5) * GX), j = Math.floor((z / H + 0.5) * GZ); return i < 0 || j < 0 || i >= GX || j >= GZ ? 0 : grid[ch][j * GX + i]; };
  clear(); return { val, RT, grid, area, stroke, blade, flood, progress, size, clip, nearest, mask, clear, uWin, W, H };
}

const HEAD = `
uniform sampler2D uD,uA,uB,uC;uniform vec4 uWin;uniform float uRem,uGlow,uTm,uWet,uBd;uniform vec3 uI1,uI2;
${NOISE}
vec2 D(vec2 p){return texture2D(uD,vec2(1.-p.x/16.,p.y/20.)).rg;}
vec4 A(vec2 p){return texture2D(uA,p/vec2(16.,20.));}vec4 B(vec2 p){return texture2D(uB,p/vec2(16.,20.));}vec4 Cc(vec2 p){return texture2D(uC,p/vec2(16.,20.));}
`;

export function createPlate(st) {
  const { r, M } = st, art = createArt(), F = field(r, PW, PH, 640, [['cut1', 'cut2', 'str1', 'str2'], ['ink1', 'ink2', 'rub1', 'rub2'], ['chalk', 'chalk2', 'x1', 'x2']], 64, 80);
  const hf = new Uint16Array(NX * NY * 2); for (let i = 0; i < NX * NY; i++) { hf[i * 2] = T.DataUtils.toHalfFloat(clamp(art.dW[i], -4, 4)); hf[i * 2 + 1] = T.DataUtils.toHalfFloat(clamp(art.dL[i], -4, 4)); }
  const dt = new T.DataTexture(hf, NX, NY, T.RGFormat, T.HalfFloatType); dt.minFilter = dt.magFilter = T.LinearFilter; dt.needsUpdate = true;
  F.mask('aW', (x, z) => art.W(x, z) < -0.06); F.mask('none', () => false); F.mask('aL', (x, z) => art.L(x, z) < -0.06);
  const U = { uD: { value: dt }, uA: { value: F.RT[0].texture }, uB: { value: F.RT[1].texture }, uC: { value: F.RT[2].texture }, uWin: F.uWin, uBd: { value: 1 }, uRem: { value: 0 }, uGlow: { value: 0 }, uTm: { value: 0 }, uWet: { value: 1 }, uI1: { value: INK[0] }, uI2: { value: INK[1] } };

  const G = new T.Group(); st.scene.add(G);
  const bed = mesh(box(20.4, 0.7, 25.2, 0.12), M.pale, 0, 0, 0); G.add(bed, blob(20.4, 25.2, 1.2, 0.6));
  { const m = std({ color: 0x3a2a1c, roughness: 0.9 }); for (const x of [-1, 1]) for (const z of [-1, 1]) G.add(mesh(box(1.5, 0.05, 0.13, 0.01), m, x * (SW / 2 - 0.65), 0.69, z * (SH / 2 + 0.06), false), mesh(box(0.13, 0.05, 1.5, 0.01), m, x * (SW / 2 + 0.06), 0.69, z * (SH / 2 - 0.65), false)); }
  const board = new T.Group(); G.add(board);
  board.add(mesh(box(PW + 0.04, 0.82, PH + 0.04, 0.03), M.aged, 0, 0.7, 0), mesh(box(PW, 0.38, PH, 0.02), std({ color: 0x9a7446, roughness: 0.8 }), 0, 1.5, 0));
  const bm = std({ roughness: 0.6, clearcoat: 1, clearcoatRoughness: 0.2, specularIntensity: 0.5 });
  bm.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vB;varying vec3 vX,vY,vZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB=position.xz+vec2(8.,10.);vX=normalize(normalMatrix*vec3(1,0,0));vY=normalize(normalMatrix*vec3(0,1,0));vZ=normalize(normalMatrix*vec3(0,0,1));');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vB;varying vec3 vX,vY,vZ;${HEAD}
float pf(float d){return 1.-smoothstep(-.15,.01,d);}
float Hh(vec2 p){vec2 d=D(p);vec4 a=A(p);bool b1=uBd<1.5;float dk=b1?d.x:d.y,k=max((b1?a.r:a.g)*pf(dk),.8*smoothstep(.05,.9,b1?a.b:a.a));float rg=(vn(vec2(p.x*1.1+p.y*.5,p.y*6.-p.x*2.)+3.)-.5)*.075*smoothstep(-.12,-.34,dk);return -k*(.2+rg);}
float cutK,inkK,wetK;`)
      .replace('#include <map_fragment>', `
vec2 P=vB,dd=D(P);vec4 a=A(P),b=B(P),c=Cc(P);float ax=max(fwidth(dd.x),.004),ay=max(fwidth(dd.y),.004);float mW=1.-smoothstep(-ax,ax,dd.x),mL=1.-smoothstep(-ay,ay,dd.y);
bool b1=uBd<1.5;float dk=b1?dd.x:dd.y,ak=b1?a.r:a.g,mk=b1?mW:mL;cutK=max(ak*mk,smoothstep(.2,.7,b1?a.b:a.a));
vec3 fresh=vec3(.70,.485,.265)*(.86+.2*vn(P*vec2(9.,2.))+.12*vn(P*26.));fresh=mix(fresh,vec3(.80,.62,.40),.35*smoothstep(.3,.8,vn(P*vec2(1.2,7.))));
vec3 stain=(b1?vec3(.055,.082,.092):vec3(.105,.066,.05))*(.8+.4*fb(P*.7))+.012*vn(P*30.);
float wb=.016*(vn(P*14.)-.5),ln=1.-smoothstep(.012,.032,abs(dk)+wb);if(b1)ln=max(ln,.3*(1.-smoothstep(.012,.032,abs(dd.y)+wb)));float ck=smoothstep(.15,.6,b1?c.r:c.g);stain=mix(stain,vec3(.72,.69,.62),ln*ck*.85);
float need=uRem<.5?0.:mk*(1.-smoothstep(.3,.6,ak));float iw=smoothstep(-.03,.03,min(min(P.x-uWin.x,P.y-uWin.y),min(uWin.z-P.x,uWin.w-P.y)));
float ht=smoothstep(.25,.6,abs(fract((P.x+P.y)*2.2)-.5)*2.)*(.7+.3*vn(P*9.));
vec3 sf=stain;float ka=b1?smoothstep(.05,.75,b.r*(.86+.28*vn(P*7.))):0.,kb=b1?0.:smoothstep(.05,.75,b.g*(.86+.28*vn(P*7.)));sf=mix(sf,uI1*(.9+.16*vn(P*19.)),ka);sf=mix(sf,uI2*(.9+.3*vn(P*19.)),kb);
sf=mix(sf,vec3(.86,.82,.72),clamp(need*ck*(1.-.8*max(ka,kb))*(.26+.34*ht)*mix(.42,1.,iw)*(1.+uGlow*.9),0.,1.));
inkK=max(ka,kb)*(1.-cutK);wetK=uWet;
float sh=clamp((Hh(P+vec2(-.13,-.11))-Hh(P))*5.,0.,1.);
diffuseColor.rgb=mix(sf,fresh*(1.-.5*sh),cutK);diffuseColor.rgb*=1.-.35*cutK*(1.-smoothstep(0.,.07,-dk))*step(.5,ak);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(.62,.3,inkK*wetK),.92,cutK);')
      .replace('#include <normal_fragment_maps>', 'float ee=.022;float h0=Hh(P),hx=Hh(P+vec2(ee,0.)),hz=Hh(P+vec2(0.,ee));float pl=inkK*(.0035+.006*uWet);vec2 op=vec2(vn(P*24.+.5)-vn(P*24.+vec2(1.,.5)),vn(P*24.+.5)-vn(P*24.+vec2(.5,1.)))*pl*22.;normal=normalize(vY-vX*((hx-h0)/ee*.9+op.x)-vZ*((hz-h0)/ee*.9+op.y));')
      .replace('#include <clearcoat_normal_fragment_maps>', '#include <clearcoat_normal_fragment_maps>\nclearcoatNormal=normal;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat=inkK*(.15+.6*uWet)+(1.-inkK)*(1.-cutK)*.1;material.clearcoatRoughness=mix(.45,.2,inkK*uWet);');
  };
  const face = mesh(new T.PlaneGeometry(PW, PH).rotateX(-Math.PI / 2), bm, 0, TOP, 0, false); board.add(face);

  function sheet(kind) {
    const nx = 40, nz = 50, g = new T.PlaneGeometry(SW, SH, nx, nz).rotateX(-Math.PI / 2), rest = g.attributes.position.array.slice(), p = g.attributes.position; g.setAttribute('rq', new T.BufferAttribute(rest.slice(), 3));
    const V1 = { uO1: { value: new T.Vector2() }, uO2: { value: new T.Vector2() }, uPr: { value: new T.Vector2() }, uSh: { value: -9 } };
    const m = std({ roughness: 0.92, side: T.DoubleSide, specularIntensity: 0.35, clearcoat: 0 });
    m.customProgramCacheKey = () => 'sheet-' + kind;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U, V1); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 rq;varying vec2 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB=rq.xz+vec2(8.,10.);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vB;${HEAD}uniform vec2 uO1,uO2,uPr;uniform float uSh;
float inB(vec2 p){vec2 q=min(p,vec2(16.,20.)-p)+(vn(p*3.)-.5)*.04;return smoothstep(-.02,.03,min(q.x,q.y));}
float cv1(vec2 p){vec2 d=D(p);vec4 a=A(p);float w=fwidth(d.x)+.006;float k=1.-max(a.r*(1.-smoothstep(-w,w,d.x)),smoothstep(.2,.7,a.b));float g=vn(p*31.)*.6+vn(p*13.)*.4;return inB(p)*k*smoothstep(.12,.6,B(p).b)*(1.-.75*smoothstep(.70,.86,g))*(.88+.12*vn(p*2.));}
float cv2(vec2 p){vec2 d=D(p);vec4 a=A(p);float w=fwidth(d.y)+.006;float k=1.-max(a.g*(1.-smoothstep(-w,w,d.y)),smoothstep(.2,.7,a.a));float g=vn(p*29.+7.)*.6+vn(p*12.+3.)*.4;return inB(p)*k*smoothstep(.12,.6,B(p).a)*(1.-.7*smoothstep(.72,.88,g));}`)
        .replace('#include <map_fragment>', kind === 'trace' ? `
vec2 P=vB;vec2 dd=D(P);vec4 c=Cc(P);float ib=inB(P);float wx=fwidth(dd.x)+.004,wy=fwidth(dd.y)+.004;float mW=1.-smoothstep(-wx,wx,dd.x),mL=1.-smoothstep(-wy,wy,dd.y);vec3 pp=vec3(.60,.585,.52)*(.92+.12*fb(P*1.3)+.05*vn(P*vec2(40.,3.)));
bool b1=uBd<1.5;float ln=max((b1?1.:.3)*(1.-smoothstep(.02,.055,abs(dd.x))),(b1?.55:1.)*(1.-smoothstep(.02,.055,abs(dd.y))))*ib;vec3 q=pp;q=mix(q,vec3(.50,.27,.19),(mL-mW)*ib*(b1?.38:.12));q=mix(q,vec3(.24,.25,.26),(1.-mL)*ib*.45);q=mix(q,vec3(.10,.10,.11),ln*.8);
float hh1=smoothstep(.2,.7,vn(vec2(P.x*9.+P.y*9.,(P.x-P.y)*1.3)));float gr=smoothstep(.1,.7,b1?c.r:c.g)*ib;q=mix(q,vec3(.12,.125,.135)*(1.+.6*(1.-ln)),gr*(.42+.4*hh1));if(!gl_FrontFacing)q=mix(pp*1.12,vec3(.85),.3*ib*(1.-gr*ln));diffuseColor.rgb=q;` : `
vec2 P=vB;vec3 pp=vec3(.80,.735,.605)*(.93+.09*fb(P*1.1)+.05*vn(P*vec2(3.,34.))*vn(P*vec2(34.,3.)));float k1=uPr.x>.5?cv1(P+uO1):0.,k2=uPr.y>.5?cv2(P+uO2):0.;vec3 q=pp;
if(gl_FrontFacing){float s1=smoothstep(.1,.7,B(P+uO1).b)*uPr.x,s2=smoothstep(.1,.7,B(P+uO2).a)*uPr.y;q=mix(q,mix(pp,uI1,.62),k1*.62);q=mix(q,mix(pp,uI2,.8),k2*.62);q*=1.-.05*max(s1,s2);}
else{q=mix(q,uI1*(.94+.14*vn(P*23.)),k1*.97);q=mix(q,uI2*(.9+.3*vn(P*23.)),k2*.965);}
diffuseColor.rgb=q;`)
        .replace('#include <roughnessmap_fragment>', kind === 'trace' ? 'float roughnessFactor=mix(.8,.45,smoothstep(.1,.7,uBd<1.5?Cc(vB).r:Cc(vB).g));' : 'float roughnessFactor=gl_FrontFacing?.92:mix(.92,.42,max(k1,k2));')
        .replace('#include <opaque_fragment>', 'outgoingLight+=vec3(1.,.9,.7)*.5*exp(-pow((vB.x+vB.y*.45-uSh)*.9,2.));\n#include <opaque_fragment>');
    };
    const k = mesh(g, m); k.castShadow = true; k.frustumCulled = false; k.visible = false; st.scene.add(k);
    const o = { m: k, V: V1, d: [0.76, 0.65], s: 99, R: 1.6, lim(d) { return Math.abs(d[0]) * SW / 2 + Math.abs(d[1]) * SH / 2; } };
    o.flat = (bow = 0, tw = 0) => { for (let i = 0; i < p.count; i++) { const x = rest[i * 3], z = rest[i * 3 + 2], a = x / 9, b = z / 11.5; p.setXYZ(i, x, bow * (a * a * 1.1 + b * b * 0.7) + tw * Math.sin(b * 2.2 + tw * 3) * 0.5 + 0.004 * Math.sin(x * 1.3 + z), z); } p.needsUpdate = true; g.computeVertexNormals(); };
    o.curl = (s, R = o.R, d = o.d) => { o.s = s; for (let i = 0; i < p.count; i++) { const x = rest[i * 3], z = rest[i * 3 + 2], q = x * d[0] + z * d[1]; if (q <= s) { p.setXYZ(i, x, 0, z); continue; } const a = (q - s) / R; let n, y; if (a < Math.PI) { n = s + R * Math.sin(a); y = R * (1 - Math.cos(a)); } else { const e = q - s - Math.PI * R; n = s - e; y = 2 * R + e * 0.05; } p.setXYZ(i, x + (n - q) * d[0], y, z + (n - q) * d[1]); } p.needsUpdate = true; g.computeVertexNormals(); };
    o.turn = () => { const d = o.d, s = o.s, R = o.R, q = new T.Quaternion().setFromAxisAngle(V(d[1], 0, -d[0]), Math.PI), t = 2 * s + Math.PI * R; k.position.x += d[0] * t; k.position.z += d[1] * t; k.position.y += 2 * R; k.quaternion.copy(q); o.flat(0.2); };
    o.reset = () => { k.position.set(0, 0, 0); k.quaternion.identity(); k.scale.setScalar(1); o.s = 99; o.flat(); }; o.flat(); return o;
  }

  const SF = field(r, 8.4, 7, 256, [['film', 'q1', 'q2', 'q3']], 30, 25), slab = new T.Group(), sU2 = { uF: { value: SF.RT[0].texture }, uCol: { value: INK[0].clone() } };
  slab.add(mesh(box(8.9, 0.36, 7.5, 0.1), std({ color: 0xb9cdc6, roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.55 }), 0, 0.02, 0), blob(8.9, 7.5, 0.8, 0.5));
  { const m = std({ roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12, transparent: true, depthWrite: false }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, sU2); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vB;varying vec3 vX,vY,vZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB=position.xz+vec2(4.2,3.5);vX=normalize(normalMatrix*vec3(1,0,0));vY=normalize(normalMatrix*vec3(0,1,0));vZ=normalize(normalMatrix*vec3(0,0,1));'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vB;varying vec3 vX,vY,vZ;uniform sampler2D uF;uniform vec3 uCol;${NOISE}`).replace('#include <map_fragment>', 'float f=texture2D(uF,vB/vec2(8.4,7.)).r*(.8+.4*vn(vB*5.));diffuseColor.rgb=uCol*(.85+.3*vn(vB*15.));diffuseColor.a=smoothstep(.05,.7,f)*.97;').replace('#include <normal_fragment_maps>', 'vec2 op=vec2(vn(vB*20.)-vn(vB*20.+vec2(.6,0.)),vn(vB*20.)-vn(vB*20.+vec2(0.,.6)))*.35;normal=normalize(vY-vX*op.x-vZ*op.y);').replace('#include <clearcoat_normal_fragment_maps>', '#include <clearcoat_normal_fragment_maps>\nclearcoatNormal=normal;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=diffuseColor.a;'); }; const f = mesh(new T.PlaneGeometry(8.4, 7).rotateX(-Math.PI / 2), m, 0, 0.4, 0, false); f.renderOrder = 2; slab.add(f); }
  slab.visible = false; st.scene.add(slab);
  function clear() { F.clip(); F.clear(); SF.clear(); U.uBd.value = 1; board.position.set(0, 0, 0); board.rotation.set(0, 0, 0); U.uRem.value = U.uGlow.value = 0; U.uWet.value = 1; }
  return { art, F, SF, U, G, board, face, sheet, slab, slabCol: sU2.uCol.value, clear };
}
