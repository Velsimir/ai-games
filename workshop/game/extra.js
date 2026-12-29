import { T, V, clamp, mix, ss, damp, rnd, std, mesh, lumpy, blob } from './lib.js';
import { PW, PH, HALF } from './painting.js';
import S from './sound.js';

export const EXTRA = {
  wax: { id: 'wax', name: 'Капли воска', t: 55 }, mold: { id: 'mold', name: 'Плесень', t: 55 }, raise: { id: 'raise', name: 'Отставшая краска', t: 60 }, tape: { id: 'tape', name: 'Клейкая лента', t: 55 }
};

export function createExtra(kind, h) {
  const { pt, st, I, G, X, P, seq, supply, broom, fade, bin, strew, tween, vib, chips, TOPY } = h, root = new T.Group(), R = rnd({ wax: 21, mold: 5, raise: 9, tape: 3 }[kind]); root.visible = false; pt.G.add(root);
  const far = (L, x, z, ok = () => true) => { let b = null, bd = 99; for (const o of L) if (ok(o)) { const d = Math.hypot(o.x - x, o.z - z); if (d < bd) { bd = d; b = o; } } return [b, bd]; };
  const sites = (n, r0, r1, gap, avoid) => {
    const out = [], bad = (x, z, r) => { for (let a = 0; a < 9; a++) { const q = a ? r : 0, u = x + Math.cos(a * 0.785) * q, v = z + Math.sin(a * 0.785) * q; if (avoid.some((m) => pt.inArea(m, u, v))) return true; } return false; };
    for (let i = 0; i < 4000 && out.length < n; i++) { const r = mix(r0, r1, R()), x = (R() - 0.5) * (PW - 2 * r - 1.6), z = (R() - 0.5) * (PH - 2 * r - 1.6), k = i > 2500 ? 0.5 : 1; if (out.some((o) => Math.hypot(o.x - x, o.z - z) < (o.r + r + gap) * k) || bad(x, z, r)) continue; out.push({ x, z, r }); }
    return out;
  };
  const circle = (o, f = 5) => ({ x: o.x + Math.sin(st.time * f) * o.r * 0.6, z: o.z + Math.cos(st.time * (f + 2)) * o.r * 0.6, down: true });

  const make = {
    wax() {
      const L = sites(9, 0.55, 0.95, 1.1, ['loss', 'tear']);
      L.forEach((o, i) => { const m = std({ color: 0xcdb272, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, transparent: true }), g = new T.Group(), a = i * 2.1, k = 1 + Math.floor(R() * 2), parts = [[0, 0, o.r * 0.82]]; for (let n = 1; n <= k; n++) parts.push([Math.cos(a) * o.r * (0.7 + 0.55 * n), Math.sin(a) * o.r * (0.7 + 0.55 * n), o.r * (0.55 - 0.14 * n)]);
        const NA = 56, NR = 12, pos = [], idx = [], fld = (x, z) => parts.reduce((q, [u, v, r]) => q + Math.exp(-((x - u) ** 2 + (z - v) ** 2) / (r * r) * 1.6), 0), cx = Math.cos(a) * o.r * 0.35 * k, cz = Math.sin(a) * o.r * 0.35 * k; for (let u = 0; u < NA; u++) { const w = u / NA * 6.2832; let e = 0; for (let d = 0.02; d < o.r * 3.4; d += 0.03) if (fld(cx + Math.cos(w) * d, cz + Math.sin(w) * d) > 0.2) e = d; e *= 1 + 0.03 * Math.sin(w * 5 + i); for (let v = 0; v <= NR; v++) { const f = v / NR, x = cx + Math.cos(w) * e * f, z = cz + Math.sin(w) * e * f, h = 0.12 * Math.sqrt(Math.max(0, 1 - f ** 6)) + 0.2 * o.r * Math.max(0, fld(x, z) - 0.2); pos.push(x, v === NR ? 0 : h, z); } } for (let u = 0; u < NA; u++) for (let v = 0; v < NR; v++) { const p = u * (NR + 1) + v, q = (u + 1) % NA * (NR + 1) + v; idx.push(p, q, p + 1, q, q + 1, p + 1); }
        const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); ge.setIndex(idx); ge.computeVertexNormals(); m.side = T.DoubleSide; g.add(mesh(ge, m)); g.add(blob(o.r * 1.5, o.r * 1.5, 0.35, 0.4)); root.add(g); Object.assign(o, { g, m }); });
      return {
        reset() { L.forEach((o) => { Object.assign(o, { warm: 0, lift: 0, out: false }); o.m.color.set(0xcdb272); o.m.roughness = 0.42; o.m.clearcoat = 0.35; o.m.opacity = 1; o.g.visible = true; o.g.position.set(o.x, HALF, o.z); o.g.rotation.set(0, 0, 0); o.g.scale.setScalar(1); if (o.g.parent !== root) root.add(o.g); }); },
        step(t) {
          const cold = new T.Color(0xcdb272), hot = new T.Color(0xd08a2c), need = clamp(t / 55, 0.4, 2) * 1.5, per = clamp(t / 55, 0.4, 2) * 5; let hiss = 0, out = 0;
          const pop = (o) => { o.out = true; out++; const p = o.g.position; S.crack(0.22); S.thump(210, 0.07, 0.2); S.note(3 + out % 7, 0.05); vib(12); st.puff(o.x, TOPY + 0.3, o.z, { k: 'chip', n: 4, color: 0xf0e6cc, size: 0.2 }); root.remove(o.g); bin(o.g, o.x, TOPY + 0.6 + p.y - HALF, o.z, 0.7, 0.3, () => S.tone(150, 0.09, 0.2, 'sine', 0, 90)); };
          const cool = (o) => !o.out && o.warm < 1, soft = (o) => !o.out && o.warm >= 1;
          return seq(t, [{
            props: ['trash'], big: true, next: (c) => L.some(soft) && (c !== 'iron' || !L.some(cool)) ? 'knife' : L.some(cool) ? 'iron' : null, tell: (c) => [c === 'knife' ? L.some(soft) ? 'waxlift' : 'takeiron' : c === 'iron' ? L.some(cool) ? 'waxwarm' : 'takeknife' : 'takeiron'],
            tools: {
              iron: { scale: 1.15, foot: 0.95, note: 'waxwarm', frame(dt) { if (!I.on) return; for (const o of L) if (cool(o) && Math.hypot(o.x - I.tip.x, o.z - I.tip.z) < o.r + 0.55) { G.did = true; o.warm = Math.min(1, o.warm + dt / need); if ((hiss += dt) > 0.12) { hiss = 0; S.tick(5200, 0.09, 0.05, 0.5); if (Math.random() < 0.5) st.puff(o.x, TOPY + 0.5, o.z, { k: 'steam', n: 1, size: 0.7 }); } if (o.warm >= 1) { S.note(4, 0.05); vib(8); } } }, bot() { const [o] = far(L, I.tip.x, I.tip.z, cool); return o ? circle(o, 3) : null; } },
              knife: { scale: 1, foot: 0.4, note: 'waxlift', size() { X.knife.userData.putty.visible = false; }, work(a, b, d) { for (const o of L) if (!o.out && Math.hypot(o.x - b.x, o.z - b.z) < o.r + 0.25) { if (o.warm < 1) { if (Math.random() < 0.12) S.tick(1900, 0.02, 0.12, 4); continue; } G.did = true; o.lift = Math.min(1, o.lift + d / per / o.r); S.rub(620, 1.2, clamp(I.v / 60, 0.02, 0.12), 260, 0.04); if (o.lift >= 1) pop(o); } }, bot() { const [o] = far(L, I.tip.x, I.tip.z, soft); return o ? circle(o) : null; } }
            },
            frame(dt) { for (const o of L) if (!o.out) { o.m.color.copy(cold).lerp(hot, o.warm); o.m.roughness = mix(0.42, 0.08, o.warm); o.m.clearcoat = mix(0.35, 1, o.warm); o.m.opacity = mix(1, 0.82, o.warm); const w = 1 + 0.16 * o.warm; o.g.scale.set(w, mix(1, 0.78, o.warm) * (1 + 0.35 * o.lift), w); o.g.position.y = HALF + o.lift * 0.5; o.g.rotation.z += (o.lift * 0.3 - o.g.rotation.z) * damp(10, dt); } },
            prog: () => L.reduce((s, o) => s + (o.out ? 1 : 0.5 * o.warm + 0.4 * o.lift), 0) / L.length, done: () => L.every((o) => o.out)
          }], () => {});
        }
      };
    },

    mold() {
      const L = sites(8, 0.75, 1.35, 0.7, ['loss', 'tear']), hair = new T.CylinderGeometry(0.012, 0.03, 0.5, 4, 1).translate(0, 0.25, 0), fz = new T.SphereGeometry(0.06, 6, 5), ob = new T.Object3D();
      L.forEach((o, i) => { const n = Math.round(230 * o.r), m = std({ color: 0x8c9a7a, roughness: 1 }), g = new T.Group(), im = new T.InstancedMesh(hair, m, n), it = new T.InstancedMesh(fz, m, n), stain = blob(o.r * 1.15, o.r * 1.15, 0.5, 0.75); for (let k = 0; k < n; k++) { const a = k * 2.39996, d = o.r * Math.sqrt((k + 0.5) / n) * (1 + 0.18 * Math.sin(a * 3 + i) + 0.12 * Math.sin(a * 7)), s = (1 - 0.65 * (d / o.r) ** 2) * (0.5 + 0.8 * R()); ob.position.set(Math.cos(a) * d + (R() - 0.5) * 0.12, 0, Math.sin(a) * d + (R() - 0.5) * 0.12); ob.rotation.set((R() - 0.5) * 1.1, 0, (R() - 0.5) * 1.1); ob.scale.set(1, Math.max(0.2, s), 1); ob.updateMatrix(); im.setMatrixAt(k, ob.matrix); const tip = V(0, 0.5, 0).applyMatrix4(ob.matrix); ob.position.copy(tip); ob.scale.setScalar(0.7 + R() * 0.9); ob.updateMatrix(); it.setMatrixAt(k, ob.matrix); } im.castShadow = im.receiveShadow = it.receiveShadow = it.castShadow = true; im.frustumCulled = it.frustumCulled = false; stain.position.y = 0.012; const f = new T.Group(); f.add(im, it); g.add(f, stain); g.position.set(o.x, HALF, o.z); root.add(g); Object.assign(o, { g, f, m, stain }); });
      return {
        reset() { L.forEach((o) => { Object.assign(o, { wet: 0, gone: 0, bits: false }); o.g.visible = true; o.f.scale.setScalar(1); o.m.color.set(0x8c9a7a); o.stain.material.opacity = 0.75; }); },
        step(t) {
          const live = new T.Color(0x8c9a7a), dead = new T.Color(0xd9d5c6), k = clamp(t / 55, 0.4, 2), fluff = std({ color: 0xcfcbbb, roughness: 1 }), wild = (o) => o.wet < 1, dry = (o) => o.wet >= 1 && o.gone < 1; const b0 = broom();
          const sp = supply({ at: 'jar', cap: 22 * k, need: 'spirit', time: 0.9, path: (q) => [0, q < 0.4 ? 7.5 - 6 * q : 5.1 + 3 * ss(0.6, 1, q), 0], on: () => S.tone(420, 0.12, 0.16, 'sine', 0, 180), show: (l) => X.swab.userData.cm.color.set(0xf4efe4).multiplyScalar(1 - 0.22 * l) });
          return seq(t, [{
            props: ['trash', 'jar'], big: true, end: fade, next: () => L.some(wild) ? 'swab' : L.some(dry) || chips.length ? 'hake' : null, tell: (c) => [c === 'hake' ? L.some(dry) ? 'moldsweep' : 'brushoff' : c === 'swab' ? L.some(wild) ? 'moldwet' : 'takehake' : 'takeswab'],
            tools: {
              swab: { scale: 1.3, foot: 1, note: 'moldwet', sup: sp, work(a, b, d) { let on = false; for (const o of L) if (o.wet < 1 && Math.hypot(o.x - b.x, o.z - b.z) < o.r + 0.6) { on = true; o.wet = Math.min(1, o.wet + d / (4.2 * k * o.r)); if (Math.random() < 0.3) S.tick(4200 + Math.random() * 1500, 0.02, 0.05, 2); if (o.wet >= 1) { S.note(2 + L.filter((q) => q.wet >= 1).length % 7, 0.05); vib(8); } } sp.use(d * 0.7); pt.stroke('wet', 'max', 0.8, a.x, a.z, b.x, b.z, 1, { hard: 0.4 }); if (on) S.rub(800, 0.8, clamp(I.v / 45, 0.02, 0.18), 320, 0.03); }, bot() { const [o] = far(L, I.tip.x, I.tip.z, wild); return o ? circle(o) : null; } },
              hake: { ...b0, scale: 0.75, work(a, b, d) { for (const o of L) if (dry(o) && Math.hypot(o.x - b.x, o.z - b.z) < o.r + 1) { G.did = true; o.gone = Math.min(1, o.gone + d / (3.4 * k * o.r)); S.rub(1500, 0.6, clamp(I.v / 90, 0.02, 0.12)); if (Math.random() < 0.35) st.puff(b.x, TOPY + 0.2, b.z, { k: 'dust', n: 1, color: 0xd9d5c6, size: 0.7, dx: I.dir.x * 6, dz: I.dir.z * 6 }); if (o.gone >= 1) { for (let i = 0; i < 4; i++) strew(mesh(lumpy(0.17 + 0.09 * Math.random(), 0.25, i, 10), fluff), o.x + (Math.random() - 0.5) * o.r, TOPY + 0.2, o.z + (Math.random() - 0.5) * o.r, 0.9, 0.05, 1.6); S.crack(0.12); vib(8); } } b0.work.call(this, a, b, d); }, bot() { const [o] = far(L, I.tip.x, I.tip.z, dry); return o ? circle(o) : b0.bot.call(this); } }
            },
            enter() { sp.empty(); X.swab.userData.cot.visible = true; X.swab.userData.cot.scale.setScalar(1); },
            frame() { for (const o of L) { o.m.color.copy(live).lerp(dead, o.wet); const s = Math.max(0.001, 1 - o.gone); o.f.scale.set(0.6 + 0.4 * s, mix(1, 0.4, o.wet) * s, 0.6 + 0.4 * s); o.stain.material.opacity = 0.75 * (1 - 0.6 * o.wet) * s; o.g.visible = o.gone < 1; } },
            prog: () => L.reduce((s, o) => s + 0.5 * o.wet + 0.45 * o.gone, 0) / L.length + (chips.length ? 0 : 0.05), done: () => L.every((o) => o.gone >= 1) && !chips.length
          }]);
        }
      };
    },

    raise() {
      const L = sites(9, 0.6, 1.0, 0.5, ['loss', 'tear', 'over']), mt = pt.paintMat(2), under = std({ color: 0xa88c62, roughness: 0.95, side: T.BackSide }), hole = std({ color: 0x8f7850, roughness: 1 }), glow = std({ color: 0xf3e6bd, roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.8 });
      mt.side = T.FrontSide; const fan = (o, y) => { const m = o.edge.length, pos = [0, y, 0], uv = [(o.x + 8) / PW, (10 - o.z) / PH], idx = []; for (let q = 1; q <= 5; q++) for (const [x, z] of o.edge) { const k = q / 5; pos.push(x * k, y, z * k); uv.push((o.x + x * k + 8) / PW, (10 - o.z - z * k) / PH); } for (let k = 0; k < m; k++) { const a = 1 + k, b = 1 + (k + 1) % m; idx.push(0, b, a); for (let q = 0; q < 4; q++) { const A = a + q * m, B = b + q * m; idx.push(A, B, A + m, B, B + m, A + m); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
      const shape = (o) => { const p = o.m.geometry.attributes.position, n = o.edge.length; if (!o.xz) o.xz = p.array.slice(); for (let i = 0; i < p.count; i++) { const x = o.xz[i * 3], z = o.xz[i * 3 + 2], e = i ? (Math.floor((i - 1) / n) + 1) / 5 : 0, a = Math.atan2(z, x); const c = 1 - 0.26 * o.h * e * e; p.setX(i, x * c); p.setZ(i, z * c); p.setY(i, o.h * o.r * (0.06 + e * e * (0.36 + 0.2 * Math.sin(a * 2 + o.a) + 0.1 * Math.sin(a * 5 + o.a)))); } p.needsUpdate = true; o.m.geometry.computeVertexNormals(); };
      L.forEach((o, i) => { const n = 5 + Math.floor(R() * 3), c = []; for (let k = 0; k < n; k++) { const a = (k + 0.7 * R()) / n * 6.283, q = o.r * (0.8 + 0.35 * R()); c.push([Math.cos(a) * q, Math.sin(a) * q]); } o.edge = []; c.forEach((p, k) => { const q = c[(k + 1) % n]; for (let s = 0; s < 5; s++) o.edge.push([mix(p[0], q[0], s / 5) + (R() - 0.5) * 0.05, mix(p[1], q[1], s / 5) + (R() - 0.5) * 0.05]); }); o.a = i * 1.7; const g = new T.Group(); o.m = mesh(fan(o, 0), mt, 0, 0.02, 0); o.m.frustumCulled = false; o.k = mesh(o.m.geometry, under, 0, 0.02, 0); o.k.frustumCulled = false; o.u = mesh(fan(o, 0), hole, 0, 0.008, 0, false); o.b = new T.Group(); for (let k = 0; k < 6; k++) { const e = o.edge[Math.floor((k + 0.5) / 6 * o.edge.length)], d = mesh(new T.SphereGeometry(0.1 + 0.05 * R(), 12, 8), glow, e[0] * 1.02, 0.02, e[1] * 1.02, false); d.scale.y = 0.6; o.b.add(d); } g.add(o.u, o.m, o.k, o.b); g.position.set(o.x, HALF, o.z); root.add(g); o.g = g; });
      return {
        reset() { L.forEach((o) => { Object.assign(o, { glue: 0, h: 1, flat: false }); o.g.visible = true; o.b.scale.setScalar(0.01); o.b.visible = false; shape(o); }); },
        step(t) {
          const k = clamp(t / 60, 0.4, 2), bare = (o) => o.glue < 1, wait = (o) => o.glue >= 1 && !o.flat; let hiss = 0;
          const sp = supply({ at: 'glue', cap: 9 * k, need: 'gluepot', time: 0.9, path: (q) => [0, q < 0.4 ? 4 - 5 * q : 2 + 4 * ss(0.6, 1, q), 0], on: () => S.tone(300, 0.1, 0.16, 'sine', 0, 170), show: (l) => { const m = X.fine.userData.dab; m.visible = l > 0.02; m.material.color.set(0xf3e6bd); } });
          return seq(t, [{
            props: ['glue'], big: true, next: () => L.some(bare) ? 'fine' : L.some(wait) ? 'iron' : null, tell: (c) => [c === 'fine' ? L.some(bare) ? 'raiseglue' : 'takepress' : c === 'iron' ? 'raisepress' : 'takefine'],
            tools: {
              fine: { scale: 1.1, foot: 0.35, note: 'raiseglue', sup: sp, work(a, b, d) { let on = false; for (const o of L) if (o.glue < 1 && Math.hypot(o.x - b.x, o.z - b.z) < o.r * 1.15 + 0.25) { on = true; o.glue = Math.min(1, o.glue + d / (4.4 * k * o.r)); if (o.glue >= 1) { S.note(2 + L.filter((q) => q.glue >= 1).length % 7, 0.05); vib(8); } } if (on) { sp.use(d); S.rub(640, 1.2, clamp(I.v / 60, 0.01, 0.12), 240, 0.05); } }, bot() { const [o] = far(L, I.tip.x, I.tip.z, bare); return o ? circle(o) : null; } },
              iron: { scale: 1.15, foot: 0.95, note: 'raisepress', frame(dt) { if (!I.on) return; for (const o of L) if (!o.flat && Math.hypot(o.x - I.tip.x, o.z - I.tip.z) < o.r * 0.8 + 0.35) { if (o.glue < 1) { o.h += (0.75 - o.h) * damp(12, dt); shape(o); continue; } G.did = true; o.h = Math.max(0, o.h - dt / (1.3 * k)); shape(o); if ((hiss += dt) > 0.1) { hiss = 0; S.tick(4600, 0.08, 0.05, 0.6); if (Math.random() < 0.5) st.puff(o.x, TOPY + 0.3, o.z, { k: 'steam', n: 1, size: 0.7 }); } if (o.h <= 0) { o.flat = true; o.g.visible = false; S.thump(130, 0.12, 0.35); S.note(4 + L.filter((q) => q.flat).length % 6, 0.07); vib(16); pt.stroke('wet', 'max', 0.7, o.x, o.z, o.x, o.z, o.r * 1.2, { hard: 0.5 }); } } }, bot() { const [o] = far(L, I.tip.x, I.tip.z, wait); return o ? { x: o.x + Math.sin(st.time * 3) * 0.15, z: o.z, down: true } : null; } }
            },
            enter() { sp.empty(); }, frame(dt) { for (const o of L) if (!o.flat) { if (o.glue < 1 && o.h < 1 && !(I.on && G.tool === 'iron')) { o.h = Math.min(1, o.h + dt * 2); shape(o); } o.b.visible = o.glue > 0; const s = Math.max(0.01, o.glue); o.b.scale.set(1, s * (0.4 + 0.6 * o.h), 1); } },
            prog: () => L.reduce((s, o) => s + (o.flat ? 1 : 0.5 * o.glue), 0) / L.length, done: () => L.every((o) => o.flat)
          }], () => { X.fine.userData.dab.visible = false; });
        }
      };
    },

    tape() {
      const W = 1.25, N = 56, C = 14, RAD = 0.42, L = [{ x: -4.3, z: -2.6, a: 0.95, l: 6.2 }, { x: 4.9, z: -5.4, a: -0.75, l: 5.2 }, { x: 0.4, z: 6.6, a: 0.12, l: 6.6 }, { x: 0.7, z: -1.2, a: -0.28, l: 5.6 }];
      L.forEach((o, i) => { const g = new T.Group(), ge = new T.PlaneGeometry(o.l, W, N, 4).rotateX(-Math.PI / 2), p = ge.attributes.position; o.w = new Float32Array(p.count); o.v = new Float32Array(p.count); for (let k = 0; k < p.count; k++) { const u = p.getX(k) + o.l / 2, z = p.getZ(k), cut = u < 0.01 ? 0.1 * Math.sin(z * 14 + i) : u > o.l - 0.01 ? 0.1 * Math.sin(z * 11 + i * 2) : 0; o.w[k] = u + cut; o.v[k] = z + 0.03 * Math.sin(u * 3 + i); } o.m = mesh(ge, std({ color: 0xc9974a, roughness: 0.32, clearcoat: 0.5, transparent: true, opacity: 0.8, side: T.DoubleSide }), 0, 0.03, 0); o.m.frustumCulled = false; o.m.renderOrder = 2; o.hot = new Float32Array(C); g.add(o.m); g.position.set(o.x, HALF, o.z); g.rotation.y = -o.a; root.add(g); o.g = g; o.d = [Math.cos(o.a), Math.sin(o.a)]; });
      const bend = (o) => { const p = o.m.geometry.attributes.position, c = o.s, M = 2.35; for (let k = 0; k < p.count; k++) { const u = o.w[k], w = c - u; let a = u, y = 0.012 * Math.sin(u * 7) * Math.sin(o.v[k] * 6); if (w > 0) { const f = Math.min(w / RAD, M), e = Math.max(0, w - RAD * M); a = c - RAD * Math.sin(f) - e * Math.cos(M); y = RAD * (1 - Math.cos(f)) + e * Math.sin(M); } p.setXYZ(k, a - o.l / 2, y, o.v[k]); } p.needsUpdate = true; o.m.geometry.computeVertexNormals(); };
      const roll = (o) => { const p = o.m.geometry.attributes.position, a = p.array.slice(); tween(0.42, (e) => { if (!o.out) return; for (let k = 0; k < p.count; k++) { const u = o.w[k] / o.l, h = u * 7.6, r = 0.52 + 0.4 * u; p.setXYZ(k, mix(a[k * 3], r * Math.sin(h), e), mix(a[k * 3 + 1], r * Math.cos(h), e), mix(a[k * 3 + 2], o.v[k] + 0.22 * u, e)); } p.needsUpdate = true; o.m.geometry.computeVertexNormals(); }); };
      const tip = (o) => { const w = o.s, M = 2.35, f = Math.min(w / RAD, M), e = Math.max(0, w - RAD * M), a = o.s - RAD * Math.sin(f) - e * Math.cos(M) - o.l / 2, y = RAD * (1 - Math.cos(f)) + e * Math.sin(M); return [o.x + o.d[0] * a, TOPY + y, o.z + o.d[1] * a]; };
      const spot = (o, u) => [o.x + o.d[0] * (u - o.l / 2), o.z + o.d[1] * (u - o.l / 2)], run = (o) => { let n = 0; while (n < C && o.hot[n] >= 1) n++; return n / C * o.l; };
      return {
        reset() { L.forEach((o) => { Object.assign(o, { s: 0.55, out: false }); o.hot.fill(0); o.m.material.color.set(0xc9974a); o.m.material.opacity = 0.8; o.m.scale.setScalar(1); o.m.position.set(0, 0.03, 0); o.m.rotation.set(0, 0, 0); if (o.m.parent !== o.g) o.g.add(o.m); o.g.visible = true; bend(o); }); },
        step(t) {
          const k = clamp(t / 55, 0.4, 2), cold = (o) => !o.out && o.hot.some((v) => v < 1), ready = (o) => !o.out && run(o) - o.s > 0.4; let cur = null, from = 0, hiss = 0, creak = 0;
          const proj = (o) => (I.raw.x - o.x) * o.d[0] + (I.raw.z - o.z) * o.d[1], off = (o) => { o.out = true; cur = null; I.over = null; S.crack(0.5); S.thump(180, 0.1, 0.3); S.note(3 + L.filter((q) => q.out).length, 0.07); vib(18); o.m.rotation.y = -o.a; roll(o); bin(o.m, o.x, TOPY + 0.05, o.z, 0.85, 0.75, () => S.tick(1500, 0.08, 0.16, 0.7)); };
          return seq(t, [{
            props: ['trash'], big: true, next: (c) => c === 'tweezers' && L.some(ready) ? null : L.some(cold) ? 'iron' : L.some((o) => !o.out) ? 'tweezers' : null, tell: (c) => [c === 'tweezers' ? L.some(ready) ? 'tapepull' : 'takeiron' : c === 'iron' ? L.some(cold) ? 'tapewarm' : 'taketweezers' : 'takeiron'],
            tools: {
              iron: { scale: 1.15, foot: 0.95, note: 'tapewarm', frame(dt) { if (!I.on) return; for (const o of L) if (!o.out) { const u = (I.tip.x - o.x) * o.d[0] + (I.tip.z - o.z) * o.d[1] + o.l / 2, v = Math.abs((I.tip.z - o.z) * o.d[0] - (I.tip.x - o.x) * o.d[1]); if (v > 1.1 || u < -0.9 || u > o.l + 0.9) continue; let on = false; for (let i = 0; i < C; i++) if (o.hot[i] < 1 && Math.abs((i + 0.5) / C * o.l - u) < 0.95) { on = true; o.hot[i] = Math.min(1, o.hot[i] + dt / (0.42 * k)); } if (on) { G.did = true; if ((hiss += dt) > 0.1) { hiss = 0; S.tick(4900, 0.08, 0.05, 0.6); if (Math.random() < 0.35) st.puff(I.tip.x, TOPY + 0.3, I.tip.z, { k: 'steam', n: 1, size: 0.6 }); } if (!cold(o)) { S.note(4, 0.05); vib(8); } } } }, bot() { const o = L.find(cold); if (!o) return null; const i = o.hot.findIndex((v) => v < 1), p = spot(o, (i + 0.5) / C * o.l); return { x: p[0], z: p[1], down: true, slow: 9 }; } },
              tweezers: { scale: 1, foot: 0.3, note: 'tapepull', size() { X.tweezers.userData.th.children.forEach((c) => { c.visible = false; }); },
                magnet(x, z) { if (cur) return [x, z]; let b = null, bd = 1.6; for (const o of L) if (!o.out) { const p = tip(o), d = Math.hypot(p[0] - x, p[2] - z); if (d < bd) { bd = d; b = p; } } if (!b) return [x, z]; const q = 0.4 * (1 - bd / 1.6); return [mix(x, b[0], q), mix(z, b[2], q)]; },
                press() { let b = null, bd = 1.5; for (const o of L) if (!o.out) { const p = tip(o), d = Math.hypot(p[0] - I.raw.x, p[2] - I.raw.z); if (d < bd) { bd = d; b = o; } } if (b) { cur = b; from = proj(b) - b.s * 1.74; S.tick(3000, 0.02, 0.2); vib(6); } }, release() { cur = null; I.over = null; },
                frame(dt) { if (!cur || !I.down) return; const o = cur, m = Math.min(o.l, run(o) + 0.04), w = clamp((proj(o) - from) / 1.74, o.s, o.l), g = Math.min(w, m), v = Math.min((g - o.s) * damp(12, dt), dt * 9 / k); if (v > 0.0005) { o.s += v; G.did = true; bend(o); creak += v; if (creak > 0.09) { creak = 0; S.tick(1700 + Math.random() * 2200, 0.025, 0.16, 3); } S.rub(2300, 1.2, clamp(v / dt / 40, 0.02, 0.16), 700, 0.05); } else if (w - m > 0.5 && Math.random() < 0.06) S.tick(420, 0.05, 0.12, 2); const p = tip(o); I.over = { x: p[0], z: p[2], y: p[1], k: 40 }; if (o.s > o.l * 0.965) off(o); },
                bot() { if (cur) { const o = cur, q = I.raw; return { x: q.x + o.d[0] * 2, z: q.z + o.d[1] * 2, down: true, slow: 8 }; } const o = L.find(ready) || L.find((q) => !q.out); if (!o) return null; const p = tip(o); return { x: p[0], z: p[2], down: false, snap: true }; } }
            },
            frame() { for (const o of L) if (!o.out) { const h = o.hot.reduce((a, b) => a + b, 0) / C; o.m.material.color.setRGB(mix(0.58, 0.78, h), mix(0.31, 0.44, h), mix(0.07, 0.10, h)); o.m.material.roughness = mix(0.42, 0.14, h); } },
            prog: () => L.reduce((s, o) => s + (o.out ? 1 : 0.4 * o.hot.reduce((a, b) => a + b, 0) / C + 0.5 * o.s / o.l), 0) / L.length, done: () => L.every((o) => o.out)
          }], () => { I.over = null; });
        }
      };
    }
  };
  const m = make[kind](); m.reset(); return { kind, root, step: m.step, reset(on) { root.visible = on; m.reset(); }, hide() { root.visible = false; } };
}
