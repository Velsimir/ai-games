import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TEX, paint, cracked, flower } from './style.js';
import { lathe, at, join, foot, ring, horse, cell } from './geo.js';
import { wear } from './models.js';

const std = (o) => new THREE.MeshStandardMaterial(o);
const glaze = (ground, brush, pal) => paint(512, 512, (x) => {
  x.fillStyle = ground;
  x.fillRect(0, 0, 512, 512);
  x.fillStyle = brush;
  for (const [y, h] of [[40, 20], [318, 26], [430, 82]]) x.fillRect(0, y, 512, h);
  for (let i = 0; i < 3; i++) flower(x, 85 + i * 170.7, 190, 1.5, 1, pal);
}, true);
const FIRST = TEX.gzhel;
const WHITE = () => glaze('#ffffff', '#1a3cae', ['#1a3cae', '#6f9bee', '#ffffff']);
const BLUE = () => glaze('#1b3aa6', '#f4f8ff', ['#ffffff', '#a9c6fa', '#1b3aa6']);
const uv = (g, f) => { const a = g.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, ...f(a.getX(i), a.getY(i))); return g; };
const SHAPES = (soft) => ({
  knight: join([lathe([...foot, [0.24, 0.21], [0, 0.21]]), uv(horse(), () => [0.5, 0.24])]),
  rook: join([lathe([...foot, [0.22, 0.24], [0.2, 0.6], [0.29, 0.67], [0.31, 0.87], [0.22, 0.87], [0.21, 0.78], [0, 0.78]]), ...ring(5, () => uv(at(soft ? new RoundedBoxGeometry(0.17, 0.17, 0.13, 3, 0.028) : new THREE.BoxGeometry(0.14, 0.14, 0.11), 0, 0.93, 0.25), () => [0.5, 0.08]))])
});
const set = (map, ink) => ({ gzhel: map, crack: [cracked(4, map.image, ink), cracked(9, map.image, ink)] });
const grain = () => paint(256, 256, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(110,60,20,${0.03 + (i % 5) * 0.016})`; x.fillRect(0, (i * 37) % 256, 256, 1 + (i % 4)); } }, true);
const RED = { bad: ['#f0182a', '#ffffff'], good: ['#ffc81a', '#2b1700'], hole: ['#0b1030', '#f0182a'], beam: '#ffd228', next: '#ffffff' };

const version = (kit, o) => {
  const foe = o.blue ? BLUE() : WHITE(), mine = o.blue ? WHITE() : o.first ? FIRST : null, tile = o.wood ? grain() : null, line = o.line;
  return {
    S: {
      light: o.board[0], dark: o.board[1], sky: o.sky, haze: o.sky[1], fx: 0.6, big: o.big || 1, foe: '#ffffff', dead: o.blue ? '#8fa0d8' : '#7d8fc4', chips: o.chips, rough: 0.18,
      tint: o.blue ? ['#ff9ac0', '#c8f0ff', '#ffc0d8', '#ffffff'] : ['#ff8a80', '#9cc0ff', '#ffd2cc', '#ffffff'],
      shards: o.blue ? ['#1b3aa6', '#3f66d8', '#ffffff'] : ['#ffffff', '#dfe9fb', '#1a3cae'], hemi: ['#ffffff', o.bounce, o.hemi ?? 0.9], power: o.power ?? 1.6, env: o.env ?? 0.34,
      mat: (k, q) => ({
        foe: () => std({ roughness: 0.16, map: foe, ...q }), boss: () => std({ roughness: 0.16, map: foe, ...q }), prop: () => std({ color: o.prop, roughness: 0.6, ...q }),
        disc: () => std(mine ? { roughness: 0.16, map: mine, ...q } : { color: '#ff6a5c', roughness: 0.2, ...q }), cell: () => std({ roughness: o.wood ? 0.6 : 0.4, map: tile, ...q })
      })[k]?.(),
      build: line && ((v) => kit.outline(v, line, 0.024, 0.01, false)), frame: line && kit.trace
    },
    GEO: SHAPES(o.soft),
    MARK: kit.marks({ ...RED, soft: o.soft, next: o.next || RED.next }),
    TEX: set(foe, o.blue ? '#050d30' : '#0b1740')
  };
};
const ART = 'art/';
const load = (n, f) => { const t = new THREE.TextureLoader().load(ART + n, f); t.colorSpace = THREE.SRGBColorSpace; return t; };
const cover = (t, w, h) => {
  const k = w / h / (t.image.width / t.image.height);
  t.repeat.set(Math.min(1, k), Math.min(1, 1 / k));
  t.offset.set((1 - t.repeat.x) / 2, 1 - t.repeat.y);
};
const glaze2 = (kit) => {
  const q = version(kit, { first: true, soft: true, board: ['#4166d0', '#2440aa'], sky: ['#7fa6e0', '#c8daf1'], bounce: '#2a47ac', prop: '#86a3d8', chips: ['#7f9ce8', '#c9d8f4'], env: 0.36, hemi: 0.72, power: 1.7 }), under = q.S.mat;
  const tile = load('cell.webp');
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping;
  tile.offset.set(0.5, 0.5);
  tile.anisotropy = 4;
  q.GEO.cell = cell(0.452, 0.09, 0.26, 0.06, 0.048, 4);
  Object.assign(q.S, {
    turn: true, foe: '#e6ecfa', tint: ['#ff8a80', '#9cc0ff', '#ffd2cc', '#e6ecfa'],
    mat: (k, o) => (k === 'cell' ? std({ roughness: 0.24, map: tile, ...o }) : under(k, o)),
    build: (v) => { v.air = {}; for (const n of ['port', 'land']) { const t = load(`sky-${n}.webp`, () => { v.air[n] = t; }); } v.ready = wear(v); },
    frame: (v) => {
      const t = v.air[v.land ? 'land' : 'port'], k = v.w + 'x' + v.h;
      if (!t || (v.airOn === t && v.airAt === k)) return;
      cover(t, v.w, v.h);
      v.scene.background = v.airOn = t;
      v.airAt = k;
    }
  });
  return q;
};
const make = (o) => (kit) => version(kit, o);
export const PAINTED = [{ id: 'glaze', make: glaze2 }];
export const GZHEL = [
  { id: 'milk', make: make({ blue: true, board: ['#dde6f6', '#c3d2ee'], sky: ['#8fb2e6', '#e6eefb'], bounce: '#9fb4e0', prop: '#c4d6f4', chips: ['#ffffff', '#c9d8f4'], next: '#1b3aa6', hemi: 0.8, power: 1.45 }) },
  { id: 'cobalt', make: make({ first: true, board: ['#2a47ac', '#213b98'], sky: ['#7fa6e0', '#dfeafa'], bounce: '#16329c', prop: '#b9cff2', chips: ['#7f9ce8', '#c9d8f4'] }) },
  { id: 'wood', make: make({ blue: true, wood: true, board: ['#f0d3a4', '#e6c28c'], sky: ['#8fb7e2', '#f4ecdc'], bounce: '#c79a62', prop: '#d3def0', chips: ['#f6e2c0'], next: '#1b3aa6' }) },
  { id: 'slate', make: make({ board: ['#4a5160', '#414755'], sky: ['#8ea3c4', '#dde4ef'], bounce: '#4a5160', prop: '#bcc8da', chips: ['#9aa3b4'] }) },
  { id: 'bold', make: make({ blue: true, big: 1.16, line: '#0a1440', board: ['#eaf0fb', '#8fb0ea'], sky: ['#7fa6e0', '#dfeafa'], bounce: '#5f80cc', prop: '#c4d6f4', chips: ['#ffffff', '#c9d8f4'] }) }
];
