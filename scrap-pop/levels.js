const box = (kind, x, z, w, d, y, h, extra = {}) => ({ kind, x, z, w, d, y, h, ...extra });
const cover = (style, x, z, w, d) => ({ kind: 'cover', style, x, z, w, d, y: 0, h: 2.2 });
const map = (o) => ({ movers: [], bouncers: [], hooks: [], pits: [], spawns: [], decor: [], waves: { drones: 0, throwers: 0, high: 0, bombChance: 0 }, ...o });

export const LEVEL_MAPS = {
  lv1: map({
    size: 16,
    start: { x: 0, y: 0, z: 10, yaw: 0 },
    solids: [
      cover('cars', -6, -2.5, 3, 1.2),
      cover('drums', 6, -5, 1.6, 1.6),
      cover('press', 0, -9, 4, 1),
      cover('tires', 9, 4, 2, 2),
      cover('cab', -10, 5, 3, 1),
      cover('drums', 11, -11, 1.6, 1.6),
      box('container', -11, -9, 5, 3, 0, 1.3, { color: 2 }),
    ],
    decor: [
      { type: 'chimney', x: -9, z: -21, h: 15 },
      { type: 'chimney', x: -14, z: -19, h: 11 },
      { type: 'pile', x: 13, z: -20, h: 7 },
      { type: 'pile', x: 21, z: 2, h: 6 },
    ],
  }),
  lv2: map({
    size: 18,
    start: { x: 0, y: 0, z: 13.5, yaw: 0 },
    solids: [
      box('container', -9, 2, 5, 3, 0, 2.2, { color: 0 }),
      box('container', 8, 0.5, 4, 3, 0, 1.3, { color: 1 }),
      box('container', -11.5, -13, 5, 4, 0, 2.2, { color: 3 }),
      box('container', 11, -13, 4, 4, 0, 2.2, { color: 2 }),
      box('slab', 4, -15, 4, 3, 3.4, 0.4),
      box('slab', -13, 13, 4, 4, 2, 0.4),
    ],
    movers: [{ x: 12, z: -2.9, y: -0.1, w: 3.2, d: 3.2, h: 0.4, to: { x: 12, y: -0.1, z: -7.3 }, period: 6 }],
    bouncers: [{ x: -15, z: 3.5, r: 1.1, y: 0, h: 0.3, power: 14 }],
    pits: [
      { x: -16.75, z: 7.4, w: 2.5, d: 3.4 }, { x: 0, z: 7.4, w: 25, d: 3.4 }, { x: 16.75, z: 7.4, w: 2.5, d: 3.4 },
      { x: -16.75, z: -5.1, w: 2.5, d: 7.2 }, { x: 0, z: -5.1, w: 25, d: 7.2 }, { x: 16.75, z: -5.1, w: 2.5, d: 7.2 },
    ],
    bridges: [{ x: -14, z: 7.4, w: 3, d: 3.4 }, { x: 14, z: 7.4, w: 3, d: 3.4 }, { x: -14, z: -5.1, w: 3, d: 7.2 }, { x: 14, z: -5.1, w: 3, d: 7.2 }],
    decor: [
      { type: 'stack', x: -22, z: -8, h: 5 },
      { type: 'stack', x: 22, z: -14, h: 6 },
      { type: 'stack', x: 22, z: 6, h: 4 },
      { type: 'stack', x: -8, z: -22, h: 4 },
      { type: 'gantry', x: 0, z: -22, h: 13 },
    ],
  }),
  lv3: map({
    size: 18,
    start: { x: 0, y: 0, z: 13, yaw: 0 },
    solids: [
      box('slab', 0, 1, 7, 5, 0.4, 0.4),
      box('slab', -13, 4.5, 3.2, 3, 0.2, 0.4),
      box('slab', -13, -0.5, 3.2, 3, 0.2, 0.4),
      box('slab', -13, -5, 3.2, 2.6, 0.2, 0.4),
      box('container', -9, -13, 5, 4, 0, 2.2, { color: 1 }),
      box('container', 9, -13, 5, 4, 0, 2.2, { color: 0 }),
      box('slab', 14, -10, 4, 4, 3.6, 0.4),
      box('container', 12, 12, 4, 4, 0, 2.2, { color: 3 }),
    ],
    hooks: [
      { x: 0, y: 6.4, z: -4 },
      { x: -8, y: 7, z: 3 },
      { x: 10, y: 7, z: -1 },
      { x: 9, y: 7.5, z: -12 },
      { x: -10, y: 7, z: 11 },
    ],
    pits: [{ x: -0.7, z: -0.5, w: 27.8, d: 13 }, { x: 17.35, z: -0.5, w: 1.3, d: 13 }],
    bridges: [{ x: -16.3, z: -0.5, w: 3.4, d: 13 }, { x: 15, z: -0.5, w: 3.4, d: 13 }],
    decor: [
      { type: 'mast', x: -21, z: -12, h: 17 },
      { type: 'mast', x: 21, z: -6, h: 20 },
      { type: 'mast', x: -21, z: 10, h: 13 },
      { type: 'gantry', x: 0, z: -22, h: 15 },
    ],
  }),
  lv4: map({
    size: 19,
    start: { x: 0, y: 0, z: 12, yaw: 0 },
    solids: [
      box('container', -10, -5, 6, 3, 0, 2.2, { color: 1 }),
      box('container', 10, -5, 6, 3, 0, 2.2, { color: 3 }),
      box('slab', 0, -13, 8, 4, 2.4, 0.4),
      box('beam', -5.5, -13, 3, 0.8, 1.4, 0.4),
      cover('drums', -6, 4, 1.6, 1.6),
      cover('cars', 6, 4, 3, 1.3),
      cover('tires', 0, -3, 2, 2),
    ],
    bouncers: [{ x: -15, z: -9, r: 1.1, y: 0, h: 0.3, power: 14 }, { x: 15, z: -9, r: 1.1, y: 0, h: 0.3, power: 14 }],
    hooks: [{ x: -7, y: 7, z: 0 }, { x: 7, y: 7, z: 0 }],
    pits: [{ x: -13, z: 10, w: 4, d: 4 }, { x: 13, z: 10, w: 4, d: 4 }],
    decor: [
      { type: 'lamp', x: -12, z: -20.5, h: 10 },
      { type: 'lamp', x: 12, z: -20.5, h: 10 },
      { type: 'lamp', x: -20.5, z: 4, h: 10 },
      { type: 'lamp', x: 20.5, z: 4, h: 10 },
      { type: 'chimney', x: 6, z: -24, h: 18 },
      { type: 'stack', x: -23, z: -12, h: 5 },
    ],
  }),
  lv5: map({
    size: 22,
    start: { x: 0, y: 0, z: 3.5, yaw: 0 },
    solids: [
      box('boss', 0, -14.5, 10.4, 4.6, 0, 3.9),
      box('container', -12.5, -2, 4, 4, 0, 2.2, { color: 1 }),
      box('container', 12.5, -2, 4, 4, 0, 2.2, { color: 0 }),
      box('slab', 0, 16, 7, 4, 1.8, 0.4),
      cover('drums', -8, 9, 1.6, 1.6),
      cover('tires', 8, 9, 2, 2),
    ],
    bouncers: [{ x: -17, z: 6, r: 1.1, y: 0, h: 0.3, power: 14 }, { x: 17, z: 6, r: 1.1, y: 0, h: 0.3, power: 14 }],
    hooks: [{ x: -11, y: 7.5, z: -8 }, { x: 11, y: 7.5, z: -8 }, { x: 0, y: 8, z: 11 }],
    decor: [
      { type: 'lamp', x: -16, z: -23.5, h: 13 },
      { type: 'lamp', x: 16, z: -23.5, h: 13 },
      { type: 'mast', x: -25, z: -10, h: 18 },
      { type: 'mast', x: 25, z: -10, h: 18 },
    ],
  }),
};

export const MOODS = {
  dusk: { sky: [0xffcf3f, 0xff9a3a, 0xff6b35, 0xe0607e, 0x6a5aa8, 0x2b2d42], fog: 0xe8905a, amb: 0xa8b4e0, key: 0xfff0c8, sun: 0xff8a4a },
  harbor: { sky: [0xffe6a0, 0x8fd8c0, 0x3fb0b8, 0x3878b0, 0x3a4a8a, 0x232a48], fog: 0x6fa8ac, amb: 0x9cc8e0, key: 0xf4fbe8, sun: 0x55d0c0 },
  crimson: { sky: [0xffe27a, 0xff8a5a, 0xf0486a, 0xb03a86, 0x5a2f7a, 0x2a1c42], fog: 0xd06078, amb: 0xc0a0e0, key: 0xffe8d8, sun: 0xff5a7a },
  night: { sky: [0xb060c0, 0x6a4aa8, 0x3a3a90, 0x262a6a, 0x171a44, 0x0d0f28], fog: 0x45407c, amb: 0x8c9cf0, key: 0xd8e4ff, sun: 0xc060e0 },
  endless: { sky: [0xffd76a, 0xff9a4a, 0xf4607a, 0x8a58b0, 0x3c3a80, 0x1c1c40], fog: 0xc87890, amb: 0xaab0e8, key: 0xfff0d0, sun: 0xff7a50, near: 55, far: 210 },
  alarm: { sky: [0xffd23d, 0xff6a2a, 0xd8262a, 0x8a1838, 0x431432, 0x1c0c22], fog: 0xa03c38, amb: 0xc8a0c8, key: 0xfff0d0, sun: 0xff3a20 },
};

const w = (x, z, o = {}) => ({ type: 'walker', x, z, ...o });
const th = (x, z, o = {}) => ({ type: 'thrower', x, z, ...o });
const dr = (x, z, o = {}) => ({ type: 'drone', x, z, ...o });

export const LEVELS = [
  {
    map: 'lv1', mood: 'dusk', pal: [0, 1, 2], par: 28,
    groups: [
      { list: [w(0, 2, { colors: [1, 1], speed: 0.7, calm: true })], first: 1 },
      { left: 0, list: [w(-3, -1, { colors: [0, 0, 2, 2], speed: 1.4 }), w(4, -2, { colors: [2, 0, 0, 2], speed: 1.4 })] },
      { left: 1, list: [w(0, -5, { colors: [3, 3, -1, 1, 1], speed: 1.3 }), w(3.5, -6, { len: 3 })] },
      { left: 1, list: [w(-8, -6, { len: 3 }), w(0, -11, { len: 5, bomb: 1 }), w(8, -7, { len: 3 })] },
    ],
  },
  {
    map: 'lv2', mood: 'harbor', pal: [1, 2, 3], par: 40, pace: 0.95,
    groups: [
      { list: [w(0, 1, { colors: [2, 2, 3, 3], speed: 1.2 })], first: 2 },
      { area: [-18, 18, -1.5, 5.7], list: [w(-9, 2, { len: 3 }), w(5, -0.5, { len: 3 })] },
      { area: [-18, 18, -18, -8.7], list: [w(-4, -13, { len: 3 }), w(4, -15, { len: 3 })] },
      { left: 1, list: [w(11, -13, { len: 4 }), w(0, -16, { len: 4 })] },
    ],
  },
  {
    map: 'lv3', mood: 'crimson', pal: [0, 2, 3], par: 28, pace: 0.9,
    groups: [
      { list: [w(0, 0.5, { colors: [1, 1], speed: 0 })] },
      { left: 0, list: [w(-1.5, -10, { colors: [0, 0, 2, 2], speed: 1.2 }), w(3, -11, { colors: [3, 3] })] },
      { area: [-18, 18, -18, -6.5], list: [w(-5, -15, { len: 3 }), w(4, -9, { colors: [2, 2] })] },
      { left: 1, list: [w(-9, -13, { len: 3 }), w(14, -10, { colors: [0, 0] }), w(0, -16, { len: 4 })] },
    ],
  },
  {
    map: 'lv4', mood: 'night', pal: [0, 1, 3], par: 40, pace: 1.05,
    groups: [
      { list: [th(0, -5.5, { len: 3 })] },
      { left: 0, list: [dr(0, -4, { len: 2 })] },
      { left: 0, list: [th(-10, -5, { len: 3 }), w(4, -8, { len: 3 })], crate: [0, 1.5] },
      { left: 1, list: [dr(8, -8, { len: 3 }), th(10, -5, { len: 3 }), w(0, -9, { len: 4, bomb: 1 })] },
    ],
  },
  { map: 'lv5', mood: 'alarm', par: 70, boss: true, groups: [] },
];
