const D = Math.PI / 180, clamp = (v) => Math.max(0, Math.min(1, v));
export const SWAPS = [
  { id: 'roll', turn: 110 * D, mid: 0.45, side: 1.5, drop: 15, pow: 1.5 },
  { id: 'fall', turn: 80 * D, mid: 0, side: -2.6, drop: 13, pow: 1.9 },
  { id: 'sink', turn: 24 * D, mid: 0, side: 1.2, drop: 16, pow: 1.4 },
  { id: 'flip', turn: 180 * D, mid: 0, side: 0, dip: 7 },
  { id: 'relay', turn: 110 * D, mid: 0.45, side: 1.5, drop: 15, pow: 1.5, turns: true }
];
export const swapAngles = (v, p) => (v.turns ? [clamp(p / 0.54), -clamp((1 - p) / 0.54)] : [p, p - 1]);
export const swapPose = (v, u, size, out) => {
  const k = Math.abs(u), t = u * v.turn, c = v.mid * size;
  out.x = c * Math.sin(t) - v.side * u;
  out.y = c * (1 - Math.cos(t)) - (v.dip ? v.dip * Math.sin(k * Math.PI) : v.drop * k ** v.pow);
  out.z = 0;
  out.tilt = t;
  return out;
};
