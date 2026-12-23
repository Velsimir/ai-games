import * as THREE from 'three';
import { Builder, inkGroup, vcMat, extrude, rrShape } from './style.js';
import { t } from './i18n.js';
import { SP } from './chain.js';

const PI = Math.PI;
const clamp = THREE.MathUtils.clamp;
const EYE = 1.7;
const SEG = 12;

function buildFist() {
  const b = new Builder();
  const STEEL = 0x8fb4cc, DARK = 0x3a4152, COPPER = 0xd08040, HAZ = 0xffd23d, KNUCK = 0xff6b35;
  b.add(new THREE.CylinderGeometry(0.05, 0.066, 0.24, 10).rotateX(PI / 2), DARK, { p: [0, 0, 0.19], rust: 0.3, seed: 2 });
  b.add(new THREE.CylinderGeometry(0.082, 0.082, 0.045, 12).rotateX(PI / 2), HAZ, { p: [0, 0, 0.095], jit: 0.05, rust: 0.2 });
  [0.17, 0.25].forEach((z) => b.add(new THREE.TorusGeometry(0.064, 0.011, 6, 14), COPPER, { p: [0, 0, z], hull: false }));
  [-1, 1].forEach((sd) => b.add(new THREE.CylinderGeometry(0.014, 0.014, 0.22, 6).rotateX(PI / 2), 0xd8dde3, { p: [sd * 0.072, 0.02, 0.18], jit: 0.05 }));
  b.add(extrude(rrShape(0.22, 0.17, 0.05), 0.12, 0.028, 4), STEEL, { p: [0, 0, 0.015], rust: 0.3, seed: 5 });
  for (let k = 0; k < 4; k++) {
    const x = -0.084 + k * 0.056;
    b.add(extrude(rrShape(0.044, 0.068, 0.018), 0.085, 0.012, 3), STEEL, { p: [x, 0.048, -0.085], rust: 0.25, seed: k });
    b.add(extrude(rrShape(0.044, 0.072, 0.018), 0.07, 0.012, 3), 0x6a8ba6, { p: [x, -0.034, -0.082], rust: 0.25, seed: k + 4 });
    b.add(extrude(rrShape(0.042, 0.05, 0.014), 0.035, 0.008, 3), KNUCK, { p: [x, 0.052, -0.14], jit: 0.08 });
  }
  b.add(extrude(rrShape(0.062, 0.06, 0.022), 0.13, 0.012, 3), 0x6a8ba6, { p: [0.135, -0.04, -0.035], r: [0, -0.35, 0], rust: 0.3, seed: 9 });
  [-1, 1].forEach((sd) => b.add(new THREE.SphereGeometry(0.016, 7, 5), COPPER, { p: [sd * 0.085, 0.085, 0.03], jit: 0.1, hull: false }));
  return inkGroup(b.build(), vcMat());
}

export function createHook(G) {
  const { kit, world, cam, fx, hud, sfx, chain } = G;
  const state = { phase: 'idle', t: 0, target: null, close: false, speed: 0, blocked: 0, dir: new THREE.Vector3(), tip: new THREE.Vector3() };
  const stats = { started: 0, flights: 0, punches: 0, released: 0, cancelled: 0, lost: 0, blocked: 0, lastDist: 0, lastTime: 0, lastMaxSpeed: 0 };
  const tv = new THREE.Vector3(), tv2 = new THREE.Vector3(), dest = new THREE.Vector3(), eye = new THREE.Vector3(), hand = new THREE.Vector3();
  let flightT = 0;

  const fist = buildFist();
  const rig = new THREE.Group();
  rig.add(fist);
  rig.visible = false;
  cam.add(rig);

  const ropeGeo = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
  const mkRope = (color, order) => {
    const m = new THREE.InstancedMesh(ropeGeo, new THREE.MeshBasicMaterial({ color, side: order ? THREE.FrontSide : THREE.BackSide, fog: false }), SEG);
    m.frustumCulled = false;
    m.count = 0;
    kit.scene.add(m);
    return m;
  };
  const ropeInk = mkRope(0x14101f, 0), ropeCore = mkRope(0xffd23d, 1);
  const claw = new THREE.Group();
  const clawMat = new THREE.MeshBasicMaterial({ color: 0xd8dde3 });
  const clawInk = new THREE.MeshBasicMaterial({ color: 0x14101f, side: THREE.BackSide });
  [0, 1, 2].forEach((i) => {
    const geo = new THREE.TorusGeometry(0.16, 0.035, 5, 10, PI * 0.9);
    const m = new THREE.Mesh(geo, clawMat), k = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.058, 5, 10, PI * 0.9), clawInk);
    m.rotation.y = k.rotation.y = (i * PI * 2) / 3;
    claw.add(m, k);
  });
  claw.visible = false;
  kit.scene.add(claw);

  const layer = document.createElement('div');
  layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:2';
  document.body.appendChild(layer);
  const style = document.createElement('style');
  style.textContent = '.mk{position:absolute;transform:translate(-50%,-50%);display:none;flex-direction:column;align-items:center;font:900 12px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:nowrap}.mk i{width:14px;height:14px;transform:rotate(45deg);border:3px solid #14101f;box-shadow:2px 2px 0 #14101f}.mk b{margin-top:6px;padding:1px 7px;border:3px solid #14101f;border-radius:9px;box-shadow:2px 3px 0 #14101f;display:none}.mk.sel i{width:24px;height:24px;animation:mkp .3s infinite alternate}.mk.sel b{display:block}@keyframes mkp{from{transform:rotate(45deg) scale(1)}to{transform:rotate(45deg) scale(1.3)}}';
  document.head.appendChild(style);
  const marks = [];

  const centreOf = (o) => (o.obj.centre
    ? o.obj.centre(tv)
    : o.kind === 'hook'
    ? tv.set(o.obj.x, o.obj.y - 0.1, o.obj.z)
    : tv.set(o.obj.g.position.x, o.obj.g.position.y + o.obj.base + Math.max(0.6, (o.obj.chain.length - 1) * SP * 0.5 + 0.3), o.obj.g.position.z));

  function all() {
    const list = [];
    for (const r of G.robots) if (r.stunned && !r.dead) list.push({ kind: r.type === 'drone' ? 'drone' : r.type === 'part' ? 'part' : 'robot', obj: r });
    for (const p of G.boss?.targets() ?? []) list.push({ kind: 'part', obj: p });
    for (const h of world.hooks) list.push({ kind: 'hook', obj: h });
    return list;
  }

  const eyePos = (out) => out.set(G.player.x, G.player.y + EYE, G.player.z);

  function isClose(o) {
    if (o.kind === 'hook') return false;
    const p = o.obj.g.position;
    return Math.hypot(p.x - G.player.x, p.z - G.player.z) < kit.cfg.game.finisherRange && Math.abs(p.y - G.player.y) < 2;
  }

  function survey() {
    const g = kit.cfg.game;
    eyePos(eye);
    const fwd = tv2.set(0, 0, -1).applyEuler(cam.rotation).clone();
    const cone = G.touch.on ? g.hookConeTouch : g.hookCone;
    const out = [];
    let best = null, bs = Infinity;
    for (const o of all()) {
      const c = centreOf(o).clone();
      const d = c.distanceTo(eye);
      const close = isClose(o);
      if (!close && d > g.hookRange) continue;
      if (o.kind === 'hook' && d < 2.2) continue;
      if (!world.los(eye, c)) continue;
      const ang = fwd.angleTo(c.clone().sub(eye));
      const item = { ...o, pos: c, dist: d, angle: ang, close };
      out.push(item);
      let score = ang < cone ? ang : close && ang < 2.2 ? 10 + d : Infinity;
      if (score < bs) { bs = score; best = item; }
    }
    return { list: out, best };
  }

  const busy = () => state.phase === 'throw' || state.phase === 'fly' || state.phase === 'punch' || state.phase === 'impact';
  const active = () => (state.phase === 'throw' || state.phase === 'fly') && state.target?.kind === 'hook';
  const holds = (r) => busy() && state.target?.obj === r;

  function set(phase) { state.phase = phase; state.t = 0; }

  function start() {
    if (kit.state !== 'play' || busy()) return false;
    const { best } = survey();
    if (!best) return false;
    state.target = best;
    state.tip.copy(best.pos);
    state.close = best.close;
    state.speed = kit.cfg.game.hookStart;
    state.blocked = 0;
    flightT = 0;
    stats.started++;
    stats.lastDist = +best.dist.toFixed(2);
    stats.lastMaxSpeed = 0;
    G.dash.t = 0;
    G.player.vx = G.player.vz = G.player.vy = 0;
    if (best.close) { set('punch'); sfx.wind(); }
    else { set('throw'); sfx.rope(); }
    return true;
  }

  function release(vx, vy, vz) {
    const p = G.player;
    Object.assign(p, { vx, vy, vz, grounded: false, on: null, coyote: 0, momentum: true, jumps: 1 });
    G.dash.charges = Math.max(G.dash.charges, 1);
    set('recover');
    state.cut = true;
  }

  function cancel(why) {
    if (!active()) return;
    stats.cancelled++;
    const s = state.phase === 'fly' ? state.speed * kit.cfg.game.hookKeep : 0;
    release(state.dir.x * s, why === 'jump' ? kit.cfg.game.jumpSpeed * 0.85 : Math.max(0, state.dir.y * s), state.dir.z * s);
    sfx.swap();
  }

  function lost() {
    stats.lost++;
    const s = state.phase === 'fly' ? state.speed * 0.3 : 0;
    release(state.dir.x * s, 3, state.dir.z * s);
    eyePos(eye);
    kit.burst(state.tip, 0xd8dde3, 10, 3, 0.1);
  }

  function face(dt, pos, rate = 14) {
    eyePos(eye);
    const dx = pos.x - eye.x, dz = pos.z - eye.z;
    const wantY = Math.atan2(-dx, -dz), wantP = Math.atan2(pos.y - eye.y, Math.hypot(dx, dz));
    const k = 1 - Math.exp(-rate * dt);
    let d = wantY - G.look.yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    G.look.yaw += d * k;
    G.look.pitch += (clamp(wantP, -1.3, 1.3) - G.look.pitch) * k;
  }

  function goal(out) {
    const o = state.target;
    const c = o.kind === 'hook' ? state.tip : state.tip;
    eyePos(eye);
    const dx = c.x - eye.x, dz = c.z - eye.z;
    const h = Math.hypot(dx, dz) || 1;
    if (o.kind === 'hook') return out.set(c.x, c.y - EYE - 0.2, c.z);
    const reach = kit.cfg.game.punchReach;
    const fx0 = c.x - (dx / h) * reach, fz0 = c.z - (dz / h) * reach;
    const floor = world.support(fx0, fz0, c.y - 0.6, 0.3).y;
    return out.set(fx0, Math.max(c.y - EYE + 0.15, floor, 0), fz0);
  }

  function fly(dt) {
    const g = kit.cfg.game;
    const p = G.player;
    flightT += dt;
    state.speed = Math.min(g.hookSpeed, state.speed + g.hookAccel * dt);
    stats.lastMaxSpeed = Math.max(stats.lastMaxSpeed, +state.speed.toFixed(1));
    goal(dest);
    const rem = Math.hypot(dest.x - p.x, dest.y - p.y, dest.z - p.z);
    state.rem = rem;
    const hookT = state.target.kind === 'hook';
    if (rem < (hookT ? 1.1 : 0.3)) return arrive();
    state.dir.set((dest.x - p.x) / rem, (dest.y - p.y) / rem, (dest.z - p.z) / rem);
    let left = Math.min(rem, state.speed * dt);
    const n = Math.max(1, Math.ceil(left / 0.2));
    const step = left / n;
    p.grounded = false; p.vy = 0;
    const keep = p.ledge;
    p.ledge = 1.6;
    for (let i = 0; i < n; i++) {
      p.x += state.dir.x * step; p.y += state.dir.y * step; p.z += state.dir.z * step;
      p.grounded = false; p.vy = 0;
      world.pushOutBody(p);
      p.y = Math.max(p.y, 0);
    }
    p.ledge = keep;
    p.grounded = false;
    const after = Math.hypot(dest.x - p.x, dest.y - p.y, dest.z - p.z);
    if (rem - after < left * 0.3) {
      state.blocked++;
      if (state.blocked <= 10) { p.y += Math.max(0.25, left); }
      else {
        stats.blocked++;
        if (hookT) release(0, 4, 0);
        else if (rem < 2.2) return arrive();
        else release(0, 4, 0);
        return;
      }
    } else state.blocked = Math.max(0, state.blocked - 1);
    if (flightT > 1.6) { stats.blocked++; release(0, 3, 0); }
    G.fovHold = g.hookFov;
    hud.speed(0.6);
    if (Math.random() < 0.7) { tv.set(p.x, p.y + 0.8, p.z); kit.burst(tv, 0xfff4c2, 1, 0.4, 0.07); }
  }

  function arrive() {
    const g = kit.cfg.game;
    stats.lastTime = +flightT.toFixed(3);
    G.player.vx = G.player.vy = G.player.vz = 0;
    if (state.target.kind !== 'hook') { set('punch'); state.fromFly = true; return; }
    stats.released++;
    const s = state.speed * (state.target.obj.keep ?? g.hookKeep);
    release(state.dir.x * s, Math.max(state.dir.y * s, state.target.obj.pop ?? g.hookPop), state.dir.z * s);
    G.fovKick = Math.max(G.fovKick, 10);
    sfx.jump();
  }

  function impact() {
    set('impact');
    stats.punches++;
    const r = state.target.obj;
    const c = state.tip;
    eyePos(eye);
    state.dir.copy(c).sub(eye).normalize();
    tv.copy(eye).lerp(c, 0.72);
    tv.y -= 0.1;
    fx.pop(tv, 0xfff4c2, t('powWord'), 0.95, 0.42, 3);
    kit.burst(tv, 0xfff4c2, 26, 7, 0.1);
    kit.burst(tv, 0xffb040, 16, 5, 0.12);
    kit.flash('#ffffff', 0.09, 0.4);
    kit.shake(0.34, 0.34);
    G.roll(0.13);
    G.pitchKick(0.09);
    G.fovKick = -9;
    hud.speed(0);
    sfx.punch();
    r.rig.setState(1);
    r.blink = 1;
    state.finalStop = false;
    if (r.kind === 'core') G.boss.finale();
    else if (r.kind === 'plate') G.stutter.hit('part', { obj: r.rig.body, keep: true });
    else G.stutter.hit('fist', { obj: r.g, rig: r.rig, pose: true, keep: true, air: r.type === 'drone' });
  }

  function shatter() {
    const g = kit.cfg.game;
    const r = state.target.obj;
    const p = G.player;
    const d = state.dir;
    if (!r.dead) {
      r.chain.forEach((it) => {
        if (it.c < 0) return;
        it.m.getWorldPosition(tv);
        kit.burst(tv, G.palette[it.c], 9, 7, 0.14);
      });
      if (r.onRip) r.onRip(d); else chain.killRobot(r, true, d);
      G.addScore(15);
      G.meter.add(g.meterFinish);
      G.spawnAmmo(tv.copy(state.tip), g.finisherAmmo);
    }
    G.refillDash();
    G.fovKick = 13;
    G.roll(-0.06);
    sfx.rip();
    const h = Math.hypot(d.x, d.z) || 1;
    Object.assign(p, { vx: (-d.x / h) * 2, vz: (-d.z / h) * 2, vy: g.punchBounce, grounded: false, on: null, jumps: 1, momentum: false, coyote: 0 });
    G.dashInv = Math.max(G.dashInv, g.punchInvuln);
    set('recover');
    state.cut = false;
  }

  function update(dt) {
    const g = kit.cfg.game;
    if (state.phase === 'idle') return;
    state.t += dt;
    const o = state.target;
    if (busy() && o.kind !== 'hook' && state.phase !== 'impact') {
      if (o.obj.dead || !o.obj.stunned) { lost(); return; }
      state.tip.copy(centreOf(o));
    }
    if (state.phase === 'throw') {
      face(dt, state.tip, 16);
      if (state.t >= g.hookThrow) { set('fly'); stats.flights++; sfx.taut(); sfx.fly(); G.fovKick = Math.max(G.fovKick, 6); }
    } else if (state.phase === 'fly') {
      face(dt, state.tip, 14);
      fly(dt);
    } else if (state.phase === 'punch') {
      face(dt, state.tip, 26);
      if (!state.fromFly) G.player.vy = 0;
      if (state.t >= g.punchTime) { state.fromFly = false; impact(); }
    } else if (state.phase === 'impact') {
      if (o.obj.kind === 'core' && !state.finalStop) {
        if (G.cine && state.t < 0.5) return;
        state.finalStop = true;
        G.boss.lastStop(o.obj);
      } else if (!G.stutter.active()) shatter();
    } else if (state.phase === 'recover') {
      if (state.t >= 0.32) set('idle');
    }
  }

  const POSE = {
    hide: [-0.55, -0.66, -0.6, 0.3, -0.2, 0, 0.9],
    cast: [-0.36, -0.27, -0.75, 0.16, -0.2, 0.2, 0.85],
    wind: [-0.56, -0.02, -0.4, 0.75, 0.55, 1.45, 1.2],
    hit: [-0.14, -0.14, -0.8, 0.22, -0.98, -0.2, 1.4],
  };
  const pose = new Array(7).fill(0);
  function blend(a, b, u) { for (let i = 0; i < 7; i++) pose[i] = POSE[a][i] + (POSE[b][i] - POSE[a][i]) * u; }
  const ease = (u) => u * u * (3 - 2 * u);

  function posing() {
    const g = kit.cfg.game;
    const s = state;
    if (s.phase === 'throw') blend('hide', 'cast', ease(clamp(s.t / (g.hookThrow * 0.8), 0, 1)));
    else if (s.phase === 'fly') {
      if (s.target.kind === 'hook') blend('cast', 'cast', 0);
      else blend('cast', 'wind', ease(clamp((g.windupDist - (s.rem ?? 99)) / (g.windupDist - 1), 0, 1)));
    } else if (s.phase === 'punch') {
      const u = clamp(s.t / g.punchTime, 0, 1);
      if (u < 0.62) blend(s.fromFly ? 'wind' : 'hide', 'wind', ease(Math.min(1, u / 0.42)));
      else blend('wind', 'hit', ((u - 0.62) / 0.38) ** 2);
    } else if (s.phase === 'impact') blend('hit', 'hit', 0);
    else if (s.phase === 'recover') blend(s.cut ? 'cast' : 'hit', 'hide', ease(clamp(s.t / 0.3, 0, 1)));
    else return false;
    const o = s.target?.obj;
    if (o && (o.type === 'part' || o.kind === 'plate')) { pose[0] -= 0.17; pose[1] -= 0.2; pose[6] *= 0.66; }
    return true;
  }

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), mid = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);

  function ropeBetween(from, to, wave, clock) {
    const dir = tv.copy(to).sub(from);
    const side = tv2.crossVectors(dir, up).normalize();
    const point = (u, out) => {
      out.copy(from).addScaledVector(dir, u);
      const w = Math.sin(u * PI) * wave;
      out.addScaledVector(side, Math.sin(u * 17 - clock * 60) * w);
      out.y += Math.cos(u * 13 - clock * 45) * w;
      return out;
    };
    for (let i = 0; i < SEG; i++) {
      point(i / SEG, a); point((i + 1) / SEG, b);
      mid.copy(a).add(b).multiplyScalar(0.5);
      const d = b.sub(a);
      const len = d.length();
      q.setFromUnitVectors(up, d.normalize());
      const dist = cam.position.distanceTo(mid);
      const r = clamp(dist * 0.0055, 0.007, 0.075);
      m4.compose(mid, q, sc.set(r, len * 1.04, r));
      ropeCore.setMatrixAt(i, m4);
      m4.compose(mid, q, sc.set(r * 1.9, len * 1.04, r * 1.9));
      ropeInk.setMatrixAt(i, m4);
    }
    ropeCore.count = ropeInk.count = SEG;
    ropeCore.instanceMatrix.needsUpdate = ropeInk.instanceMatrix.needsUpdate = true;
  }

  function frame(clock) {
    const g = kit.cfg.game;
    const shown = posing();
    rig.visible = shown && !G.cine;
    if (shown) {
      const narrow = cam.aspect < 1 ? 0.55 : 1;
      rig.position.set(pose[0] * narrow, pose[1], pose[2]);
      rig.rotation.set(pose[3], pose[4], pose[5]);
      rig.scale.setScalar(pose[6]);
      if (state.phase === 'impact') {
        rig.position.x += G.stutter.wave() * 0.008;
        rig.position.z -= Math.min(1, state.t / 0.13 + (G.stutter.active() ? 0.5 : 0)) * 0.035;
      }
    }
    cam.updateMatrixWorld(true);
    const s = state;
    const roped = s.phase === 'throw' || s.phase === 'fly';
    const retract = s.phase === 'recover' && s.cut && s.t < 0.14;
    if (roped || retract) {
      rig.getWorldPosition(hand);
      const u = s.phase === 'throw' ? clamp(s.t / g.hookThrow, 0, 1) : retract ? 1 - s.t / 0.14 : 1;
      dest.copy(hand).lerp(s.tip, u);
      const wave = s.phase === 'throw' ? 0.22 * (1 - u * 0.6) : retract ? 0.3 * (1 - u) : 0.018 + Math.max(0, 0.12 - s.t) * 0.9;
      ropeBetween(hand, dest, wave, clock);
      claw.visible = true;
      claw.position.copy(dest);
      claw.lookAt(cam.position);
      claw.rotateZ(s.phase === 'throw' ? clock * 25 : 0.5);
      claw.scale.setScalar(clamp(cam.position.distanceTo(dest) * 0.11, 0.5, 1.7));
    } else {
      ropeCore.count = ropeInk.count = 0;
      claw.visible = false;
    }
  }

  function markers() {
    let k = 0, sel = null;
    const show = kit.state === 'play' && !busy() && !G.portrait() && !G.cine;
    const res = show ? survey() : { list: [], best: null };
    for (const item of res.list) {
      tv.copy(item.pos);
      tv.y += item.kind === 'hook' ? 0 : item.kind === 'part' ? 0.6 : 1.45;
      tv.project(cam);
      if (tv.z > 1 || Math.abs(tv.x) > 1.02 || Math.abs(tv.y) > 1.02) continue;
      let el = marks[k];
      if (!el) { el = marks[k] = layer.appendChild(document.createElement('div')); el.innerHTML = '<i></i><b></b>'; }
      const on = res.best && item.obj === res.best.obj;
      const col = item.kind === 'hook' ? '#25d8ff' : item.kind === 'drone' ? '#ff8a2a' : '#ffcc33';
      el.className = on ? 'mk sel' : 'mk';
      el.style.display = 'flex';
      el.style.left = `${((tv.x + 1) / 2) * innerWidth}px`;
      el.style.top = `${((1 - tv.y) / 2) * innerHeight}px`;
      el.firstChild.style.background = col;
      el.lastChild.style.background = col;
      if (on) {
        sel = item;
        const label = t(item.kind === 'hook' || !item.close ? 'promptHook' : 'promptPunch', G.touch.on);
        if (el.lastChild.textContent !== label) el.lastChild.textContent = label;
      }
      k++;
    }
    for (let i = k; i < marks.length; i++) marks[i].style.display = 'none';
    return { sel: res.best, shown: sel };
  }

  function reset() {
    set('idle');
    state.target = null;
    state.fromFly = false;
    rig.visible = false;
    ropeCore.count = ropeInk.count = 0;
    claw.visible = false;
    Object.assign(stats, { started: 0, flights: 0, punches: 0, released: 0, cancelled: 0, lost: 0, blocked: 0, lastDist: 0, lastTime: 0, lastMaxSpeed: 0 });
  }

  const cineFist = () => {
    const w = new THREE.Group();
    const f = buildFist();
    f.rotation.y = Math.PI;
    f.scale.setScalar(9);
    w.add(f);
    return w;
  };

  return { cineFist, start, cancel, update, frame, markers, survey, busy, active, holds, reset, state, stats };
}
