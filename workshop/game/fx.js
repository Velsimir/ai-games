import { T, V, clamp, mix, ss, rnd, TAU, blob } from './lib.js';

const KIND = {
  dust: { id: 0, color: 0xb8ad9c, size: 1, v: 2.4, up: 1.1, life: 0.95, a: 0.46, g: 0, spread: 0.5, grow: 1.7, drag: 3.4 },
  steam: { id: 0, color: 0xdfe6e8, size: 1.3, v: 0.8, up: 3.4, life: 1.5, a: 0.32, g: 0, spread: 0.9, grow: 1.9, drag: 1.1 },
  smoke: { id: 0, color: 0xa9a198, size: 0.6, v: 0.4, up: 3, life: 1.4, a: 0.3, g: 0, spread: 0.25, grow: 3, drag: 1 },
  chip: { id: 1, color: 0xe0b480, size: 0.3, v: 4, up: 6, life: 1.7, a: 1, g: 34, spread: 0.2, grow: 0, drag: 0.6 },
  drop: { id: 2, color: 0xcfe0e6, size: 0.2, v: 3.4, up: 4, life: 0.85, a: 0.8, g: 26, spread: 0.25, grow: 0, drag: 0.4 },
  foam: { id: 3, color: 0xf6f8f8, size: 0.26, v: 2.4, up: 3, life: 1.1, a: 0.8, g: 20, spread: 0.3, grow: 0, drag: 1.2 },
  spark: { id: 4, color: 0xffc070, size: 0.42, v: 0.7, up: 1.3, life: 1.2, a: 1, g: 0, spread: 0.3, grow: 0, drag: 1.2 },
  grain: { id: 5, color: 0xd8ccb6, size: 0.075, v: 3, up: 2.2, life: 1, a: 0.75, g: 5, spread: 0.4, grow: 0, drag: 2.4 }
};
const SHARE = { high: 1, mid: 0.75, low: 0.5 }, SHEETS = { high: 9, mid: 6, low: 3 }, MOTES = { high: 260, mid: 170, low: 90 };
const OUT = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n', SCR = { blendSrc: T.OneMinusDstColorFactor, blendDst: T.OneFactor, toneMapped: false }, PRE = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor };
const LIT = `uniform vec3 uSD,uSX,uSY,uSC,uAm,uLP,uLD,uLC;
float win(vec2 p){vec2 e=vec2(6.),a=smoothstep(vec2(-46.,-27.)-e,vec2(-46.,-27.)+e,p)*(1.-smoothstep(vec2(42.,31.)-e,vec2(42.,31.)+e,p));return a.x*a.y;}
vec3 lit(vec3 p){vec3 l=p-uLP;float d=length(l);return uAm+uSC*win(vec2(dot(p,uSX),dot(p,uSY)))+uLC*pow(max(d,1.),-1.6)*smoothstep(.814,.985,dot(l/d,uLD));}`;

function clouds() {
  const n = 128, d = new Uint8Array(n * n * 4), R = rnd(77), G = 32, lat = Float32Array.from({ length: G * G * 4 }, () => R()), at = (x, y, k) => { const i = Math.floor(x), j = Math.floor(y); let a = x - i, b = y - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const q = (u, v) => lat[(((v % G) + G) % G * G + ((u % G) + G) % G) * 4 + k]; return mix(mix(q(i, j), q(i + 1, j), a), mix(q(i, j + 1), q(i + 1, j + 1), a), b); };
  for (let k = 0; k < 4; k++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * 2 - 1, y = (j + 0.5) / n * 2 - 1; let s = 0, a = 0.52, f = 2.6; const wx = at(x * 2 + 9, y * 2 + 3, k) - 0.5, wy = at(x * 2 + 21, y * 2 + 14, k) - 0.5; for (let o = 0; o < 4; o++) { s += a * at(x * f + wx * 1.6 + o * 5.3, y * f + wy * 1.6 + o * 3.1, k); a *= 0.5; f *= 2.05; } const r = Math.hypot(x + wx * 0.5, y + wy * 0.5), v = ss(0.95, 0.05, r) * (0.1 + 1.5 * ss(0.2, 0.85, s)) * ss(1, 0.7, Math.max(Math.abs(x), Math.abs(y))); d[(j * n + i) * 4 + k] = clamp(v) * 255; }
  const t = new T.DataTexture(d, n, n); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.needsUpdate = true; return t;
}

export function createFx(o) {
  const { scene, sun, lamp, hemi, bulb, win: W, mob } = o, tex = clouds(), un = { uSD: { value: V() }, uSX: { value: V() }, uSY: { value: V() }, uSC: { value: V() }, uAm: { value: V() }, uLP: { value: lamp.position }, uLD: { value: V() }, uLC: { value: V() }, uT: { value: 0 }, uK: { value: 1 }, uPx: { value: 1 }, uSee: { value: 1 }, uW: { value: new T.Vector4(W.x, W.y, W.z, 0) }, tC: { value: tex } }, FX = { level: () => 'high', hot: [], n: 0, on: true }, root = FX.root = new T.Group(); scene.add(root);
  const mat = (vs, fs, u = {}, q = {}) => new T.ShaderMaterial({ uniforms: { ...un, ...u }, vertexShader: vs, fragmentShader: fs, ...PRE, ...q }), add = (g, m, r) => { const k = g.isPoints ? g : new T.Mesh(g, m); k.frustumCulled = false; k.renderOrder = r; root.add(k); return k; };

  const PN = mob ? 260 : 420, pos = new Float32Array(PN * 3), vel = new Float32Array(PN * 4), col = new Float32Array(PN * 4), dat = new Float32Array(PN * 4), S = { t: new Float32Array(PN).fill(9), l: new Float32Array(PN).fill(1), a: new Float32Array(PN), s: new Float32Array(PN), g: new Float32Array(PN), grow: new Float32Array(PN), drag: new Float32Array(PN), fl: new Float32Array(PN), w: new Float32Array(PN), down: new Uint8Array(PN), id: new Uint8Array(PN) }; let head = 0, alive = 0, was = 0;
  const pg = new T.BufferGeometry(); for (const [n, a, d] of [['position', pos, 3], ['vel', vel, 4], ['col', col, 4], ['dat', dat, 4]]) { const b = new T.BufferAttribute(a, d); b.setUsage(T.DynamicDrawUsage); pg.setAttribute(n, b); }
  const parts = add(new T.Points(pg, mat(`attribute vec4 vel,col,dat;varying vec4 vC,vD,vR;varying vec2 vL;uniform float uPx;${LIT}
void main(){float k=floor(dat.y+.5);vC=col;vD=dat;vec4 m=viewMatrix*vec4(position,1.);if(col.a<=.002){gl_Position=vec4(9.,9.,9.,1.);gl_PointSize=0.;return;}
  vec3 L=lit(position);vC.rgb=col.rgb*L*(k==0.?.92:.62);float s=dat.x,st=1.;vec2 ax=vec2(cos(dat.z),sin(dat.z));
  if(k==2.&&vel.w<1.){vec2 v=(viewMatrix*vec4(vel.xyz,0.)).xy;float q=length(v);st=1.+min(q*.16,1.8);if(q>.2)ax=v/q;s*=st;}
  vR=vec4(ax,st,vel.w);vec3 D=(viewMatrix*vec4(uSC.x>uLC.x*.004?uSD:normalize(uLP-position),0.)).xyz;vL=vec2(D.x,-D.y);
  m.z+=k==0.?s*.5:.12;gl_Position=projectionMatrix*m;gl_PointSize=max(k==5.||k==4.?1.6:1.,s*uPx/-m.z);}`, `uniform sampler2D tC;varying vec4 vC,vD,vR;varying vec2 vL;
void main(){vec2 p=gl_PointCoord*2.-1.;float k=floor(vD.y+.5),a=0.,add=0.,sd=fract(k==1.?vR.w:vD.w);vec3 c=vC.rgb;p=vec2(dot(p,vec2(vR.x,-vR.y)),dot(p,vec2(vR.y,vR.x)));
  if(k==0.){vec4 q=texture2D(tC,p*.5+.5);float i=floor(sd*4.),d=i<1.?q.r:i<2.?q.g:i<3.?q.b:q.a,e=floor(vD.w)/100.*.32;a=smoothstep(e,e+.55,d)*vC.a;vec2 s=gl_PointCoord*2.-1.;c*=.8+.55*dot(s,vL)*(.4+d);}
  else if(k==1.){float f=cos(vD.w*6.2831853),g=max(.28,abs(f));if(vR.w>=1.){f=1.;g=.72;}p.y/=g;float r;if(sd>.45){float t=atan(p.y,p.x);r=length(p)*(1.25+.22*sin(t*3.+sd*40.)+.12*sin(t*5.+sd*90.));a=1.-smoothstep(.78,.95,r);}else{vec2 q=p-vec2(0.,-.35);r=abs(length(q)-.72);a=(1.-smoothstep(.16,.27,r))*smoothstep(-.55,-.35,q.y);}c*=.55+.5*abs(f)+.35*smoothstep(-.4,.6,p.y*sign(f));a*=vC.a;}
  else if(k==2.){if(vR.w>=1.){p.y*=1.9;float r=length(p);a=(1.-smoothstep(.55,1.,r))*.32*vC.a;add=(1.-smoothstep(.0,.35,length(p-vec2(-.3,-.35))))*.35*vC.a;c*=.22;}else{p.y*=vR.z;p.x=p.x*vR.z-(vR.z-1.)*.3*p.x;float r=length(vec2(p.x/vR.z,p.y*(1.+.35*p.x/vR.z)));float h=1.-smoothstep(.0,.42,length(p-vec2(-.15,-.3)));a=(1.-smoothstep(.62,.95,r))*(.3+.4*r*r)*vC.a;add=h*.9*vC.a;}}
  else if(k==3.){float r=length(p),h=1.-smoothstep(0.,.35,length(p+vec2(.3,.35)));a=(1.-smoothstep(.75,.98,r))*vC.a*(.55+.45*r);c*=.8+.5*h-.25*smoothstep(-.2,1.,p.y);}
  else if(k==4.){float r=length(p),q=1.-smoothstep(.03,.2,r),h=pow(max(0.,1.-r),3.);gl_FragColor=vec4((vec3(1.,.93,.76)*q+vec3(1.,.5,.16)*h*.55)*vC.a,0.);return;}
  else{float r=length(p);a=(1.-smoothstep(.35,1.,r))*vC.a;c*=1.35;}
  if(a+add<.003)discard;gl_FragColor=vec4(c,1.);${OUT}gl_FragColor=vec4(gl_FragColor.rgb*(a+add),a);}`)), null, 6);

  const ca = new T.Color(), seed = () => Math.random() * 0.999;
  function one(K, x, y, z, sz, al, up, v, life, spread, dx, dz, grow, g, wait, fl) {
    const i = head; head = (head + 1) % PN; const w = seed() * TAU, m = Math.sqrt(seed()), j = i * 4; pos[i * 3] = x + Math.cos(w) * spread * m; pos[i * 3 + 1] = y + seed() * 0.15; pos[i * 3 + 2] = z + Math.sin(w) * spread * m;
    vel[j] = Math.cos(w) * v * m + dx; vel[j + 1] = up * (0.45 + 0.75 * seed()); vel[j + 2] = Math.sin(w) * v * m + dz; vel[j + 3] = seed(); const b = K.id === 1 ? 0.75 + 0.45 * seed() : 0.92 + 0.12 * seed(); col[j] = ca.r * b; col[j + 1] = ca.g * b; col[j + 2] = ca.b * b; col[j + 3] = 0;
    S.t[i] = -seed() * wait; S.l[i] = life * (0.7 + 0.6 * seed()); S.a[i] = al * (0.6 + 0.4 * seed()); S.s[i] = sz * (0.65 + 0.7 * seed()); S.g[i] = g; S.grow[i] = grow; S.drag[i] = K.drag; S.fl[i] = fl; S.w[i] = K.id === 1 ? (seed() - 0.5) * 22 : (seed() - 0.5) * 0.9; S.down[i] = 0; S.id[i] = K.id; dat[j + 1] = K.id; dat[j + 2] = seed() * TAU; dat[j + 3] = seed(); alive = Math.max(alive, 1);
  }
  function puff(x, y, z, q = KIND.dust) {
    const K = KIND[q.k] || KIND.dust, old = !q.k, share = SHARE[FX.level()] || 1, n0 = (q.n ?? 1) * share, n = Math.floor(n0) + (Math.random() < n0 % 1 ? 1 : 0); if (!n) return; ca.set(q.color ?? K.color); const fl = q.fl ?? (K.id === 1 ? y - 0.15 : 0.06);
    for (let i = 0; i < n; i++) one(K, x, y, z, q.size ?? K.size, (q.a ?? K.a) * (old ? 0.55 : 1), q.up ?? K.up, q.v ?? K.v, q.life ?? K.life, q.spread ?? K.spread, q.dx || 0, q.dz || 0, q.grow ?? K.grow, q.g ?? K.g, q.wait || 0, fl);
    if (K === KIND.dust && q.grain !== 0) { const G = KIND.grain, m = Math.round(n * (q.grain ?? 1.4) + Math.random() * 0.5); for (let i = 0; i < m; i++) one(G, x, y, z, G.size, G.a, (q.up ?? K.up) * 1.6 + 0.6, (q.v ?? K.v) * 1.3, G.life, (q.spread ?? K.spread) * 1.2, (q.dx || 0) * 1.1, (q.dz || 0) * 1.1, 0, G.g, q.wait || 0, y - 0.15); }
  }
  function step(dt) {
    if (!alive && !was) return; alive = 0;
    for (let i = 0; i < PN; i++) {
      const j = i * 4, l = S.l[i]; if (S.t[i] >= l) { col[j + 3] = 0; continue; } alive++; const t = S.t[i] += dt; if (t < 0) { col[j + 3] = 0; continue; } const k = Math.min(1, t / l), id = S.id[i], a = i * 3;
      if (!S.down[i]) { const d = Math.exp(-dt * S.drag[i]); vel[j] *= d; vel[j + 2] *= d; vel[j + 1] = (S.g[i] ? vel[j + 1] : vel[j + 1] * d) - S.g[i] * dt; pos[a] += vel[j] * dt; pos[a + 1] += vel[j + 1] * dt; pos[a + 2] += vel[j + 2] * dt; if (S.g[i] && vel[j + 1] < 0 && pos[a + 1] < S.fl[i]) { pos[a + 1] = S.fl[i]; S.down[i] = 1; vel[j + 3] += 1; if (id === 2) { S.l[i] = Math.max(l, t + 0.45); S.s[i] *= 1.35; } } if (id === 1) { dat[j + 2] += S.w[i] * 0.4 * dt; dat[j + 3] = Math.abs(dat[j + 3] + S.w[i] * 0.12 * dt) % 1; } else if (id === 0) dat[j + 2] += S.w[i] * dt; }
      if (id === 0) { const sd = dat[j + 3] % 1; dat[j + 3] = Math.floor(k * 100) + Math.min(0.998, sd); col[j + 3] = S.a[i] * ss(0, 0.16, k) * (1 - k) * (1 - 0.4 * k); dat[j] = S.s[i] * (1 + S.grow[i] * (1 - (1 - k) * (1 - k))); }
      else if (id === 4) { col[j + 3] = S.a[i] * ss(0, 0.12, k) * (1 - k * k) * (0.72 + 0.28 * Math.sin(t * 21 + i)); dat[j] = S.s[i] * (1 - 0.35 * k); } else { col[j + 3] = S.a[i] * Math.min(1, k * 14) * ss(1, id === 5 ? 0.3 : 0.62, k); dat[j] = S.s[i]; }
    }
    was = alive; for (const n of ['position', 'vel', 'col', 'dat']) pg.attributes[n].needsUpdate = true;
  }

  const L = 104, rg = new T.BufferGeometry(); { const P = [], I = [], zs = [0, -12, 12, -6.5, 6.5, -18, 18, -25, 25]; zs.forEach((z, s) => { for (let i = 0; i <= 8; i++) for (const v of [-1, 1]) P.push(i / 8, v, z); for (let i = 0; i < 8; i++) { const q = s * 18 + i * 2; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }); rg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); rg.setIndex(I); }
  const rays = add(rg, mat(`varying vec3 vP;varying float vF,vY,vZ;uniform vec3 uRD;uniform vec4 uW;void main(){vec3 p=vec3(uW.x+1.5,uW.y+position.y*26.,uW.z+position.z)-uRD*position.x*${L.toFixed(1)};vP=vec3(position.x,position.y*26.,position.z);vY=p.y;vZ=position.z;vec4 m=viewMatrix*vec4(p,1.);vec3 n=normalize(cross(vec3(0.,1.,0.),uRD));vF=smoothstep(.12,.6,abs(dot(n,normalize(p-cameraPosition))));gl_Position=projectionMatrix*m;}`, `varying vec3 vP;varying float vF,vY,vZ;uniform vec3 uRC;uniform float uT,uSee;
float bar(float y,float c,float s){return 1.-.75*(smoothstep(c-1.-s,c-1.+s,y)-smoothstep(c+1.-s,c+1.+s,y));}
void main(){float a=vP.x,y=vP.y,s=.8+a*5.,e=2.+a*9.;float w=smoothstep(-26.,-26.+e,y)*(1.-smoothstep(26.-e,26.,y))*bar(y,-9.,s)*bar(y,9.,s);
  float n=.72+.28*sin(y*.23+vZ*.7+uT*.11)*sin(y*.11-vZ*.31-uT*.07+a*2.)+.12*sin(a*19.+y*.3+uT*.23+vZ);
  float f=smoothstep(0.,.14,a)*exp(-a*1.1)*(1.-smoothstep(.75,1.,a))*smoothstep(-21.,-3.,vY);gl_FragColor=vec4(uRC*w*n*f*vF*uSee+(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)/200.*w*f,0.);}`, { uRD: { value: V(0, 1, 0) }, uRC: { value: V() } }, { side: T.DoubleSide, ...SCR, blendSrc: T.OneFactor }), 7);

  const MN = MOTES.high, mg = new T.BufferGeometry(); { const R = rnd(5), p = new Float32Array(MN * 3), s = new Float32Array(MN * 2); for (let i = 0; i < MN; i++) { p.set([R(), R(), R()], i * 3); s.set([R(), i % 3 ? 0 : 1], i * 2); } mg.setAttribute('position', new T.BufferAttribute(p, 3)); mg.setAttribute('sd', new T.BufferAttribute(s, 2)); }
  const motes = add(new T.Points(mg, mat(`attribute vec2 sd;varying vec3 vC;uniform float uT,uPx,uSee;uniform vec3 uRD;uniform vec4 uW;${LIT}
void main(){vec3 q=position,w=vec3(.11+.1*sd.x,-.07-.05*sd.x,.05-.1*sd.x)*uT;w+=vec3(sin(uT*.31+sd.x*40.),sin(uT*.23+sd.x*70.),cos(uT*.27+sd.x*50.))*.6;vec3 B=sd.y>.5?vec3(66.,30.,52.):vec3(110.,66.,64.),O=sd.y>.5?vec3(-33.,.5,-26.):vec3(-76.,-18.,-46.);vec3 p=O+fract(q+w/B)*B;
  vec3 h=p+uRD*((uW.x-p.x)/uRD.x);vec2 z=abs(h.yz-uW.yz);float r=(1.-smoothstep(20.,26.,z.x))*(1.-smoothstep(30.,37.,z.y))*step(uRD.x,-.01);
  vec3 l=p-uLP;float d=length(l);float c=smoothstep(.85,.97,dot(l/d,uLD));float tw=.45+.55*pow(.5+.5*sin(uT*(.7+sd.x)+sd.x*90.),2.);
  if(sd.y>.5)r=max(r,win(vec2(dot(p,uSX),dot(p,uSY)))*.55);vC=(uSC*r*.5+uLC*pow(max(d,1.),-1.6)*c*.42)*tw*mix(sd.y>.5?.07:0.,1.,uSee);{vec3 g=p+(p-cameraPosition)*p.y/max(1.,cameraPosition.y-p.y);vC*=mix(smoothstep(11.,14.,abs(g.x)),1.,smoothstep(.06,.5,uSee));}
  vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp((.1+.1*sd.x)*uPx/-m.z,1.5,mix(2.5,9.,uSee));}`, `varying vec3 vC;void main(){float r=length(gl_PointCoord*2.-1.),a=1.-smoothstep(.2,1.,r);if(max(vC.r,vC.b)<.004)discard;gl_FragColor=vec4(vC,1.);${OUT}gl_FragColor=vec4(gl_FragColor.rgb*a*.5,0.);}`, { uRD: rays.material.uniforms.uRD })), null, 6);

  const card = new T.PlaneGeometry(2, 2), spriteV = (z) => `varying vec2 vU;uniform vec4 uS;void main(){vU=position.xy;vec4 m=viewMatrix*vec4(modelMatrix[3].xyz,1.);m.xy+=position.xy*uS.w;m.z+=${z};gl_Position=projectionMatrix*m;}`;
  const HALO = `varying vec2 vU;uniform vec4 uS;void main(){float r=length(vU),h=max(0.,1.-r);h=h*h*h*.75+h*h*.25;gl_FragColor=vec4(uS.rgb*h,0.);}`, halo = (z = '1.') => mat(spriteV(z), HALO, { uS: { value: new T.Vector4(0, 0, 0, 1) } }, SCR);
  const bulbH = add(card, halo('3.'), 8); bulbH.position.copy(bulb);
  const cg = new T.CylinderGeometry(1.6, 19, 44, 40, 1, true); cg.translate(0, -22, 0);
  const cone = add(cg, mat('varying float vY,vF;void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*normal),v=normalize(w.xyz-cameraPosition);vY=-position.y/44.;vF=dot(n,v);gl_Position=projectionMatrix*viewMatrix*w;}', `varying float vY,vF;uniform vec3 uCC;uniform float uSee;void main(){float f=pow(abs(vF),2.2)*exp(-vY*2.6)*smoothstep(0.,.05,vY)*(1.-smoothstep(.55,1.,vY));gl_FragColor=vec4(uCC*f*uSee,0.);}`, { uCC: { value: V() } }, { side: T.DoubleSide, ...SCR }), 7); cone.position.copy(bulb);

  const POOL = `varying vec2 vU;uniform vec4 uS;void main(){float r=length(vU),h=pow(max(0.,1.-r),1.7);gl_FragColor=vec4(uS.rgb*h,0.);}`, poolV = 'varying vec2 vU;uniform vec4 uS;void main(){vU=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(modelMatrix[3].xyz+vec3(position.x,0.,-position.y)*uS.w,1.);}', pool = () => mat(poolV, POOL, { uS: { value: new T.Vector4(0, 0, 0, 6) } }, { blendSrc: T.DstColorFactor, blendDst: T.OneFactor, depthTest: false, toneMapped: false });
  const EN = 3, em = Array.from({ length: EN }, () => ({ p: add(card, pool(), 3), h: add(card, halo('.6'), 7), k: 0 }));
  const FIRE = `varying vec2 vU;uniform float uT;float h1(float n){return fract(sin(n)*43758.5453);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
void main(){float y=vU.y*.5+.5,x=vU.x*.62;float fl=.9+.13*n1(uT*5.3)+.05*n1(uT*13.);float Y=y/fl;x+=(n1(Y*2.2-uT*2.6)-.5)*.42*pow(Y,1.4)+(n1(uT*1.3+7.)-.5)*.22*Y*Y;
  if(Y>=1.)discard;float w=.60*pow(Y+.015,.5)*pow(1.-Y,.85),d=1.-abs(x)/max(w,.001);if(d<=0.)discard;
  float rim=smoothstep(0.,.3,d),body=smoothstep(.12,.62,d),core=smoothstep(.35,.95,d)*smoothstep(.1,.3,Y)*(1.-smoothstep(.55,.92,Y)),wick=smoothstep(.45,1.,d)*(1.-smoothstep(.05,.27,Y)),low=1.-smoothstep(.02,.3,Y);
  vec3 c=mix(vec3(1.7,.3,.03),vec3(2.7,1.02,.15),body);c=mix(c,vec3(3.9,2.35,.8),core);c=mix(c,vec3(.22,.5,2.1),low*(1.-.45*body));float a=rim*(.42+.5*body)*(1.-.55*wick)*(1.-.35*low)*(1.-smoothstep(.8,1.,Y)*.5);
  gl_FragColor=vec4(c,1.);${OUT}gl_FragColor=vec4(gl_FragColor.rgb*a,a*.72);}`, fireG = new T.PlaneGeometry(2, 2, 1, 1);
  FX.flame = (h = 2.4, r = 0.95) => { const m = new T.Mesh(fireG, mat(`varying vec2 vU;void main(){vU=position.xy;vec3 b=(modelViewMatrix*vec4(0.,0.,0.,1.)).xyz,u=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz*.8+vec3(0.,.45,0.)),s=normalize(cross(u,-normalize(b)));vec3 p=b+u*(position.y*.5+.5)*${h.toFixed(2)}+s*position.x*${r.toFixed(2)};p.z+=.15;gl_Position=projectionMatrix*vec4(p,1.);}`, FIRE)); m.frustumCulled = false; m.renderOrder = 7; m.userData.noShadow = true; return m; };
  FX.glowing = (m, deep = 1, tip = null) => {
    m.customProgramCacheKey = () => 'fx-hot-' + deep + (tip ? 't' : ''); m.onBeforeCompile = (s) => {
      s.uniforms.uT = un.uT; s.uniforms.uTip = { value: tip || V() }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vHt;varying float vHy;uniform vec3 uTip;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHt=(modelMatrix*vec4(position,1.)).xyz-modelMatrix[3].xyz;vHy=(modelMatrix*vec4(position,1.)).y-uTip.y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vHt;varying float vHy;uniform float uT;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{float q=totalEmissiveRadiance.r,n=.5+.13*sin(vHt.x*5.1+sin(vHt.z*6.3)*1.4+uT*.6)*sin(vHt.y*4.7+vHt.z*3.9-uT*.4)+.07*sin(vHt.x*11.+vHt.y*13.-vHt.z*9.);q*=mix(.62,1.12,n)*${deep.toFixed(2)};float f=abs(dot(normal,normalize(vViewPosition)));q*=.6+.5*f;${tip ? 'q*=1.-smoothstep(.1,.8,vHy);' : 'q*=smoothstep(.42,.6,n)*1.5;'}q=min(q,1.15);totalEmissiveRadiance=vec3(1.05,.17,.02)*q+vec3(.35,.24,.03)*q*q*q;${tip ? 'diffuseColor.rgb*=mix(vec3(1.),vec3(.44,.42,.40),smoothstep(.12,.35,dot(diffuseColor.rgb,vec3(.3,.5,.2))));' : ''}diffuseColor.rgb*=1.-${tip ? '.35' : '.8'}*min(q*1.4,1.);}`);
    }; return m;
  };
  const soft = [];
  FX.contact = (g, w, d) => { const m = blob(w, d, 0.16, 0.4); m.visible = false; root.add(m); soft.push({ g, m }); };
  FX.clear = () => { FX.hot.length = 0; for (const s of soft) { root.remove(s.m); s.m.geometry.dispose(); s.m.material.dispose(); } soft.length = 0; };
  FX.ember = (g, power, r = 4, at = null) => { FX.hot.push({ g, power, r, at }); };

  let sunK = 0, nightK = 0;
  const z = V(), xw = V(), up = V(0, 1, 0), ld = V();
  FX.day = (d) => {
    z.copy(sun.position).normalize(); un.uSD.value.copy(z); un.uSX.value.crossVectors(up, z).normalize(); un.uSY.value.crossVectors(z, un.uSX.value); nightK = ss(0.62, 0.95, d); sunK = 1 - ss(0.55, 0.85, d); const c = sun.color, I = sun.intensity / Math.PI;
    un.uSC.value.set(c.r, c.g, c.b).multiplyScalar(I * mix(1, 0.25, nightK)); const a = hemi.color, q = hemi.groundColor, e = mix(0.5, 0.12, nightK); un.uAm.value.set(mix(a.r, q.r, 0.4), mix(a.g, q.g, 0.4), mix(a.b, q.b, 0.4)).multiplyScalar(hemi.intensity / Math.PI + e);
    ld.copy(lamp.target.position).sub(lamp.position).normalize(); un.uLD.value.copy(ld); const l = lamp.color, J = lamp.intensity / Math.PI; un.uLC.value.set(l.r, l.g, l.b).multiplyScalar(J); xw.copy(ld).negate(); cone.quaternion.setFromUnitVectors(up, xw);
    rays.material.uniforms.uRD.value.copy(z); const w = ss(0, 0.5, d); rays.material.uniforms.uRC.value.set(1, mix(0.9, 0.7, w), mix(0.74, 0.38, w)).multiplyScalar(sunK * mix(0.13, 0.17, w)); cone.material.uniforms.uCC.value.set(1, 0.68, 0.36).multiplyScalar(0.34 * nightK); bulbH.material.uniforms.uS.value.set(0.75 * nightK, 0.5 * nightK, 0.26 * nightK, 9);
  };
  const wp = V();
  FX.frame = (dt, tm, px, h) => {
    un.uT.value = tm % 900; un.uPx.value = px; const lv = FX.level(); un.uSee.value = mix(0.06, 1, h); parts.visible = alive > 0; rays.visible = sunK > 0.01 && h > 0.02; rg.setDrawRange(0, (SHEETS[lv] || 6) * 48); cone.visible = nightK > 0.01 && h > 0.02; bulbH.visible = nightK > 0.01; mg.setDrawRange(0, MOTES[lv] || 170);
    for (const s of soft) { s.m.visible = s.g.visible && s.g.userData.held !== false; if (s.m.visible) { s.m.position.copy(s.g.position); s.m.position.y -= 0.03; s.m.position.x += 0.1; } }
    for (let i = 0; i < EN; i++) { let o2 = null, k = 0; let c = 0; for (const e of FX.hot) { if (!e.g.visible || !e.g.parent) continue; const q = e.power(tm); if (q < 0.03) continue; if (c++ === i) { o2 = e; k = q; break; } } const m = em[i]; m.p.visible = m.h.visible = !!o2; if (!o2) continue; o2.g.getWorldPosition(wp); if (o2.at) wp.add(o2.at); m.h.position.copy(wp); m.p.position.copy(wp); m.p.position.y = o2.at ? 0.05 : Math.max(0.05, wp.y - 0.1); m.p.material.uniforms.uS.value.set(0.34 * k, 0.17 * k, 0.06 * k, o2.r); m.h.material.uniforms.uS.value.set(0.3 * k, 0.15 * k, 0.05 * k, o2.r * 0.5); }
  };
  FX.get = () => alive; FX.mean = () => { let n = 0, x = 0, y = 0, q = 0; for (let i = 0; i < PN; i++) if (col[i * 4 + 3] > 0.03) { n++; x += pos[i * 3]; y += pos[i * 3 + 1]; q += pos[i * 3 + 2]; } return n ? [x / n, y / n, q / n] : null; }; FX.reset = () => { S.t.fill(9); }; FX.show = (v) => { root.visible = FX.on = v; };
  Object.assign(FX, { puff, step, parts, rays, motes, cone, halo: bulbH }); return FX;
}
