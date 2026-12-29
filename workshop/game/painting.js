import { T, V, clamp, mix, ss, rnd, NOISE, target, std, mesh, box, uvScale, painter } from './lib.js';
import { ART } from './scenes.js';
import { pic, relief } from './art.js';

export const PW = 16, PH = 20, HALF = 0.8;
export const LOSS = [], OVER = {}, TEAR = {};
const place = (k) => { const A = ART[k]; LOSS.splice(0, 3, ...A.loss); Object.assign(OVER, A.over); TEAR.a = A.tear.a; TEAR.b = A.tear.b; }; place(0);
export const toXZ = (px, py) => [px - PW / 2, PH / 2 - py];
export const toP = (x, z) => [x + PW / 2, PH / 2 - z];

const RIP = [[6, 16.4, 10.6, 13.9], [3.2, 5.6, 5.1, 9.4], [10.6, 12.2, 13.8, 13.6], [9.8, 5.9, 13.6, 3.9], [2.6, 12.4, 5.4, 15.4]], rip = (k) => new T.Vector4(...RIP[k % RIP.length]);
const CANVAS = 'uniform sampler2D tS;float L(float b){return dot(texture2D(tS,vU,b).rgb,vec3(.3,.5,.2));}void main(){vec4 c=texture2D(tS,vU);gl_FragColor=vec4(c.rgb,clamp(.5+(L(0.)-L(3.))*1.6+(L(3.)-L(5.))*.5,0.,1.));}';
const NORM = 'uniform sampler2D tS;uniform float uB;void main(){vec2 e=vec2(1./1024.,1./1280.)*exp2(uB);float a=texture2D(tS,vU,uB).a;gl_FragColor=vec4(normalize(vec3((a-texture2D(tS,vU+vec2(e.x,0.),uB).a),(a-texture2D(tS,vU+vec2(0.,e.y),uB).a),.55+uB*.4))*.5+.5,1.);}';
const SOOT = `vec4 soot(vec2 P,vec2 k){float a=fb(P*.17+k)+.22*(fb(P*.7+k*1.7)-.5),b=smoothstep(.34,.62,a);float dr=smoothstep(.62,.80,vn(vec2(P.x*1.5+k.x+.3*sin(P.y*.7),P.y*.14+k.y)));return vec4(mix(vec3(.058,.047,.033),vec3(.026,.022,.017),clamp(b*.8+dr*.5,0.,1.))*(.8+.4*fb(P*1.9+k)),mix(.60,.95,max(b,dr*.7)));}`;
const THUMB = SOOT + `
uniform sampler2D tS,tM,tO;uniform vec4 uT,uR;uniform float uK;const vec2 SZ=vec2(16.,20.);
void main(){vec2 P=vU*SZ;vec3 o=pow((uK>.5?texture2D(tS,vU):texture2D(tS,vU+.006*vec2(vn(P*2.)-.5,vn(P*2.+9.)-.5),3.6)).rgb,vec3(2.2));float lum=dot(o,vec3(.3,.5,.2));if(uK>.5){gl_FragColor=vec4(mix(vec3(lum),o,1.12)*1.06,1.);return;}
vec4 m=texture2D(tM,vU);vec3 c=mix(o,vec3(lum),.2)*.8+vec3(.022,.021,.020);c*=1.-.4*m.a;c=mix(c,vec3(.33,.245,.15)*(.8+.4*vn(P*3.)),smoothstep(.47,.53,m.r));vec3 v=texture2D(tO,vU).rgb;c=mix(c,v*v,smoothstep(.47,.53,m.g));
c=mix(c,c*vec3(.80,.55,.20)+vec3(.030,.018,.004),.85);vec4 so=soot(P,uT.xy);c=mix(c,so.rgb,so.a*.52);c=c*1.6+vec3(.012,.008,.004);c=mix(c,vec3(.36,.335,.295)*(.8+.4*vn(P*16.)),(.25+.4*smoothstep(.35,.75,fb(P*.3+uT.zw)))*.36);
vec2 e=uR.zw-uR.xy,q=P-uR.xy;float t=clamp(dot(q,e)/dot(e,e),0.,1.);vec2 n=normalize(vec2(-e.y,e.x));float w=(.35*sin(t*9.+uR.x)+.18*sin(t*23.+uR.y))*smoothstep(0.,.1,t)*smoothstep(1.,.9,t);c=mix(c,vec3(.032,.021,.014),smoothstep(.17,.09,length(q-e*t-n*w)));gl_FragColor=vec4(c,1.);}`;

const MASK = `
const vec2 SZ=vec2(16.,20.);uniform vec3 uL[3];uniform vec4 uT;uniform vec4 uO;uniform vec2 uS;
void main(){vec2 p=vU*SZ;float l=0.;for(int i=0;i<3;i++){vec2 d=p-uL[i].xy;float r=length(d*vec2(1.,1.12))+(fb(p*1.1+float(i)*9.+uS)-.5)*1.1+(vn(p*5.)-.5)*.22;l=max(l,clamp(.5+(uL[i].z-r)*.7,0.,1.));}
vec2 e=uT.zw-uT.xy,q=p-uT.xy;float t=clamp(dot(q,e)/dot(e,e),0.,1.);vec2 nn=normalize(vec2(-e.y,e.x));float wv=(.35*sin(t*9.)+.18*sin(t*23.+1.))*smoothstep(0.,.1,t)*smoothstep(1.,.9,t);float td=length(q-e*t-nn*wv);float seam=.12*smoothstep(0.,.08,t)*smoothstep(1.,.92,t);l=max(l,clamp(.5+(seam-td+(vn(p*6.)-.5)*.12)*1.6,0.,1.));
vec2 od=(p-uO.xy)/uO.zw;float o=length(od)+(fb(p*.8+2.+uS)-.5)*.55;o=clamp(.5+(1.-o)*1.6,0.,1.);
vec2 cc=cell(p*1.6+fb(p*1.5)*.6+uS);float ck=(1.-smoothstep(.0,.045,cc.y-cc.x))*smoothstep(.35,.62,vn(p*.5+3.+uS));
float dn=fb(p*.42+uS)*.75+.4*fb(p*1.9+4.+uS);dn+=.35*smoothstep(3.,0.,min(min(p.x,16.-p.x),min(p.y,20.-p.y)));gl_FragColor=vec4(l,o,dn*.8,ck);}`;

const SHADE = `
uniform sampler2D uMask,uA,uB,uC,uD,uGap,uOrig,uOv;uniform vec3 uTgt[3];uniform float uSplit,uOverOn,uFlake,uIron,uGlow,uSwell,uShine,uFG;uniform int uRem;uniform vec4 uWin;uniform vec4 uTear;uniform vec3 uPrev[3];uniform float uPrevK[3];uniform vec3 uLC[3];varying vec2 vB;varying vec3 vX,vY,vZ;${NOISE}${SOOT}
const vec2 SZ=vec2(16.,20.);
struct St{vec4 m,a,b,c;float old;};
St rd(vec2 u){St s;s.m=texture2D(uMask,u);s.a=texture2D(uA,u);s.b=texture2D(uB,u);s.c=texture2D(uC,u);s.a=clamp(s.a,0.,1.);s.b=clamp(s.b,0.,1.);s.c=clamp(s.c,0.,1.);s.old=step(u.x,uSplit);s.a=mix(s.a,vec4(.94,.84,.34,0.),s.old);s.b*=1.-s.old;s.c*=1.-s.old;if(uFlake>.5){s.a=vec4(1.);s.b=vec4(0.);s.c=vec4(0.);s.old=0.;}return s;}
float ls(St s,vec2 P){return smoothstep(.47,.53,s.m.r+(vn(P*9.)-.5)*.05);}
float fillH(St s,vec2 P){return s.b.g*(.05+(1.-s.b.b)*(.10+.20*vn(P*3.5)+.10*vn(P*8.)));}
float hgt(vec2 u){vec2 P=u*SZ;St s=rd(u);float l=smoothstep(.40,.60,s.m.r);float h=-l*.07+l*fillH(s,P)*1.25;float ov=smoothstep(.47,.53,s.m.g)*max(uOverOn,s.old);h+=ov*(.035+.03*vn(vec2(P.x*1.3,P.y*7.)));
float g=s.b.r;h+=g*(.05+.05*vn(P*vec2(5.,1.3)))+g*uSwell*.05*vn(P*6.);h-=s.m.a*.03*(1.-g)*(1.-smoothstep(.1,.8,s.c.r));h+=(1.-s.a.r)*.012*vn(P*24.);
vec2 e=uTear.zw-uTear.xy,q=P-uTear.xy;float L=length(e);vec2 d=e/L;float t=dot(q,d)/L;if(t>-.05&&t<1.05){vec2 n=vec2(-d.y,d.x);float wv=(.35*sin(t*9.)+.18*sin(t*23.+1.))*smoothstep(0.,.1,t)*smoothstep(1.,.9,t);float x=dot(q,n)-wv;float k=mix(1.-s.c.b,1.,s.old)*mix(uIron,1.,s.old);h+=.16*exp(-x*x*3.)*k*smoothstep(0.,.1,t)*smoothstep(1.,.9,t);}return h;}
`;

export const SEAT = [[-19, 11.9, -20, 0.8, 0.3], [4, 11.9, -21, 0.8, 0.14], [27, 11.9, -20, 0.8, -0.04], [-6.5, -11.2, 34.4, 0.74, 0.1], [14.5, -11.2, 34.4, 0.74, -0.06]], WS = 0.65;
export const wall = (k) => V(-40 + k * (69 / Math.max(4, ART.length - 1)), 39, -83.6), upQ = new T.Quaternion().setFromEuler(new T.Euler(Math.PI / 2, 0, 0));
export const seat = (k) => { const q = SEAT[k % SEAT.length]; return { p: V(q[0], q[1], q[2]), s: q[3], q: new T.Quaternion().setFromEuler(new T.Euler(Math.PI / 2 - 0.2, q[4], 0, 'YXZ')) }; };
export const poseStand = (o, w) => { o.clean(w); if (o.rack) o.rack.visible = !w; if (w) { o.g.position.copy(wall(o.k)); o.g.quaternion.copy(upQ); o.g.scale.setScalar(WS); } else { const e = seat(o.k); o.g.position.copy(e.p); o.g.quaternion.copy(e.q); o.g.scale.setScalar(e.s); } o.up = 0; };
export const liftStand = (o, w, on, dt) => { const e = seat(o.k); o.up += ((on ? 1 : 0) - o.up) * (1 - Math.exp(-12 * dt)); o.g.scale.setScalar((w ? WS : e.s) * (1 + 0.05 * o.up)); o.g.position.z = (w ? wall(o.k).z : e.p.z) + 1.6 * o.up; };
export function createRacks(st) {
  const racks = new T.Group(); [0, 1, 2].forEach((k) => { const a = SEAT[k], g = new T.Group(), leg = (x) => { const m = mesh(box(0.8, 25, 0.8, 0.1), st.M.dark, x, 0, -1.9); m.rotation.x = -0.2; return m; }; g.add(leg(-5), leg(5), mesh(box(17, 0.9, 3.4, 0.15), st.M.dark, 0, 0, 2.2)); const b = mesh(box(0.7, 21, 0.7, 0.1), st.M.dark, 0, 0, -11); b.rotation.x = 0.27; g.add(b); g.position.set(a[0], 0, a[2]); g.rotation.y = a[4]; racks.add(g); });
  st.scene.add(racks); return racks;
}
function makeFrame(st) {
  const { r, M } = st;
  const gildM = std({ ...relief(r, 'D01', 5, [0.6, 0.28], 2048, 640), metalness: 0.7 }), frame = new T.Group(); {
    const ring = (o, i, d, b, y) => { const s = new T.Shape(), rc = (p, e) => { p.moveTo(-PW / 2 - e, -PH / 2 - e); p.lineTo(PW / 2 + e, -PH / 2 - e); p.lineTo(PW / 2 + e, PH / 2 + e); p.lineTo(-PW / 2 - e, PH / 2 + e); p.closePath(); return p; }; rc(s, o - b); s.holes.push(rc(new T.Path(), i + b)); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2 }); g.rotateX(-Math.PI / 2); const u = g.attributes.uv, p = g.attributes.position; for (let k = 0; k < u.count; k++) u.setXY(k, p.getX(k) / 16, (p.getZ(k) + p.getY(k)) / 16); g.userData.grain = 1; frame.add(mesh(g, M.aged, 0, y, 0)); }; ring(3.3, 0.12, 1.3, 0.08, -0.9);
    const pr = [[3.4, 0.2, 1], [3.4, 1.7, 0.985], [3.3, 2.25, 0.965], [3.05, 2.62, 0.9], [2.75, 2.7, 0.83], [2.56, 2.5, 0.785], [2.42, 2.2, 0.745], [2.36, 2.02, 0.728], [2.1, 1.84, 0.66], [1.6, 1.72, 0.529], [1.1, 1.78, 0.398], [0.76, 1.95, 0.309], [0.66, 1.95, 0.283], [0.6, 1.66, 0.267], [0.48, 1.84, 0.236], [0.36, 1.88, 0.204], [0.24, 1.8, 0.173], [0.14, 1.56, 0.147], [-0.3, 1.18, 0.031], [-0.42, 1.04, 0.004], [-0.42, 0.8, 0]], nr = pr.map((_, i) => { const a = pr[Math.max(0, i - 1)], b = pr[Math.min(pr.length - 1, i + 1)], x = a[1] - b[1], y = a[0] - b[0], l = Math.hypot(x, y) || 1; return [-x / l, y / l]; }), P = [], N = [], U = [], I = [];
    for (const [W, H, dx, dz, per] of [[PW / 2, PH / 2, 0, 1, 12.8], [PH / 2, PW / 2, 1, 0, 11.6], [PW / 2, PH / 2, 0, -1, 12.8], [PH / 2, PW / 2, -1, 0, 11.6]]) pr.forEach(([e, y, v], i) => { for (const k of [-1, 1]) { const a = k * (W + e), b = H + e, o = P.length / 3; P.push(a * dz + b * dx, y, b * dz - a * dx); N.push(-nr[i][0] * dx, nr[i][1], -nr[i][0] * dz); U.push(a / per, v); if (k > 0 && i) I.push(o - 3, o, o - 1, o - 3, o - 2, o); } });
    const g = new T.BufferGeometry(); for (const [n, a, d] of [['position', P, 3], ['normal', N, 3], ['uv', U, 2]]) g.setAttribute(n, new T.Float32BufferAttribute(a, d)); g.setIndex(I); const k = mesh(g, gildM); k.material.side = T.DoubleSide; frame.add(k);
  }
  return { gildM, frame };
}
function makeStands(st, FR, D) {
  const M = st.M, fg = new T.PlaneGeometry(PW, PH); fg.rotateX(-Math.PI / 2);
  return ART.map((A, k) => {
    const g = new T.Group(), gm = FR.gildM.clone(), f = FR.frame.clone(), mt = std({ map: D[k].old.texture, roughness: 0.8, clearcoat: 0 }), fc = new T.Mesh(fg, mt); gm.color.setRGB(...A.gild).multiplyScalar(1.35); f.traverse((o) => { if (o.material === FR.gildM) o.material = gm; }); fc.position.y = HALF; fc.receiveShadow = true;
    g.add(f, fc, mesh(new T.BoxGeometry(PW, 1.2, PH), M.aged, 0, -0.1, 0)); const hit = new T.Mesh(new T.BoxGeometry(PW + 6.4, 3, PH + 6.4), new T.MeshBasicMaterial()); hit.visible = false; hit.userData.k = k; g.add(hit); st.scene.add(g);
    return { g, hit, k, clean(v) { mt.map = v ? D[k].fresh.texture : D[k].old.texture; mt.clearcoat = v ? 0.7 : 0; mt.roughness = v ? 0.45 : 0.8; } };
  });
}
export function createStands(st) {
  const { r } = st, q = 1024, mip = { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 8 }, srgb = { ...mip, colorSpace: T.SRGBColorSpace }, canvas = painter(r, CANVAS), masks = painter(r, MASK), thumb = painter(r, THUMB);
  const D = ART.map((A, k) => {
    const d = { old: target(384, 480, srgb), fresh: target(384, 480, srgb) }, S = target(q, 1280, mip), K = target(768, 960), O = target(512, 640, mip); place(k);
    const ov = painter(r, 'const vec2 SZ=vec2(16.,20.);\n' + A.glsl + '\nvoid main(){gl_FragColor=vec4(sqrt(max(vec3(0.),over(vU*SZ))),1.);}'), uT = new T.Vector4(...TEAR.a, ...TEAR.b); ov(O, {}); ov.free(); canvas(S, { tS: pic(A.pic) });
    masks(K, { uL: LOSS.map(([x, y, R]) => V(x * PW, y * PH, R)), uT, uO: new T.Vector4(OVER.x * PW, OVER.y * PH, OVER.rx, OVER.ry), uS: new T.Vector2(A.seed * 3.7, A.seed * 1.9) });
    for (const [t, uK] of [[d.old, 0], [d.fresh, 1]]) thumb(t, { tS: S.texture, tM: K.texture, tO: O.texture, uT, uR: rip(k), uK }); for (const t of [S, K, O]) t.dispose(); return d;
  });
  for (const f of [canvas, masks, thumb]) f.free(); place(0); const FR = makeFrame(st), list = makeStands(st, FR, D), racks = createRacks(st); racks.children.forEach((g, k) => { list[k].rack = g; }); return { FR, list, racks };
}

export async function createPainting(st, step = async () => {}) {
  const { r, M } = st, q = 1024, mip = { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, anisotropy: 8 }, srgb = { ...mip, colorSpace: T.SRGBColorSpace };
  const nor = target(q, 1280, mip), D = [], tv = () => new T.Vector4(...TEAR.a, ...TEAR.b), lv = [V(), V(), V()], lossCol = [], setLv = () => LOSS.forEach(([x, y, R], i) => lv[i].set(x * PW, y * PH, R));
  const canvas = painter(r, CANVAS), norm = painter(r, NORM), masks = painter(r, MASK), thumb = painter(r, THUMB);
  for (let k = 0; k < ART.length; k++) {
    const A = ART[k], d = { stR: target(q, 1280, mip), mk: target(768, 960), ov: target(512, 640, mip), mb: new Uint8Array(768 * 960 * 4), ...(st.stands ? {} : { old: target(384, 480, srgb), fresh: target(384, 480, srgb) }) }; place(k); setLv();
    const ov = painter(r, 'const vec2 SZ=vec2(16.,20.);\n' + A.glsl + '\nvoid main(){gl_FragColor=vec4(sqrt(max(vec3(0.),over(vU*SZ))),1.);}'); ov(d.ov, {}); ov.free(); canvas(d.stR, { tS: pic(A.pic) });
    masks(d.mk, { uL: lv, uT: tv(), uO: new T.Vector4(OVER.x * PW, OVER.y * PH, OVER.rx, OVER.ry), uS: new T.Vector2(A.seed * 3.7, A.seed * 1.9) }); r.readRenderTargetPixels(d.mk, 0, 0, 768, 960, d.mb);
    if (!st.stands) for (const [t, uK] of [[d.old, 0], [d.fresh, 1]]) thumb(t, { tS: d.stR.texture, tM: d.mk.texture, tO: d.ov.texture, uT: tv(), uR: rip(k), uK });
    d.lossCol = LOSS.map(([x, y]) => { const b = new Uint8Array(40 * 40 * 4); r.readRenderTargetPixels(d.stR, Math.round(x * q) - 20, Math.round(y * 1280) - 20, 40, 40, b); const a = [0, 0, 0]; for (let i = 0; i < 1600; i++) for (let c = 0; c < 3; c++) a[c] += b[i * 4 + c] / 255 / 1600; return new T.Color().setRGB(a[0], a[1], a[2], T.SRGBColorSpace); });
    D.push(d); await step((k + 1) / ART.length);
  }
  for (const f of [canvas, masks, thumb]) f.free();
  let cur = 0; const maskAt = (x, z, ch) => { const [px, py] = toP(x, z); if (px < 0 || py < 0 || px >= PW || py >= PH) return 0; return D[cur].mb[(Math.floor(py / PH * 960) * 768 + Math.floor(px / PW * 768)) * 4 + ch] / 255; };

  const RT = ['A', 'B', 'C', 'D'].map(() => target(512, 640, { type: T.HalfFloatType }));
  const sUni = { s: { value: new T.Vector4() }, p: { value: new T.Vector4() }, c: { value: new T.Vector4() }, k: { value: new T.Vector4(-1, -1, 17, 21) }, kn: { value: 0 } };
  const sMat = (eq) => new T.ShaderMaterial({ uniforms: sUni, depthTest: false, depthWrite: false, transparent: true, toneMapped: false, blending: T.CustomBlending, blendEquation: eq, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendEquationAlpha: eq, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor,
    vertexShader: 'varying vec2 vP;uniform vec4 s,p;void main(){vec2 lo=min(s.xy,s.zw)-p.x-p.y,hi=max(s.xy,s.zw)+p.x+p.y;vP=mix(lo,hi,uv);gl_Position=vec4(vP/vec2(8.,10.)-1.,0.,1.);}',
    fragmentShader: `precision highp float;varying vec2 vP;uniform vec4 s,p,c,k;uniform float kn;${NOISE}float inK(vec2 v){float e=min(min(v.x-k.x,v.y-k.y),min(k.z-v.x,k.w-v.y))+(vn(v*1.7)-.5)*kn+(vn(v*6.)-.5)*kn*.4;return smoothstep(-.02,.03,e);}void main(){float d;if(p.w>.5){vec2 q=vP-s.xy;float a=p.z;q=vec2(cos(a)*q.x+sin(a)*q.y,-sin(a)*q.x+cos(a)*q.y);d=max(abs(q.x)-p.x,abs(q.y)-p.y);d=1.-smoothstep(-.06,.05,d+(vn(vP*4.)-.5)*.10);}else{vec2 e=s.zw-s.xy,q=vP-s.xy;float t=clamp(dot(q,e)/max(dot(e,e),1e-6),0.,1.);float kk=length(q-e*t)/p.x;kk+=(vn(vP*3.2/max(p.x,.5)+fract(s.xy*7.3)*40.)-.5)*p.z;d=1.-smoothstep(p.y,1.,kk);}gl_FragColor=c*d*inK(vP);}` });
  const over = sMat(T.AddEquation); over.blendDst = over.blendDstAlpha = T.OneMinusSrcAlphaFactor; const eqs = { over, add: sMat(T.AddEquation), max: sMat(T.MaxEquation), sub: sMat(T.ReverseSubtractEquation) };
  const sq = new T.Mesh(new T.PlaneGeometry(2, 2), eqs.add); sq.frustumCulled = false; const ss1 = new T.Scene(); ss1.add(sq); const oc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const CH = { dust: [0, 0], dirt: [0, 1], varn: [0, 2], gel: [1, 0], fill: [1, 1], level: [1, 2], ret: [1, 3], fin: [2, 0], wet: [2, 1], iron: [2, 2], glue: [2, 3] }; let K = null; const FULL = new T.Vector4(-1, -1, 17, 21);
  const GX = 64, GZ = 80, grid = {}; for (const k in CH) grid[k] = new Float32Array(GX * GZ);
  const gx = (i) => (i + 0.5) / GX * PW - PW / 2, gz = (j) => (j + 0.5) / GZ * PH - PH / 2;
  const area = { win: new Uint8Array(GX * GZ).fill(1), seam: new Uint8Array(GX * GZ), wide: new Uint8Array(GX * GZ), glued: new Uint8Array(GX * GZ), all: new Uint8Array(GX * GZ).fill(1), over: new Uint8Array(GX * GZ), loss: new Uint8Array(GX * GZ), tear: new Uint8Array(GX * GZ), l0: new Uint8Array(GX * GZ), l1: new Uint8Array(GX * GZ), l2: new Uint8Array(GX * GZ) };
  const near = (x, z) => { const [px, py] = toP(x, z); let b = 0, bd = 99; lv.forEach((c, i) => { const d = Math.hypot(c.x - px, c.y - py) - c.z; if (d < bd) { bd = d; b = i; } }); const e = [TEAR.b[0] - TEAR.a[0], TEAR.b[1] - TEAR.a[1]], t = clamp(((px - TEAR.a[0]) * e[0] + (py - TEAR.a[1]) * e[1]) / (e[0] ** 2 + e[1] ** 2)), td = Math.hypot(px - TEAR.a[0] - e[0] * t, py - TEAR.a[1] - e[1] * t); return [td < 1.3 && td < bd + 0.6 ? 0 : b, td]; };
  const survey = () => { for (const n of ['over', 'loss', 'tear', 'seam', 'wide', 'l0', 'l1', 'l2']) area[n] = new Uint8Array(GX * GZ); for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) { const k = j * GX + i, x = gx(i), z = gz(j); if (maskAt(x, z, 1) > 0.5) area.over[k] = 1; const [n, td] = near(x, z); let l = 0; for (const o of [-0.07, 0, 0.07]) for (const p of [-0.07, 0, 0.07]) l = Math.max(l, maskAt(x + o, z + p, 0)); if (l > 0.5) { area.loss[k] = 1; area['l' + n][k] = 1; } if (td < 0.75) area.tear[k] = 1; }
    const q = Array.from({ length: 70 }, (_, i) => tearAt(i / 69)); for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) { const x = gx(i), z = gz(j); let m = 9; for (const p of q) m = Math.min(m, Math.hypot(p[0] - x, p[1] - z)); if (m < 0.42) area.seam[j * GX + i] = 1; if (m < 0.8) area.wide[j * GX + i] = 1; } return { ...area }; };
  const count = (m) => area[m].reduce((a, b) => a + b, 0), cellA = PW * PH / GX / GZ;

  function gpu(ch, mode, amt, seg, par, free) { if (K && !free) sUni.k.value.copy(K); else sUni.k.value.copy(FULL); const [t, c] = CH[ch]; sUni.s.value.set(seg[0] + 8, 10 - seg[1], seg[2] + 8, 10 - seg[3]); sUni.p.value.set(...par); sUni.c.value.set(0, 0, 0, 0).setComponent(c, amt); sq.material = eqs[mode]; const o = r.getRenderTarget(), ac = r.autoClear; r.autoClear = false; r.setRenderTarget(RT[t]); r.render(ss1, oc); r.setRenderTarget(o); r.autoClear = ac; }
  function tint(col, amt, a, b, rad) { sUni.k.value.copy(K || FULL); sUni.s.value.set(a.x + 8, 10 - a.z, b.x + 8, 10 - b.z); sUni.p.value.set(rad, 0.5, 0.3, 0); sUni.c.value.set(col.r * amt, col.g * amt, col.b * amt, amt); sq.material = over; const o = r.getRenderTarget(), ac = r.autoClear; r.autoClear = false; r.setRenderTarget(RT[3]); r.render(ss1, oc); r.setRenderTarget(o); r.autoClear = ac; }
  function cpu(ch, mode, amt, area2, f, x0, x1, z0, z1) { const g = grid[ch], a = Math.max(0, Math.floor((x0 / PW + 0.5) * GX)), b = Math.min(GX - 1, Math.ceil((x1 / PW + 0.5) * GX)), c = Math.max(0, Math.floor((z0 / PH + 0.5) * GZ)), d = Math.min(GZ - 1, Math.ceil((z1 / PH + 0.5) * GZ)); let ch2 = 0; for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { const k = j * GX + i; if (!area.win[k]) continue; const v = f(gx(i), gz(j)) * amt; if (v <= 0) continue; const o = g[k]; g[k] = mode === 'add' ? Math.min(1, o + v) : mode === 'max' ? Math.max(o, v) : Math.max(0, o - v); if (area2[k]) ch2 += Math.abs(g[k] - o); } return ch2 * cellA; }
  function stroke(ch, mode, amt, x0, z0, x1, z1, rad, o = {}) { const { hard = 0.55, rough = 0.25, on = 'all' } = o; gpu(ch, mode, amt, [x0, z0, x1, z1], [rad, hard, rough, 0]); const dx = x1 - x0, dz = z1 - z0, L = dx * dx + dz * dz || 1e-6; return cpu(ch, mode, amt, area[on], (x, z) => { const t = clamp(((x - x0) * dx + (z - z0) * dz) / L); return 1 - ss(hard, 1, Math.hypot(x - x0 - dx * t, z - z0 - dz * t) / rad); }, Math.min(x0, x1) - rad, Math.max(x0, x1) + rad, Math.min(z0, z1) - rad, Math.max(z0, z1) + rad); }
  function blade(ch, mode, amt, x, z, half, thick, ang, on = 'all') { gpu(ch, mode, amt, [x, z, x, z], [half, thick, -ang, 1]); const R = half + thick, c = Math.cos(ang), s = Math.sin(ang); return cpu(ch, mode, amt, area[on], (px, pz) => { const a = (px - x) * c + (pz - z) * s, b = -(px - x) * s + (pz - z) * c; return Math.abs(a) < half && Math.abs(b) < Math.max(thick, 0.16) ? 1 : 0; }, x - R, x + R, z - R, z + R); }
  function flood(ch, mode, amt, free) { gpu(ch, mode, amt, [-8, -10, 8, 10], [40, 0.9, 0, 0], free); const g = grid[ch]; for (let k = 0; k < g.length; k++) if (free || area.win[k]) g[k] = mode === 'add' ? Math.min(1, g[k] + amt) : mode === 'max' ? Math.max(g[k], amt) : Math.max(0, g[k] - amt); }
  const progress = (ch, on = 'all', inv) => { const g = grid[ch], a = area[on]; let s = 0, n = 0; for (let k = 0; k < g.length; k++) if (a[k]) { n++; s += inv ? 1 - g[k] : Math.min(1, g[k] / 0.9); } return s / n; };
  function clip(x0, z0, x1, z1, n = 0) { const w = area.win; if (x0 == null) { K = null; w.fill(1); U.uWin.value.copy(FULL); return; } K = new T.Vector4(x0 + 8, 10 - z1, x1 + 8, 10 - z0); sUni.kn.value = n; U.uWin.value.copy(K); for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) { const x = gx(i), z = gz(j); w[j * GX + i] = x > x0 && x < x1 && z > z0 && z < z1 ? 1 : 0; } }
  const value = (ch, x, z) => { const i = Math.floor((x / PW + 0.5) * GX), j = Math.floor((z / PH + 0.5) * GZ); return i < 0 || j < 0 || i >= GX || j >= GZ ? 0 : grid[ch][j * GX + i]; };
  const inArea = (on, x, z) => { const i = Math.floor((x / PW + 0.5) * GX), j = Math.floor((z / PH + 0.5) * GZ); return i >= 0 && j >= 0 && i < GX && j < GZ && !!area[on][j * GX + i]; };
  function nearest(ch, on, x, z, R, inv, lim = 0.9) { const g = grid[ch], a = area[on]; let b = null, bd = R; for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) { const k = j * GX + i; if (!a[k] || (inv ? g[k] < 0.35 : g[k] > lim)) continue; const d = Math.hypot(gx(i) - x, gz(j) - z); if (d < bd) { bd = d; b = [gx(i), gz(j), d]; } } return b; }

  const gapD = new Uint8Array(32 * 4), gapT = new T.DataTexture(gapD, 32, 1); gapT.minFilter = gapT.magFilter = T.LinearFilter;
  const gap = new Float32Array(32).fill(1); const syncGap = () => { for (let i = 0; i < 32; i++) gapD[i * 4] = gap[i] * 255; gapT.needsUpdate = true; };
  const U = { uMask: { value: D[0].mk.texture }, uA: { value: RT[0].texture }, uB: { value: RT[1].texture }, uC: { value: RT[2].texture }, uD: { value: RT[3].texture }, uTgt: { value: [0, 1, 2].map(() => V()) }, uGap: { value: gapT }, uOrig: { value: D[0].stR.texture }, uOv: { value: D[0].ov.texture }, uN: { value: nor.texture }, uSplit: { value: -1 }, uOverOn: { value: 1 }, uIron: { value: 1 }, uGlow: { value: 0 }, uSwell: { value: 0 }, uShine: { value: -9 }, uFG: { value: 1 }, uDry: { value: 0 }, uRem: { value: 0 }, uWin: { value: FULL.clone() }, uTear: { value: new T.Vector4(...TEAR.a, ...TEAR.b) }, uPrev: { value: [0, 1, 2].map(() => V()) }, uPrevK: { value: [0, 0, 0] }, uLC: { value: lv } };
  function paintMat(flake) {
    const curl = flake === 2; if (curl) flake = false; const m = std({ roughness: 0.6, clearcoat: 1, clearcoatRoughness: 0.12, side: flake || curl ? T.DoubleSide : T.FrontSide, specularIntensity: 0.4 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U, { uFlake: { value: flake ? 1 : 0 } });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vB;varying vec3 vX,vY,vZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB=uv;vX=normalize(normalMatrix*vec3(1,0,0));vY=normalize(normalMatrix*vec3(0,1,0));vZ=normalize(normalMatrix*vec3(0,0,1));'); if (curl) s.vertexShader = s.vertexShader.replace('vY=normalize(normalMatrix*vec3(0,1,0));', 'vY=normalize(normalMatrix*normal);'); if (flake) s.vertexShader = s.vertexShader.replace('varying vec2 vB;', 'attribute float aS;varying float vS;varying vec2 vB;').replace('vB=uv;', 'vB=uv;vS=aS;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + (flake ? 'varying float vS;' : 'const float vS=0.;') + 'uniform sampler2D uN;float gRo,gCo,gTear;' + SHADE)
        .replace('#include <color_fragment>', `
St s=rd(vB);vec2 P=vB*SZ;gTear=0.;
if(uFlake>.5&&s.m.g<.5)discard;
vec2 e=uTear.zw-uTear.xy,tq=P-uTear.xy;float tL=length(e);vec2 td=e/tL,tn=vec2(-td.y,td.x);float tt=dot(tq,td)/tL;float env2=smoothstep(0.,.12,tt)*smoothstep(1.,.88,tt);float wv=(.35*sin(tt*9.)+.18*sin(tt*23.+1.))*smoothstep(0.,.1,tt)*smoothstep(1.,.9,tt);float tx=dot(tq,tn)-wv;float gw=mix(texture2D(uGap,vec2(clamp(tt,0.,1.),.5)).r*uFG,1.,s.old)*.46*env2*(.85+.3*vn(vec2(tt*20.,2.)));if(tt<0.||tt>1.||uFlake>.5)gw=0.;
vec2 uo=vB-tn*sign(tx)*gw*exp(-abs(tx)*1.2)*.9/SZ;
vec3 o=texture2D(uOrig,uo).rgb;o=pow(o,vec3(2.2));
float lum=dot(o,vec3(.3,.5,.2));vec3 mat=mix(o,vec3(lum),.20)*.80+vec3(.022,.021,.020);vec3 deep=mix(vec3(lum),o,1.12)*1.06;vec3 c=mix(mat,deep,s.c.r);
float ro=mix(.62,.34,s.c.r),co=s.c.r*.85;c*=1.-.5*s.m.a*(1.-smoothstep(.1,.8,s.c.r));
float l=uFlake>.5?0.:ls(s,P);if(l>0.){vec2 w=abs(fract(P*9.)-.5);float th=max(w.x,w.y);vec3 cv=vec3(.33,.245,.15)*(.55+.8*th)*(.8+.4*vn(P*3.));float fk=smoothstep(.25,.6,s.b.g+(vn(P*7.)-.5)*.3);vec3 fc=mix(vec3(.50,.46,.40)*(.74+.42*vn(P*vec2(9.,3.))),vec3(.90,.88,.82),smoothstep(.25,.8,s.b.b));vec3 lc=mix(cv,fc,fk);
int id=0;float bd=99.;for(int i=0;i<3;i++){float d=length(P-uLC[i].xy)-uLC[i].z;if(d<bd){bd=d;id=i;}}if(abs(tx)<1.3&&tt>-.1&&tt<1.1)id=0;for(int i=0;i<3;i++)if(i==id)lc=mix(lc,uPrev[i]*(.94+.1*vn(P*8.)),uPrevK[i]*.96);
float rt=smoothstep(.2,.75,s.b.a+(vn(P*vec2(5.,14.))-.5)*.35);vec4 tn=texture2D(uD,vB);vec3 tg=id==0?uTgt[0]:id==1?uTgt[1]:uTgt[2];vec3 cc=tn.a>.02?max(c+(tn.rgb/tn.a-tg),vec3(.004)):c;lc=mix(lc,cc,rt);c=mix(c,lc,l);ro=mix(ro,mix(.95,ro,rt),l);co*=mix(1.,rt,l);}
float ov=smoothstep(.47,.53,s.m.g)*max(max(uOverOn,s.old),uFlake);if(ov>0.){vec3 oc=texture2D(uOv,vB).rgb;oc*=oc;oc=mix(oc,oc*1.25+vec3(.20,.19,.16),clamp(vS,0.,1.));c=mix(c,oc,ov);ro=mix(ro,.55,ov);co*=1.-ov;}
float vr=1.-s.a.b;float gel=s.b.r;vec3 yc=c*vec3(.66,.42,.115)+vec3(.030,.016,.002);yc=mix(yc,dot(yc,vec3(.4,.5,.1))*vec3(1.6,.98,.30),.42)*(.86+.24*vn(P*.6));c=mix(c,yc,vr);ro=mix(ro,.30+.2*s.m.b,vr*.8);co=mix(co,.45,vr*.7);
if(gel>0.){float lp=vn(P*3.+uSwell*2.)*.6+vn(P*8.)*.4;c=mix(c,mix(c*1.05,vec3(.48,.24,.045)*(.55+.6*lp),uSwell*.72*vr+.05),gel);ro=mix(ro,.12,gel);co=mix(co,1.,gel);}
float di=(1.-s.a.g);float dk=clamp(.55+.6*s.m.b,0.,1.);vec4 so=soot(P,uTear.xy);vec3 dc=mix(c*vec3(.42,.36,.29),so.rgb,mix(so.a,1.,.35*dk*(1.-so.a)));c=mix(c,dc,di);ro=mix(ro,.78,di*.85);co*=1.-di;
if(gw>.004){float ax=abs(tx);float in1=smoothstep(gw,gw-.05,ax);float fr=smoothstep(gw+.16,gw,ax)*step(gw,ax);vec3 th=vec3(.40,.31,.20)*(.6+.7*step(.5,fract(P.x*7.+P.y*3.)));c=mix(c,th*mix(1.,.45,di),fr*.85);c=mix(c,vec3(.012,.010,.008),in1);ro=mix(ro,1.,max(in1,fr));co*=1.-max(in1,fr);gTear=in1;}
float wt=s.c.g;c*=1.-.22*wt;ro=mix(ro,.10,wt*.9);co=max(co,wt*.75);
float du=(1.-s.a.r);float dd=du*(.55+.45*smoothstep(.3,.7,fb(P*1.1)));vec2 fp=P*1.4;float fb1=smoothstep(.025,.0,abs(vn(fp*vec2(1.,1.))-.5))*step(.74,vn(fp*.45+7.));c=mix(c,vec3(.36,.335,.295)*(.8+.4*vn(P*16.)),dd*.62);c=mix(c,vec3(.55,.52,.47),fb1*du*.5);ro=mix(ro,1.,dd);co*=1.-dd;
float rem=0.;if(uRem==1)rem=1.-s.a.r;else if(uRem==2)rem=1.-s.a.g;else if(uRem==3)rem=1.-gel;else if(uRem==4)rem=1.-s.a.b;else if(uRem==5)rem=l*(1.-s.b.g);else if(uRem==6)rem=l*(1.-s.b.b);else if(uRem==7)rem=l*(1.-s.b.a);else if(uRem==8)rem=1.-s.c.r;rem*=step(uWin.x,P.x)*step(uWin.y,P.y)*step(P.x,uWin.z)*step(P.y,uWin.w)*(1.-uFlake);
float ag=clamp(uGlow,0.,1.);c+=vec3(.42,.27,.09)*rem*ag*(.6+.4*vn(P*2.));
float sh=(vB.x+vB.y*.5)*10.-uShine;co=clamp(co,0.,1.);c+=vec3(1.,.9,.7)*exp(-sh*sh*1.2)*.16*s.c.r;gRo=ro;gCo=co;diffuseColor.rgb=c;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRo;')
        .replace('#include <normal_fragment_maps>', `{vec3 n0=texture2D(uN,vB).xyz*2.-1.;vec2 E=vec2(.045)/SZ;float h0=hgt(vB);float hx=(hgt(vB+vec2(E.x,0.))-h0)/.045,hy=(hgt(vB+vec2(0.,E.y))-h0)/.045;float cover=max(max((1.-s.a.r)*.8,s.b.r*.85),max(smoothstep(.45,.55,s.m.g)*max(max(uOverOn,s.old),uFlake),smoothstep(.45,.55,s.m.r)*(1.-s.b.a*.8)*(1.-uFlake)));n0.xy*=1.-cover;vec3 nl=normalize(vec3(n0.x*.75-hx,1.,-(n0.y*.75-hy)));float fs=gl_FrontFacing?1.:-1.;normal=normalize(vX*nl.x+vY*nl.y+vZ*nl.z)*fs;}`)
        .replace('#include <clearcoat_normal_fragment_maps>', 'clearcoatNormal=normalize(mix(normalize(vNormal),normal,.55));')
        .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat=gCo;');
    };
    m.customProgramCacheKey = () => 'paint' + (curl ? 2 : flake ? 1 : 0); return m;
  }
  function backMat() {
    const m = M.back.clone(); m.clearcoat = 0;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=vec2(position.x+8.,10.-position.y);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;float gRo,gHb;uniform sampler2D uC,uGap;uniform vec4 uTear;uniform float uDry,uGlow;uniform int uRem;' + NOISE)
        .replace('#include <color_fragment>', `#include <color_fragment>
vec2 P=vQ;vec4 k=clamp(texture2D(uC,P/vec2(16.,20.)),0.,1.);vec2 e=uTear.zw-uTear.xy,tq=P-uTear.xy;float tL=length(e);vec2 td=e/tL,tn=vec2(-td.y,td.x);float tt=dot(tq,td)/tL,env2=smoothstep(0.,.12,tt)*smoothstep(1.,.88,tt),wv=(.35*sin(tt*9.)+.18*sin(tt*23.+1.))*smoothstep(0.,.1,tt)*smoothstep(1.,.9,tt),tx=dot(tq,tn)-wv,gw=texture2D(uGap,vec2(clamp(tt,0.,1.),.5)).r*.46*env2*(.85+.3*vn(vec2(tt*20.,2.)));if(tt<0.||tt>1.)gw=0.;
vec3 c=diffuseColor.rgb;gRo=.95;float ax=abs(tx),in1=gw>.004?smoothstep(gw,gw-.05,ax):0.,fr=gw>.004?smoothstep(gw+.2,gw,ax)*step(gw,ax):0.;c=mix(c,vec3(.62,.52,.37)*(.6+.7*step(.5,fract(P.x*7.+P.y*3.))),fr*.8);c=mix(c,vec3(.010,.008,.006),in1);
float gl=smoothstep(.25,.6,k.a+(vn(P*5.)-.5)*.2),sc=smoothstep(.3,.7,k.b+(vn(P*vec2(9.,2.))-.5)*.25),on=gl*in1;vec3 gc=mix(vec3(.88,.87,.82),mix(vec3(.60,.40,.14),vec3(.80,.60,.28),vn(P*3.)),uDry);c=mix(c,c*vec3(.86,.76,.58),gl*sc*(1.-in1)*.6);c=mix(c,gc*(.9+.2*vn(P*7.)),on*mix(.92,.86,uDry));gRo=mix(gRo,mix(.14,.30,uDry),on);
gHb=on*(.10+.10*vn(P*4.)+.05*vn(P*11.))*(1.-.6*sc)-in1*(1.-gl)*.3;
float rem=0.;if(uRem==9)rem=smoothstep(.4,.2,ax)*step(0.,tt)*step(tt,1.)*(1.-gl);c+=vec3(.42,.27,.09)*rem*clamp(uGlow,0.,1.);diffuseColor.rgb=c;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRo;')
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float bx=dFdx(gHb),by=dFdy(gHb);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(bx*r1+by*r2);normal=normalize(abs(dt)*normal-gr);}');
    };
    m.customProgramCacheKey = () => 'paintback'; return m;
  }
  function glueMat() {
    const m = std({ color: 0xffffff, transparent: true, depthWrite: false, clearcoat: 0.7, clearcoatRoughness: 0.15 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=vec2(position.x+8.,10.-position.y);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;float gRo,gHb;uniform sampler2D uC;uniform float uDry,uGlow;uniform int uRem;' + NOISE)
        .replace('#include <color_fragment>', `vec2 P=vQ;vec4 k=clamp(texture2D(uC,P/vec2(16.,20.)),0.,1.);float gl=smoothstep(.25,.6,k.a+(vn(P*5.)-.5)*.2),sc=smoothstep(.3,.7,k.b+(vn(P*vec2(9.,2.))-.5)*.25),on=gl;if(on<.02)discard;
vec3 c=mix(vec3(.90,.89,.84),mix(vec3(.60,.40,.14),vec3(.80,.60,.28),vn(P*3.)),uDry)*mix(.88+.24*vn(P*7.),1.05,sc);gRo=mix(mix(.12,.28,uDry),.4,sc);gHb=on*mix(.16+.14*vn(P*4.)+.07*vn(P*11.),.05+.02*vn(P*3.),sc);if(uRem==10)c+=vec3(.42,.27,.09)*clamp(uGlow,0.,1.)*(1.-sc);diffuseColor=vec4(c,on*mix(mix(.94,.90,uDry),.74,sc));`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRo;')
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float bx=dFdx(gHb),by=dFdy(gHb);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(bx*r1+by*r2);normal=normalize(abs(dt)*normal-gr);}');
    };
    m.customProgramCacheKey = () => 'gluetop'; return m;
  }
  const front = paintMat(false), flakeMat = paintMat(true);

  const G = new T.Group(), fg = new T.PlaneGeometry(PW, PH); fg.rotateX(-Math.PI / 2);
  const face = mesh(fg, front, 0, HALF, 0, false); G.add(face);
  const bk = mesh(uvScale(new T.PlaneGeometry(PW, PH), 2, 2.5), backMat(), 0, -HALF + 0.62, 0, false); bk.rotation.x = Math.PI / 2; G.add(bk);
  const glueTop = mesh(D[0].glue || new T.PlaneGeometry(1, 1), glueMat(), 0, -HALF + 0.38, 0, false); glueTop.rotation.x = Math.PI / 2; glueTop.renderOrder = 2; glueTop.visible = false; G.add(glueTop);
  const side = M.back; for (const [w, d, x, z] of [[PW, 0.06, 0, PH / 2], [PW, 0.06, 0, -PH / 2], [0.06, PH, PW / 2, 0], [0.06, PH, -PW / 2, 0]]) G.add(mesh(new T.BoxGeometry(w, HALF * 2 - 0.02, d), side, x, -0.01, z));
  const bar = (w, d, x, z) => { const g = box(w, 1.3, d, 0.08); G.add(mesh(g, M.aged, x, -HALF, z)); }; bar(PW, 1.7, 0, PH / 2 - 0.85); bar(PW, 1.7, 0, -PH / 2 + 0.85); bar(1.7, PH - 3.4, PW / 2 - 0.85, 0); bar(1.7, PH - 3.4, -PW / 2 + 0.85, 0); bar(PW - 3.4, 1.5, 0, 0);
  const FR = st.stands ? st.stands.FR : makeFrame(st), gildM = FR.gildM, frame = st.stands ? FR.frame.clone() : FR.frame;
  const root = new T.Group(); root.add(G, frame); st.scene.add(root);

  function flakes(n) {
    const R = rnd(5 + n), c = [OVER.x * PW - 8, 10 - OVER.y * PH], pts = []; let g = 0; const gold = 2.39996;
    for (let i = 0; i < n; i++) { const a = i * gold, d = Math.sqrt((i + 0.5) / n); pts.push([c[0] + Math.cos(a) * d * OVER.rx * 1.12 + (R() - 0.5) * 0.5, c[1] + Math.sin(a) * d * OVER.ry * 1.12 + (R() - 0.5) * 0.5]); }
    const out = [];
    pts.forEach((p, i) => {
      const E = 4.7; let po = [[c[0] - E, c[1] - E], [c[0] + E, c[1] - E], [c[0] + E, c[1] + E], [c[0] - E, c[1] + E]];
      pts.forEach((o, j) => { if (i === j) return; const mx = (p[0] + o[0]) / 2, mz = (p[1] + o[1]) / 2, nx = o[0] - p[0], nz = o[1] - p[1], f = (a) => (a[0] - mx) * nx + (a[1] - mz) * nz, q2 = []; for (let k = 0; k < po.length; k++) { const a = po[k], b = po[(k + 1) % po.length], fa = f(a), fb = f(b); if (fa <= 0) q2.push(a); if (fa * fb < 0) { const t = fa / (fa - fb); q2.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } po = q2; });
      if (po.length < 3) return; let cells = 0; for (let j = 0; j < GZ; j++) for (let k = 0; k < GX; k++) if (area.over[j * GX + k]) { const x = gx(k), z = gz(j); let b = 0, bd = 99; pts.forEach((o, h) => { const d = (o[0] - x) ** 2 + (o[1] - z) ** 2; if (d < bd) { bd = d; b = h; } }); if (b === i) cells++; }
      if (cells < 3) return;
      const edge = []; po.forEach((a, k) => { const b = po[(k + 1) % po.length], m = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.35)); for (let t = 0; t < m; t++) { const s = t / m, w = Math.sin((a[0] + (b[0] - a[0]) * s) * 5 + (a[1] + (b[1] - a[1]) * s) * 7) * 0.05; edge.push([a[0] + (b[0] - a[0]) * s + w, a[1] + (b[1] - a[1]) * s + w]); } });
      const rings = 4, pos = [], uv = [], idx = [], m = edge.length; pos.push(0, 0, 0); uv.push((p[0] + 8) / PW, (10 - p[1]) / PH);
      for (let q2 = 1; q2 <= rings; q2++) edge.forEach(([x, z]) => { const k = q2 / rings, X = p[0] + (x - p[0]) * k, Z = p[1] + (z - p[1]) * k; pos.push(X - p[0], 0, Z - p[1]); uv.push((X + 8) / PW, (10 - Z) / PH); });
      for (let k = 0; k < m; k++) { const a = 1 + k, b = 1 + (k + 1) % m; idx.push(0, b, a); for (let q2 = 0; q2 < rings - 1; q2++) { const A = a + q2 * m, B = b + q2 * m; idx.push(A, B, A + m, B, B + m, A + m); } }
      const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); ge.setAttribute('aS', new T.Float32BufferAttribute(new Float32Array(pos.length / 3), 1)); ge.setIndex(idx); ge.computeVertexNormals();
      const k = mesh(ge, flakeMat, p[0], HALF + 0.035, p[1], true); k.frustumCulled = false; out.push({ m: k, x: p[0], z: p[1], base: new Float32Array(pos), r: Math.sqrt(cells * cellA / Math.PI), lift: 0, gone: false, dir: [1, 0] });
    }); return out;
  }

  function clear() { const o = r.getRenderTarget(), cc = r.getClearColor(new T.Color()).clone(), ca = r.getClearAlpha(); r.setClearColor(0, 0); RT.forEach((t) => { r.setRenderTarget(t); r.clear(); }); r.setRenderTarget(o); r.setClearColor(cc, ca); for (const k in grid) grid[k].fill(0); gap.fill(1); syncGap(); U.uSplit.value = -1; U.uOverOn.value = 1; U.uIron.value = 1; U.uFG.value = 1; U.uDry.value = 0; U.uGlow.value = 0; U.uSwell.value = 0; U.uShine.value = -9; U.uPrevK.value = [0, 0, 0]; U.uRem.value = 0; clip(); }
  const tearAt = (t, off = 0) => { const e = [TEAR.b[0] - TEAR.a[0], TEAR.b[1] - TEAR.a[1]], L = Math.hypot(...e), d = [e[0] / L, e[1] / L], n = [-d[1], d[0]], w = (0.35 * Math.sin(t * 9) + 0.18 * Math.sin(t * 23 + 1)) * ss(0, 0.1, t) * ss(1, 0.9, t) + off; return toXZ(TEAR.a[0] + e[0] * t + n[0] * w, TEAR.a[1] + e[1] * t + n[1] * w); };
  D.forEach((d, k) => { cur = k; place(k); setLv(); const o = survey(); d.area = Object.fromEntries(['over', 'loss', 'tear', 'seam', 'wide', 'l0', 'l1', 'l2'].map((n) => [n, o[n]])); d.glue = new T.PlaneGeometry(PW - 3.4, PH - 3.4); });
  function load(k) {
    cur = k; const d = D[k], A = ART[k]; place(k); setLv(); Object.assign(area, d.area); area.glued.fill(0); lossCol.splice(0, 3, ...d.lossCol); norm(nor, { tS: d.stR.texture, uB: 0 }); glueTop.geometry = d.glue;
    U.uMask.value = d.mk.texture; U.uOrig.value = d.stR.texture; U.uOv.value = d.ov.texture; U.uTear.value.set(...TEAR.a, ...TEAR.b); gildM.color.setRGB(...A.gild).multiplyScalar(1.35); clear();
  }
  const stands = st.stands ? st.stands.list : makeStands(st, FR, D);
  load(0);
  return { tint, glueTop, clip, area, grid, sewn: [], root, G, frame, face, U, stroke, blade, flood, progress, value, inArea, nearest, count: (m) => count(m) * cellA, gap, syncGap, tearAt, flakes, clear, lossCol, near, maskAt, load, stands, paintMat, get art() { return cur; } };
}
