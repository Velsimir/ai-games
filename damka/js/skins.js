import * as THREE from 'three';
import { GEO, EYE, HEIGHT, lathe, at, join, ball, foot, ring, horse, cell } from './geo.js';
import { S, TEX, MARK, paint, digits, cracked } from './style.js';
import { GZHEL, PAINTED } from './gzhel.js';

const std = (o) => new THREE.MeshStandardMaterial(o);
const shade = (m, key, frag, vert = '', head = '') => {
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${head}`).replace('#include <begin_vertex>', `#include <begin_vertex>\n${vert}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${head}`).replace('#include <opaque_fragment>', `${frag}\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => key;
  return m;
};
const glsl = (hex) => { const c = new THREE.Color(hex); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };
const EDGE = 'pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))),';
const white = () => paint(4, 4, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 4, 4); });
const cracks = (ink) => { const w = white(); return { gzhel: w, crack: [cracked(4, w.image, ink), cracked(9, w.image, ink)] }; };
const box = (w, h, d, x, y, z) => at(new THREE.BoxGeometry(w, h, d), x, y, z);
const tint = (g, hex) => { const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
const slab = (x, color, soft) => {
  x.fillStyle = color;
  if (!soft) { x.fillRect(0, 0, 256, 256); return; }
  x.beginPath();
  x.roundRect(4, 4, 248, 248, 38);
  x.fill();
  x.lineWidth = 9;
  for (const [c, y] of [['rgba(255,255,255,.5)', 0], ['rgba(0,0,0,.28)', 226]]) {
    x.strokeStyle = c;
    x.save();
    x.beginPath();
    x.rect(0, y, 256, 30);
    x.clip();
    x.beginPath();
    x.roundRect(12, 12, 232, 232, 30);
    x.stroke();
    x.restore();
  }
};
export const marks = (d) => ({
  ...digits((x) => slab(x, d.bad[0], d.soft), d.bad[1]),
  danger: paint(256, 256, (x) => {
    slab(x, d.bad[0], d.soft);
    x.strokeStyle = d.bad[1];
    x.lineWidth = 40;
    x.lineCap = d.cap || 'round';
    x.beginPath();
    x.moveTo(78, 78);
    x.lineTo(178, 178);
    x.moveTo(178, 78);
    x.lineTo(78, 178);
    x.stroke();
  }),
  bonus: paint(256, 256, (x) => {
    slab(x, d.good[0], d.soft);
    x.fillStyle = d.good[1];
    x.font = '700 170px "Exo 2",Bahnschrift,"Arial Narrow",sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText('×3', 128, 138);
  }),
  hole: paint(64, 64, (x) => { x.fillStyle = d.hole[0]; x.fillRect(0, 0, 64, 64); x.strokeStyle = d.hole[1]; x.lineWidth = 7; x.strokeRect(4, 4, 56, 56); }),
  beam: paint(4, 128, (x) => { const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, d.beam + '00'); g.addColorStop(1, d.beam + '40'); x.fillStyle = g; x.fillRect(0, 0, 4, 128); }),
  next: paint(128, 128, (x) => { x.strokeStyle = d.next; x.lineWidth = 12; x.beginPath(); x.arc(64, 64, 45, 0, 7); x.stroke(); }),
  shield: MARK.shield
});
const hull = (color, w) => { const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide, fog: false }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normalize(normal) * ${w.toFixed(4)};`); }; m.customProgramCacheKey = () => 'hull' + w; return m; };
export const outline = (v, color, thin, boss, mine) => {
  const small = hull(color, thin), big = hull(color, boss);
  v.hulls = [...Object.values(v.foes), ...(mine ? [v.discs, v.fly] : [])].map((src) => { const h = new THREE.InstancedMesh(src.geometry, small, 1); h.instanceMatrix = src.instanceMatrix; h.frustumCulled = false; src.parent.add(h); return [h, src]; });
  if (mine) for (const m of [v.head, v.crown]) m.add(new THREE.Mesh(m.geometry, small));
  v.bossHull = v.bosses.map((b) => { const h = new THREE.Mesh(b.body.geometry, big); b.body.add(h); return h; });
};
export const trace = (v) => { for (const [h, s] of v.hulls) { h.count = s.count; h.visible = s.visible; } v.bosses.forEach((b, i) => { v.bossHull[i].geometry = b.body.geometry; }); };
const veil = (view, color, power) => {
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 p;void main(){gl_FragColor=vec4(${glsl(color)},${power.toFixed(2)}*smoothstep(.55,1.5,length(p*vec2(1.,.9))));\n#include <colorspace_fragment>\n}` }));
  q.frustumCulled = false;
  q.renderOrder = 50;
  view.scene.add(q);
};

const sunset = () => {
  const dark = (o, w = 0.5) => shade(std({ color: '#2b1030', roughness: 1, ...o }), 'sunset' + w, `outgoingLight = diffuseColor.rgb * 0.8 + totalEmissiveRadiance + ${glsl('#ff8a4a')} * ${w} * ${EDGE} 3.0);`);
  return {
    S: {
      sky: ['#f2603c', '#ffc77a'], haze: '#ffbe78', light: '#ffd3a2', dark: '#fcc28e', foe: '#2b1030', me: '#d3002d', gold: '#fff3c4', danger: '#8a0030', shards: ['#2b1030', '#4a1c46', '#2b1030'], chips: ['#ffd9a8', '#fbc48c'],
      tint: ['#ffffff', '#ffffff', '#ffffff', '#ffffff'], dead: '#5a2a4a', fx: 0.6, props: false, hemi: ['#ffe8cc', '#e88a60', 2.5], sun: '#ffd9a0', power: 1.6, from: [0.6, 7.5, -21], env: 0, fog: [11, 30],
      mat: (k, o) => ({
        foe: () => dark(o), boss: () => dark(o, 0.8), prop: () => dark(o), cell: () => std({ roughness: 1, ...o }), shard: () => std({ roughness: 1, side: THREE.DoubleSide, ...o }),
        disc: () => std({ color: '#fff4dc', roughness: 0.7, emissive: '#ffcf9a', emissiveIntensity: 0.28, ...o }), me: () => std({ color: '#d3002d', roughness: 0.5, emissive: '#d3002d', emissiveIntensity: 0.45, ...o }), gold: () => std({ color: '#fff3c4', roughness: 0.4, emissive: '#ffe08a', emissiveIntensity: 0.6, ...o })
      })[k](),
      build: (v) => {
        const disc = (r, c, o = 1) => new THREE.Mesh(new THREE.CircleGeometry(r, 72), new THREE.MeshBasicMaterial({ color: c, fog: false, transparent: o < 1, opacity: o, depthWrite: false }));
        v.sunDisc = new THREE.Group();
        const a = disc(9.2, '#fff0c2'), b = disc(12, '#ffe0a0', 0.35);
        b.position.z = -0.1;
        v.sunDisc.add(b, a);
        v.scene.add(v.sunDisc);
      },
      frame: (v) => v.sunDisc.position.set(v.camX * 0.4, v.land ? 2.2 : 3.4, -v.camU - 27)
    },
    MARK: marks({ bad: ['#8a0030', '#ffe9d0'], good: ['#fffbe8', '#8a0030'], hole: ['#3a0f2c', '#8a0030'], beam: '#ffffff', next: '#ffffff' }),
    TEX: cracks('#ff7a3c')
  };
};

const ink = () => {
  const draw = (o, key = 'ink', bias = '1.7 - hatch * 0.75 + 0.02') => shade(std({ color: '#ffffff', roughness: 1, ...o }), key, `
    float li = dot(reflectedLight.directDiffuse, vec3(0.333)) / max(0.02, dot(diffuseColor.rgb, vec3(0.333)));
    float hatch = 0.5 + 0.5 * sin((gl_FragCoord.x + gl_FragCoord.y) * 1.05);
    float paperK = smoothstep(0.0, 0.12, li * ${bias});
    outgoingLight = mix(${glsl('#17130f')}, diffuseColor.rgb, max(paperK, 0.0)) + totalEmissiveRadiance;`);
  return {
    S: {
      sky: ['#f7f2e6', '#fbf8f0'], light: '#fbf7ec', dark: '#e9e2d2', foe: '#ffffff', me: '#f01818', gold: '#ffd21f', danger: '#f01818', shards: ['#17130f', '#ffffff'], chips: ['#17130f'],
      tint: ['#ffffff', '#ffffff', '#ffffff', '#ffffff'], dead: '#8d877c', fx: 0.6, props: false, hemi: ['#ffffff', '#ffffff', 0.4], sun: '#ffffff', power: 3, from: [-9, 9, 5], env: 0, fog: [14, 30],
      mat: (k, o) => ({
        foe: () => draw(o, 'inkfoe', '1.25 - hatch * 0.8 - 0.42'), boss: () => draw(o, 'inkboss', '1.25 - hatch * 0.8 - 0.4'), prop: () => draw(o), disc: () => draw(o), shard: () => new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, ...o }),
        cell: () => shade(std({ roughness: 1, ...o }), 'inkcell', `float li = dot(reflectedLight.directDiffuse, vec3(0.333)) / max(0.02, dot(diffuseColor.rgb, vec3(0.333))); outgoingLight = diffuseColor.rgb * mix(0.62, 1.0, smoothstep(0.1, 0.4, li));`),
        me: () => draw({ color: '#f01818', ...o }), gold: () => draw({ color: '#ffd21f', ...o })
      })[k](),
      build: (v) => {
        outline(v, '#17130f', 0.028, 0.013, true);
      },
      frame: trace
    },
    GEO: { cell: cell(0.488, 0.02, 0.3, 0.01) },
    MARK: marks({ bad: ['#f01818', '#ffffff'], good: ['#ffd21f', '#17130f'], hole: ['#17130f', '#17130f'], beam: '#ffd21f', next: '#17130f', cap: 'butt' }),
    TEX: cracks('#17130f')
  };
};

const felt = () => {
  const grain = paint(256, 256, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 46; i++) { x.fillStyle = `rgba(120,60,20,${0.05 + (i % 5) * 0.025})`; x.fillRect(0, (i * 37) % 256, 256, 1 + (i % 4)); } }, true);
  const nap = paint(128, 128, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(0,0,0,${Math.random() * 0.16})`; x.fillRect(Math.random() * 128, Math.random() * 128, 2, 1); } }, true);
  const wood = (o) => std({ color: '#ffffff', roughness: 0.42, map: grain, ...o });
  const c = cracks('#2a1206');
  return {
    S: {
      sky: ['#070d0b', '#101d18'], haze: '#0b1512', light: '#23694f', dark: '#1d5a44', foe: '#f0bd7c', me: '#f0261c', gold: '#ffc83a', danger: '#ff2a2a', shards: ['#f0bd7c', '#d99a55'], chips: ['#3c8a6c'],
      tint: ['#ff9d78', '#a9c4ff', '#ffc9a0', '#f0bd7c'], dead: '#7a5a3c', fx: 0.5, props: false, hemi: ['#a9c9bd', '#123024', 0.55], sun: '#ffdfae', power: 1.5, from: [-6, 11, 3], env: 0.22, fog: [9, 23],
      mat: (k, o) => ({
        foe: () => wood(o), prop: () => wood(o), boss: () => wood({ color: '#f0bd7c', ...o }), disc: () => std({ color: '#fff1d6', roughness: 0.3, ...o }), cell: () => std({ roughness: 1, map: nap, ...o }), shard: () => std({ roughness: 0.6, side: THREE.DoubleSide, ...o }),
        me: () => std({ color: '#f0261c', roughness: 0.18, emissive: '#f0261c', emissiveIntensity: 0.25, ...o }), gold: () => std({ color: '#ffc83a', roughness: 0.25, metalness: 0.4, emissive: '#ffb020', emissiveIntensity: 0.4, ...o })
      })[k](),
      build: (v) => {
        v.lamp = new THREE.SpotLight('#ffd9a0', 190, 24, 0.62, 0.9, 1.6);
        v.key = new THREE.SpotLight('#ffcf94', 420, 34, 0.5, 0.8, 1.6);
        v.scene.add(v.lamp, v.lamp.target, v.key, v.key.target);
        veil(v, '#020504', 0.75);
      },
      frame: (v) => { v.lamp.position.set(v.camX * 0.7, 10, -v.camU - 1); v.lamp.target.position.set(v.camX * 0.7, 0, -v.camU - 3); v.key.position.set(-7, 12, -v.camU - 7); v.key.target.position.set(0, 2.5, -v.camU - 16); }
    },
    GEO: { cell: cell(0.494, 0.02, 0.3, 0.012) },
    MARK: marks({ bad: ['#f2262a', '#fff2dc'], good: ['#ffc83a', '#3a1c00'], hole: ['#020504', '#f2262a'], beam: '#ffd98a', next: '#fff1d6' }),
    TEX: { gzhel: grain, crack: [cracked(4, grain.image, '#2a1206'), cracked(9, grain.image, '#2a1206')] }
  };
};

const towers = () => {
  const W = '#ffffff', R = '#7fd0cf', D = '#123f4c', L = '#ffe7a8';
  const win = (y, z, w = 0.07, h = 0.13) => tint(box(w, h, 0.02, 0, y, z), L), around = (n, f) => ring(n, f);
  const cone = (r, h, y, n = 4) => { const g = new THREE.ConeGeometry(r, h, n); g.rotateY(Math.PI / n); return tint(at(g, 0, y + h / 2, 0), R); };
  const slab = (w, h, y, c = W) => tint(box(w, h, w, 0, y + h / 2, 0), c);
  const base = () => [slab(0.74, 0.08, 0), slab(0.62, 0.07, 0.08)];
  const geo = {
    pawn: join([...base(), slab(0.44, 0.42, 0.15), slab(0.54, 0.05, 0.57), cone(0.4, 0.36, 0.62), tint(box(0.13, 0.2, 0.02, 0, 0.25, 0.225), D)]),
    rook: join([...base(), slab(0.5, 0.58, 0.15), slab(0.64, 0.12, 0.73), ...[-1, 0, 1].flatMap((i) => [-1, 0, 1].filter((j) => i || j).map((j) => tint(box(0.14, 0.13, 0.14, i * 0.25, 0.91, j * 0.25), R))), tint(box(0.16, 0.22, 0.02, 0, 0.26, 0.255), D)]),
    bishop: join([...base(), slab(0.36, 0.72, 0.15), slab(0.46, 0.05, 0.87), cone(0.34, 0.36, 0.92), ...around(4, () => win(0.36, 0.185))]),
    knight: join([...base(), slab(0.46, 0.1, 0.15), tint(horse(), W)]),
    queen: join([...base(), slab(0.52, 0.42, 0.15), slab(0.36, 0.5, 0.57), slab(0.46, 0.05, 1.07), cone(0.33, 0.34, 1.12), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].flatMap(([i, j]) => [tint(box(0.14, 0.5, 0.14, i * 0.27, 0.4, j * 0.27), W), tint(at((() => { const g = new THREE.ConeGeometry(0.13, 0.2, 4); g.rotateY(Math.PI / 4); return g; })(), i * 0.27, 0.75, j * 0.27), R)]), tint(box(0.16, 0.22, 0.02, 0, 0.27, 0.265), D)]),
    vase: join([[0, 0, 1], [1, -0.15, 0.7], [-1, -0.1, 0.75], [0.4, 0.35, 0.7]].map(([x, y, r]) => { const g = at(ball(r, 14), x, y + 1, 0); g.scale(1, 0.62, 0.8); return tint(g, W); })),
    cell: cell(0.496, 0.01, 2.6, 0.01)
  };
  const flat = (o) => std({ roughness: 1, flatShading: true, vertexColors: true, ...o });
  return {
    S: {
      sky: ['#f6a98f', '#fde3cc'], light: '#fbdcc6', dark: '#f5cdb5', foe: '#1f8791', me: '#d9152f', gold: '#ffd23c', danger: '#d9152f', shards: ['#1f8791', '#7fd0cf'], chips: ['#fff2e2'],
      tint: ['#8a3f74', '#4a7fd0', '#6a5a8c', '#1f8791'], dead: '#5f7f86', fx: 0.6, hemi: ['#ffe9d8', '#c2607c', 1.7], sun: '#fff0d0', power: 2, from: [7, 11, 3], env: 0, fog: [14, 32],
      mat: (k, o) => ({
        foe: () => flat(o), boss: () => flat({ color: '#1f8791', ...o }), prop: () => new THREE.MeshBasicMaterial({ color: '#fff1e4', transparent: true, opacity: 0.75, ...o }), disc: () => std({ color: '#fffaf2', roughness: 1, ...o }), cell: () => std({ roughness: 1, flatShading: true, ...o }), shard: () => std({ roughness: 1, flatShading: true, side: THREE.DoubleSide, ...o }),
        me: () => std({ color: '#e0182f', roughness: 0.8, emissive: '#e0182f', emissiveIntensity: 0.2, ...o }), gold: () => std({ color: '#ffd23c', roughness: 0.8, emissive: '#ffc020', emissiveIntensity: 0.4, ...o })
      })[k]()
    },
    GEO: geo,
    EYE: { pawn: [0.52, 0.24, 0.07], rook: [0.6, 0.27, 0.08], bishop: [0.7, 0.2, 0.065], knight: [0.8, 0.2, 0.06], queen: [0.86, 0.2, 0.07] },
    HEIGHT: { pawn: 0.98, rook: 0.98, bishop: 1.28, knight: 1.14, queen: 1.46 },
    MARK: marks({ bad: ['#d9152f', '#fff2e6'], good: ['#fff27a', '#5a1a3a'], hole: ['#5b2748', '#d9152f'], beam: '#fff0b0', next: '#b0405c', cap: 'butt' }),
    TEX: cracks('#062a33')
  };
};

const balloon = () => {
  const b = (r, x, y, z = 0, sy = 1) => { const g = ball(r, 22); g.scale(1, sy, 1); return at(g, x, y, z); };
  const sausage = (r, l, x, y, z, rx, rz = 0) => { const g = new THREE.CapsuleGeometry(r, l, 8, 18); g.rotateX(rx); g.rotateZ(rz); return at(g, x, y, z); };
  const tor = (R, r, y) => { const g = new THREE.TorusGeometry(R, r, 14, 30); g.rotateX(Math.PI / 2); return at(g, 0, y, 0); };
  const dog = join([sausage(0.13, 0.2, 0, 0.42, -0.05, Math.PI / 2), ...[[-0.13, 0.13], [0.13, 0.13], [-0.13, -0.24], [0.13, -0.24]].map(([x, z]) => sausage(0.105, 0.14, x, 0.18, z, 0)), sausage(0.12, 0.2, 0, 0.66, 0.16, 0.3), b(0.17, 0, 0.92, 0.24), sausage(0.1, 0.1, 0, 0.88, 0.42, Math.PI / 2), sausage(0.06, 0.12, -0.11, 1.08, 0.16, -0.3, 0.3), sausage(0.06, 0.12, 0.11, 1.08, 0.16, -0.3, -0.3)]);
  dog.rotateY(0.45);
  const rubber = (color, o = {}) => shade(std({ color, roughness: 0.12, ...o }), 'rubber', `outgoingLight += diffuseColor.rgb * 0.55 * ${EDGE} 2.0);`);
  return {
    S: {
      sky: ['#35c4cf', '#d4fbf0'], light: '#ffe8c2', dark: '#ffdcae', foe: '#7b3ff2', me: '#ff2d3a', gold: '#ffc400', danger: '#ff2d3a', shards: ['#7b3ff2', '#a57bff'], chips: ['#ffffff'],
      tint: ['#e0307a', '#2f7bff', '#a03ad0', '#7b3ff2'], dead: '#9a8fb8', fx: 0.55, hemi: ['#ffffff', '#ffd9b0', 0.95], sun: '#fff6e0', power: 1.25, from: [5, 12, 5], env: 0.4, fog: [15, 34],
      mat: (k, o) => ({
        foe: () => rubber('#ffffff', o), boss: () => rubber('#7b3ff2', o), prop: () => rubber('#9be9e4', o), disc: () => rubber('#ff8a86', o), cell: () => std({ roughness: 0.75, ...o }), shard: () => std({ roughness: 0.3, side: THREE.DoubleSide, ...o }),
        me: () => rubber('#ff2d3a', { emissive: '#ff2d3a', emissiveIntensity: 0.2, ...o }), gold: () => rubber('#ffc400', { emissive: '#ffb000', emissiveIntensity: 0.35, ...o })
      })[k]()
    },
    GEO: {
      pawn: join([b(0.37, 0, 0.3, 0, 0.8), tor(0.17, 0.07, 0.58), b(0.27, 0, 0.8)]),
      rook: join([b(0.4, 0, 0.26, 0, 0.62), sausage(0.27, 0.24, 0, 0.5, 0, 0), tor(0.22, 0.11, 0.78), ...ring(6, () => b(0.1, 0, 0.93, 0.23))]),
      bishop: join([b(0.38, 0, 0.27, 0, 0.7), b(0.25, 0, 0.6), tor(0.15, 0.065, 0.78), b(0.23, 0, 0.98, 0, 1.15), b(0.08, 0, 1.28)]),
      knight: dog,
      queen: join([b(0.4, 0, 0.28, 0, 0.7), b(0.28, 0, 0.62), tor(0.18, 0.07, 0.84), b(0.26, 0, 1.04), ...ring(7, () => b(0.085, 0, 1.26, 0.19)), b(0.11, 0, 1.36)]),
      checker: lathe(Array.from({ length: 17 }, (_, i) => { const a = -Math.PI / 2 + (i / 16) * Math.PI; return [i === 0 || i === 16 ? 0 : 0.3 + Math.cos(a) * 0.12, 0.105 + Math.sin(a) * 0.105]; }), 36),
      cell: cell(0.47, 0.14, 0.2, 0.06),
      vase: join([b(1, 0, 1.6, 0, 1.18), (() => { const g = new THREE.ConeGeometry(0.16, 0.25, 12); return at(g, 0, 0.38, 0); })(), at(new THREE.CylinderGeometry(0.02, 0.02, 2.4, 6), 0, -0.9, 0)])
    },
    EYE: { pawn: [0.84, 0.24, 0.085], rook: [0.55, 0.25, 0.095], bishop: [1, 0.2, 0.08], knight: [0.98, 0.3, 0.07], queen: [1.06, 0.23, 0.085] },
    HEIGHT: { pawn: 1.07, rook: 1.03, bishop: 1.36, knight: 1.2, queen: 1.47 },
    MARK: marks({ bad: ['#ff2d3a', '#ffffff'], good: ['#ffc400', '#5a2a00'], hole: ['#1f8f9a', '#ff2d3a'], beam: '#ffe27a', next: '#ff2d3a' }),
    TEX: cracks('#2a0f66')
  };
};

const forge = () => {
  const n = 7, low = (p) => lathe(p, n), hot = (o, k = 1) => shade(std({ color: '#ffffff', roughness: 0.55, metalness: 0.2, flatShading: true, ...o }), 'forge' + k, `
    float h = saturate(vLY * ${k === 1 ? '0.95' : '0.85'});
    vec3 glow = mix(${glsl('#ffd34a')}, ${glsl('#ff5a00')}, smoothstep(0.0, 0.5, h));
    glow = mix(glow, ${glsl(k === 1 ? '#c82800' : '#1a0503')}, smoothstep(${k === 1 ? '0.55, 1.15' : '0.12, 0.5'}, h));
    outgoingLight = outgoingLight * ${k === 1 ? '0.1' : '1.0'} + glow * ${k === 1 ? 'diffuseColor.rgb' : '1.0'} + ${glsl('#ff7a1a')} * ${k === 1 ? '0.35' : '0.7'} * ${EDGE} 2.5);`, 'vLY = position.y;', 'varying float vLY;');
  const cone = (r, h, y, x = 0, z = 0) => at(new THREE.ConeGeometry(r, h, 4), x, y + h / 2, z);
  return {
    S: {
      sky: ['#07070b', '#3a130c'], haze: '#1c0b0a', light: '#3a3d46', dark: '#2f323a', foe: '#30313a', me: '#38e8ff', gold: '#d9fbff', danger: '#ff1f3d', shards: ['#ff7a1a', '#ffc04a', '#c22a00'], chips: ['#5a5e6a'],
      tint: ['#ffd0d8', '#9ab8ff', '#ffc0b0', '#ffffff'], dead: '#1c1a1c', fx: 0.6, props: false, hemi: ['#8fa0c0', '#ff5a1a', 0.8], sun: '#cfe0ff', power: 1.5, from: [-5, 12, 3], env: 0.25, fog: [12, 27],
      mat: (k, o) => ({
        foe: () => hot(o), prop: () => hot(o), boss: () => hot(o, 2), disc: () => std({ color: '#dfeaf2', roughness: 0.3, metalness: 0.5, emissive: '#6fb8cc', emissiveIntensity: 0.25, ...o }), cell: () => std({ roughness: 0.85, flatShading: true, ...o }), shard: () => new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, ...o }),
        me: () => std({ color: '#38e8ff', roughness: 0.2, emissive: '#18c8f0', emissiveIntensity: 0.75, ...o }), gold: () => std({ color: '#d9fbff', roughness: 0.2, emissive: '#8af2ff', emissiveIntensity: 0.8, ...o })
      })[k](),
      build: (v) => {
        const tex = paint(256, 256, (x) => { x.fillStyle = '#ff5a10'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 26; i++) { const X = (i * 83) % 256, Y = (i * 137) % 256, r = 18 + ((i * 29) % 34); for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { x.fillStyle = i % 3 ? 'rgba(70,14,6,.75)' : 'rgba(255,196,70,.6)'; x.beginPath(); x.ellipse(X + ox, Y + oy, r, r * 0.7, i, 0, 7); x.fill(); } } }, true);
        tex.repeat.set(7, 7);
        v.lava = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshBasicMaterial({ map: tex, color: '#b8583a' }));
        v.lava.rotation.x = -Math.PI / 2;
        v.scene.add(v.lava);
        veil(v, '#050303', 0.6);
      },
      frame: (v) => { v.lava.position.set(0, -2.6, -v.camU - 10); v.lava.material.map.offset.set(v.t * 0.01, ((v.camU * 7) / 90) % 1); }
    },
    GEO: {
      pawn: join([low([[0, 0], [0.38, 0], [0.38, 0.12], [0.2, 0.24], [0.14, 0.5], [0.24, 0.56], [0, 0.6]]), at(new THREE.IcosahedronGeometry(0.24, 0), 0, 0.78, 0)]),
      rook: join([low([[0, 0], [0.4, 0], [0.4, 0.14], [0.26, 0.24], [0.24, 0.62], [0.35, 0.7], [0.35, 0.86], [0, 0.86]]), ...ring(5, () => cone(0.09, 0.2, 0.84, 0, 0.25))]),
      bishop: join([low([[0, 0], [0.38, 0], [0.38, 0.12], [0.18, 0.24], [0.13, 0.58], [0.25, 0.66], [0.22, 0.92], [0, 1.28]])]),
      knight: join([low([[0, 0], [0.38, 0], [0.38, 0.13], [0.26, 0.22], [0, 0.22]]), horse()]),
      queen: join([low([[0, 0], [0.4, 0], [0.4, 0.13], [0.2, 0.26], [0.15, 0.7], [0.27, 0.78], [0.22, 1.02], [0.3, 1.16], [0, 1.16]]), ...ring(6, () => cone(0.08, 0.3, 1.12, 0, 0.23)), cone(0.12, 0.4, 1.12)]),
      cell: cell(0.47, 0.03, 0.2, 0.02)
    },
    MARK: marks({ bad: ['#ff1f3d', '#ffffff'], good: ['#8af2ff', '#06303c'], hole: ['#ff6a10', '#ffd34a'], beam: '#8af2ff', next: '#8af2ff' }),
    TEX: cracks('#ffb060')
  };
};

export const SKINS = [
  { id: 'gzhel', make: () => ({}) }, { id: 'sunset', make: sunset }, { id: 'ink', make: ink }, { id: 'felt', make: felt }, { id: 'towers', make: towers }, { id: 'balloon', make: balloon }, { id: 'forge', make: forge }
];
export const ALL = [...SKINS, ...[...GZHEL, ...PAINTED].map((q) => ({ id: q.id, make: () => q.make({ marks, outline, trace }) }))];
const LIVE = { S, GEO, EYE, HEIGHT, TEX, MARK }, BASE = Object.fromEntries(Object.entries(LIVE).map(([k, v]) => [k, { ...v }]));
export const useSkin = (skin) => {
  skin.set ??= skin.make();
  for (const k in LIVE) { for (const q in LIVE[k]) if (!(q in BASE[k])) delete LIVE[k][q]; Object.assign(LIVE[k], BASE[k], skin.set[k]); }
};
