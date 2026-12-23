import * as THREE from 'three';
import { PALETTE } from './config.js';
import { t } from './i18n.js';
import { glassV, toon, Builder, inkGroup, vcMat } from './style.js';
import { createBossModel } from './boss-model.js';
import { SP } from './chain.js';

const PI = Math.PI;
const clamp = THREE.MathUtils.clamp;
const HOME_Z = -14.5;
const SCALE = 1.16;

export function createBoss(G) {
  const { kit, world, fx, sfx, chain } = G;
  const tv = new THREE.Vector3(), tv2 = new THREE.Vector3();
  const capGeo = new THREE.CylinderGeometry(0.19, 0.19, 1, 12, 1, true);
  const ringGeo = new THREE.TorusGeometry(0.19, 0.04, 5, 12).rotateX(PI / 2);
  const ringMat = toon({ color: 0x2a2a34 });
  const lampGeo = new THREE.SphereGeometry(0.12, 8, 6), lampRim = new THREE.SphereGeometry(0.155, 8, 6);
  const lampOn = new THREE.MeshBasicMaterial({ color: 0xfff04a, fog: false }), lampLast = new THREE.MeshBasicMaterial({ color: 0xff3a2a, fog: false });
  const lampOff = new THREE.MeshBasicMaterial({ color: 0x3a3440, fog: false }), lampInk = new THREE.MeshBasicMaterial({ color: 0x14101f, side: THREE.BackSide, fog: false });
  const wMat = vcMat();
  const prop = (fn) => { const b = new Builder(); fn(b); const g = inkGroup(b.build(), wMat); return g; };
  const scrapProp = prop((b) => {
    [[0, 0, 0, 1.5], [0.7, 0.3, 0.3, 0.9], [-0.6, 0.4, -0.2, 1.0]].forEach(([x, y, z, s], i) => b.add(new THREE.DodecahedronGeometry(s * 0.7), [0xa8452e, 0x4f8a8b, 0x7d8088][i], { p: [x, y, z], rust: 0.8, seed: i, jit: 0.2 }));
  });
  const carProp = prop((b) => {
    b.add(new THREE.BoxGeometry(2.2, 0.6, 1.1), 0xd9a441, { p: [0, 0, 0], rust: 0.6 });
    b.add(new THREE.BoxGeometry(1.1, 0.5, 1.0), 0xa8452e, { p: [-0.15, 0.55, 0], rust: 0.6 });
    [-0.7, 0.7].forEach((x) => [-0.58, 0.58].forEach((z) => b.add(new THREE.CylinderGeometry(0.28, 0.28, 0.2, 9).rotateX(PI / 2), 0x2a2a34, { p: [x, -0.3, z] })));
  });
  const shellProp = prop((b) => {
    b.add(new THREE.SphereGeometry(0.45, 10, 8), 0x2b2d42, {});
    b.add(new THREE.TorusGeometry(0.46, 0.07, 5, 14), 0xff6b35, {});
  });

  let model = null, block = null, ox = 0, oz = HOME_Z;
  const st = { active: false, mini: false, rank: 1, spent: 0, stage: 1, t: 0, dead: false, dying: 0, next: 0, attackT: 0, attackI: 0, minionT: 0, shotT: 0, mortarT: 0, palette: [0, 1, 3], armAim: 0, armSlam: 0 };
  const stats = { attacks: {}, shots: 0, mortars: 0, ripped: 0, cannonsDown: 0, minions: 0 };
  let parts = [], plates = [], flying = [], falling = [];
  let nextId = 900;
  const COLS = { cannon: [3, 4], lock: [3, 3], core: [4, 5] };
  const chargesOf = (kind) => {
    const n = Math.max(1, Math.round(kit.cfg.game.bossCharges));
    if (st.mini) return Math.min(3, 1 + Math.floor((st.rank - 1) / 2));
    return kind === 'lock' ? Math.max(1, n - 1) : n;
  };
  const colLen = (kind) => COLS[kind][st.mini ? 1 : 0];

  function column(n) {
    const out = [];
    let pool = st.palette;
    if (!st.mini) pool = st.pair;
    for (let i = 0; i < n; i++) {
      const ok = pool.filter((c) => !(i >= 2 && out[i - 1] === c && out[i - 2] === c));
      out.push(kit.pick(ok));
    }
    if (new Set(out).size < 2) out[n - 1] = pool.find((c) => c !== out[0]);
    return out;
  }

  function mkPart(kind, anchor, sc, onGone, onBreak) {
    const g = new THREE.Group();
    g.scale.setScalar(sc);
    anchor.getWorldPosition(g.position);
    const body = new THREE.Group(), cap = new THREE.Group(), head = new THREE.Object3D();
    const glass = new THREE.Mesh(capGeo, glassV);
    glass.renderOrder = 2;
    const rb = new THREE.Mesh(ringGeo, ringMat);
    cap.add(glass, rb);
    const rig = {
      body, cap, head, parts: [], sparkT: 0, capZ: 0, len: 0, variant: kind,
      setLen(n, sp, snap) {
        const target = Math.max(0.5, n);
        rig.len = snap || !rig.len ? target : rig.len + (target - rig.len) * 0.3;
        glass.scale.set(1, rig.len * sp + 0.06, 1);
        glass.position.y = ((rig.len - 1) * sp) / 2;
        rb.position.y = -sp * 0.5 - 0.02;
        head.position.y = rig.len * sp;
      },
      setState() {},
      animate() {},
    };
    g.add(body, cap, head);
    const max = chargesOf(kind);
    const r = { id: nextId++, type: 'part', kind, g, rig, base: 0, cz: 0, sc, chain: [], speed: 0, kv: { x: 0, z: 0 }, stun: 0, phase: 0, stunned: false, wasStunned: false, blink: -1, pvIdx: -1, spawnT: 1, mode: 'part', ready: false, anchor, onGone, onBreak, charges: max, max, full: colLen(kind), reloadT: 0, lamps: [], noHit: false };
    const lamps = new THREE.Group();
    lamps.position.set(0, -SP * 0.95, 0.6);
    for (let i = 0; i < max; i++) {
      const m = new THREE.Mesh(lampGeo, lampOn);
      m.position.x = (i - (max - 1) / 2) * 0.34;
      m.add(new THREE.Mesh(lampRim, lampInk));
      lamps.add(m);
      r.lamps.push(m);
    }
    g.add(lamps);
    r.onEmpty = () => spend(r);
    r.onDrop = null;
    column(r.full).forEach((c, i) => r.chain.push(chain.addBall(r, c, i)));
    r.centre = (out) => out.set(r.g.position.x, r.g.position.y + (Math.max(1, r.chain.length) - 1) * SP * sc * 0.5, r.g.position.z + 0.1);
    kit.add(g);
    G.robots.push(r);
    parts.push(r);
    paintLamps(r);
    rig.setLen(r.full, SP, true);
    return r;
  }

  function paintLamps(r) {
    r.lamps.forEach((m, i) => { m.material = i < r.charges ? (r.charges === 1 && r.max > 1 ? lampLast : lampOn) : lampOff; });
  }

  function spend(r) {
    if (r.dead || r.reloadT > 0 || r.charges <= 0) return;
    if (r.kind === 'core' && r.charges === 1) return;
    r.charges--;
    st.spent++;
    paintLamps(r);
    r.react = null;
    r.lamps[r.charges].getWorldPosition(tv2);
    kit.burst(tv2, 0xfff04a, 14, 5, 0.14);
    r.noHit = true;
    const gone = r.charges <= 0;
    if (!gone) r.reloadT = 0.55;
    G.stutter.hit('part', {
      obj: r.holder ?? r.g, keep: true,
      finish: () => {
        if (r.dead) return;
        if (gone) { r.onGone(r); return; }
        r.centre(tv2);
        boomAt(tv2, st.mini ? 0.5 : 0.65);
        r.onBreak?.(r);
        sfx.break();
        kit.popText(t('chargeLeft', r.charges), r.centre(tv2).setY(tv2.y + 1.1), r.charges === 1 ? '#ff5a3a' : '#ffd23d', 1.1, 4);
      },
    });
    if (!gone) { G.addScore(8); G.meter.add(10); }
  }

  function reload(r, dt) {
    if (r.reloadT <= 0) return;
    r.reloadT -= dt;
    if (r.reloadT > 0) return;
    r.noHit = false;
    chain.clearBalls(r);
    column(r.full).forEach((c, i) => {
      const it = chain.addBall(r, c, i);
      it.m.position.y += 1.2 + i * 0.25;
      r.chain.push(it);
    });
    kit.punch(r.g, 0.08, 0.18);
    sfx.clank();
  }

  function shards(anchor, side, n) {
    anchor.getWorldPosition(tv2);
    for (let i = 0; i < n; i++) {
      const m = scrapProp.clone();
      m.scale.setScalar(0.22 + Math.random() * 0.2);
      m.position.set(tv2.x + (Math.random() - 0.5) * 1.6, tv2.y + 1.5 + Math.random() * 2, tv2.z + 0.6);
      kit.add(m);
      flying.push({ m, v: new THREE.Vector3(side * (1 + Math.random() * 4), 3 + Math.random() * 4, 1 + Math.random() * 4), w: new THREE.Vector3(Math.random() * 8 - 4, Math.random() * 8 - 4, Math.random() * 8 - 4), t: 0 });
    }
  }

  function removePart(r) {
    r.dead = true;
    const i = G.robots.indexOf(r);
    if (i >= 0) G.robots.splice(i, 1);
    chain.clearBalls(r);
    kit.scene.remove(r.g);
    parts = parts.filter((p) => p !== r);
  }

  function boomAt(pos, big = 1) {
    fx.pop(pos, 0xff9a3a, t('boomWord'), 1.6 * big, 0.55, 3);
    fx.puff(pos, 'smoke', Math.round(5 * big), 2 * big, 1.4);
    fx.confetti(pos, 0xff9a3a, Math.round(26 * big));
    kit.burst(pos, 0xffd23d, Math.round(30 * big), 9 * big, 0.3);
    kit.burst(pos, 0xff4a1a, Math.round(22 * big), 6 * big, 0.35);
    kit.shake(0.35 * big, 0.35);
    kit.flash('#ff9a3a', 0.14, 0.25 * big);
    sfx.boom();
  }

  function detach(obj, v, spin) {
    kit.scene.attach(obj);
    flying.push({ m: obj, v, w: spin, t: 0 });
  }

  function cannonBreak(c, r) {
    const k = r.max - r.charges;
    c.g.rotation.z = -c.side * 0.07 * k;
    c.g.rotation.x = 0.05 * k;
    c.g.position.y = -0.22 * k;
    c.damage = k;
    shards(c.col, c.side, 3);
  }

  function cannonDown(c, r) {
    removePart(r);
    c.alive = false;
    stats.cannonsDown++;
    c.g.getWorldPosition(tv);
    tv.y += 4.6;
    boomAt(tv, 1.2);
    G.addScore(25);
    G.meter.add(24);
    kit.popText(t('cannonDown'), tv, '#ffd23d', 1.4, 4);
    c.glow.visible = false;
    detach(c.g, new THREE.Vector3(c.side * 1.5, 4, 3.5), new THREE.Vector3(1.6, 0, -c.side * 1.2));
    if (model.cannons.every((q) => !q.alive)) st.next = st.mini ? 1.6 : 1.0;
  }

  function lockBreak(p, r) {
    const k = ++p.hits;
    p.m.shake.rotation.z = p.m.side * -0.035 * k;
    p.m.shake.position.y = -0.09 * k;
    p.m.shake.position.z = 0.05 * k;
    shards(r.anchor, p.m.side, 2);
  }

  function lockDown(p, r) {
    removePart(r);
    p.locks--;
    r.anchor.getWorldPosition(tv);
    boomAt(tv, 0.6);
    lockBreak(p, r);
    G.addScore(10);
    G.meter.add(14);
    if (p.locks > 0) return;
    p.open = 0.001;
    sfx.stun();
    p.m.centre.getWorldPosition(tv);
    kit.popText(t('plateLoose'), tv, '#ffcc33', 1.6, 4);
    p.target = plateTarget(p);
  }

  function plateTarget(p) {
    const obj = {
      id: nextId++, type: 'part', kind: 'plate', g: new THREE.Group(), base: 0, chain: [], dead: false, stunned: true, blink: 1,
      rig: { body: p.m.shake, parts: [], setState() {} },
      centre: (out) => p.m.centre.getWorldPosition(out),
      onRip: (dir) => {
        obj.dead = true;
        p.target = null;
        p.gone = true;
        stats.ripped++;
        p.m.centre.getWorldPosition(tv);
        boomAt(tv, 1);
        kit.popText(t('plateRipped'), tv, '#ffcc33', 1.3, 4);
        sfx.break();
        fx.pop(tv, 0xffcf3f, t('powWord'), 1.8, 0.6, 4);
        p.m.shake.position.set(0, 0, 0);
        p.m.shake.rotation.set(0, 0, 0);
        detach(p.m.g, new THREE.Vector3(p.m.side * 5 - dir.x * 2, 6, 5), new THREE.Vector3(3, p.m.side * 2, p.m.side * 2));
        if (plates.every((q) => q.gone)) st.next = st.mini ? 1.6 : 1.0;
      },
    };
    return obj;
  }

  function coreCheck(core) {
    const a = chain.colorsOf(core);
    const ready = core.charges === 1 && core.reloadT <= 0 && a.every((c) => c === a[0]);
    if (ready && !core.ready) {
      kit.popText(t('coreOpen'), core.centre(tv), '#ff6b35', 1.8, 4);
      kit.flash('#ffcc33', 0.2, 0.3);
    }
    core.ready = ready;
  }

  function die() {
    if (st.dead) return;
    st.dead = true;
    st.dying = 3.2;
    const core = parts.find((p) => p.kind === 'core');
    if (core) removePart(core);
    if (st.mini) parts.slice().forEach(removePart);
    else G.robots.slice().forEach((r) => chain.killRobot(r));
    G.zones.reset();
    G.enemies.shots.forEach((s) => kit.scene.remove(s.m));
    G.enemies.shots.length = 0;
    model.core.getWorldPosition(tv);
    tv.z += 1;
    boomAt(tv, 2);
    if (!G.cine) fx.pop(tv, 0xffcf3f, 'K.O.!', 4, 1.6, 6);
    sfx.break();
    kit.flash('#ffffff', G.cine ? 0.18 : 0.5, G.cine ? 0.5 : 0.7);
    G.flow.slowMo(0.3, st.mini ? 3.0 : 2.0);
    G.addScore(200);
  }

  function startStage(n) {
    st.stage = n;
    st.pair = st.palette.filter((_, i) => i !== (n - 1) % st.palette.length);
    if (!st.mini) G.flow.stage = n;
    st.attackT = 2.6;
    st.attackI = 0;
    st.minionT = n === 1 ? 6 : 2.5;
    st.shotT = 3;
    st.mortarT = 8;
    st.rest = 0;
    st.next = 0;
    if (n === 1) {
      model.cannons.forEach((c) => {
        c.alive = true;
        c.damage = 0;
        c.part = mkPart('cannon', c.col, 2.2, (q) => cannonDown(c, q), (q) => cannonBreak(c, q));
        c.part.holder = c.g;
      });
    } else if (n === 2) {
      model.cannons.forEach((c) => { c.alive = false; c.g.visible = false; });
      plates = model.plates.map((m) => {
        const p = { m, locks: m.cols.length, hits: 0, open: 0, gone: false, target: null };
        m.cols.forEach((col) => { mkPart('lock', col, 2, (q) => lockDown(p, q), (q) => lockBreak(p, q)).holder = m.shake; });
        return p;
      });
    } else {
      model.cannons.forEach((c) => { c.alive = false; c.g.visible = false; });
      model.plates.forEach((m) => { if (m.g.parent === model.root) m.g.visible = false; });
      plates.forEach((p) => { p.gone = true; });
      const core = mkPart('core', model.coreCol, 1.65, () => {}, () => { shards(model.coreCol, Math.random() < 0.5 ? -1 : 1, 5); kit.flash('#ff6a1a', 0.16, 0.3); });
      core.onRip = () => die();
    }
    if (n > 1 && !st.mini) {
      while (G.heal());
      G.rainbow.bossCrate();
      model.core.getWorldPosition(tv);
      tv.y += 3.5;
      tv.z += 1.5;
      fx.pop(tv, 0xff6b35, t('stageWord', n), 3, 1.1, 5);
    }
    if (!st.mini) {
      kit.message(t('bossStage', n));
      G.flow.messageFor(1.6);
    }
    sfx.warn();
  }

  function build(stage = 1, opts = {}) {
    clear();
    ox = opts.x ?? 0;
    oz = opts.z ?? HOME_Z;
    st.mini = !!opts.mini;
    st.rank = opts.rank ?? 1;
    st.spent = 0;
    model = createBossModel(kit.scene);
    model.root.position.set(ox, 0, oz);
    model.root.scale.setScalar(SCALE);
    model.root.updateMatrixWorld(true);
    if (st.mini) {
      block = { kind: 'boss', id: 400, x: ox, z: oz, w: 10.4, d: 4.6, y: 0, h: 3.9, x0: ox - 5.2, x1: ox + 5.2, z0: oz - 2.3, z1: oz + 2.3, bot: 0, top: 3.9 };
      world.solids.push(block);
      world.pushOutBody(G.player);
    }
    Object.assign(st, { active: true, dead: false, dying: 0, t: 0, armAim: 0, armSlam: 0 });
    Object.assign(stats, { attacks: {}, shots: 0, mortars: 0, ripped: 0, cannonsDown: 0, minions: 0 });
    const idx = [0, 1, 2, 3, 4];
    for (let i = 4; i > 0; i--) { const j = kit.randInt(0, i); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    st.palette = idx.slice(0, 3);
    startStage(stage);
  }

  function clear() {
    parts.slice().forEach(removePart);
    plates = [];
    falling.forEach((f) => kit.scene.remove(f));
    falling = [];
    flying.forEach((f) => kit.scene.remove(f.m));
    flying = [];
    if (model) {
      kit.scene.remove(model.root);
      model.root.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
      model = null;
    }
    if (block) {
      const i = world.solids.indexOf(block);
      if (i >= 0) world.solids.splice(i, 1);
      block = null;
    }
    st.active = false;
    st.dead = false;
  }

  function lob(from, c) {
    const p = G.player;
    const dist = Math.hypot(p.x - from.x, p.z - from.z);
    const T = clamp(dist / 13, 0.9, 1.8);
    const v = new THREE.Vector3((p.x + p.vx * T * 0.3 - from.x) / T, (p.y + 1.1 - from.y) / T + 6 * T, (p.z + p.vz * T * 0.3 - from.z) / T);
    G.enemies.spawnShot(from, v, c).boss = true;
    stats.shots++;
  }

  function dropProp(src, x, z, time, scale = 1) {
    const m = src.clone();
    m.scale.setScalar(scale);
    m.position.set(x, 16, z);
    m.rotation.set(Math.random(), Math.random() * 6, Math.random());
    kit.add(m);
    falling.push(m);
    return m;
  }

  function land(m, x, z, r) {
    kit.scene.remove(m);
    falling = falling.filter((f) => f !== m);
    tv.set(x, 0.3, z);
    fx.puff(tv, 'dust', 4, r * 0.55, 0.8);
    kit.burst(tv, 0xffb040, 16, 6, 0.2);
    kit.burst(tv, 0xdde6f5, 10, 5, 0.16);
    kit.shake(0.2, 0.22);
    sfx.slam();
  }

  function attack(name) {
    if (!st.active || st.dead) return false;
    const g = kit.cfg.game;
    const p = G.player;
    const slack = st.mini ? -Math.min(0.8, Math.max(0, 0.2 * (st.rank - 2))) : 0;
    stats.attacks[name] = (stats.attacks[name] ?? 0) + 1;
    sfx.warn();
    const drop = (src, x, z, r, extra = {}) => {
      let m = null;
      G.zones.add({
        shape: 'circle', x, z, r, time: g.zoneTime + slack, ...extra,
        onTick: (u) => {
          if (u > 0.55) {
            if (!m) m = dropProp(src, x, z, 0, src === carProp ? 1 : r * 0.55);
            m.position.y = Math.max(0.6, 16 * (1 - ((u - 0.55) / 0.45) ** 2));
          }
        },
        onHit: () => { if (m) land(m, x, z, r); },
        onCancel: () => { if (m) { kit.scene.remove(m); falling = falling.filter((f) => f !== m); } },
      });
    };
    const lim = world.A - 2;
    if (name === 'magnet') {
      st.armAim = Math.atan2(p.x - ox, p.z - (oz - 1.3));
      st.armSlam = g.zoneTime + slack;
      drop(scrapProp, clamp(p.x, -lim, lim), clamp(p.z, -lim, lim), g.zoneRadius);
    } else if (name === 'strip') {
      const sz = oz + 2.6;
      const angle = Math.atan2(p.x - ox, p.z - sz);
      st.armAim = angle;
      st.armSlam = g.zoneTime + 0.1 + slack;
      G.zones.add({
        shape: 'rect', x: ox, z: sz, angle, w: 3.6, len: 36, time: g.zoneTime + 0.1 + slack,
        onHit: () => {
          for (let d = 3; d < 32; d += 4) {
            tv.set(ox + Math.sin(angle) * d, 0.3, sz + Math.cos(angle) * d);
            if (Math.abs(tv.x) > world.A || Math.abs(tv.z) > world.A) break;
            fx.puff(tv, 'dust', 2, 1.3, 1.1);
            kit.burst(tv, 0xffb040, 8, 6, 0.2);
          }
          kit.shake(0.35, 0.3);
          sfx.slam();
        },
      });
    } else if (name === 'cars') {
      const base = kit.randRange(0, PI * 2);
      drop(carProp, clamp(p.x, -lim, lim), clamp(p.z, -lim, lim), 2.2, { time: g.zoneTime + 0.1 + slack });
      for (let k = 0; k < 4; k++) {
        const a = base + (k * PI) / 2;
        drop(carProp, clamp(p.x + Math.sin(a) * 5, -lim, lim), clamp(p.z + Math.cos(a) * 5, -lim, lim), 2.2, { delay: 0.12 * (k + 1), time: g.zoneTime + 0.1 + slack });
      }
    } else if (name === 'mortar') {
      const x = clamp(p.x + p.vx * 0.35, -lim, lim), z = clamp(p.z + p.vz * 0.35, -lim, lim);
      const c = model.cannons[1];
      const from = c.muzzle.getWorldPosition(new THREE.Vector3());
      const m = shellProp.clone();
      kit.add(m);
      falling.push(m);
      stats.mortars++;
      G.zones.add({
        shape: 'circle', x, z, r: 2.4, time: g.zoneTime + 0.35 + slack,
        onTick: (u) => { m.position.set(from.x + (x - from.x) * u, from.y * (1 - u) + 0.4 + Math.sin(u * PI) * 6, from.z + (z - from.z) * u); },
        onHit: () => { land(m, x, z, 2.4); },
        onCancel: () => { kit.scene.remove(m); },
      });
      fx.puff(from, 'smoke', 3, 1.2, 0.8);
      sfx.throw();
    }
    return true;
  }

  const pace = () => (st.mini ? Math.max(1.1, 2.4 - 0.4 * st.rank) : 1);
  const busy = () => G.zones.list.length > 0 || G.enemies.shots.some((s) => s.boss);

  function minion() {
    const spots = [[-17, -6], [17, -6], [-17, 12], [17, 12]].filter(([x, z]) => Math.hypot(x - G.player.x, z - G.player.z) > 9);
    const [x, z] = spots.length ? kit.pick(spots) : [-17, -6];
    const same = kit.chance(0.3);
    const c0 = (st.mini ? st.palette : st.pair)[0];
    const cols = same ? [c0, c0] : column(3);
    const r = G.enemies.make('walker', { x, z }, cols, {});
    r.speed = kit.cfg.game.robotSpeed * 1.15;
    r.minion = true;
    stats.minions++;
  }

  function onMinion(r) {
    G.dash.charges = Math.min(kit.cfg.game.dashCharges, G.dash.charges + 1);
    tv.set(r.g.position.x, r.g.position.y + 1.4, r.g.position.z);
    G.spawnAmmo(tv, 2);
  }

  const targets = () => (st.active && !st.dead ? plates.filter((p) => p.target).map((p) => p.target) : []);

  function place() {
    for (const r of parts) {
      r.anchor.getWorldPosition(r.g.position);
      r.g.rotation.y = clamp(Math.atan2(G.player.x - r.g.position.x, G.player.z - r.g.position.z), -0.8, 0.8);
    }
  }

  function update(dt) {
    if (!st.active) return;
    st.t += dt;
    const g = kit.cfg.game;
    if (st.dead) {
      if (st.dying > 0) {
        const was = st.dying;
        st.dying -= dt;
        if (was > 1.7 && st.dying <= 1.7) {
          tv.set(ox, G.cine ? 10.5 : 6.5, oz + 4);
          fx.pop(tv, 0xffcf3f, 'K.O.!', G.cine ? 3.6 : 5, 1.6, 6);
          boomAt(tv, G.cine ? 0.8 : 1.6);
        }
        if (!st.mini && st.dying < 3.05 && st.dying > 1.6) {
          const p = G.player, k = 1 - Math.exp(-7 * dt);
          p.x += (ox - p.x) * k;
          p.z += (3 - p.z) * k;
          p.vx = p.vz = 0;
          G.look.yaw += (Math.atan2(p.x - ox, p.z - oz) - G.look.yaw) * k;
          G.look.pitch += (0.2 - G.look.pitch) * k;
        }
        if (Math.random() < dt * (G.cine ? 5 : 14)) {
          const sd = G.cine ? (Math.random() < 0.5 ? -1 : 1) * (2.5 + Math.random() * 2.5) : (Math.random() - 0.5) * 8;
          tv.set(ox + sd, 1 + Math.random() * 7, oz + 2.2);
          boomAt(tv, G.cine ? 0.45 : 0.7);
        }
      }
      return;
    }
    place();
    parts.forEach((r) => reload(r, dt));
    const core = parts.find((p) => p.kind === 'core');
    if (core) coreCheck(core);
    if (st.next > 0) {
      st.next -= dt;
      if (st.next <= 0) { if (st.mini) die(); else startStage(st.stage + 1); }
      return;
    }
    if (G.frozen) return;
    if (st.mini && Math.hypot(G.player.x - ox, G.player.z - oz) > 32) return;
    st.rest = busy() ? 0 : st.rest + dt;
    const due = [];
    st.attackT -= dt;
    if (!(core && core.ready)) due.push({ t: st.attackT, run: () => {
      const seq = st.stage === 1 ? ['magnet'] : st.stage === 2 ? ['strip', 'magnet'] : ['cars', 'strip', 'magnet'];
      attack(seq[st.attackI++ % seq.length]);
      st.attackT = g.bossAttackEvery * [1.1, 1, 0.95][st.stage - 1] * (st.mini ? 0.6 * pace() : 1);
    } });
    if (st.stage === 1) {
      const [left, right] = model.cannons;
      if (left.alive) {
        st.shotT -= dt;
        const glow = st.rest >= 0.3 ? Math.max(st.shotT, 1 - st.rest) : 9;
        left.glow.visible = glow < 0.7;
        left.glow.scale.setScalar(Math.max(0.2, 1.4 - glow * 1.4));
        due.push({ t: st.shotT, run: () => {
          const cols = chain.colorsOf(left.part);
          lob(left.muzzle.getWorldPosition(tv2), cols.length ? cols[cols.length - 1] : st.palette[0]);
          st.shotT = g.bossShotEvery * pace();
        } });
      } else left.glow.visible = false;
      if (right.alive && !(st.mini && st.rank < 2)) {
        st.mortarT -= dt;
        const glow = st.rest >= 0.3 ? Math.max(st.mortarT, 1 - st.rest) : 9;
        right.glow.visible = glow < 0.7;
        right.glow.scale.setScalar(Math.max(0.2, 1.4 - glow * 1.4));
        due.push({ t: st.mortarT, run: () => { attack('mortar'); st.mortarT = g.bossMortarEvery * pace(); } });
      } else right.glow.visible = false;
    }
    if (st.rest >= 1) {
      const next = due.filter((d) => d.t <= 0).sort((a, b) => a.t - b.t)[0];
      if (next) { next.run(); st.rest = 0; }
    }
    st.minionT -= dt;
    if (!st.mini && st.minionT <= 0) {
      if (G.robots.filter((r) => r.minion).length < (st.stage === 2 ? 1 : 2)) minion();
      st.minionT = g.minionEvery * (st.stage === 3 ? 0.8 : 1);
    }
  }

  function frame(dt) {
    if (!model) return;
    const clock = st.t;
    const hurtStage = st.dead ? 4 : st.stage;
    const idle = st.dead ? 0 : 1;
    model.turret.rotation.y += ((idle * clamp(Math.atan2(G.player.x - ox, G.player.z - oz), -0.45, 0.45)) - model.turret.rotation.y) * (1 - Math.exp(-3 * dt));
    model.turret.position.y = 3.4 + Math.sin(clock * 2.2) * 0.12 * idle;
    model.turret.rotation.z = (hurtStage >= 3 ? 0.09 + Math.sin(clock * 9) * 0.025 : Math.sin(clock * 1.3) * 0.015) * idle + (st.dead ? 0.35 : 0);
    model.turret.rotation.x = st.dead ? Math.min(0.7, (3.2 - Math.max(0, st.dying)) * 0.4) : 0;
    if (st.armSlam > 0) st.armSlam = Math.max(0, st.armSlam - dt);
    const wind = st.armSlam > 0 ? -0.22 : 0.06 + Math.sin(clock * 0.9) * 0.04;
    const slamNow = st.armSlam > 0 && st.armSlam < 0.18 ? 0.55 : wind;
    model.arm.rotation.x += ((st.dead ? 0.75 : slamNow) - model.arm.rotation.x) * (1 - Math.exp(-(slamNow > 0.3 ? 20 : 6) * dt));
    model.arm.rotation.y += (((st.armSlam > 0 ? st.armAim : Math.sin(clock * 0.5) * 0.5 * idle)) - model.arm.rotation.y) * (1 - Math.exp(-7 * dt));
    model.magnet.rotation.x = -model.arm.rotation.x + Math.sin(clock * 3) * 0.08;
    const blink = hurtStage >= 3 ? Math.floor(clock * 9) % 2 === 0 : false;
    model.mats.eye.color.setHex(st.dead ? 0x3a2030 : hurtStage === 1 ? 0xffd23d : hurtStage === 2 ? 0xff8a2a : blink ? 0xff2d4a : 0xffa0a0);
    model.eyes.forEach((e, i) => { e.scale.y = hurtStage === 2 && i === 0 ? 0.55 : st.armSlam > 0 ? 1.3 : 1; });
    model.beacon.rotation.y += dt * (st.armSlam > 0 ? 18 : 4) * idle;
    model.heart.scale.setScalar(1 + Math.sin(clock * (hurtStage >= 3 ? 9 : 4)) * 0.08 * idle);
    model.heart.scale.z *= 0.35;
    model.mats.core.color.setHex(st.dead ? 0x40202a : Math.floor(clock * 5) % 2 && hurtStage >= 3 ? 0xffd23d : 0xff6a1a);
    model.cracks.children.forEach((c) => { c.visible = hurtStage >= c.userData.stage; });
    if (st.dead) model.root.position.y = Math.max(-1.3, model.root.position.y - dt * 0.6);
    for (const r of parts) {
      const hurt = r.max - r.charges;
      if (hurt > 0 && Math.random() < dt * hurt * 4) {
        r.anchor.getWorldPosition(tv);
        tv.y += Math.random() * 1.5;
        fx.puff(tv, 'smoke', 1, 0.7, 1.1);
        kit.burst(tv, Math.random() < 0.5 ? 0xff6a1a : 0xffcf3f, 4, 4, 0.12);
      }
    }
    for (const p of plates) {
      if (p.gone || !p.open) continue;
      p.open = Math.min(1, p.open + dt * 2.5);
      const u = 1 - (1 - p.open) ** 3;
      p.m.g.rotation.y = p.m.side * 0.62 * u + Math.sin(clock * 9) * 0.025 * u;
      p.m.g.position.z = 2.3 + 0.35 * u;
      p.m.g.rotation.z = p.m.side * -0.07 * u;
      if (p.target && Math.random() < dt * 9) {
        p.m.centre.getWorldPosition(tv);
        tv.x += (Math.random() - 0.5) * 2.4;
        tv.y += (Math.random() - 0.5) * 2.4;
        kit.burst(tv, Math.random() < 0.5 ? 0x8ecae6 : 0xffcf3f, 4, 4, 0.14);
      }
    }
    if (!st.dead && hurtStage > 1 && Math.random() < dt * (hurtStage - 1) * 3.5) {
      const spot = kit.cfg.kit.particles ? [[-4.6, 4.4, 2], [4.6, 4.4, 2], [1.5, 7, 0], [-2, 3, 2.2]][Math.floor(Math.random() * (hurtStage === 2 ? 2 : 4))] : null;
      if (spot) {
        tv.set(ox + spot[0], spot[1], oz + spot[2]);
        fx.puff(tv, 'smoke', 1, 1.5, 1.8);
        kit.burst(tv, hurtStage >= 3 ? 0xff6a1a : 0xffcf3f, 3, 4, 0.14);
      }
    }
    for (let i = flying.length - 1; i >= 0; i--) {
      const f = flying[i];
      f.t += dt;
      f.v.y -= 11 * dt;
      f.m.position.addScaledVector(f.v, dt);
      f.m.rotation.x += f.w.x * dt; f.m.rotation.y += f.w.y * dt; f.m.rotation.z += f.w.z * dt;
      if (f.m.position.y < -0.4) { f.m.position.y = -0.4; f.v.set(f.v.x * 0.4, -f.v.y * 0.25, f.v.z * 0.4); f.w.multiplyScalar(0.4); }
      if (f.t > 1.5) f.m.scale.setScalar(Math.max(0.01, 1 - (f.t - 1.5) / 0.8));
      if (f.t > 2.3) { f.m.visible = false; kit.scene.remove(f.m); flying.splice(i, 1); }
    }
  }

  const fill = (p) => (p.charges > 0 ? (p.charges - 1 + (p.reloadT > 0 ? 1 : chain.colorsOf(p).length / p.full)) / p.max : 0);

  function bar() {
    if (!st.active) return null;
    const f = [1, 1, 1];
    for (let i = 0; i < st.stage - 1; i++) f[i] = 0;
    const of = (kind) => parts.filter((p) => p.kind === kind);
    let pips = [];
    if (st.stage === 1) {
      f[0] = of('cannon').reduce((n, p) => n + fill(p), 0) / 2;
      pips = model.cannons.map((c) => ({ n: c.alive ? c.part.charges : 0, max: chargesOf('cannon') }));
    } else if (st.stage === 2) {
      const locks = of('lock').reduce((n, p) => n + fill(p), 0) / 4;
      f[1] = 0.85 * locks + 0.075 * plates.filter((p) => !p.gone).length;
      pips = model.plates.flatMap((m) => m.cols.map((col) => ({ n: parts.find((p) => p.anchor === col)?.charges ?? 0, max: chargesOf('lock') })));
    } else {
      const core = of('core')[0];
      f[2] = st.dead || !core ? 0 : core.ready ? 0.07 : 0.1 + 0.9 * fill(core);
      pips = [{ n: core?.charges ?? 0, max: chargesOf('core') }];
    }
    if (st.mini && st.dead) return null;
    return { stage: st.stage, mini: st.mini, f: f.map((v) => clamp(v, 0, 1)), pips };
  }

  function lastStop(core) {
    G.stutter.hit('final', { obj: model.turret, keep: true });
    G.stutter.hit('final', { obj: core.g, keep: true });
  }

  function finale() {
    if (!model) return;
    model.core.getWorldPosition(tv);
    G.startCine(tv.clone(), ox, oz);
  }

  const info = () => ({ mini: st.mini, pos: [ox, oz], active: st.active, stage: st.stage, dead: st.dead, attackT: +st.attackT.toFixed(2), rank: st.rank, spent: st.spent, parts: parts.map((p) => ({ kind: p.kind, ready: p.ready, chain: p.chain.length, charges: p.charges, max: p.max })), plates: plates.map((p) => ({ locks: p.locks, gone: p.gone, ready: !!p.target })), ...stats });

  G.onMinion = onMinion;

  return { build, clear, update, frame, targets, bar, attack, die, finale, lastStop, info, state: st, get parts() { return parts; } };
}
