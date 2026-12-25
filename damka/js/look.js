import * as THREE from 'three';
import { S } from './style.js';

export const LEVELS = ['off', 'lite', 'full'];
const SUN = [7.6, 9, 4.6], SKY = new THREE.Color('#a9c4ee');
const TUNE = {
  cell: { roughness: 0.2 }, glaze: { roughness: 0.13 }, prop: { roughness: 0.22 },
  hero: { roughness: 0.09, emissiveIntensity: 0.1 }, gold: { roughness: 0.2, metalness: 0.75, emissiveIntensity: 0.22 }, crown: { roughness: 0.2 }
};
const LIGHT = { cell: ['0.22', '-0.58', '0.5', '0.09'], glaze: ['-0.24', 'vec3(0.3, 0.2, 0.04)', '2.6', '0.035'], hero: ['-0.36', '-0.35', '2.6', '0.07'], gold: ['0.0', '0.0', '1.0', '0.0'], crown: ['-0.2', '0.0', '1.8', '0.02'], prop: ['-0.2', 'vec3(0.2, 0.1, -0.05)', '1.5', '0.03'] };
const HEAD_V = '#include <common>\n#ifdef DL\nvarying vec3 dlW; varying vec3 dlQ;\n#endif';
const TAIL_V = `#include <project_vertex>
#ifdef DL
  vec4 dlP = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    dlP = instanceMatrix * dlP;
  #endif
  dlW = (modelMatrix * dlP).xyz; dlQ = transformed;
#endif`;
const HEAD_F = `#include <common>
#ifdef DL
varying vec3 dlW; varying vec3 dlQ;
uniform vec4 dlBoss; uniform vec3 dlGlow; uniform sampler2D dlMirror; uniform vec2 dlRes; uniform vec3 dlRim;
vec3 dlTone(vec3 c) {
  float p = max(c.r, max(c.g, c.b)), a = 0.8;
  if (p <= a) return c;
  float q = 1.0 - (1.0 - a) * (1.0 - a) / (p + 1.0 - 2.0 * a);
  return mix(c * q / p, vec3(q), 1.0 - 1.0 / (0.3 * (p - q) + 1.0));
}
#endif`;
const BASE_F = `#include <map_fragment>
#if defined(DL) && defined(DL_CELL)
  float dlE = smoothstep(0.2, 0.47, max(abs(dlQ.x), abs(dlQ.z)));
  diffuseColor.rgb *= mix(1.12, 0.74, dlE * dlE);
#endif`;
const LAST_F = `#ifdef DL
{
  vec3 V = normalize(vViewPosition), N = inverseTransformDirection(normal, viewMatrix);
  float nv = saturate(dot(normal, V)), fr = pow(1.0 - nv, 4.0);
  outgoingLight += DL_SUN * reflectedLight.directDiffuse + DL_AIR * reflectedLight.indirectDiffuse - reflectedLight.indirectSpecular + DL_GLOSS * max(vec3(0.0), reflectedLight.indirectSpecular - DL_CUT);
  #ifdef DL_CELL
    vec3 R = reflect(normalize(dlW - cameraPosition), N);
    float up = smoothstep(0.75, 0.98, N.y), far = dlW.z - dlBoss.z, k = far / max(0.05, -R.z);
    vec2 h = (dlW.xy + R.xy * k - dlBoss.xy) / dlBoss.w;
    float F = 0.05 + 0.95 * pow(1.0 - nv, 5.0);
    #ifdef DL_MIRROR
      vec2 uv = vec2(gl_FragCoord.x / dlRes.x, 1.0 - gl_FragCoord.y / dlRes.y) + N.xz * vec2(0.05, 0.03);
      vec4 m = texture2D(dlMirror, uv, 1.3);
      outgoingLight = mix(outgoingLight, outgoingLight * (1.0 - 0.35 * m.a) + m.rgb * (0.1 + 1.25 * F), up);
    #else
      outgoingLight += dlGlow * (0.07 + 2.6 * F) * up * exp(-h.x * h.x * 14.0) * smoothstep(-0.05, 0.12, h.y) * (1.0 - smoothstep(0.55, 1.05, h.y)) * step(0.0, -R.z);
    #endif
  #else
    outgoingLight += dlRim * fr * (0.35 + 0.65 * saturate(N.y + 0.4)) * DL_RIM;
    #ifdef DL_GROUND
      float low = 1.0 - smoothstep(0.0, 0.5, dlW.y);
      outgoingLight *= 1.0 - 0.38 * low * low;
      outgoingLight += diffuseColor.rgb * vec3(0.03, 0.08, 0.34) * low * saturate(0.45 - N.y * 0.6);
    #endif
  #endif
  float peak = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
  outgoingLight = dlTone(outgoingLight);
  #ifdef DL_HOT
    outgoingLight += vec3(1.0, 0.97, 0.9) * min(1.2, max(0.0, peak - 1.9) * 0.5);
  #endif
}
#endif
#include <opaque_fragment>`;

const studio = (renderer) => {
  const sc = new THREE.Scene(), hdr = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 d; void main(){ float y = normalize(d).y; vec3 c = mix(vec3(0.78, 0.84, 0.98), vec3(0.2, 0.34, 0.74), smoothstep(0.0, 0.75, y));
      gl_FragColor = vec4(mix(c, vec3(0.045, 0.085, 0.34), smoothstep(0.04, -0.1, y)), 1.0); }`
  }));
  sc.add(dome);
  const panel = (w, h, p, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), hdr(c, k)); m.position.set(...p); m.lookAt(0, 0, 0); sc.add(m); };
  panel(3.1, 6, [7.6, 8.4, 4.6], '#fff8ee', 22);
  panel(3.1, 6, [10.2, 8.4, 0.6], '#fff8ee', 22);
  panel(2.2, 9, [-11, 5.5, 2], '#cfe0ff', 4.5);
  panel(16, 2.2, [0, 7, -12], '#bcd2ff', 1.5);
  panel(3.2, 4.4, [-3.4, 13, -6.5], '#fffaf2', 9);
  const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(sc, 0, 0.1, 60).texture;
  g.dispose();
  sc.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return t;
};
const grade = (t, land) => {
  const im = t.image, c = document.createElement('canvas'), w = (c.width = im.width), h = (c.height = im.height), x = c.getContext('2d');
  x.drawImage(im, 0, 0, w, h);
  const fill = (mode, g, stops) => { x.globalCompositeOperation = mode; for (const [k, s] of stops) g.addColorStop(k, s); x.fillStyle = g; x.fillRect(0, 0, w, h); };
  fill('multiply', x.createLinearGradient(0, 0, 0, h), land ? [[0, '#a3b8e2'], [0.3, '#c6d5f2'], [0.62, '#ffffff']] : [[0, '#a3b8e2'], [0.24, '#c6d5f2'], [0.46, '#ffffff']]);
  const y = h * (land ? 0.52 : 0.42), r = Math.max(w, h) * (land ? 0.42 : 0.5);
  fill('soft-light', x.createRadialGradient(w / 2, y, 0, w / 2, y, r), [[0, 'rgba(255,240,214,.85)'], [0.45, 'rgba(255,236,208,.4)'], [1, 'rgba(255,236,208,0)']]);
  x.globalCompositeOperation = 'source-over';
  const d = x.getImageData(0, 0, w, h), p = d.data;
  for (let i = 0, s = 7; i < p.length; i += 4) { s = (s * 16807) % 2147483647; const n = (s / 2147483647 - 0.5) * 2.4; p[i] += n; p[i + 1] += n; p[i + 2] += n; }
  x.putImageData(d, 0, 0);
  const o = new THREE.CanvasTexture(c);
  o.colorSpace = THREE.SRGBColorSpace;
  return o;
};
const full = (frag, uniforms) => {
  const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: `varying vec2 v;\n${frag}` });
  return m;
};
const BLOBS = 60, M = new THREE.Matrix4(), P = new THREE.Vector3(), CLEAR = new THREE.Color();

export class Look {
  constructor(view, level = 'lite') {
    this.v = view;
    this.level = 'off';
    this.last = level === 'off' ? 'lite' : level;
    this.mats = new Map();
    this.air = new Map();
    this.u = { dlBoss: { value: new THREE.Vector4(0, 0, -20, 8) }, dlGlow: { value: new THREE.Color(1, 1, 1) }, dlMirror: { value: null }, dlRes: { value: new THREE.Vector2(1, 1) }, dlRim: { value: new THREE.Color('#e6eeff') } };
    this.hemi = view.scene.children.find((o) => o.isHemisphereLight);
    if (level !== 'off') this.set(level);
  }
  get on() { return this.level !== 'off'; }
  toggle() { this.set(this.on ? 'off' : this.last); }
  build() {
    if (this.env) return;
    this.env = studio(this.v.renderer);
    const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
      vertexShader: 'varying vec2 v; varying float k; void main(){ v = uv - 0.5; k = instanceColor.r; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 v; varying float k; void main(){ float r = length(v) * 2.0; gl_FragColor = vec4(0.004, 0.008, 0.05, k * pow(1.0 - smoothstep(0.35, 1.0, r), 1.5)); }'
    });
    const b = (this.blobs = new THREE.InstancedMesh(g, m, BLOBS));
    b.setColorAt(0, CLEAR);
    b.frustumCulled = false;
    b.visible = false;
    this.v.scene.add(b);
  }
  kind(o, m) {
    const v = this.v;
    if (o === v.cells) return 'cell';
    if (m === v.meM) return 'hero';
    if (m === v.goldM) return 'gold';
    if (o === v.crown) return 'crown';
    if (o === v.vases || o === v.pots) return 'prop';
    return 'glaze';
  }
  adopt() {
    const v = this.v;
    v.scene.traverse((o) => {
      const m = o.material;
      if (!m?.isMeshStandardMaterial || m.transparent) return;
      if (!this.mats.has(m)) this.patch(m, this.kind(o, m), Object.values(v.foes).includes(o) || o === v.discs || o === v.head);
    });
    this.paint();
  }
  patch(m, kind, ground) {
    const under = m.onBeforeCompile, key = m.customProgramCacheKey(), was = {};
    for (const k in TUNE[kind]) was[k] = m[k];
    m.onBeforeCompile = (s, r) => {
      under.call(m, s, r);
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', HEAD_V).replace('#include <project_vertex>', TAIL_V);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', HEAD_F).replace('#include <map_fragment>', BASE_F).replace('#include <opaque_fragment>', LAST_F);
    };
    m.customProgramCacheKey = () => 'dl' + key;
    this.mats.set(m, { kind, ground, was });
    m.needsUpdate = true;
  }
  paint() {
    for (const [m, q] of this.mats) {
      Object.assign(m, this.on ? TUNE[q.kind] : q.was);
      for (const k of ['DL', 'DL_CELL', 'DL_GROUND', 'DL_MIRROR', 'DL_HOT', 'DL_RIM', 'DL_SUN', 'DL_AIR', 'DL_GLOSS', 'DL_CUT']) delete m.defines[k];
      if (this.on) {
        m.defines.DL = 1;
        m.defines.DL_RIM = { hero: '0.35', gold: '0.3', prop: '0.25', cell: '0.0' }[q.kind] || '0.14';
        [m.defines.DL_SUN, m.defines.DL_AIR, m.defines.DL_GLOSS, m.defines.DL_CUT] = LIGHT[q.kind] || LIGHT.glaze;
        if (q.kind === 'cell') m.defines.DL_CELL = 1;
        if (q.ground) m.defines.DL_GROUND = 1;
        if (this.level === 'full') { m.defines.DL_HOT = 1; if (q.kind === 'cell') m.defines.DL_MIRROR = 1; }
      }
      m.needsUpdate = true;
    }
    const v = this.v;
    for (const o of [...Object.values(v.foes), v.discs, v.head]) o.receiveShadow = this.on;
  }
  set(level) {
    const v = this.v, sc = v.scene, sun = v.sun;
    if (level === this.level) return;
    if (!this.on) this.old = { env: sc.environment, power: sc.environmentIntensity, fog: sc.fog.color.clone(), from: S.from, sun: sun.intensity, tone: sun.color.clone(), hemi: this.hemi.intensity, map: sun.shadow.mapSize.x, radius: sun.shadow.radius, ray: v.ray.material.opacity };
    this.level = level;
    const on = this.on, o = this.old;
    if (on) { this.last = level; this.build(); }
    sc.environment = on ? this.env : o.env;
    sc.environmentIntensity = on ? 0.74 : o.power;
    sc.fog.color.copy(on ? SKY : o.fog);
    S.from = on ? SUN : o.from;
    sun.intensity = on ? 3.1 : o.sun;
    sun.color.copy(on ? CLEAR.set('#fff2e0') : o.tone);
    this.hemi.intensity = on ? 0.34 : o.hemi;
    const size = level === 'full' ? 2048 : o.map;
    if (sun.shadow.mapSize.x !== size) { sun.shadow.mapSize.set(size, size); sun.shadow.map?.dispose(); sun.shadow.map = null; }
    sun.shadow.radius = on ? 2.2 : o.radius;
    v.ray.material.opacity = level === 'full' ? o.ray * 0.35 : o.ray;
    if (this.blobs) this.blobs.visible = on;
    if (!on && v.airOn) sc.background = v.airOn;
    if (level === 'full') this.post(); else this.drop();
    this.adopt();
  }
  sky() {
    const v = this.v, t = v.airOn;
    if (!t) return;
    let q = this.air.get(t);
    if (!q) this.air.set(t, (q = grade(t, v.land)));
    q.repeat.copy(t.repeat);
    q.offset.copy(t.offset);
    v.scene.background = q;
  }
  ground() {
    const v = this.v, b = this.blobs;
    let n = 0;
    const put = (x, y, z, s, k) => {
      if (n >= BLOBS || k <= 0) return;
      b.setMatrixAt(n, M.makeScale(s, 1, s).setPosition(x, y, z));
      b.setColorAt(n++, CLEAR.setRGB(k, k, k));
    };
    for (const f of Object.values(v.foes)) for (let i = 0; f.visible && i < f.count; i++) {
      const a = f.instanceMatrix.array, o = i * 16, h = Math.max(0, a[o + 13]);
      put(a[o + 12] + 0.02, Math.min(0.02, a[o + 13] + 0.02), a[o + 14] + 0.03, 1.28 * a[o], 0.8 * Math.max(0, 1 - h * 0.5));
    }
    const p = v.me.position;
    if (v.me.visible && p.y > -0.4) put(p.x, 0.022, p.z + 0.02, 1.3 + p.y * 0.3, 0.85 / (1 + p.y * 1.1));
    b.count = n;
    b.instanceMatrix.needsUpdate = b.instanceColor.needsUpdate = true;
    const q = v.bosses[v.cur ?? 1], s = q.g.scale.y || 1;
    this.u.dlBoss.value.set(q.g.position.x, q.g.position.y, q.g.visible ? q.g.position.z : -999, s);
    this.u.dlGlow.value.copy(q.m.color).multiplyScalar(q.g.visible ? 0.8 : 0);
  }
  post() {
    if (this.rt) return;
    const half = { type: THREE.HalfFloatType };
    this.rt = new THREE.WebGLRenderTarget(4, 4, { ...half, samples: 4 });
    this.mirror = new THREE.WebGLRenderTarget(4, 4, { ...half, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.a = new THREE.WebGLRenderTarget(4, 4, { ...half, depthBuffer: false });
    this.b = new THREE.WebGLRenderTarget(4, 4, { ...half, depthBuffer: false });
    this.u.dlMirror.value = this.mirror.texture;
    this.size = '';
    this.eye = new THREE.PerspectiveCamera();
    this.eye.matrixAutoUpdate = false;
    this.eye.layers.set(1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.pick = full('uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 o = vec2(i % 2, i / 2) * 2.0 - 1.0; c += max(texture2D(t, v + o * px).rgb - 1.0, 0.0); } gl_FragColor = vec4(c * 0.25, 1.0); }', { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.blur = full('uniform sampler2D t; uniform vec2 px; void main(){ vec3 c = texture2D(t, v).rgb * 0.2; for (int i = 1; i < 5; i++) { float w = 0.16 - 0.03 * float(i); c += (texture2D(t, v + px * float(i) * 1.5).rgb + texture2D(t, v - px * float(i) * 1.5).rgb) * w; } gl_FragColor = vec4(c, 1.0); }', { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.mix = full(`uniform sampler2D t, g; void main(){ vec3 c = min(texture2D(t, v).rgb, 1.0) + texture2D(g, v).rgb * vec3(1.0, 0.94, 0.84) * 0.9; float r = length((v - 0.5) * vec2(0.9, 1.0));
      gl_FragColor = vec4(c * (1.0 - 0.3 * smoothstep(0.38, 0.75, r)), 1.0);
      #include <colorspace_fragment>
    }`, { t: { value: null }, g: { value: null } });
  }
  drop() {
    if (!this.rt) return;
    for (const k of ['rt', 'mirror', 'a', 'b', 'pick', 'blur', 'mix']) { this[k].dispose(); this[k] = null; }
    this.quad.geometry.dispose();
    this.u.dlMirror.value = null;
  }
  pass(m, to) { const R = this.v.renderer; this.quad.material = m; R.setRenderTarget(to); R.render(this.quad, this.flat); }
  rich() {
    const v = this.v, R = v.renderer, sc = v.scene, d = R.getPixelRatio(), w = Math.round(v.w * d), h = Math.round(v.h * d), key = w + 'x' + h;
    if (this.size !== key) {
      this.size = key;
      this.rt.setSize(w, h);
      this.mirror.setSize(w >> 1, h >> 1);
      this.a.setSize(w >> 2, h >> 2);
      this.b.setSize(w >> 2, h >> 2);
      this.u.dlRes.value.set(w, h);
    }
    for (const o of [v.sun, this.hemi, ...Object.values(v.foes), v.fly]) o.layers.enable(1);
    for (const g of [v.me, ...v.bosses.map((q) => q.body)]) g.traverse((o) => o.layers.enable(1));
    const e = this.eye, bg = sc.background, auto = R.shadowMap.autoUpdate;
    e.projectionMatrix.copy(v.cam.projectionMatrix);
    e.projectionMatrixInverse.copy(v.cam.projectionMatrixInverse);
    e.matrixWorld.makeScale(1, -1, 1).multiply(v.cam.matrixWorld).multiply(M.makeScale(1, -1, 1));
    e.matrix.copy(e.matrixWorld);
    sc.background = null;
    R.shadowMap.autoUpdate = false;
    R.getClearColor(CLEAR);
    const alpha = R.getClearAlpha();
    R.setClearColor(0, 0);
    R.setRenderTarget(this.mirror);
    R.render(sc, e);
    R.setClearColor(CLEAR, alpha);
    R.shadowMap.autoUpdate = auto;
    sc.background = bg;
    R.setRenderTarget(this.rt);
    R.render(sc, v.cam);
    this.pick.uniforms.t.value = this.rt.texture;
    this.pick.uniforms.px.value.set(1 / w, 1 / h);
    this.pass(this.pick, this.a);
    for (const [from, to, x, y] of [[this.a, this.b, 4 / w, 0], [this.b, this.a, 0, 4 / h]]) { this.blur.uniforms.t.value = from.texture; this.blur.uniforms.px.value.set(x, y); this.pass(this.blur, to); }
    this.mix.uniforms.t.value = this.rt.texture;
    this.mix.uniforms.g.value = this.a.texture;
    this.pass(this.mix, null);
  }
  render() {
    const v = this.v;
    this.sky();
    this.ground();
    if (this.level === 'full') this.rich();
    else v.renderer.render(v.scene, v.cam);
  }
}
