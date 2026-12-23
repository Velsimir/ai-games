import { LEVEL_MAPS } from './levels.js';
import { ENDLESS_MAP } from './endless-map.js';

const box = (kind, x, z, w, d, y, h, extra = {}) => ({ kind, x, z, w, d, y, h, ...extra });
const cover = (style, x, z, w, d) => ({ kind: 'cover', style, x, z, w, d, y: 0, h: 2.2 });

export const MAPS = {
  ...LEVEL_MAPS,
  endless: ENDLESS_MAP,
  test: {
    size: 22,
    start: { x: 0, y: 0, z: 10, yaw: 0 },
    solids: [
      box('container', -11, 1, 6, 3, 0, 2.2, { color: 0 }),
      box('container', -11, -7, 6, 3, 0, 2.2, { color: 1 }),
      box('container', -11, -15, 5, 4, 0, 4.2, { color: 3 }),
      box('beam', -3.5, -15, 10, 0.8, 3.7, 0.5),
      box('container', 12, -3, 3, 6, 0, 2.2, { color: 2 }),
      box('container', 12, 6, 3, 4, 0, 1.3, { color: 0 }),
      box('slab', 16, -14, 5, 5, 3.6, 0.4),
      box('slab', -12, 11, 4, 4, 2.8, 0.4),
      box('beam', 2, 16, 8, 0.8, 1.4, 0.4),
      cover('drums', 6, -4, 1.6, 1.6),
      cover('cars', -6, -3, 3, 1.3),
      cover('tires', -6, 8, 2, 2),
    ],
    movers: [
      { x: 3, z: -15, y: 3.7, w: 3, d: 3, h: 0.4, to: { x: 11, y: 3.7, z: -15 }, period: 7 },
    ],
    bouncers: [
      { x: 8, z: -10, r: 1.1, y: 0, h: 0.3, power: 15 },
      { x: -17, z: 6, r: 1.1, y: 0, h: 0.3, power: 14 },
    ],
    hooks: [
      { x: -4, y: 7.5, z: -10 },
      { x: -11, y: 7, z: -3 },
      { x: 12, y: 6.5, z: 2 },
      { x: 5, y: 8, z: -18 },
      { x: -18, y: 6, z: 12 },
    ],
    pits: [
      { x: -11, z: -3, w: 6, d: 5 },
      { x: 9, z: 11, w: 4, d: 4 },
      { x: 0, z: -19, w: 8, d: 4 },
    ],
    spawns: [
      { x: -11, y: 2.2, z: 1 },
      { x: -11, y: 4.2, z: -15 },
      { x: 12, y: 2.2, z: -3 },
      { x: 16, y: 4, z: -14 },
      { x: -12, y: 3.2, z: 11 },
    ],
    waves: { drones: 1, throwers: 1, high: 1, bombChance: 0.3 },
  },
  yard: {
    size: 16,
    start: { x: 0, y: 0, z: 1, yaw: 0 },
    solids: [
      cover('cars', -6, -2.5, 3, 1.2),
      cover('drums', 6, -5, 1.6, 1.6),
      cover('press', 0, -9, 4, 1),
      cover('container', -10, 5, 1.2, 3),
      cover('tires', 9, 4, 2, 2),
      cover('cab', -2, 9, 3, 1),
      cover('drums', 11, -11, 1.6, 1.6),
      cover('container', -11, -10, 2, 1.2),
    ],
    movers: [],
    bouncers: [],
    hooks: [{ x: -8, y: 7, z: -6 }, { x: 8, y: 7, z: 8 }],
    pits: [],
    spawns: [],
    waves: { drones: 0, throwers: 0, high: 0, bombChance: 0 },
  },
};
