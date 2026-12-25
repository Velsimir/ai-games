import * as THREE from 'three';
import { PALETTE } from './config.js';
import { t } from './i18n.js';

const TAU = Math.PI * 2;
const hash = (i) => { const n = Math.sin(i * 91.7 + 13.3) * 43758.5453; return n - Math.floor(n); };

function starCanvas(color, text, spikes, plain) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.translate(128, 128);
  g.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i / (spikes * 2)) * TAU - Math.PI / 2;
    const r = i % 2 ? 74 + hash(i) * 16 : 112 + hash(i + 40) * 12;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.closePath();
  g.lineJoin = 'round';
  g.lineWidth = plain ? 0 : 14;
  g.strokeStyle = '#14101f';
  if (!plain) g.stroke();
  g.fillStyle = color;
  g.fill();
  if (!plain) {
    g.save();
    g.scale(0.62, 0.62);
    g.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i / (spikes * 2)) * TAU - Math.PI / 2;
      const r = i % 2 ? 74 + hash(i) * 16 : 112 + hash(i + 40) * 12;
      if (i === 0) g.moveTo(Math.cos(a) * r, Math.sin(a) * r); else g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.closePath();
    g.fillStyle = 'rgba(255,244,194,0.38)';
    g.fill();
    g.restore();
  }
  if (text) {
    let size = 74;
    g.font = `900 ${size}px Impact, "Arial Black", sans-serif`;
    while (g.measureText(text).width > 176 && size > 30) { size -= 4; g.font = `900 ${size}px Impact, "Arial Black", sans-serif`; }
    g.rotate(-0.13);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 13;
    g.strokeStyle = '#14101f';
    g.strokeText(text, 0, 6);
    g.fillStyle = '#fff4c2';
    g.fillText(text, 0, 6);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function puffAtlas() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d');
  const blobs = [[0, 0, 36], [-26, 8, 24], [24, 10, 26], [-8, -22, 24], [14, -18, 20]];
  ['#d9b98a', '#5a5068'].forEach((fill, k) => {
    g.save();
    g.translate(64 + 128 * k, 64);
    g.fillStyle = '#14101f';
    blobs.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r + 7, 0, TAU); g.fill(); });
    g.fillStyle = fill;
    blobs.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); });
    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.beginPath(); g.arc(-10, -12, 18, 0, TAU); g.fill();
    g.restore();
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const MAXP = 22;

function puffMesh(scene) {
  const quad = new THREE.PlaneGeometry(1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = quad.index;
  geo.setAttribute('position', quad.attributes.position);
  geo.setAttribute('uv', quad.attributes.uv);
  const at = new THREE.InstancedBufferAttribute(new Float32Array(MAXP * 3), 3);
  const par = new THREE.InstancedBufferAttribute(new Float32Array(MAXP * 4), 4);
  at.setUsage(THREE.DynamicDrawUsage);
  par.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('at', at);
  geo.setAttribute('par', par);
  geo.instanceCount = 0;
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { map: { value: puffAtlas() } },
    vertexShader: `attribute vec3 at; attribute vec4 par; varying vec2 vUv; varying float vA;
      void main() {
        float c = cos(par.y), s = sin(par.y);
        vec4 mv = modelViewMatrix * vec4(at, 1.0);
        mv.xy += mat2(c, s, -s, c) * position.xy * par.x;
        vUv = vec2((uv.x + par.w) * 0.5, uv.y);
        vA = par.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vA;
      void main() {
        vec4 t = texture2D(map, vUv);
        float a = t.a * vA;
        if (a < 0.02) discard;
        gl_FragColor = vec4(t.rgb, a);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  scene.add(mesh);
  return { mesh, geo, at, par };
}

export const burstTexture = (() => {
  let t = null;
  return () => t ?? (t = starCanvas('#ffe27a', '', 9, true));
})();

export function createFx(scene, cam, popups) {
  const texCache = new Map();
  const tex = (hex, text) => {
    const k = `${hex}|${text}`;
    if (!texCache.has(k)) texCache.set(k, starCanvas(`#${new THREE.Color(hex).getHexString()}`, text, 11, false));
    return texCache.get(k);
  };
  const sprites = [];
  const puffs = [];
  const pm = puffMesh(scene);
  const right = new THREE.Vector3(), scr = new THREE.Vector3(), upv = new THREE.Vector3(), rel = new THREE.Vector3();
  const MAXC = 260;
  const geo = new THREE.PlaneGeometry(0.1, 0.17);
  const cm = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), MAXC);
  cm.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  cm.setColorAt(0, new THREE.Color(1, 1, 1));
  cm.frustumCulled = false;
  cm.count = 0;
  scene.add(cm);
  const bits = [];
  const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler(), tmpV = new THREE.Vector3(), tmpS = new THREE.Vector3();
  const tc = new THREE.Color();
  const toCam = new THREE.Vector3();

  function place(q, pos, size) {
    toCam.copy(cam.position).sub(pos);
    const d = toCam.length();
    scr.copy(pos).project(cam);
    right.setFromMatrixColumn(cam.matrixWorld, 0);
    const side = scr.x >= 0 ? 1 : -1;
    const lift = Math.min(0.6, d * 0.3);
    const de = Math.max(0.8, d - lift);
    q.base.copy(pos).addScaledVector(toCam.normalize(), lift).addScaledVector(right, side * de * (0.1 + 0.08 * Math.min(size, 1.4)));
    q.base.y += de * (0.05 + 0.03 * Math.min(size, 1.4));
    q.size = Math.max(0.3, Math.min(size * 0.19, 0.24) * de);
  }

  function keepClear(q) {
    const tan = Math.tan((cam.fov * Math.PI) / 360);
    right.setFromMatrixColumn(cam.matrixWorld, 0);
    upv.setFromMatrixColumn(cam.matrixWorld, 1);
    rel.copy(q.base).applyMatrix4(cam.matrixWorldInverse);
    const z = -rel.z;
    q.s.position.copy(q.base);
    if (z < 0.3) return;
    const half = z * tan, r = q.size * 0.5, gap = half * 0.09;
    const dist = Math.hypot(rel.x, rel.y);
    if (dist < r + gap) {
      const sx = rel.x >= 0 ? 1 : -1;
      const need = Math.sqrt(Math.max(0, (r + gap) ** 2 - rel.y * rel.y));
      q.s.position.addScaledVector(right, sx * need - rel.x);
    }
    const top = half * 0.68 - r * 0.6;
    if (rel.y > top) q.s.position.addScaledVector(upv, top - rel.y);
  }

  function pop(pos, hex, text = 'POP!', size = 1, dur = 0.42, pri = 1) {
    const free = text === '!';
    const make = () => {
      const mat = new THREE.SpriteMaterial({ map: tex(hex, text), transparent: true, depthTest: false, depthWrite: false, rotation: (Math.random() - 0.5) * 0.5, fog: false });
      const s = new THREE.Sprite(mat);
      s.renderOrder = 12;
      s.scale.setScalar(0.01);
      const q = { s, t: 0, dur, size: 1, rot: mat.rotation, base: new THREE.Vector3(), dead: false, set: null, remove: null };
      place(q, pos, size);
      keepClear(q);
      scene.add(s);
      sprites.push(q);
      q.remove = () => { q.dead = true; scene.remove(s); mat.dispose(); const i = sprites.indexOf(q); if (i >= 0) sprites.splice(i, 1); };
      return q;
    };
    if (free) {
      if (sprites.filter((q) => q.warn).length < 2) make().warn = true;
      return;
    }
    popups.push(`star:${text}`, pri, dur + 0.05, () => {
      const q = make();
      q.set = (n, at) => {
        q.t = Math.min(q.t, dur * 0.2);
        q.s.material.map = tex(hex, `${text} ×${Math.min(9, n)}`);
        place(q, at, size);
      };
      return q;
    }, pos);
  }

  function puff(pos, kind = 'dust', n = 4, size = 1, rise = 0.8) {
    for (let i = 0; i < n; i++) {
      if (puffs.length >= MAXP) puffs.shift();
      const p = new THREE.Vector3(pos.x + (Math.random() - 0.5) * 0.6 * size, pos.y + Math.random() * 0.2, pos.z + (Math.random() - 0.5) * 0.6 * size);
      puffs.push({ p, kind: kind === 'smoke' ? 1 : 0, rot: Math.random() * TAU, t: 0, dur: 0.6 + Math.random() * 0.35, size: size * (0.7 + Math.random() * 0.6), v: new THREE.Vector3((Math.random() - 0.5) * 1.6, rise * (0.6 + Math.random() * 0.8), (Math.random() - 0.5) * 1.6) });
    }
  }

  function confetti(pos, hex, n = 18) {
    const base = new THREE.Color(hex);
    const pal = [base, base.clone().lerp(new THREE.Color(1, 1, 1), 0.45), new THREE.Color(0xfff3b0), base.clone().multiplyScalar(0.7)];
    for (let i = 0; i < n && bits.length < MAXC; i++) {
      const a = Math.random() * TAU, up = 2.5 + Math.random() * 3.5, sp = 1.5 + Math.random() * 3;
      bits.push({
        p: pos.clone(), v: new THREE.Vector3(Math.cos(a) * sp, up, Math.sin(a) * sp),
        e: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6), w: new THREE.Vector3((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16),
        t: 0, max: 1.0 + Math.random() * 0.7, c: pal[i % 4], k: Math.random() * 6,
      });
    }
  }

  let hold = false;

  function update(dt) {
    if (hold) dt = 0;
    popups.update(dt);
    for (let i = sprites.length - 1; i >= 0; i--) {
      const q = sprites[i];
      q.t += dt;
      const k = q.t / q.dur;
      if (k >= 1) { q.remove(); continue; }
      let sc;
      if (k < 0.18) { const u = k / 0.18; sc = 1 + 2.70158 * (u - 1) ** 3 + 1.70158 * (u - 1) ** 2; sc *= u < 0.02 ? 0.01 : 1; }
      else if (k < 0.62) sc = 1 + 0.04 * Math.sin(q.t * 30);
      else sc = 1 - (k - 0.62) / 0.38 * 0.35;
      keepClear(q);
      q.s.scale.setScalar(Math.max(0.01, sc) * q.size);
      q.s.material.rotation = q.rot + Math.sin(q.t * 18) * 0.03;
      q.s.material.opacity = k < 0.62 ? 1 : 1 - (k - 0.62) / 0.38;
    }
    for (let i = puffs.length - 1; i >= 0; i--) {
      const q = puffs[i];
      q.t += dt;
      if (q.t >= q.dur) { puffs.splice(i, 1); continue; }
      q.p.addScaledVector(q.v, dt);
      q.v.multiplyScalar(Math.max(0, 1 - 2 * dt));
    }
    puffs.forEach((q, i) => {
      const k = q.t / q.dur;
      const pd = q.p.distanceTo(cam.position);
      pm.at.setXYZ(i, q.p.x, q.p.y, q.p.z);
      pm.par.setXYZW(i, Math.min(q.size * (0.25 + 0.95 * Math.sqrt(k)), pd * 0.22), q.rot, (k < 0.5 ? 0.95 : 0.95 * (1 - (k - 0.5) / 0.5)) * Math.min(1, Math.max(0, (pd - 0.8) / 1.4)), q.kind);
    });
    pm.geo.instanceCount = puffs.length;
    pm.mesh.visible = puffs.length > 0;
    pm.at.needsUpdate = true;
    pm.par.needsUpdate = true;
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i];
      b.t += dt;
      if (b.t >= b.max) { bits.splice(i, 1); continue; }
      b.v.y -= 7 * dt;
      b.v.multiplyScalar(Math.max(0, 1 - 1.6 * dt));
      b.p.addScaledVector(b.v, dt);
      b.p.x += Math.sin(b.t * 7 + b.k) * 0.6 * dt;
      if (b.p.y < 0.03) { b.p.y = 0.03; b.v.set(0, 0, 0); b.w.multiplyScalar(0.2); }
      b.e.addScaledVector(b.w, dt);
    }
    bits.forEach((b, i) => {
      const sc = Math.min(1, (b.max - b.t) * 4) * Math.min(1, Math.max(0, (b.p.distanceTo(cam.position) - 0.7) / 2.3));
      tmpM.compose(b.p, tmpQ.setFromEuler(tmpE.set(b.e.x, b.e.y, b.e.z)), tmpS.setScalar(Math.max(0.01, sc)));
      cm.setMatrixAt(i, tmpM);
      cm.setColorAt(i, b.c);
    });
    cm.count = bits.length;
    cm.instanceMatrix.needsUpdate = true;
    if (cm.instanceColor) cm.instanceColor.needsUpdate = true;
  }

  function clear() {
    popups.clear();
    sprites.slice().forEach((q) => q.remove());
    puffs.length = 0;
    pm.geo.instanceCount = 0;
    pm.mesh.visible = false;
    bits.length = 0;
    cm.count = 0;
  }

  const prime = () => [
    ...PALETTE.flatMap((c) => [tex(c, 'POP!'), tex(c, 'ZAP!'), tex(c, 'COMBO x2'), tex(c, '!')]),
    tex(0xffcf3f, 'RIP!'), tex(0xff6b35, 'BOOM!'), tex(0xd8dde3, 'CLANK!'), tex(0xffcf3f, 'BONK!'), tex(0xffcf3f, 'BZZT!'), tex(0xfff4c2, t('powWord')), tex(0xff9a3a, t('boomWord')),
  ];

  return { prime, pop, puff, confetti, update, clear, setHold: (v) => { hold = v; }, stats: () => ({ sprites: sprites.length, bits: bits.length, puffs: puffs.length }) };
}
