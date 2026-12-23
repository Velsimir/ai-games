import { buildDistricts } from './endless-art.js';

const box = (kind, x, z, w, d, y, h, extra = {}) => ({ kind, x, z, w, d, y, h, ...extra });
const cover = (style, x, z, w, d) => ({ kind: 'cover', style, x, z, w, d, y: 0, h: 2.2 });
const cont = (x, z, w, d, h, color) => box('container', x, z, w, d, 0, h, { color });
const slab = (x, z, w, d, top, extra = {}) => box('slab', x, z, w, d, +(top - 0.4).toFixed(2), 0.4, extra);
const hook = (x, y, z, keep) => ({ x, y, z, keep });
const spot = (x, y, z) => ({ x, y, z });
const pad = (x, z, y, power) => ({ x, z, r: 1.3, y, h: 0.3, power });

const deck = (look, x, z, w, d, top = 4.4) => box('deck', x, z, w, d, +(top - 0.4).toFixed(2), 0.4, { look });
const sc = (x, z, w = 4, d = 4, top) => deck('scaf', x, z, w, d, top);
const ov = (x, z, w, d) => deck('over', x, z, w, d);
const pipe = (x, z, w, d) => deck('pipe', x, z, w, d);

const NODES = [
  ov(-20, 39, 8, 3.6), ov(-8, 40, 8, 3.6), ov(4, 40, 8, 3.6), ov(16, 39, 8, 3.6),
  sc(-39, 39, 5, 5), sc(39, 39, 5, 5), sc(40, -35.5, 4.5, 4.5), sc(-40, -40, 4.5, 4.5), sc(28, 37, 6, 4),
  pipe(-39, 28, 2.6, 9), pipe(-39, 15, 2.6, 9), sc(-39, 1, 4, 5), pipe(-39, -10, 2.6, 8), sc(-39, -22, 4, 6), sc(-39, -31, 4, 4),
  ov(39, 28, 4, 7), ov(39, 15.5, 4, 7), ov(39, 2, 4, 7), ov(39, -10, 4, 7), ov(39, -22, 4, 6), sc(40.5, -28.5, 3, 4),
  sc(-19, -30, 4, 4), sc(-12, -30, 6, 4), pipe(0, -25, 9, 2.6), sc(12, -30, 6, 4), sc(22, -33, 6, 4), sc(31, -36, 5, 3.5),
  sc(-30, 41, 5, 3.6), sc(-28, -40, 5, 3.6), sc(-22, 27, 5, 5), sc(-17, 17), sc(-10, 11), pipe(-8, -1, 2.8, 7), sc(-7, -9), sc(7, -9), pipe(0, -14.5, 9, 2.4), sc(15, -20), sc(33, -24),
  sc(-18, -19, 5, 4), sc(-13, -14, 3.6, 3.6), deck('scaf', 0, 8, 8, 3.6), pipe(8, 1, 2.8, 7), sc(12, 11), sc(17, 20), sc(22, 28), sc(0, 29, 5, 4), sc(-19, -5),
];

const RAMP_NAV = 8.4;
const RAMPS = [
  { x: 8, z: 4.5, axis: 'z', sign: 1 }, { x: -6.9, z: 2.5, axis: 'z', sign: 1 }, { x: 17.5, z: 37.2, axis: 'z', sign: -1 },
  { x: -37, z: -23, axis: 'x', sign: 1 }, { x: 10.3, z: -28, axis: 'z', sign: 1 }, { x: -24.5, z: 25.2, axis: 'x', sign: -1 },
];
const RISE = 0.275;
const RUN = 0.6;
const steps = [];
RAMPS.forEach((r) => {
  const n = 16;
  for (let k = 1; k < n; k++) {
    const top = +(4.4 - k * RISE).toFixed(3);
    const off = r.sign * (k - 0.5) * RUN;
    steps.push(box('step', r.axis === 'x' ? r.x + off : r.x, r.axis === 'z' ? r.z + off : r.z, r.axis === 'x' ? RUN : 2, r.axis === 'z' ? RUN : 2, Math.max(0, +(top - 0.3).toFixed(3)), Math.min(0.3, top)));
  }
});

const WALLS = [
  [-18, 9, 1.6, 8], [18, -4, 1.6, 8], [-9, 33, 9, 1.6], [11, 32, 9, 1.6], [-30, 20, 8, 1.6], [31, -18, 7, 1.6], [-28, -16, 9, 1.6], [5, -19, 1.6, 6], [-30, 8, 1.6, 6], [33, 30, 1.6, 6],
].map(([x, z, w, d], i) => box('wall', x, z, w, d, 0, i % 3 === 0 ? 3.0 : 2.6, { color: i % 4 }));
const BUSES = [[-26, 13.5, 8, 3], [25.5, -11.5, 7, 3], [-7, 24.5, 3, 7]].map(([x, z, w, d], i) => box('bus', x, z, w, d, 0, 3, { color: i % 4 }));
const HEAPS = [[-34, 31], [33, 36], [-9, -22], [30, -2], [-21, -11], [8, 26], [-22, 20], [20, -33], [-33, 42], [34, 41], [-13, 38.5], [24, 41]].map(([x, z]) => box('heap', x, z, 2.8, 2.8, 0, 1.8));
const ARCHES = [{ x: -14, z: -2, axis: 'z' }, { x: 15, z: 4, axis: 'z' }, { x: 0, z: 36, axis: 'x' }, { x: -28, z: 31.5, axis: 'z' }, { x: 28, z: -6, axis: 'x' }];
const archParts = [];
ARCHES.forEach((a) => {
  const along = a.axis === 'x';
  [-1, 1].forEach((sd) => archParts.push(box('pillar', a.x + (along ? sd * 3.2 : 0), a.z + (along ? 0 : sd * 3.2), 1.1, 1.1, 0, 3.2)));
  archParts.push(box('arch', a.x, a.z, along ? 7.5 : 1.3, along ? 1.3 : 7.5, 3.2, 0.6));
});
const pillars = [];
NODES.filter((n) => n.look === 'over').forEach((n) => {
  const along = n.w >= n.d;
  [-1, 1].forEach((sd) => pillars.push(box('pillar', n.x + (along ? sd * (n.w / 2 - 0.5) : 0), n.z + (along ? 0 : sd * (n.d / 2 - 0.5)), 0.7, 0.7, 0, n.y, { thin: true })));
});

const navRects = RAMPS.map((r) => {
  const far = 15 * RUN;
  const mid = r.sign * (far - (far - (RAMP_NAV - 4.2)) / 2);
  const len = far - (RAMP_NAV - 4.2);
  return { x: r.axis === 'x' ? r.x + mid : r.x, z: r.axis === 'z' ? r.z + mid : r.z, w: r.axis === 'x' ? len : 2, d: r.axis === 'z' ? len : 2, y: 0, h: 2 };
});

export const ENDLESS_MAP = {
  size: 45,
  start: { x: 0, y: 0, z: 34.5, yaw: 0 },
  custom: buildDistricts,
  ramps: RAMPS,
  navRects,
  solids: [
    box('mast', 0, 0, 3, 3, 0, 22),
    slab(0, -4.5, 12, 6, 11), slab(0, 4.5, 12, 6, 11), slab(-4, 0, 4, 3, 11), slab(4, 0, 4, 3, 11),
    box('beam', 14, 4.5, 16, 2, 10.6, 0.4), box('beam', -14, -4.5, 16, 2, 10.6, 0.4),
    slab(0, 18, 14, 3, 4.4),
    cont(-10, 18, 5, 3, 2.2, 0), cont(10, 18, 5, 3, 2.2, 3),
    cover('cars', -7, 28.5, 3, 1.3), cover('drums', 8, 21.5, 1.6, 1.6), cover('tires', -16, 37, 2, 2), cover('cab', 16, 36, 3, 1),
    cont(-24, 30, 6, 4, 2.2, 2), slab(-31, 34, 6, 5, 4.4), cont(26, 32, 5, 4, 2.2, 1),
    cont(16.5, 12, 5, 3, 2.2, 1), cont(23, 12, 6, 5, 4.4, 0), cont(31, 7, 6, 5, 6.6, 2), cont(25, 4.5, 6, 4, 8.8, 3),
    cont(37, 21, 5, 4, 2.2, 0), cont(21, 24, 4, 3, 2.2, 2),
    box('tank', -28, -4, 8, 8, 0, 10), slab(-28, 2, 11, 4, 4.4), cont(-19, 3, 4, 4, 2.2, 1), cont(-37, 10, 5, 4, 2.2, 3),
    box('furnace', -28, -26, 10, 6, 0, 4.4), cont(-19, -26, 4, 4, 2.2, 2), slab(-28, -35, 9, 4, 12),
    box('chimney', -36, -35, 3, 3, 0, 24), box('chimney', -20, -36, 3, 3, 0, 24),
    slab(30, -31, 9, 5, 10), cont(19, -24, 4, 4, 2.2, 3), cont(25.5, -23, 5, 3, 4.4, 1), box('wheelbase', 30, -40, 7, 3, 0, 2.2),
    cover('drums', -13, -20, 1.6, 1.6), cover('tires', 14, -10, 2, 2),
    ...NODES, ...steps, ...WALLS, ...BUSES, ...HEAPS, ...archParts, ...pillars,
  ],
  movers: [
    { x: 0, z: -9.5, y: -0.2, w: 3.2, d: 3, h: 0.4, to: { x: 0, y: 10.6, z: -9.5 }, period: 12 },
    { x: 36.5, z: -31, y: -0.2, w: 3, d: 3, h: 0.4, to: { x: 36.5, y: 9.6, z: -31 }, period: 11 },
  ],
  bouncers: [
    pad(3, 18, 4.4, 21), pad(-28, 2, 4.4, 17), pad(-28, -27.5, 4.4, 21), pad(25.5, -23, 4.4, 19), pad(-31, 34, 4.4, 14),
    pad(-9, -18, 0, 15), pad(13, -5, 0, 15), pad(-14, 7, 0, 15), pad(33, 14, 0, 15), pad(-33, -36, 0, 15),
  ],
  hooks: [
    hook(0, 9, 21.5, 0.3), hook(0, 14.5, 9, 0.38),
    hook(18, 15.5, -17, 0.65), hook(-17, 15.5, -16, 0.52), hook(-17, 15.5, 9, 0.52), hook(15.5, 15.5, 10, 0.52),
    hook(28, 14, -26, 0.25), hook(-24.5, 16, -30.5, 0.28), hook(-23, 14, 6, 0.4), hook(26, 14, 6, 0.2),
    hook(-10, 9, -21, 0.2), hook(10, 9, -21, 0.2), hook(-30, 9, 24, 0.25), hook(33, 9, 25, 0.25),
  ],
  pits: [
    { x: 12, z: 25, w: 5, d: 4 }, { x: -14, z: 25, w: 5, d: 4 }, { x: -13, z: -9.5, w: 4, d: 3 }, { x: 15, z: -15, w: 6, d: 4 },
    { x: 37, z: -7, w: 4, d: 9 }, { x: -40, z: -14, w: 5, d: 8 },
  ],
  spawns: [
    spot(0, 11, -5), spot(3.5, 11, 4.5), spot(-3.5, 11, 4.5),
    spot(23, 4.4, 12), spot(31, 6.6, 7), spot(25, 8.8, 4.5),
    spot(-31.5, 4.4, 2), spot(-28, 10, -4),
    spot(-31, 4.4, -25), spot(-30, 12, -35),
    spot(31.5, 10, -31),
    spot(-4, 4.4, 18), spot(5.5, 4.4, 18), spot(-31, 4.4, 34.8),
    ...NODES.filter((n) => Math.min(n.w, n.d) >= 2.6).map((n) => spot(n.x, 4.4, n.z)),
  ],
  posts: [
    spot(0, 11, -5), spot(3.5, 11, 4.5), spot(-3.5, 11, 4.5), spot(-28, 10, -4), spot(-30, 12, -35), spot(31.5, 10, -31), spot(25, 8.8, 4.5),
  ],
  aid: [
    [spot(-14, 0, 15), spot(14, 0, 0), spot(-33, 0, 17), spot(30, 0, 16), spot(0, 0, -20)],
    [spot(-2, 4.4, 18), spot(23, 4.4, 13), spot(-32.5, 4.4, 2.5), spot(-25, 4.4, -25), spot(-32, 4.4, 33), spot(39, 4.4, 2), spot(12, 4.4, -30), spot(-8, 4.4, 40)],
    [spot(0, 11, 5.5), spot(-28, 10, -5), spot(-26, 12, -35), spot(32.5, 10, -31), spot(25, 8.8, 4)],
  ],
  decor: [],
  waves: { drones: 0, throwers: 0, high: 0, bombChance: 0.25 },
  districts: [
    { key: 'crane', x: 0, z: 0 }, { key: 'smelter', x: -28, z: -30 }, { key: 'wheel', x: 30, z: -32 }, { key: 'tank', x: -28, z: -3 }, { key: 'port', x: 26, z: 10 },
  ],
  boss: { x: 0, z: -36 },
};
