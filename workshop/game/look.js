import { T, painter, target } from './lib.js';

export const L = new Float32Array(20);
L.set([16, 8, 3, 0.5, 34, 325, 0.11, 2.4, 0, 0, 0, 1, 12, 120, 5, 0.714, 0, 0, 0, 0]);

const aoRT = target(4, 4), aoT = aoRT.texture; aoT.isRenderTargetTexture = false; aoT.clone = () => aoT;
const C = T.ShaderChunk, put = (k, a, b) => { if (!C[k].includes(a)) console.error('look: ' + k); C[k] = C[k].replace(a, b); };
Object.assign(T.ShaderLib.physical.uniforms, { uLk: { value: L }, tLkAO: { value: aoT } });
C.envmap_common_pars_fragment = `#ifdef STANDARD
uniform vec4 uLk[5];uniform sampler2D tLkAO;
float lkN(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
#endif
` + C.envmap_common_pars_fragment;
put('envmap_physical_pars_fragment', 'roughnessToMip( roughness ) );\n\t\t\treturn envMapColor.rgb * envMapIntensity;', 'roughnessToMip( roughness ) );\n\t\t\treturn envMapColor.rgb * envMapIntensity * uLk[2].w;');
{
  const s = C.shadowmap_pars_fragment, i = s.lastIndexOf('float getShadow( sampler2D shadowMap'), j = s.indexOf('return mix( 1.0, shadow, shadowIntensity );\n\t\t}', i);
  C.shadowmap_pars_fragment = s.slice(0, i) + `vec2 lkV(int i,int n,float a){float r=sqrt((float(i)+.5)/float(n)),t=float(i)*2.39996323+a;return vec2(cos(t),sin(t))*r;}
float lkBar(float x,float c,float w,float s){return smoothstep(-s,s,x-c+w)-smoothstep(-s,s,x-c-w);}
float lkWin(vec4 q){
  vec2 p=(q.xy/q.w-.5)*2.*uLk[1].x;float s=uLk[0].z;vec2 e=vec2(s*1.6),a=smoothstep(vec2(-46.,-27.)-e,vec2(-46.,-27.)+e,p)*(1.-smoothstep(vec2(42.,31.)-e,vec2(42.,31.)+e,p));
  float b=(1.-lkBar(p.x,-18.,1.3,s))*(1.-lkBar(p.x,15.5,1.3,s))*(1.-lkBar(p.y,-13.,1.3,s))*(1.-lkBar(p.y,14.,1.3,s));return a.x*a.y*mix(1.,b,uLk[0].w);
}
float lkD(float z){return uLk[3].x*uLk[3].y/(uLk[3].y-z*(uLk[3].y-uLk[3].x));}
float getShadow(sampler2D m,vec2 size,float k,float bias,float rad,vec4 c){
  c.xyz/=c.w;vec3 ax=dFdx(c.xyz),ay=dFdy(c.xyz);float sh=1.;bool sun=rad>0.;
  if(c.z<1.&&c.z>0.&&all(greaterThan(c.xy,vec2(0.)))&&all(lessThan(c.xy,vec2(1.)))){
    float det=ax.x*ay.y-ax.y*ay.x,z=c.z+bias,dr=sun?0.:lkD(z),u=sun?.5/uLk[1].x:.5/(uLk[3].w*dr),lim=sun?6.*uLk[1].x/uLk[1].y:1.3,px=1./size.x;
    vec2 g=abs(det)>1e-15?vec2(ax.z*ay.y-ay.z*ax.y,ay.z*ax.x-ax.z*ay.x)/det:vec2(0.);float gl=length(g);if(gl>lim)g*=lim/gl;
    float ph=lkN(gl_FragCoord.xy)*6.2831853,S=max(uLk[1].w*u,3.*px),R=.42*u;int B=int(uLk[0].y),N=int(uLk[0].x);
    float e=px*.7*length(g),few=1.;
    if(B>0){
      float s=0.,n=0.;for(int i=0;i<16;i++){if(i>=B)break;vec2 o=lkV(i,B,ph*.16);o*=S*(.3+.7*length(o));float q=textureLod(m,c.xy+o,0.).r;if(q<z+dot(o,g)-e){s+=q;n+=1.;}}
      if(n<.5){R=0.;N=0;}else{s/=n;few=min(1.,n/3.);float db=sun?0.:lkD(s);R=sun?uLk[1].z*(z-s)*uLk[1].y*u:uLk[3].z*(dr-db)/db*u;}
    }
    if(N>0){R=clamp(R,max(.1*u,1.2*px),S);sh=0.;for(int i=0;i<28;i++){if(i>=N)break;vec2 o=lkV(i,N,ph)*R;sh+=step(z+dot(o,g)-e,textureLod(m,c.xy+o,0.).r);}sh=1.-(1.-sh/float(N))*few;}
  }
  vec2 f=mod(floor(gl_FragCoord.xy),2.)-.5;sh-=dFdx(sh)*f.x;sh-=dFdy(sh)*f.y;
  return mix(1.,clamp(sh,0.,1.),k);
}` + s.slice(j + 'return mix( 1.0, shadow, shadowIntensity );\n\t\t}'.length);
}
put('lights_fragment_begin', 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap', 'directLight.color *= lkWin( vDirectionalShadowCoord[ i ] );\n\t\tdirectLight.color *= ( receiveShadow && directionalLight.color.g > 1e-4 ) ? getShadow( directionalShadowMap');
put('lights_fragment_begin', 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap', 'directLight.color *= ( receiveShadow && spotLight.color.g > 1e-4 ) ? getShadow( spotShadowMap');
const DFG = 'vec2 lkF(float r,float n){vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(q.x*q.x,exp2(-9.28*n))*q.x+q.y;return vec2(-1.04,1.04)*a+q.zw;}\n';
C.lights_physical_pars_fragment = C.lights_physical_pars_fragment.replace('uniform sampler2D dfgLUT;', DFG).replace('texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg', 'lkF( roughness, dotNV )');
put('lights_fragment_begin', 'texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg', 'lkF( material.roughness, dotNVms )');
C.aomap_fragment += `
#if defined( STANDARD ) && defined( OPAQUE )
if(uLk[2].z>0.){float o=mix(1.,texture2D(tLkAO,gl_FragCoord.xy*uLk[2].xy).r,uLk[2].z),d=mix(1.,o,uLk[4].x);reflectedLight.indirectDiffuse*=o;reflectedLight.indirectSpecular*=o;reflectedLight.directDiffuse*=d;reflectedLight.directSpecular*=d;
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=o;
#endif
}
#endif
`;
C.opaque_fragment = `#ifdef LK_GLASS
{float f=pow(1.-abs(dot(normal,geometryViewDir)),2.5),s=max(max(totalSpecular.r,totalSpecular.g),totalSpecular.b);
#ifdef USE_CLEARCOAT
s=max(s,dot(clearcoatSpecularDirect+clearcoatSpecularIndirect,vec3(.33)));
#endif
diffuseColor.a=clamp(.05+.5*f+s*.85,0.,.95);}
#endif
` + C.opaque_fragment;
C.dithering_fragment += '\n#ifdef STANDARD\ngl_FragColor.rgb+=(lkN(gl_FragCoord.xy)-.5)/200.;\n#endif\n';
put('tonemapping_pars_fragment', 'vec3 CustomToneMapping( vec3 color ) { return color; }', `vec3 lkC(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 CustomToneMapping( vec3 color ) {
  color*=toneMappingExposure*.62;float m=max(max(color.r,color.g),max(color.b,1e-5)),t=lkC(vec3(m)).x;vec3 a=lkC(color),b=color/m*t;
  b=mix(b,vec3(t),smoothstep(.75,1.,t)*.45);return mix(a,b,.25);
}`);

const AO = `uniform sampler2D tD;uniform vec4 uP;uniform vec2 uZ,uE;uniform float uR;
float dz(vec2 u){float d=texture2D(tD,u).r;return uZ.x*uZ.y/(uZ.y-d*(uZ.y-uZ.x));}
vec3 vp(vec2 u,float z){return vec3((u*2.-1.)*uP.xy*z,-z);}`;
export const LEVEL = {
  high: { pcf: 18, blk: 10, sun: 2048, lamp: 2048, dpr: 1.75, post: 1 },
  mid: { pcf: 12, blk: 7, sun: 2048, lamp: 1024, dpr: 1.5, post: 0 },
  low: { pcf: 5, blk: 0, sun: 1024, lamp: 1024, dpr: 1.25, post: 0 }
};

export function createPost(r, scene) {
  const base = r.render.bind(r), S = { on: false, ao: 1, bloom: 1, calls: 0 }, sz = new T.Vector2(), last = new T.Matrix4(), lp = new T.Matrix4(), HL = { type: T.UnsignedByteType };
  let A = null, W = 0, H = 0, fresh = false; const h0 = target(4, 4, HL), b0 = target(4, 4, HL), b1 = target(4, 4, HL), c0 = target(4, 4, HL), c1 = target(4, 4, HL);
  const pAO = painter(r, AO + `void main(){float z=dz(vU);if(z>uZ.y*.9){gl_FragColor=vec4(1.);return;}vec3 p=vp(vU,z);
    vec2 ex=vec2(uE.x,0.),ey=vec2(0.,uE.y);vec3 l=p-vp(vU-ex,dz(vU-ex)),q=vp(vU+ex,dz(vU+ex))-p,d=p-vp(vU-ey,dz(vU-ey)),t=vp(vU+ey,dz(vU+ey))-p;
    vec3 n=normalize(cross(abs(l.z)<abs(q.z)?l:q,abs(d.z)<abs(t.z)?d:t));float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853,s=0.,R=uR*z;
    for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,k=float(i)*2.39996+a;vec2 o=vec2(cos(k),sin(k))*f*uR*.5/uP.xy;vec2 u=vU+o;vec3 v=vp(u,dz(u))-p;float vv=dot(v,v),vn=dot(v,n)-.004*z;s+=max(vn,0.)/(sqrt(vv)+.02*R)*max(0.,1.-vv/(R*R));}
    float o=clamp(1.-s/12.*2.6,0.,1.);gl_FragColor=vec4(o,clamp(z/300.,0.,1.),0.,1.);}`);
  const pBl = painter(r, 'uniform sampler2D tA;uniform vec2 uE;void main(){vec2 c=texture2D(tA,vU).rg;float s=0.,w=0.;for(int y=-2;y<3;y++)for(int x=-2;x<3;x++){vec2 q=texture2D(tA,vU+(vec2(x,y)*1.)*uE).rg;float k=exp(-abs(q.g-c.g)*260.);s+=q.r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}');
  const pBr = painter(r, 'uniform sampler2D tA;uniform vec2 uE;void main(){vec3 s=vec3(0.);for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec3 c=texture2D(tA,vU+(vec2(x,y)-.5)*2.*uE).rgb;s+=c*smoothstep(.93,1.,dot(c,vec3(.3,.5,.2)));}gl_FragColor=vec4(s*.25,1.);}');
  const pG = painter(r, 'uniform sampler2D tA;uniform vec2 uE;void main(){vec3 s=texture2D(tA,vU).rgb*.2270;s+=(texture2D(tA,vU+uE*1.385).rgb+texture2D(tA,vU-uE*1.385).rgb)*.3162;s+=(texture2D(tA,vU+uE*3.231).rgb+texture2D(tA,vU-uE*3.231).rgb)*.0703;gl_FragColor=vec4(s,1.);}');
  const pC = painter(r, 'uniform sampler2D tA,tB,tC;uniform float uB;void main(){vec3 c=texture2D(tA,vU).rgb,b=texture2D(tB,vU).rgb*.45+texture2D(tC,vU).rgb*.9;b*=uB;gl_FragColor=vec4(1.-(1.-c)*(1.-min(b,vec3(.9))),1.);}');
  const E = new T.Vector2(), P = new T.Vector4(), Z = new T.Vector2();
  function size(w, h) {
    W = w; H = h; if (A) { A.depthTexture.dispose(); A.dispose(); } const d = new T.DepthTexture(w, h, T.UnsignedIntType); A = new T.WebGLRenderTarget(w, h, { samples: 4, colorSpace: T.SRGBColorSpace, generateMipmaps: false, depthTexture: d }); A.texture.internalFormat = 'RGBA8'; A.isXRRenderTarget = true;
    const s = (t, k) => t.setSize(Math.max(1, Math.round(w / k)), Math.max(1, Math.round(h / k))); s(h0, 2); s(aoRT, 2); s(b0, 4); s(b1, 4); s(c0, 12); s(c1, 12); fresh = false;
  }
  aoRT.addEventListener('dispose', () => { fresh = false; });
  function drop() { if (!A) return; A.depthTexture.dispose(); A.dispose(); A = null; W = H = 0; fresh = false; L[10] = 0; for (const t of [h0, aoRT, b0, b1, c0, c1]) t.setSize(4, 4); }
  function occl(c) {
    if (!c.isPerspectiveCamera || !S.ao) { fresh = false; return; } const t = Math.tan(c.fov * Math.PI / 360); P.set(t * c.aspect, t, 0, 0); Z.set(c.near, c.far); E.set(1 / h0.width, 1 / h0.height);
    pAO(h0, { tD: A.depthTexture, uP: P, uZ: Z, uE: E, uR: 0.07 }); pBl(aoRT, { tA: h0.texture, uE: E }); last.copy(c.matrixWorld); lp.copy(c.projectionMatrix); fresh = true;
  }
  const moved = (c) => { const a = last.elements, b = c.matrixWorld.elements, p = lp.elements, q = c.projectionMatrix.elements; return Math.hypot(a[12] - b[12], a[13] - b[13], a[14] - b[14]) > 2.5 || Math.abs(a[8] - b[8]) + Math.abs(a[9] - b[9]) + Math.abs(a[10] - b[10]) > 0.06 || Math.abs(p[5] / q[5] - 1) > 0.05; };
  const draw = (s, c, k) => { L[8] = 1 / W; L[9] = 1 / H; L[10] = k; r.setRenderTarget(A); base(s, c); S.calls = r.info.render.calls; r.setRenderTarget(null); L[10] = 0; };
  r.render = (s, c) => {
    if (s !== scene || r.getRenderTarget() || !S.on) { base(s, c); if (s === scene) S.calls = r.info.render.calls; return; }
    r.getDrawingBufferSize(sz); if (sz.x !== W || sz.y !== H) size(sz.x, sz.y); c.updateMatrixWorld(); if (S.ao && c.isPerspectiveCamera && (!fresh || moved(c))) { draw(s, c, 0); occl(c); }
    draw(s, c, fresh && S.ao && c.isPerspectiveCamera ? 1 : 0); occl(c);
    if (S.bloom) { E.set(1 / W, 1 / H); pBr(b0, { tA: A.texture, uE: E }); E.set(1 / b0.width, 0); pG(b1, { tA: b0.texture, uE: E }); E.set(0, 1 / b0.height); pG(b0, { tA: b1.texture, uE: E }); E.set(1 / c0.width, 0); pG(c1, { tA: b0.texture, uE: E }); E.set(0, 1 / c0.height); pG(c0, { tA: c1.texture, uE: E }); }
    pC(null, { tA: A.texture, tB: b0.texture, tC: c0.texture, uB: S.bloom });
  };
  S.set = (v) => { S.on = v; if (!v) drop(); }; S.base = base; return S;
}

export function createQuality(r, st) {
  const mob = matchMedia('(pointer: coarse)').matches && Math.min(innerWidth, innerHeight) < 900, gl = r.getContext(), px = new Uint8Array(4), Q = { mode: 'auto', level: mob ? 'mid' : 'high', ms: {}, probed: false, mob }; 
  const apply = (l) => { Q.level = l; const v = LEVEL[l]; L[0] = v.pcf; L[1] = v.blk; st.sun.shadow.mapSize.setScalar(v.sun); st.lamp.shadow.mapSize.setScalar(v.lamp); st.sun.shadow.needsUpdate = st.lamp.shadow.needsUpdate = true; st.post.set(!!v.post); st.dpr(Math.min(devicePixelRatio || 1, v.dpr)); };
  const time = (l) => { apply(l); const a = []; for (let i = 0; i < 9; i++) { const t = performance.now(); r.render(st.scene, st.cam); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (i > 2) a.push(performance.now() - t); } a.sort((x, y) => x - y); return (Q.ms[l] = Math.round(a[2] * 10) / 10); };
  Q.probe = () => { Q.probed = true; if (Q.mode !== 'auto') { const l = Q.level; if (l !== 'high') { time('high'); } apply(l); return Q.level; } let l = 'low'; const h = time('high'); if (h < (mob ? 5 : 8.5)) l = 'high'; else if (time('mid') < 9) l = 'mid'; Q.auto = l; apply(l); return l; };
  Q.set = (m) => { Q.mode = m; if (m !== 'auto') apply(m); else if (Q.auto) apply(Q.auto); else if (Q.probed) Q.probe(); return Q.level; };
  Q.force = apply; return Q;
}
