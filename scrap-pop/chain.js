import * as THREE from 'three';
import { PALETTE, HEX } from './config.js';
import { t } from './i18n.js';
import { ballMats, hullMat, toon, Builder } from './style.js';

const clamp = THREE.MathUtils.clamp;
export const SP = 0.3;
export const BR = 0.15;
export const BOMB = -1;

export function createChain(G) {
  const { kit, cam, fx, sfx, bolts, bombKit } = G;
  const ballGeo = new THREE.SphereGeometry(BR, 12, 8);
  const ballGeoFar = new THREE.SphereGeometry(BR, 7, 5);
  const tv = new THREE.Vector3(), tv2 = new THREE.Vector3();
  const zaps = [], booms = [], debris = [];
  const stats = { zaps: 0, maxLink: 0, booms: 0, killed: 0, pops: 0, unjams: 0, chains: 0, lastZap: [] };

  const slotY = (r, i) => r.base + i * SP;

  function toWorld(r, lx, ly, lz, out) {
    const k = r.sc ?? 1;
    lx *= k; ly *= k; lz *= k;
    const c = Math.cos(r.g.rotation.y), s = Math.sin(r.g.rotation.y), p = r.g.position;
    return out.set(p.x + lx * c + lz * s, p.y + ly, p.z - lx * s + lz * c);
  }

  function toLocal(r, q, out) {
    const p = r.g.position;
    const dx = q.x - p.x, dz = q.z - p.z;
    const c = Math.cos(r.g.rotation.y), s = Math.sin(r.g.rotation.y);
    const k = 1 / (r.sc ?? 1);
    return out.set((dx * c - dz * s) * k, (q.y - p.y) * k, (dx * s + dz * c) * k);
  }

  const makeBall = (c) => (c < 0 ? bombKit.make() : new THREE.Mesh(ballGeo, ballMats[c]));

  function addBall(r, c, i) {
    const m = makeBall(c);
    m.position.set(0, slotY(r, i), r.cz);
    r.g.add(m);
    return { c, m, hl: false };
  }

  function clearBalls(r) {
    r.chain.forEach((it) => r.g.remove(it.m));
    r.chain = [];
  }

  function setChain(r, colors) {
    clearBalls(r);
    colors.forEach((c, i) => r.chain.push(addBall(r, c, i)));
    r.react = null;
  }

  const setDetail = (r, far) => r.chain.forEach((it) => { if (it.c >= 0) it.m.geometry = far ? ballGeoFar : ballGeo; });

  const colorsOf = (r) => r.chain.filter((it) => it.c >= 0).map((it) => it.c);
  const hasColor = (r) => r.chain.some((it) => it.c >= 0);
  const isStunned = (r) => { const a = colorsOf(r); return a.length > 0 && a.every((c) => c === a[0]); };

  function aliveColors(onlyNeeded = false) {
    const s = new Set();
    G.robots.forEach((r) => { if (!onlyNeeded || !isStunned(r)) colorsOf(r).forEach((c) => s.add(c)); });
    if (onlyNeeded && !s.size) return aliveColors();
    return [...s];
  }

  function pickColor(onlyNeeded) {
    const a = aliveColors(onlyNeeded);
    return a.length ? kit.pick(a) : kit.randInt(0, PALETTE.length - 1);
  }

  function genChain(len, bomb = false, two = null) {
    const g = kit.cfg.game;
    const nc = two ? 2 : Math.min(kit.randInt(g.colorsMin, Math.max(g.colorsMin, g.colorsMax)), PALETTE.length, len ?? 99);
    const idx = two ? [...two] : PALETTE.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = kit.randInt(0, i); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    const subset = idx.slice(0, nc);
    const n = len ?? Math.max(nc, kit.randInt(g.chainLenMin, Math.max(g.chainLenMin, g.chainLenMax)));
    let arr = [];
    for (let attempt = 0; attempt < 40; attempt++) {
      arr = [];
      for (let i = 0; i < n; i++) {
        const ok = subset.filter((c) => {
          let run = 0;
          for (let k = arr.length - 1; k >= 0 && arr[k] === c; k--) run++;
          return run < g.matchCount - 1;
        });
        arr.push(kit.pick(ok.length ? ok : subset));
      }
      if (new Set(arr).size === nc) break;
    }
    if (bomb) arr.splice(kit.randInt(1, arr.length), 0, BOMB);
    return arr;
  }

  function runOf(arr, i) {
    let a = i, b = i;
    if (arr[i] < 0) return [a, b];
    while (a > 0 && arr[a - 1] === arr[i]) a--;
    while (b < arr.length - 1 && arr[b + 1] === arr[i]) b++;
    return [a, b];
  }

  const runAt = (chain, i) => runOf(chain.map((it) => it.c), i);

  function junction(r, i) {
    if (i <= 0 || i >= r.chain.length) return null;
    const c = r.chain[i].c;
    if (c < 0 || r.chain[i - 1].c !== c) return null;
    const [a, b] = runAt(r.chain, i);
    return b - a + 1 >= kit.cfg.game.matchCount ? [a, b] : null;
  }

  function simulate(colors, idx, c) {
    const g = kit.cfg.game;
    const arr = colors.slice();
    arr.splice(idx, 0, c);
    const res = { run: null, combo: 0, cleared: false, full: false, popped: 0, bomb: false };
    let [a, b] = runOf(arr, idx);
    if (b - a + 1 < g.matchCount) {
      res.full = arr.length > g.maxChain && g.overflowMode === 'reject';
      return res;
    }
    res.run = [a, b];
    for (;;) {
      res.combo++;
      res.popped += res.combo === 1 ? b - a + 1 : 0;
      if (arr[a - 1] === BOMB || arr[b + 1] === BOMB) res.bomb = true;
      arr.splice(a, b - a + 1);
      if (g.chainReaction !== 'on' || !(a > 0 && a < arr.length && arr[a - 1] === arr[a] && arr[a] >= 0)) break;
      const [a2, b2] = runOf(arr, a);
      if (b2 - a2 + 1 < g.matchCount) break;
      a = a2; b = b2;
    }
    res.cleared = arr.every((x) => x < 0);
    res.left = arr;
    return res;
  }

  function dropBalls(r, a, count) {
    const removed = r.chain.splice(a, count);
    removed.forEach((it) => {
      it.m.getWorldPosition(tv);
      kit.burst(tv, it.c < 0 ? 0xff9a3a : PALETTE[it.c], 9, 4, 0.14);
      r.g.remove(it.m);
    });
    return removed;
  }

  function popRun(r, a, b, combo, link = 0) {
    const g = kit.cfg.game;
    const cnt = b - a + 1;
    const col = r.chain[a].c;
    const mid = r.chain[a].m.getWorldPosition(new THREE.Vector3()).lerp(r.chain[b].m.getWorldPosition(tv), 0.5);
    const bombs = [r.chain[a - 1], r.chain[b + 1]].filter((it) => it && it.c === BOMB);
    stats.pops++;
    if (combo > 1 || link > 0) stats.chains++;
    dropBalls(r, a, cnt);
    G.addScore(cnt * combo);
    G.meter.add(g.meterPop * combo + (cnt - g.matchCount) * 4);
    fx.pop(mid, PALETTE[col], combo > 1 ? `COMBO x${combo}` : 'POP!', combo > 1 ? 1.0 + 0.22 * combo : 0.7, 0.42, combo > 1 ? 3 : 2);
    fx.confetti(mid, PALETTE[col], 10 + 3 * cnt);
    kit.punch(r.g, 0.08, 0.16);
    kit.shake(0.06 + 0.03 * combo, 0.14);
    kit.hitstop(0.04);
    sfx.pop(combo + link);
    G.ringPulse = 1;
    if (g.lightningTargets > 0 && link < g.lightningLinks) zaps.push({ t: 0.14, from: mid.clone(), src: r, c: col, link: link + 1 });
    bombs.forEach((it) => armBomb(r, it, 0.2, link));
    if (!hasColor(r)) { killRobot(r); return; }
    if (g.chainReaction === 'on' && a > 0 && a < r.chain.length) r.react = { idx: a, t: 0.3, combo: combo + 1, link };
  }

  function armBomb(r, it, delay, link) {
    if (it.armed) return;
    it.armed = true;
    const pos = it.m.getWorldPosition(new THREE.Vector3());
    booms.push({ t: delay, r, it, pos, link });
  }

  function explode(job) {
    const g = kit.cfg.game;
    const { r, it, pos, link } = job;
    const i = r.chain.indexOf(it);
    if (i >= 0 && !r.dead) { it.m.getWorldPosition(pos); r.chain.splice(i, 1); r.g.remove(it.m); }
    stats.booms++;
    fx.pop(pos, 0xff9a3a, t('boomWord'), 2.1, 0.6, 3);
    fx.puff(pos, 'smoke', 6, 1.7, 1.2);
    fx.confetti(pos, 0xff9a3a, 30);
    kit.burst(pos, 0xffd23d, 36, 9, 0.24);
    kit.burst(pos, 0xff4a1a, 28, 6, 0.3);
    kit.shake(0.4, 0.35);
    G.roll(0.05);
    kit.flash('#ff9a3a', 0.16, 0.3);
    kit.hitstop(0.09);
    sfx.boom();
    G.meter.add(g.meterBoom);
    G.ring(pos, g.bombRadius);
    for (const o of G.robots.slice()) {
      if (o.dead) continue;
      const d = Math.hypot(o.g.position.x - pos.x, o.g.position.z - pos.z);
      const dy = Math.abs(o.g.position.y + o.base + 0.4 - pos.y);
      if (o !== r && (d > g.bombRadius || dy > 4)) continue;
      let left = g.bombDamage;
      for (let k = o.chain.length - 1; k >= 0 && left > 0; k--) {
        if (o.chain[k].c < 0) continue;
        dropBalls(o, k, 1);
        G.addScore(1);
        left--;
      }
      o.chain.filter((x) => x.c === BOMB).forEach((x) => armBomb(o, x, 0.28, link));
      kit.punch(o.g, 0.12, 0.2);
      o.kv.x += ((o.g.position.x - pos.x) / (d || 1)) * 5;
      o.kv.z += ((o.g.position.z - pos.z) / (d || 1)) * 5;
      if (!hasColor(o)) { killRobot(o); continue; }
      for (let k = 1; k < o.chain.length; k++) {
        const run = junction(o, k);
        if (run) { popRun(o, run[0], run[1], 1, link); break; }
      }
    }
    if (!r.dead && !hasColor(r)) killRobot(r);
  }

  function strike(job) {
    const g = kit.cfg.game;
    const range = g.lightningRange;
    const want = g.lightningTargets + (G.meter.over() ? g.overdriveTargets : 0);
    const list = G.robots
      .filter((o) => o !== job.src && !o.dead && hasColor(o))
      .map((o) => ({ o, d: Math.hypot(o.g.position.x - job.from.x, o.g.position.y + o.base + 0.5 - job.from.y, o.g.position.z - job.from.z), has: o.chain.some((x) => x.c === job.c) }))
      .filter((x) => x.d <= range && x.has)
      .sort((x, y) => x.d - y.d)
      .slice(0, want);
    for (const { o } of list) {
      if (o.dead) continue;
      let pick = -1;
      for (let i = o.chain.length - 1; i >= 0; i--) {
        if (o.chain[i].c !== job.c) continue;
        if (pick < 0) pick = i;
        const arr = o.chain.map((x) => x.c);
        arr.splice(i, 1);
        if (i > 0 && i < arr.length && arr[i - 1] === arr[i] && arr[i] >= 0) {
          const [a, b] = runOf(arr, i);
          if (b - a + 1 >= g.matchCount) { pick = i; break; }
        }
      }
      if (pick < 0) continue;
      const to = o.chain[pick].m.getWorldPosition(new THREE.Vector3());
      bolts.zap(job.from, to, PALETTE[job.c]);
      stats.zaps++;
      stats.maxLink = Math.max(stats.maxLink, job.link);
      stats.lastZap.push({ link: job.link, c: job.c, robot: o.id });
      if (stats.lastZap.length > 24) stats.lastZap.shift();
      fx.pop(to, PALETTE[job.c], 'ZAP!', 0.75, 0.36, 1);
      dropBalls(o, pick, 1);
      G.addScore(2);
      G.meter.add(g.meterZap);
      kit.punch(o.g, 0.1, 0.18);
      sfx.zap(job.link);
      if (!hasColor(o)) { killRobot(o); continue; }
      const run = junction(o, pick);
      if (run) popRun(o, run[0], run[1], 1, job.link);
    }
    if (list.length) kit.shake(0.08, 0.12);
  }

  const camDir = new THREE.Vector3();
  const nearK = (pos) => clamp((Math.hypot(pos.x - G.player.x, pos.z - G.player.z) - 0.8) / 3.2, 0.3, 1);

  const SCRAP_MAX = 90;
  const scrapParts = new Builder()
    .add(new THREE.BoxGeometry(0.34, 0.16, 0.22), 0xffffff, { jit: 0 })
    .add(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 6), 0xffffff, { p: [0.08, 0.1, 0.02], r: [0, 0, 1.1], jit: 0 })
    .build();
  const scrapMat = toon({ vc: true });
  const scrapFill = new THREE.InstancedMesh(scrapParts.fill, scrapMat, SCRAP_MAX);
  const scrapHull = new THREE.InstancedMesh(scrapParts.hull, hullMat, SCRAP_MAX);
  const scrapCols = [0x8fa6c0, 0xb5532a, 0x3a4152, 0xd9a441, 0x6a7380, 0x4f8a8b].map((c) => new THREE.Color(c));
  [scrapFill, scrapHull].forEach((m) => { m.frustumCulled = false; m.count = 0; m.visible = false; kit.scene.add(m); });
  scrapFill.setColorAt(0, scrapCols[0]);
  const scraps = [];
  const sm = new THREE.Matrix4(), sq = new THREE.Quaternion(), se = new THREE.Euler(), ss = new THREE.Vector3();

  function scrapBurst(centre, away, side, n, push) {
    for (let i = 0; i < n && scraps.length < SCRAP_MAX; i++) {
      const sd = (i % 2 ? 1 : -1) * (1 + Math.random() * 4), fw = 0.5 + Math.random() * 4 + push * Math.random();
      scraps.push({
        p: centre.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.7, (Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 0.7)),
        v: new THREE.Vector3(away.x * fw + side.x * sd, 2 + Math.random() * 5, away.z * fw + side.z * sd),
        e: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
        w: new THREE.Vector3(Math.random() * 14 - 7, Math.random() * 14 - 7, Math.random() * 14 - 7),
        s: 0.5 + Math.random() * 0.9, t: 0, c: scrapCols[i % scrapCols.length], floor: G.world.support(centre.x, centre.z, centre.y, 0.3).y,
      });
    }
  }

  function addDebris(m, away, side, i, push) {
    const box = new THREE.Box3().setFromObject(m);
    const c = box.getCenter(new THREE.Vector3());
    const rad = Math.max(0.15, box.getSize(tv2).length() * 0.4);
    if (debris.length >= 4 && m.userData.hull) m.userData.hull.visible = false;
    const pivot = new THREE.Group();
    pivot.position.copy(c);
    kit.scene.add(pivot);
    pivot.attach(m);
    const sd = (i % 2 ? 1 : -1) * (2.6 + Math.random() * 2.4);
    const fw = 1 + Math.random() * 3.2 + push * (1 + Math.random());
    debris.push({
      m: pivot, rad, fade: 1,
      v: new THREE.Vector3(away.x * fw + side.x * sd, 2.5 + Math.random() * 3 + Math.max(0, away.y) * push, away.z * fw + side.z * sd),
      w: new THREE.Vector3(Math.random() * 10 - 5, Math.random() * 10 - 5, Math.random() * 10 - 5),
      t: 0, floor: G.world.support(c.x, c.z, c.y, 0.3).y,
    });
  }

  function killRobot(r, ripped = false, dir = null) {
    if (r.dead) return;
    if (r.type === 'part') { r.onEmpty?.(r); return; }
    r.dead = true;
    stats.killed++;
    const k = G.robots.indexOf(r);
    if (k >= 0) G.robots.splice(k, 1);
    r.g.scale.setScalar(1);
    r.minion && G.onMinion?.(r);
    G.addScore(10);
    G.kills++;
    if (ripped) shatterRobot(r, true, dir);
    else {
      G.stutter.hit('pop', {
        obj: r.g, rig: r.rig, robot: r, pose: true, air: r.type === 'drone',
        finish: () => shatterRobot(r, false, dir),
        drop: () => { clearBalls(r); kit.scene.remove(r.g); },
      });
    }
  }

  function shatterRobot(r, ripped, dir) {
    r.rig.lod?.(0);
    r.g.updateMatrixWorld(true);
    const centre = new THREE.Vector3(r.g.position.x, r.g.position.y + r.base + 0.9, r.g.position.z);
    if (dir) camDir.copy(dir);
    else camDir.set(centre.x - G.player.x, 0, centre.z - G.player.z);
    if (camDir.lengthSq() < 1e-4) camDir.set(-Math.sin(G.look.yaw), 0, -Math.cos(G.look.yaw));
    camDir.normalize();
    const side = new THREE.Vector3(-camDir.z, 0, camDir.x).normalize();
    r.rig.body.position.x = 0;
    const parts = r.type === 'drone' ? [r.rig.body] : r.rig.parts;
    parts.forEach((m, i) => {
      if (i < 2 && debris.length < 6) addDebris(m, camDir, side, i, ripped ? 5 : 0);
    });
    scrapBurst(centre, camDir, side, ripped ? 16 : 11, ripped ? 4 : 0);
    kit.scene.remove(r.g);
    fx.pop(tv.copy(centre).setY(centre.y + 0.5), ripped ? 0xffcf3f : 0xff6b35, ripped ? 'RIP!' : 'BOOM!', ripped ? 2 : 1.2, ripped ? 0.65 : 0.5, ripped ? 4 : 3);
    fx.puff(centre, 'smoke', ripped ? 5 : 4, 1.1, 1.6);
    tv.set(centre.x, r.g.position.y + 0.1, centre.z);
    fx.puff(tv, 'dust', 3, 1.0, 0.8);
    fx.confetti(centre, 0xffcf3f, 22);
    const nk = nearK(centre);
    kit.burst(centre, 0xdde6f5, ripped ? 46 : 30, 7 * nk * (ripped ? 1.4 : 1), 0.22 * nk);
    kit.burst(centre, 0xffb040, ripped ? 30 : 16, 5 * nk, 0.18 * nk);
    kit.shake(ripped ? 0.5 : 0.35, 0.3);
    kit.flash(ripped ? '#ffcc33' : '#ffffff', 0.18, ripped ? 0.35 : 0.3);
    sfx.kill();
  }

  function insertBall(r, idx, color, hitWorld, hitLocal) {
    const g = kit.cfg.game;
    const m = makeBall(color);
    m.position.copy(hitLocal);
    m.position.z = Math.max(m.position.z, r.cz - 0.1);
    r.g.add(m);
    const item = { c: color, m, hl: false };
    r.chain.splice(idx, 0, item);
    kit.punch(m, 0.6, 0.25);
    kit.punch(r.g, 0.05, 0.12);
    kit.hitstop(0.02);
    const [a, b] = runAt(r.chain, idx);
    if (b - a + 1 >= g.matchCount) { popRun(r, a, b, 1); return 'pop'; }
    if (r.chain.length > g.maxChain) {
      const deadlock = !r.chain.some((it, k) => k !== idx && k + 1 !== idx && k + 1 < r.chain.length && it.c >= 0 && r.chain[k + 1].c === it.c) && !r.chain.filter((it) => it !== item).some((it, k, a) => k + 1 < a.length && it.c >= 0 && a[k + 1].c === it.c);
      if (deadlock) {
        stats.unjams++;
        dropBalls(r, idx === 0 ? 1 : 0, 1);
        kit.popText(t('dropped'), hitWorld, '#bbbbbb', 0.9, 2);
        sfx.clank();
        return 'grow';
      }
      if (g.overflowMode === 'reject') {
        r.chain.splice(idx, 1);
        r.g.remove(m);
        kit.burst(hitWorld, 0x999999, 8, 3, 0.1);
        fx.pop(hitWorld, 0xd8dde3, 'CLANK!', 0.5, 0.35, 0);
        kit.popText(t('full'), hitWorld, '#bbbbbb', 0.9, 2);
        sfx.reject();
        return 'reject';
      }
      dropBalls(r, 0, 1);
      kit.popText(t('dropped'), hitWorld, '#bbbbbb', 0.9, 2);
      return 'grow';
    }
    kit.burst(hitWorld, PALETTE[color], 8, 3, 0.1);
    kit.burst(hitWorld, 0xffe27a, 6, 5, 0.06);
    fx.pop(hitWorld, 0xd8dde3, 'CLANK!', 0.5, 0.35, 0);
    kit.shake(0.03, 0.08);
    sfx.clank();
    return 'grow';
  }

  function bodyBox(r, lx, ly, lz) {
    if (r.type === 'part') return Math.abs(lx) < 0.3 && Math.abs(lz) < 0.3 && ly > r.base - 0.25 && ly < slotY(r, r.chain.length) + 0.15;
    if (r.type === 'drone') return Math.abs(lx) < 0.6 && Math.abs(lz) < 0.55 && ly > -0.2 && ly < slotY(r, r.chain.length) + 0.8;
    const S = G.S;
    return Math.abs(lx) < 1.2 * S && Math.abs(lz) < Math.max(0.7 * S, r.cz) && ly > 0.2 * S && ly < 5.2 * S;
  }

  function testProjectile(pt) {
    const g = kit.cfg.game;
    for (const r of G.robots) {
      if (r.noHit) continue;
      if (Math.abs(pt.x - r.g.position.x) > 2.2 || Math.abs(pt.z - r.g.position.z) > 2.2) continue;
      toLocal(r, pt, tv2);
      const lx = tv2.x, ly = tv2.y, lz = tv2.z;
      let best = -1, bd = 1e9;
      for (let i = 0; i < r.chain.length; i++) {
        const d = Math.hypot(lx, ly - slotY(r, i), lz - r.cz);
        if (d < bd) { bd = d; best = i; }
      }
      if (best >= 0 && bd < BR + 0.13) {
        const idx = g.insertMode === 'top' ? r.chain.length : (ly > slotY(r, best) ? best + 1 : best);
        return { r, idx, local: new THREE.Vector3(lx, ly, lz) };
      }
      if (bodyBox(r, lx, ly, lz)) {
        const idx = g.insertMode === 'top' ? r.chain.length : clamp(Math.round((ly - r.base) / SP + 0.5), 0, r.chain.length);
        return { r, idx, local: new THREE.Vector3(lx, clamp(ly, r.base, slotY(r, r.chain.length)), r.cz) };
      }
    }
    return null;
  }

  function update(dt) {
    const g = kit.cfg.game;
    for (const r of G.robots.slice()) {
      if (r.dead || !r.react) continue;
      r.react.t -= dt;
      if (r.react.t > 0) continue;
      const { idx, combo, link } = r.react;
      r.react = null;
      const run = junction(r, idx);
      if (run) popRun(r, run[0], run[1], combo, link);
    }
    for (let i = 0; i < zaps.length; i++) {
      zaps[i].t -= dt;
      if (zaps[i].t <= 0) { const job = zaps.splice(i, 1)[0]; i--; strike(job); }
    }
    for (let i = 0; i < booms.length; i++) {
      booms[i].t -= dt;
      if (booms[i].t <= 0) { const job = booms.splice(i, 1)[0]; i--; explode(job); }
    }
    for (let i = scraps.length - 1; i >= 0; i--) {
      const q = scraps[i];
      q.t += dt;
      if (q.t > 1.6) { scraps.splice(i, 1); continue; }
      q.v.y -= 12 * dt;
      q.p.addScaledVector(q.v, dt);
      if (q.p.y < q.floor + 0.1) { q.p.y = q.floor + 0.1; q.v.y *= -0.35; q.v.x *= 0.7; q.v.z *= 0.7; q.w.multiplyScalar(0.7); }
      q.e.addScaledVector(q.w, dt);
    }
    for (let i = debris.length - 1; i >= 0; i--) {
      const d = debris[i];
      d.t += dt;
      d.v.y -= 12 * dt;
      d.m.position.addScaledVector(d.v, dt);
      const floor = d.floor + Math.max(0.2, d.rad * 0.45);
      if (d.m.position.y < floor) { d.m.position.y = floor; d.v.y *= -0.35; d.v.x *= 0.7; d.v.z *= 0.7; }
      d.m.rotation.x += d.w.x * dt; d.m.rotation.y += d.w.y * dt; d.m.rotation.z += d.w.z * dt;
      if (d.t > 1.1) d.fade *= Math.max(0.01, 1 - dt * 4);
      if (d.t > 1.7) { kit.scene.remove(d.m); debris.splice(i, 1); }
    }
  }

  function frameDebris(nearScale) {
    scraps.forEach((q, i) => {
      const sc = q.s * Math.min(1, (1.6 - q.t) * 3) * nearScale(q.p, 0.2, 0.2);
      sm.compose(q.p, sq.setFromEuler(se.set(q.e.x, q.e.y, q.e.z)), ss.setScalar(Math.max(0.001, sc)));
      scrapFill.setMatrixAt(i, sm);
      scrapHull.setMatrixAt(i, sm);
      scrapFill.setColorAt(i, q.c);
    });
    scrapFill.count = scrapHull.count = scraps.length;
    scrapFill.visible = scrapHull.visible = scraps.length > 0;
    scrapFill.instanceMatrix.needsUpdate = scrapHull.instanceMatrix.needsUpdate = true;
    scrapFill.instanceColor.needsUpdate = true;
    for (const d of debris) {
      const sc = d.fade * nearScale(d.m.position, d.rad, 0.2);
      d.m.visible = sc > 0.02;
      d.m.scale.setScalar(Math.max(0.01, sc));
    }
  }

  function reset() {
    debris.forEach((d) => kit.scene.remove(d.m));
    debris.length = 0;
    zaps.length = 0;
    booms.length = 0;
    scraps.length = 0;
    scrapFill.count = scrapHull.count = 0;
    scrapFill.visible = scrapHull.visible = false;
    Object.assign(stats, { zaps: 0, maxLink: 0, booms: 0, killed: 0, pops: 0, unjams: 0, chains: 0, lastZap: [] });
  }

  return { setDetail, slotY, toWorld, toLocal, addBall, clearBalls, setChain, colorsOf, hasColor, isStunned, aliveColors, pickColor, genChain, runOf, simulate, popRun, killRobot, insertBall, testProjectile, update, frameDebris, reset, stats, pending: () => zaps.length + booms.length, armBomb };
}
