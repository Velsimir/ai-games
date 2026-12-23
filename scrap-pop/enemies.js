import * as THREE from 'three';
import { PALETTE, HEX } from './config.js';
import { t } from './i18n.js';
import { ballMats, ballHiMats, projMats, toon } from './style.js';
import { createRobotRig, createThrowerRig } from './robot-model.js';
import { createDroneRig, createDizzyStars } from './drone-model.js';
import { SP, BOMB } from './chain.js';

const clamp = THREE.MathUtils.clamp;
const SHOT_G = 12;

export function createEnemies(G) {
  const { kit, world, fx, sfx, chain } = G;
  const tv = new THREE.Vector3(), tv2 = new THREE.Vector3(), tv3 = new THREE.Vector3();
  const shots = [];
  const shotGeo = new THREE.SphereGeometry(0.26, 14, 10);
  const shotRing = new THREE.TorusGeometry(0.36, 0.035, 5, 18);
  const ringMat = toon({ color: 0x14101f, emissive: 0x14101f });
  const stats = { caught: 0, shotHits: 0, thrown: 0, dives: 0, diveHits: 0, crashes: 0, stuck: 0 };
  let nextId = 1;

  function make(type, pos, colors, opts = {}) {
    const S = G.S;
    const g = new THREE.Group();
    let rig, base, cz;
    if (type === 'drone') {
      rig = createDroneRig();
      base = 0; cz = 0;
    } else if (type === 'thrower') {
      rig = createThrowerRig(S, 1.1 * S);
      base = 1.1 * S; cz = 0.4 * S + 0.16;
    } else {
      const lenN = colors.length;
      const rv = Math.random();
      let variant = lenN <= 3 ? (rv < 0.6 ? 2 : rv < 0.8 ? 0 : 1) : lenN === 4 ? (rv < 0.34 ? 0 : rv < 0.67 ? 1 : 2) : (rv < 0.55 ? 1 : rv < 0.85 ? 0 : 2);
      if (G.forceVar !== null) variant = G.forceVar;
      base = 1.1 * S; cz = 0.4 * S + 0.16;
      rig = createRobotRig(S, base, variant, 1 + Math.floor(Math.random() * 99), Math.floor(Math.random() * 3));
    }
    rig.capZ = cz;
    g.add(rig.body, rig.cap);
    const zone = opts.zone ?? null;
    const y = pos.y ?? 0;
    g.position.set(pos.x, y, pos.z);
    const r = {
      id: nextId++, type, g, rig, base, cz, chain: [], speed: kit.cfg.game.robotSpeed, kv: { x: 0, z: 0 }, stun: 0, react: null, phase: Math.random() * 6,
      stunned: false, wasStunned: false, blink: -1, pvIdx: -1, flank: opts.flank ?? 0, zone, level: zone ? zone.top : y,
      mode: 'idle', mt: 0, cool: type === 'drone' ? kit.randRange(2, 3.5) : kit.randRange(1.5, 3), orbit: kit.randRange(0, 6.28), ball: null, ballC: 0,
      stuckT: 0, lx: pos.x, lz: pos.z, detour: null, detourT: 0, spawnT: opts.instant ? 1 : 0,
    };
    colors.forEach((c, i) => r.chain.push(chain.addBall(r, c, i)));
    r.stunned = chain.isStunned(r);
    kit.add(g);
    G.robots.push(r);
    rig.setLen(colors.length, SP, true);
    if (!opts.instant) {
      sfx.spawn();
      g.scale.setScalar(0.05);
      tv.set(pos.x, y + 0.1, pos.z);
      fx.puff(tv, 'dust', 4, 1.2, 1.4);
    }
    return r;
  }

  const far = (x, z, min) => G.robots.every((r) => Math.hypot(r.g.position.x - x, r.g.position.z - z) > min);

  function groundSpot(theta) {
    const g = kit.cfg.game;
    const A = world.A, p = G.player;
    for (let k = 0; k < 40; k++) {
      const a = theta + (k ? kit.randRange(-0.9, 0.9) : 0);
      const d = k < 30 ? kit.randRange(g.spawnMinDist, g.spawnMinDist + 8) : kit.randRange(5, A);
      let x = p.x + Math.sin(a) * d, z = p.z + Math.cos(a) * d;
      if (k >= 30) { x = kit.randRange(-A + 2, A - 2); z = kit.randRange(-A + 2, A - 2); }
      if (g.spawnMode === 'front') { x = kit.randRange(-A + 2, A - 2); z = kit.randRange(-A + 1.5, -A + 6); }
      if (world.clearOf(x, z, 0, 1.1) && far(x, z, 2.6) && Math.hypot(x - p.x, z - p.z) > 6) return { x, z, y: 0 };
    }
    return { x: 0, z: -A / 2, y: 0 };
  }

  function highSpot() {
    const p = G.player;
    const list = world.spawns.filter((s) => Math.hypot(s.x - p.x, s.z - p.z) > 8 && far(s.x, s.z, 2));
    if (!list.length) return null;
    const s = kit.pick(list);
    const zone = world.support(s.x, s.z, s.y + 0.3, 0.1).solid;
    return zone ? { x: s.x, z: s.z, y: zone.top, zone } : null;
  }

  function spawnWave(wave) {
    const g = kit.cfg.game;
    const w = world.map.waves;
    const n = kit.randInt(g.waveMin, Math.max(g.waveMin, g.waveMax));
    const nd = g.drones === 'on' ? w.drones + (wave >= 3 ? 1 : 0) * w.drones : 0;
    const nt = g.throwers === 'on' ? w.throwers + (wave >= 4 ? 1 : 0) * w.throwers : 0;
    const base = kit.randRange(0, Math.PI * 2);
    const speed = () => g.robotSpeed * (1 + g.waveSpeedGrowth * (wave - 1)) * kit.randRange(0.85, 1.15);
    let bombs = 0;
    const walkers = Math.max(1, n - nt - (nd ? 1 : 0));
    for (let i = 0; i < walkers + nt; i++) {
      const thrower = i >= walkers;
      const high = w.high && (i === 0 || (thrower && kit.chance(0.5))) ? highSpot() : null;
      const p = high ?? groundSpot(base + (i / (walkers + nt)) * Math.PI * 2);
      const bomb = !thrower && w.bombChance > 0 && (kit.chance(w.bombChance) || (i === walkers - 1 && !bombs));
      if (bomb) bombs++;
      const r = make(thrower ? 'thrower' : 'walker', p, chain.genChain(undefined, bomb), { zone: high?.zone, flank: (i % 2 ? 1 : -1) * kit.randRange(0.75, 1.15) });
      r.speed = speed();
    }
    for (let i = 0; i < nd; i++) {
      const p = groundSpot(base + Math.PI / 3 + i * 2);
      const r = make('drone', { x: p.x, y: 6, z: p.z }, chain.genChain(kit.randInt(2, 3)));
      r.speed = speed();
    }
  }

  function moveWalker(r, dt, dist) {
    const g = kit.cfg.game;
    const pos = r.g.position, p = G.player;
    if (r.stun > 0) r.stun -= dt;
    else if (!r.stunned) {
      let tx = p.x, tz = p.z, speed = r.speed;
      if (r.type === 'thrower') {
        const same = Math.abs(p.y - pos.y) < 2.5;
        const inX = (pos.x - p.x) / (dist || 1), inZ = (pos.z - p.z) / (dist || 1);
        if (dist < g.throwerMin && same) { tx = pos.x + inX * 4 - inZ * 2; tz = pos.z + inZ * 4 + inX * 2; }
        else if (dist < g.throwerMax) { const s = r.id % 2 ? 1 : -1; tx = pos.x - inZ * 3 * s; tz = pos.z + inX * 3 * s; speed *= 0.45; }
        if (r.mode === 'wind') speed = 0;
      }
      if (r.zone) {
        const z = r.zone, m = Math.min(0.75, z.w / 2 - 0.05, z.d / 2 - 0.05);
        tx = clamp(tx, z.x0 + m, z.x1 - m); tz = clamp(tz, z.z0 + m, z.z1 - m);
      }
      let wp = { x: tx, z: tz };
      let direct = true;
      if (!r.zone) {
        if (r.detourT > 0) { r.detourT -= dt; wp = r.detour; direct = false; }
        else {
          const s = world.steer(pos, wp, r.level, 0.75);
          direct = s === wp;
          wp = s;
        }
      }
      const dx = wp.x - pos.x, dz = wp.z - pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.15) {
        const off = direct && r.type === 'walker' && !r.zone ? r.flank * g.flank * clamp((dist - 2.5) / 8, 0, 1) : 0;
        const c = Math.cos(off), sn = Math.sin(off);
        const ux = dx / d, uz = dz / d;
        pos.x += (ux * c - uz * sn) * speed * dt;
        pos.z += (ux * sn + uz * c) * speed * dt;
      }
    }
    pos.x += r.kv.x * dt; pos.z += r.kv.z * dt;
    const k = Math.max(0, 1 - 4 * dt);
    r.kv.x *= k; r.kv.z *= k;
    for (const o of G.robots) {
      if (o === r || o.type === 'drone' || o.type === 'part' || Math.abs(o.g.position.y - pos.y) > 1.5) continue;
      const ox = pos.x - o.g.position.x, oz = pos.z - o.g.position.z;
      const od = Math.hypot(ox, oz);
      if (od < 2 && od > 1e-4) { const push = o.stunned ? 1 : 0.5; if (!r.stunned) { pos.x += (ox / od) * (2 - od) * push * 0.5; pos.z += (oz / od) * (2 - od) * push * 0.5; } }
    }
    world.pushOutBot(pos, r.level, r.zone ? 0.45 : 0.75);
    if (r.zone) {
      const z = r.zone, m = Math.min(0.7, z.w / 2 - 0.02, z.d / 2 - 0.02);
      pos.x = clamp(pos.x, z.x0 + m, z.x1 - m); pos.z = clamp(pos.z, z.z0 + m, z.z1 - m);
    }
    pos.y = r.level;
    r.stuckT += dt;
    if (r.stuckT > 1.6) {
      if (!r.stunned && !r.zone && r.type === 'walker' && dist > 4 && r.stun <= 0 && Math.hypot(pos.x - r.lx, pos.z - r.lz) < 0.5) {
        stats.stuck++;
        r.flank = -r.flank;
        r.detourT = 1.4;
        r.detour = { x: pos.x + kit.randRange(-5, 5), z: pos.z + kit.randRange(-5, 5) };
      }
      r.stuckT = 0; r.lx = pos.x; r.lz = pos.z;
    }
  }

  function playerPoint(out) { return out.set(G.player.x, G.player.y + 1.1, G.player.z); }

  function throwBall(r) {
    const p = G.player;
    r.rig.cup.getWorldPosition(tv2);
    const dist = Math.hypot(p.x - tv2.x, p.z - tv2.z);
    const T = clamp(dist / 11, 0.7, 1.6);
    const tgt = playerPoint(tv3);
    tgt.x += p.vx * T * 0.35; tgt.z += p.vz * T * 0.35;
    const v = new THREE.Vector3((tgt.x - tv2.x) / T, (tgt.y - tv2.y) / T + 0.5 * SHOT_G * T, (tgt.z - tv2.z) / T);
    spawnShot(tv2, v, r.ballC);
  }

  function spawnShot(from, v, c) {
    const m = new THREE.Group();
    const ball = new THREE.Mesh(shotGeo, projMats[c]);
    const ring = new THREE.Mesh(shotRing, ringMat);
    m.add(ball, ring);
    m.position.copy(from);
    kit.add(m);
    const shot = { m, ring, v: v.clone(), c, t: 0 };
    shots.push(shot);
    stats.thrown++;
    sfx.throw();
    return shot;
  }

  function dropHeld(r) {
    if (r.ball) { r.ball.parent?.remove(r.ball); r.ball = null; }
    r.mode = 'idle';
    r.rig.wind = 0;
  }

  function thinkThrower(r, dt, dist) {
    const g = kit.cfg.game;
    if (r.stunned) { if (r.mode === 'wind') dropHeld(r); r.rig.wind = 0; return; }
    if (r.mode === 'idle') {
      r.cool -= dt;
      if (r.rig.wind < 0) r.rig.wind = Math.min(0, r.rig.wind + dt * 3);
      if (r.cool <= 0 && dist < g.throwerRange && r.g.scale.x >= 1) {
        tv.set(r.g.position.x, r.g.position.y + 2.4, r.g.position.z);
        if (world.los(tv, playerPoint(tv2))) {
          r.mode = 'wind'; r.mt = 0;
          r.ballC = chain.pickColor(true);
          r.ball = new THREE.Mesh(shotGeo, projMats[r.ballC]);
          r.rig.cup.add(r.ball);
          r.ball.position.y = 0.1;
          sfx.wind();
          tv.y += 0.9;
          fx.pop(tv, PALETTE[r.ballC], '!', 0.9, g.throwWindup);
        } else r.cool = 0.5;
      }
    } else if (r.mode === 'wind') {
      r.mt += dt;
      r.rig.wind = Math.min(1, r.mt / g.throwWindup);
      if (r.ball) r.ball.scale.setScalar(Math.max(0.1, r.rig.wind) / G.S);
      if (r.mt >= g.throwWindup) {
        throwBall(r);
        dropHeld(r);
        r.rig.wind = -1;
        r.cool = g.throwCooldown * kit.randRange(0.85, 1.2);
      }
    }
  }

  function hopSpot(r, floor) {
    const g = kit.cfg.game;
    const pos = r.g.position, p = G.player;
    const lim = world.A - 1.5;
    const c = r.post && Math.hypot(p.x - r.post.x, p.z - r.post.z) > 15 ? r.post : p;
    const reach = c === p ? g.droneOrbit : 4;
    const now = Math.atan2(pos.z - c.z, pos.x - c.x);
    let best = null, score = -Infinity;
    for (let i = 0; i < 12; i++) {
      const a = now + kit.randRange(0.6, 1.5) * (kit.chance(0.5) ? 1 : -1);
      const d = reach * kit.randRange(0.85, 1.25);
      const x = clamp(c.x + Math.cos(a) * d, -lim, lim), z = clamp(c.z + Math.sin(a) * d, -lim, lim);
      const spot = { x, y: Math.max(c.y + g.droneHeight * kit.randRange(0.75, 1.1), floor(x, z) + 1.4), z };
      const go = Math.hypot(x - pos.x, z - pos.z);
      let s = Math.min(go, 5) + Math.random() - Math.max(0, spot.y - c.y - g.droneHeight - 0.5) * 2;
      if (world.los(tv2.set(x, spot.y, z), playerPoint(tv3))) s += 6;
      if (world.los(pos, tv2)) s += 4;
      if (G.robots.some((o) => o !== r && o.type === 'drone' && Math.hypot((o.spot ?? o.g.position).x - x, (o.spot ?? o.g.position).z - z) < 3)) s -= 5;
      if (s > score) { score = s; best = spot; }
    }
    return best;
  }

  function crash(r) {
    const pos = r.g.position, p = G.player;
    const a = { x: pos.x, y: 0, z: pos.z };
    const dx = pos.x - p.x, dz = pos.z - p.z, d = Math.hypot(dx, dz);
    if (d < 2.6) {
      const ux = r.hit || d < 0.3 ? -r.dir.x : dx / d, uz = r.hit || d < 0.3 ? -r.dir.z : dz / d;
      const base = Math.atan2(uz, ux);
      const free = [0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9, 2.6, -2.6].flatMap((off) => [2.8, 2.2].map((back) => ({ x: p.x + Math.cos(base + off) * back, z: p.z + Math.sin(base + off) * back })));
      const spot = free.find((q) => world.clearOf(q.x, q.z, p.y, 0.5));
      if (spot) { a.x = spot.x; a.z = spot.z; }
    }
    const under = (x, z) => Math.max(0, world.support(x, z, pos.y + 0.6, 0.5).y);
    a.y = Math.max(under(a.x, a.z) + 0.8, Math.min(pos.y, p.y + 1));
    pos.y = Math.max(pos.y, under(pos.x, pos.z) + 0.2);
    r.anchor = a;
    r.mode = 'dizzy'; r.mt = 0;
    stats.crashes++;
    tv.set(pos.x, pos.y + 1.2, pos.z);
    fx.pop(tv, 0xffcf3f, 'BONK!', 1, 0.45, 1);
    kit.burst(tv, 0xffd23d, 14, 4, 0.12);
    tv.y = pos.y;
    fx.puff(tv, 'dust', 4, 1, 0.8);
    kit.shake(0.12, 0.16);
    sfx.clank({ vol: 1, rate: 0.75 });
  }

  function thinkDrone(r, dt) {
    const g = kit.cfg.game;
    const pos = r.g.position, p = G.player;
    const hd = Math.hypot(p.x - pos.x, p.z - pos.z);
    const moveTo = (x, y, z, speed) => {
      const dx = x - pos.x, dy = y - pos.y, dz = z - pos.z;
      const d = Math.hypot(dx, dy, dz);
      if (d > 1e-3) { const s = Math.min(d, speed * dt); pos.x += (dx / d) * s; pos.y += (dy / d) * s; pos.z += (dz / d) * s; }
      return d;
    };
    const floor = (x, z) => Math.max(0, world.support(x, z, 40, 0.8).y);
    r.rig.warn = r.mode === 'warn';
    const px = pos.x, pz = pos.z;
    r.hum = (r.hum ?? 0) - dt;
    if (r.hum <= 0 && !r.stunned && r.mode !== 'dizzy') {
      r.hum = 0.46;
      const far = Math.hypot(p.x - pos.x, p.y - pos.y, p.z - pos.z);
      if (far < 20) sfx.drone({ vol: Math.max(0.15, 1 - far / 22) });
    }
    if (r.stunned) {
      if (r.mode !== 'stun') { r.mode = 'stun'; r.anchor = { x: pos.x, y: Math.max(floor(pos.x, pos.z) + 1.6, Math.min(pos.y, p.y + 3.2)), z: pos.z }; }
      moveTo(r.anchor.x, r.anchor.y + Math.sin(world.time * 3 + r.id) * 0.15, r.anchor.z, 4);
    } else {
      if (r.mode === 'stun') { r.mode = 'hover'; r.mt = 0; r.spot = null; }
      if (r.mode === 'idle' || r.mode === 'rise') { r.mode = 'hop'; r.mt = 0; r.spot = hopSpot(r, floor); }
      if (r.mode === 'hop') {
        r.mt += dt;
        r.cool -= dt;
        const y = Math.max(r.spot.y, floor(pos.x, pos.z) + 1.4);
        const left = Math.hypot(r.spot.x - pos.x, r.spot.z - pos.z);
        const d = moveTo(r.spot.x, y, r.spot.z, Math.min(g.droneHopSpeed, 2 + r.mt * 28, 2 + left * 4));
        if (d < 0.15 || r.mt > 4) { r.mode = 'hover'; r.mt = 0; r.spot = { x: pos.x, y: pos.y, z: pos.z }; r.wait = g.droneHover * kit.randRange(0.9, 1.15); }
      } else if (r.mode === 'hover') {
        r.mt += dt;
        r.cool -= dt;
        r.spot ??= { x: pos.x, y: Math.max(pos.y, floor(pos.x, pos.z) + 1.4), z: pos.z };
        moveTo(r.spot.x, r.spot.y + Math.sin(r.mt * 2.4) * 0.12, r.spot.z, 4);
        if (r.mt >= (r.wait ?? g.droneHover)) {
          const ready = r.cool <= 0 && hd < 15 && r.g.scale.x >= 1 && world.los(pos, playerPoint(tv));
          if (ready && !G.robots.some((o) => o !== r && o.type === 'drone' && (o.mode === 'warn' || o.mode === 'dive'))) {
            r.mode = 'warn'; r.mt = 0;
            sfx.warn();
          } else r.mode = 'idle';
        }
      } else if (r.mode === 'dizzy') {
        r.mt += dt;
        moveTo(r.anchor.x + Math.sin(r.mt * 2.1) * 0.12, r.anchor.y + Math.sin(r.mt * 3.2) * 0.1, r.anchor.z, 6);
        if (r.mt >= g.droneDizzy) { r.mode = 'idle'; r.cool = g.droneCooldown * kit.randRange(0.8, 1.25); }
      } else if (r.mode === 'warn') {
        r.mt += dt;
        if (r.mt >= g.droneWarn) {
          r.mode = 'dive'; r.mt = 0; r.hit = false;
          r.aim = new THREE.Vector3(p.x, p.y + 0.7, p.z);
          r.from = pos.clone();
          r.dir = r.aim.clone().sub(pos).normalize();
          stats.dives++;
          sfx.dive();
        }
      } else if (r.mode === 'dive') {
        r.mt += dt;
        pos.addScaledVector(r.dir, g.droneDiveSpeed * dt);
        if (Math.random() < 0.7) { tv.set(pos.x, pos.y + 0.4, pos.z); kit.burst(tv, 0xff6b35, 1, 0.6, 0.12); }
        const near = Math.hypot(pos.x - p.x, pos.z - p.z) < 0.95 && pos.y < p.y + 2.1 && pos.y > p.y - 1;
        if (near && !r.hit) { r.hit = true; if (G.hurt(pos)) stats.diveHits++; }
        const past = pos.clone().sub(r.aim).dot(r.dir) > 0;
        tv.set(pos.x, pos.y - 0.1, pos.z);
        if (r.hit || r.mt > 1.3 || past || pos.y < 0.15 || world.blocked(tv)) {
          crash(r);
        }
      }
    }
    if (r.mode === 'hop' && dt > 0) {
      const ry = r.g.rotation.y;
      const side = ((pos.x - px) * Math.cos(ry) - (pos.z - pz) * Math.sin(ry)) / dt;
      r.rig.lean += (clamp(-side * 0.05, -0.5, 0.5) - r.rig.lean) * Math.min(1, dt * 10);
    } else r.rig.lean *= Math.max(0, 1 - dt * 8);
    pos.x += r.kv.x * dt; pos.z += r.kv.z * dt;
    const k = Math.max(0, 1 - 4 * dt);
    r.kv.x *= k; r.kv.z *= k;
    const lim = world.A - 1;
    pos.x = clamp(pos.x, -lim, lim); pos.z = clamp(pos.z, -lim, lim);
    pos.y = Math.max(0.1, pos.y);
  }

  function updateShots(dt) {
    const g = kit.cfg.game;
    const p = G.player;
    for (let i = shots.length - 1; i >= 0; i--) {
      const s = shots[i];
      s.t += dt;
      const n = 3;
      let gone = false;
      for (let k = 0; k < n && !gone; k++) {
        s.v.y -= (SHOT_G * dt) / n;
        s.m.position.addScaledVector(s.v, dt / n);
        const q = s.m.position;
        const d = Math.hypot(q.x - p.x, q.y - clamp(q.y, p.y + 0.3, p.y + 1.7), q.z - p.z);
        const catching = G.dashInv > 0 || G.dash.t > 0;
        if (catching && d < g.catchRadius) {
          stats.caught++;
          G.catchBall(s.c, q);
          gone = true;
        } else if (!catching && d < 0.65) {
          stats.shotHits++;
          kit.burst(q, PALETTE[s.c], 18, 5, 0.16);
          fx.pop(q, PALETTE[s.c], 'SPLAT!', 0.8, 0.4, 0);
          sfx.clank({ vol: 0.6, rate: 0.7 });
          G.hurt(q);
          gone = true;
        } else if (world.blocked(q)) {
          kit.burst(q, PALETTE[s.c], 12, 4, 0.13);
          tv.copy(q).setY(Math.max(0.1, q.y));
          fx.puff(tv, 'dust', 2, 0.7, 0.6);
          gone = true;
        }
      }
      if (gone || s.t > 5) { kit.scene.remove(s.m); shots.splice(i, 1); continue; }
      if (Math.random() < 0.6) kit.burst(s.m.position, PALETTE[s.c], 1, 0.3, 0.14);
    }
  }

  function update(dt) {
    const p = G.player;
    for (const r of G.robots.slice()) {
      if (r.dead) continue;
      r.stunned = r.type === 'part' ? !!r.ready : !r.calm && chain.isStunned(r);
      if (r.stunned && !r.wasStunned) {
        r.wasStunned = true;
        tv.set(r.g.position.x, r.g.position.y + (r.type === 'drone' ? 1.4 : r.type === 'part' ? 3.4 : 3.2 * G.S), r.g.position.z);
        fx.pop(tv, 0xffcf3f, 'BZZT!', 1, 0.42, 1);
        kit.popText(t('stunned'), tv, '#ffcc33', 0.9, 1);
        kit.burst(tv, 0xffcc33, 12, 4, 0.1);
        sfx.stun();
      } else if (!r.stunned) r.wasStunned = false;
      if (r.type === 'part') continue;
      const pos = r.g.position;
      const dx = p.x - pos.x, dz = p.z - pos.z;
      const dist = Math.hypot(dx, dz) || 0.001;
      const held = G.hook.holds(r);
      if (!G.frozen && !held) {
        if (r.type === 'drone') thinkDrone(r, dt);
        else {
          moveWalker(r, dt, dist);
          if (r.type === 'thrower') thinkThrower(r, dt, dist);
        }
      }
      r.g.rotation.y = Math.atan2(dx, dz);
      if (!G.frozen && !r.stunned && r.type !== 'drone' && dist < 1.35 && Math.abs(p.y - pos.y) < 1.6) {
        const d = dist;
        r.kv.x = (-dx / d) * kit.cfg.game.knockback;
        r.kv.z = (-dz / d) * kit.cfg.game.knockback;
        r.stun = 1.0;
        G.hurt(pos);
      }
    }
    updateShots(dt);
  }

  function frame(dt, clock) {
    const kk = 1 - Math.exp(-14 * dt);
    const order = G.robots.filter((r) => r.rig.lod).map((r) => r.g.position.distanceTo(G.cam.position)).sort((a, b) => a - b);
    const inked = order[1] ?? Infinity, full = order[3] ?? Infinity;
    for (const r of G.robots) {
      const dc = r.g.position.distanceTo(G.cam.position);
      if (r.rig.lod) {
        const tier = dc < 13 && dc <= inked ? 0 : dc < 7 || (dc <= full && dc < (r.type === 'thrower' ? 26 : 20)) ? 1 : 2;
        r.rig.lod(tier);
        if (r.type !== 'part') chain.setDetail(r, tier === 2);
      } else if (r.type !== 'part') {
        const near = dc < 16;
        if (near !== r.inked) { r.inked = near; r.rig.parts.forEach((m) => { if (m.userData.hull) m.userData.hull.visible = near; }); }
        chain.setDetail(r, dc > 20);
      }
      r.chain.forEach((it, i) => {
        tv.set(0, chain.slotY(r, i + (r.pvIdx >= 0 && i >= r.pvIdx ? 1 : 0)), r.cz);
        it.m.position.lerp(tv, kk);
        if (it.c === BOMB) {
          const sp = it.m.userData.spark;
          sp.scale.setScalar(0.8 + Math.random() * 0.8 + (it.armed ? 1.5 : 0));
          sp.rotation.z += dt * 20;
          it.m.rotation.y = Math.sin(clock * 3 + r.id) * 0.4;
          if (it.armed) it.m.scale.setScalar(1.2 + 0.25 * Math.sin(clock * 40));
          return;
        }
        if (it.hl) {
          it.m.material = ballHiMats[it.c];
          it.m.scale.setScalar(1 + 0.12 * Math.sin(clock * 14));
          it.hlOn = true;
        } else if (it.hlOn) {
          it.m.material = ballMats[it.c];
          it.m.scale.setScalar(1);
          it.hlOn = false;
        }
      });
      let want = r.stunned ? (Math.floor(clock * 7) % 2 === 0 ? 1 : 0) : -1;
      if (r.type === 'drone' && r.mode === 'warn') want = Math.floor(clock * 14) % 2 === 0 ? 2 : -1;
      if (want !== r.blink) { r.blink = want; r.rig.setState(want); }
      const walking = !G.frozen && !r.stunned && !(r.type === 'thrower' && r.mode === 'wind');
      if (walking) r.phase += dt * r.speed * 3;
      r.rig.setLen(r.chain.length + (r.pvIdx >= 0 ? 1 : 0), SP);
      const dizzy = r.mode === 'dizzy' && !r.stunned;
      r.rig.animate(dt, r.phase, walking, r.stunned || dizzy, clock);
      if (r.type === 'drone') {
        if (dizzy && !r.stars) { r.stars = createDizzyStars(); r.g.add(r.stars.g); }
        if (r.stars) {
          r.stars.g.position.y = r.rig.body.position.y + 0.95;
          r.stars.update(dizzy ? clamp(Math.min(r.mt * 6, (kit.cfg.game.droneDizzy - r.mt) * 2.5), 0, 1) : 0, clock);
        }
      }
      if (r.spawnT < 0.5) {
        r.spawnT += dt;
        const u = Math.min(1, r.spawnT / 0.5);
        r.g.scale.setScalar(Math.max(0.05, 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2));
        if (u >= 1) r.g.scale.setScalar(1);
      }
      if (r.stunned) {
        r.rig.sparkT -= dt;
        if (r.rig.sparkT <= 0) {
          r.rig.sparkT = 0.1 + Math.random() * 0.18;
          r.rig.head.getWorldPosition(tv);
          kit.burst(tv, Math.random() < 0.5 ? 0x8ecae6 : 0xffcf3f, 3, 3.5, 0.08);
        }
      }
    }
    for (const s of shots) {
      s.ring.lookAt(G.cam.position);
      s.ring.scale.setScalar(1 + 0.15 * Math.sin(clock * 25));
    }
  }

  function wipe() {
    G.robots.forEach((r) => { chain.clearBalls(r); kit.scene.remove(r.g); r.dead = true; });
    G.robots.length = 0;
  }

  function reset() {
    wipe();
    shots.forEach((s) => kit.scene.remove(s.m));
    shots.length = 0;
    nextId = 1;
    Object.assign(stats, { caught: 0, shotHits: 0, thrown: 0, dives: 0, diveHits: 0, crashes: 0, stuck: 0 });
  }

  return { make, spawnWave, update, frame, wipe, reset, shots, stats, spawnShot, groundSpot, dropHeld, HEX };
}
