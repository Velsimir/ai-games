import * as THREE from 'three';
import { Builder, toon, glsl } from './style.js';

export const DECK = { plate: 0, grate: 1, plank: 2, ridge: 3 };

const PARS = `
varying vec4 vDk;
varying vec2 vSt;
float dkH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float dkN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(dkH(i), dkH(i + vec2(1, 0)), f.x), mix(dkH(i + vec2(0, 1)), dkH(i + vec2(1, 1)), f.x), f.y); }
float dkBar(vec2 p, vec2 c, vec2 h) { vec2 q = abs(p - c) - h; return step(max(q.x, q.y), 0.0); }
float dkDigit(vec2 p, float n) {
  int d = int(mod(n, 10.0));
  int m = d == 0 ? 63 : d == 1 ? 6 : d == 2 ? 91 : d == 3 ? 79 : d == 4 ? 102 : d == 5 ? 109 : d == 6 ? 125 : d == 7 ? 7 : d == 8 ? 127 : 111;
  float r = 0.0;
  if ((m & 1) > 0) r = max(r, dkBar(p, vec2(0.0, -0.5), vec2(0.28, 0.08)));
  if ((m & 2) > 0) r = max(r, dkBar(p, vec2(0.27, -0.25), vec2(0.08, 0.28)));
  if ((m & 4) > 0) r = max(r, dkBar(p, vec2(0.27, 0.25), vec2(0.08, 0.28)));
  if ((m & 8) > 0) r = max(r, dkBar(p, vec2(0.0, 0.5), vec2(0.28, 0.08)));
  if ((m & 16) > 0) r = max(r, dkBar(p, vec2(-0.27, 0.25), vec2(0.08, 0.28)));
  if ((m & 32) > 0) r = max(r, dkBar(p, vec2(-0.27, -0.25), vec2(0.08, 0.28)));
  if ((m & 64) > 0) r = max(r, dkBar(p, vec2(0.0, 0.0), vec2(0.28, 0.08)));
  return r;
}
`;

const BODY = `
if (vSt.x > -0.5) {
  vec2 p = vDk.xy;
  vec2 sz = vDk.zw;
  int st = int(vSt.x + 0.5);
  vec3 base = diffuseColor.rgb;
  vec3 col = base;
  float fw = fwidth(p.x) + fwidth(p.y);
  float near = clamp(1.6 - fw * 7.0, 0.0, 1.0);
  if (st == 0) {
    vec2 c = floor(p / 0.36), f = fract(p / 0.36) - 0.5;
    float s = mod(c.x + c.y, 2.0) < 1.0 ? 1.0 : -1.0;
    vec2 r = vec2(f.x + s * f.y, f.y - s * f.x) * 0.7071;
    float bar = step(abs(r.x), 0.3) * step(abs(r.y), 0.08);
    float sh = step(abs(r.x - 0.05), 0.3) * step(abs(r.y - 0.08), 0.08);
    col = mix(col, base * 0.55, sh * near);
    col = mix(col, base * 1.65 + 0.03, bar * near);
  } else if (st == 1) {
    vec2 f = fract(p / 0.34);
    float hole = step(0.24, f.x) * step(0.24, f.y);
    col = mix(base * 1.35, base * 0.3, hole * near + 0.4 * (1.0 - near));
  } else if (st == 2) {
    float k = floor(p.y / 0.44);
    col = base * (0.72 + 0.56 * dkH(vec2(k, vSt.y)));
    col = mix(col, base * 0.3, step(fract(p.y / 0.44), 0.09) * near);
    col = mix(col, base * 0.45, step(abs(fract(p.x / 1.7 + dkH(vec2(k, 3.0))) - 0.5), 0.012) * near);
  } else {
    float f = fract(p.x / 0.42);
    col = base * mix(1.0, f < 0.5 ? 1.3 : 0.68, near);
  }
  col = mix(col, base * 0.4, step(fract(p.x / 2.2), 0.014) * near);
  float e = min(min(p.x, sz.x - p.x), min(p.y, sz.y - p.y));
  vec2 m = p - sz * 0.5;
  float small = min(sz.x, sz.y);
  if (small > 2.5) {
    float line = step(abs(e - 0.62), 0.055);
    float dash = step(0.45, fract((p.x + p.y) * 0.9));
    col = mix(col, ${glsl(0xfff4c2)}, line * dash * 0.9);
    float sc = min(1.3, small * 0.24);
    float kind = mod(vSt.y, 3.0);
    if (kind < 1.0) {
      float badge = step(length(m), sc * 1.12);
      col = mix(col, ${glsl(0x2b2d42)}, badge * 0.85);
      col = mix(col, ${glsl(0xfff4c2)}, step(abs(length(m) - sc * 1.12), 0.07));
      vec2 q = m / sc;
      float dg = max(dkDigit(q + vec2(0.38, 0.0), floor(vSt.y / 10.0)), dkDigit(q - vec2(0.38, 0.0), vSt.y));
      col = mix(col, ${glsl(0xffd23d)}, dg);
    } else if (kind < 2.0) {
      vec2 q = sz.x >= sz.y ? m : m.yx;
      float v = abs(q.y) + q.x;
      float ch = step(fract(v / 0.9), 0.4) * step(abs(q.y), sc * 0.8) * step(abs(q.x), sc * 1.6);
      col = mix(col, ${glsl(0xfff4c2)}, ch * 0.85);
    } else {
      float ring = step(abs(length(m) - sc), 0.09) + step(abs(length(m) - sc * 0.55), 0.07);
      col = mix(col, ${glsl(0xfff4c2)}, ring * 0.85);
    }
  }
  float wear = dkN(p * 1.7 + vSt.y * 3.1) * 0.6 + dkN(p * 6.0 + vSt.y) * 0.4;
  col *= 0.82 + 0.36 * wear;
  float rust = dkN(p * 0.8 + vSt.y * 7.7) + 0.25 * dkN(p * 4.0);
  col = mix(col, ${glsl(0xa4501f)}, smoothstep(0.82, 0.86, rust) * 0.8);
  if (e < 0.3) {
    float hz = step(0.5, fract((p.x + p.y) * 1.3));
    col = mix(${glsl(0x1e1b2e)}, ${glsl(0xffd23d)}, hz) * (0.85 + 0.3 * wear);
  }
  col = mix(col, ${glsl(0x14101f)}, step(abs(e - 0.3), 0.035) * near);
  diffuseColor.rgb = col;
}
`;

export function deckMat() {
  const m = toon({ vc: true });
  const base = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    base(sh, r);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 deck;\nattribute vec2 sty;\nvarying vec4 vDk;\nvarying vec2 vSt;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDk = deck;\nvSt = sty;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\n${PARS}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${BODY}`);
  };
  m.customProgramCacheKey = () => 'deck';
  return m;
}

export class DeckBuilder extends Builder {
  add(geo, color, o = {}) {
    super.add(geo, color, o);
    const g = this.fills[this.fills.length - 1];
    const pos = g.attributes.position;
    const n = pos.count;
    const deck = new Float32Array(n * 4);
    const sty = new Float32Array(n * 2).fill(-1);
    const k = o.deck;
    if (k) {
      for (let i = 0; i < n; i++) {
        deck[i * 4] = pos.getX(i) - (k.x - k.w / 2);
        deck[i * 4 + 1] = pos.getZ(i) - (k.z - k.d / 2);
        deck[i * 4 + 2] = k.w;
        deck[i * 4 + 3] = k.d;
        sty[i * 2] = k.style;
        sty[i * 2 + 1] = k.num;
      }
    }
    g.setAttribute('deck', new THREE.BufferAttribute(deck, 4));
    g.setAttribute('sty', new THREE.BufferAttribute(sty, 2));
    return this;
  }
}
