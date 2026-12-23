import * as THREE from 'three';

const clamp = THREE.MathUtils.clamp;

export function createPlayer(G) {
  const { kit, world, fx, hud, sfx } = G;
  const player = { x: 0, z: 10, y: 0, vx: 0, vz: 0, vy: 0, jumps: 0, grounded: true, on: null, ledge: 0.4, coyote: 0, buffer: 0, safe: { x: 0, y: 0, z: 10 }, safeT: 0, grabbed: 0, impact: 0, momentum: false, pitFalls: 0, lastAir: null };
  const dash = { charges: 2, timer: 0, t: 0, dx: 0, dz: -1 };
  const tv = new THREE.Vector3();
  const air = { x: 0, y: 0, z: 0, peak: 0, t: 0 };

  function wishDir() {
    const inp = kit.input, touch = G.touch;
    let f = (inp.isDown('KeyW') ? 1 : 0) - (inp.isDown('KeyS') ? 1 : 0) - touch.mz;
    let s = (inp.isDown('KeyD') ? 1 : 0) - (inp.isDown('KeyA') ? 1 : 0) + touch.mx;
    const l = Math.hypot(f, s);
    if (l > 1) { f /= l; s /= l; }
    const yaw = G.look.yaw;
    return { f, s, x: -Math.sin(yaw) * f + Math.cos(yaw) * s, z: -Math.cos(yaw) * f - Math.sin(yaw) * s };
  }

  function doDash() {
    const g = kit.cfg.game;
    if (G.hook.active()) G.hook.cancel('dash');
    if (G.hook.busy()) return false;
    if (dash.charges <= 0 || dash.t > 0) return false;
    let { f, s } = wishDir();
    if (Math.hypot(f, s) < 0.2) { f = 1; s = 0; }
    const l = Math.hypot(f, s);
    f /= l; s /= l;
    const yaw = G.look.yaw;
    dash.dx = -Math.sin(yaw) * f + Math.cos(yaw) * s;
    dash.dz = -Math.cos(yaw) * f - Math.sin(yaw) * s;
    if (dash.charges === g.dashCharges) dash.timer = 0;
    dash.charges--;
    dash.t = g.dashTime;
    player.momentum = false;
    G.dashInv = Math.max(G.dashInv, g.dashInvuln);
    G.fovKick = Math.max(G.fovKick, 14);
    hud.dash();
    tv.set(player.x, 0.1 + player.y, player.z);
    if (player.grounded) fx.puff(tv, 'dust', 3, 0.9, 0.8);
    kit.shake(0.05, 0.12);
    sfx.dash();
    tv.y += 0.1;
    kit.burst(tv, 0x9fd8ff, 10, 3, 0.1);
    return true;
  }

  function jumpNow() {
    const g = kit.cfg.game;
    const ground = player.grounded || player.coyote > 0;
    if (!ground && player.jumps >= g.jumpCount) return false;
    const second = !ground && player.jumps > 0;
    player.vy = g.jumpSpeed * (second ? 0.85 : 1);
    player.jumps = ground ? 1 : player.jumps + 1;
    player.grounded = false;
    player.on = null;
    player.coyote = 0;
    player.buffer = 0;
    if (second) sfx.jump2();
    else sfx.jump();
    if (second) {
      tv.set(player.x, player.y, player.z);
      kit.burst(tv, 0xcfe8ff, 10, 3, 0.1);
      G.fovKick = Math.max(G.fovKick, 4);
    }
    return true;
  }

  function doJump() {
    if (G.hook.active()) { G.hook.cancel('jump'); return true; }
    if (G.hook.busy()) return false;
    if (jumpNow()) return true;
    player.buffer = kit.cfg.game.jumpBuffer;
    return false;
  }

  function refillDash() {
    dash.charges = kit.cfg.game.dashCharges;
    dash.timer = 0;
  }

  function landed(impact) {
    if (impact > 4) {
      G.landDip = Math.min(1, impact / 14);
      kit.shake(Math.min(0.12, impact / 110), 0.14);
      tv.set(player.x, player.y + 0.05, player.z);
      fx.puff(tv, 'dust', 4, 0.7 + Math.min(1, impact / 18), 0.5);
      sfx.land(impact);
    }
  }

  function respawn() {
    player.pitFalls++;
    Object.assign(player, { x: player.safe.x, y: player.safe.y, z: player.safe.z, vx: 0, vy: 0, vz: 0, jumps: 0, grounded: true, on: null, momentum: false });
    dash.t = 0;
  }

  function magnet(dt) {
    const g = kit.cfg.game;
    if (player.grounded || player.vy > 0 || player.y > 0.7 || player.y < -0.7 || !world.overPit(player.x, player.z)) return;
    if (world.support(player.x, player.z, player.y + 0.3).y > -Infinity) return;
    const e = world.pitExit(player.x, player.z);
    if (!e || e.d > g.pitMagnet) return;
    const step = Math.min(e.d, 11 * dt);
    player.x += ((e.x - player.x) / e.d) * step;
    player.z += ((e.z - player.z) / e.d) * step;
    player.y = Math.max(player.y, 0.02);
    player.vy = 0;
    player.momentum = false;
    player.vx *= 0.5; player.vz *= 0.5;
    player.magnets = (player.magnets ?? 0) + 1;
  }

  let stride = 1.6;

  function step(dt) {
    const g = kit.cfg.game;
    if (dash.charges > g.dashCharges) dash.charges = g.dashCharges;
    if (dash.charges < g.dashCharges) {
      dash.timer += dt;
      if (dash.timer >= g.dashRecharge) { dash.charges++; dash.timer = 0; G.ringPulse = Math.max(G.ringPulse, 0.5); }
    }
    if (G.dashInv > 0) G.dashInv -= dt;
    if (player.on && player.on.kind === 'mover') { player.x += player.on.dx; player.y += player.on.dy; player.z += player.on.dz; }
    if (G.hook.busy()) return;
    const w = wishDir();
    if (dash.t > 0) {
      player.vx = dash.dx * g.dashSpeed;
      player.vz = dash.dz * g.dashSpeed;
      if (!player.grounded) player.vy = 0;
      dash.t -= dt;
      if (dash.t <= 0) { player.vx = dash.dx * g.playerSpeed; player.vz = dash.dz * g.playerSpeed; }
      if (Math.random() < 0.6) { tv.set(player.x, 0.3 + player.y, player.z); kit.burst(tv, 0x9fd8ff, 1, 0.5, 0.08); }
    } else {
      const hv = Math.hypot(player.vx, player.vz);
      if (player.grounded || hv < g.playerSpeed + 0.5) player.momentum = false;
      let rate = player.grounded ? 16 : 5;
      if (player.momentum) rate = 0.7;
      const k = 1 - Math.exp(-rate * dt);
      player.vx += (w.x * g.playerSpeed - player.vx) * k;
      player.vz += (w.z * g.playerSpeed - player.vz) * k;
      if (!player.grounded) player.vy -= g.gravity * dt;
    }
    if (player.grounded && dash.t <= 0) {
      const hv = Math.hypot(player.vx, player.vz);
      stride = hv > 2 ? stride + hv * dt : 1.6;
      if (stride >= 2.3) { stride = 0; sfx.step(); }
    }
    const was = player.grounded;
    player.ledge = g.ledgeGrab;
    player.impact = 0; player.grabbed = 0; player.bonk = false;
    if (dash.t > 0 && !player.grounded) player.vy = 0;
    world.moveBody(player, dt);
    magnet(dt);
    for (const r of G.robots) {
      if (!r.stunned || r.type === 'drone' || r.type === 'part') continue;
      const ox = player.x - r.g.position.x, oz = player.z - r.g.position.z, od = Math.hypot(ox, oz);
      if (od < 1.3 && od > 1e-4 && Math.abs(player.y - r.g.position.y) < 1.5) { player.x += (ox / od) * (1.3 - od); player.z += (oz / od) * (1.3 - od); world.pushOutBody(player); }
    }
    if (!was && player.grounded) {
      landed(player.impact || (player.grabbed ? 5 : 0));
      if (air.t > 0.05) player.lastAir = { length: +Math.hypot(player.x - air.x, player.z - air.z).toFixed(2), height: +(air.peak - air.y).toFixed(2), time: +air.t.toFixed(2), landY: +player.y.toFixed(2) };
    }
    if (player.grounded) {
      player.jumps = 0;
      player.coyote = g.coyoteTime;
      air.t = 0; air.x = player.x; air.y = player.y; air.z = player.z; air.peak = player.y;
      const b = player.on;
      if (b && b.kind === 'bouncer') {
        player.vy = b.power; player.grounded = false; player.on = null; player.jumps = 1; player.coyote = 0;
        b.squash = 1;
        sfx.bounce();
        kit.shake(0.08, 0.16);
        G.fovKick = Math.max(G.fovKick, 8);
        tv.set(player.x, player.y + 0.1, player.z);
        kit.burst(tv, 0xff6b35, 14, 4, 0.1);
      }
    } else {
      if (was && player.vy <= 0 && player.jumps === 0) player.jumps = 0;
      air.t += dt;
      air.peak = Math.max(air.peak, player.y);
      player.coyote -= dt;
      if (player.coyote <= 0 && player.jumps === 0) player.jumps = 1;
    }
    if (player.buffer > 0) {
      player.buffer -= dt;
      if (player.grounded || player.coyote > 0) jumpNow();
    }
    if (player.grounded && (!player.on || player.on.kind !== 'mover')) {
      player.safeT += dt;
      const solidUnder = [[0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]].every(([ox, oz]) => world.support(player.x + ox, player.z + oz, player.y + 0.05).y >= player.y - 0.05);
      if (solidUnder && player.safeT > 0.15) { player.safe.x = player.x; player.safe.y = player.y; player.safe.z = player.z; }
    } else player.safeT = 0;
    if (player.y < -0.7) {
      respawn();
      G.pitDamage();
    }
  }

  function reset(start) {
    Object.assign(player, { x: start.x, y: start.y, z: start.z, vx: 0, vy: 0, vz: 0, jumps: 0, grounded: true, on: null, coyote: 0, buffer: 0, safeT: 0, momentum: false, pitFalls: 0, lastAir: null });
    player.safe = { x: start.x, y: start.y, z: start.z };
    dash.t = 0; dash.charges = kit.cfg.game.dashCharges; dash.timer = 0;
  }

  function teleport(x, z, y) {
    const s = world.support(x, z, y ?? 0.05);
    Object.assign(player, { x, z, y: y ?? Math.max(0, s.y), vx: 0, vy: 0, vz: 0, grounded: true, on: s.solid, jumps: 0, momentum: false, buffer: 0 });
    if (y !== undefined && Math.abs(s.y - y) > 0.1) player.grounded = false;
    dash.t = 0;
    player.safe = { x: player.x, y: player.y, z: player.z };
  }

  return { player, dash, step, reset, teleport, dash_: doDash, doDash, doJump, refillDash, wishDir, clamp };
}
