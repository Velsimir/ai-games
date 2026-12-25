import * as THREE from 'three';
import { PALETTE, NAMES, HEX } from './config.js';
import { t, cname, getLang, setLang } from './i18n.js';
import { createAudio } from './audio.js';
import { createUI } from './ui.js';
import { initStyle, styleFrame, projMats, magMats, magHiMats, ghostMats, ghostFullMat } from './style.js';
import { createSky } from './sky.js';
import { createWorld } from './world.js';
import { createWeapon } from './weapon-model.js';
import { createFx } from './fx.js';
import { createPopups } from './popups.js';
import { createInstancer } from './instancer.js';
import { applyFeel, buzz, settings } from './settings.js';
import { warmUp } from './warm.js';
import { createHud } from './hud.js';
import { createChain, BOMB, BR, SP } from './chain.js';
import { createBombKit, createBolts } from './chainfx.js';
import { createEnemies } from './enemies.js';
import { createPlayer } from './player.js';
import { createHook } from './hook.js';
import { createMeter } from './meter.js';
import { createZones } from './zones.js';
import { createBoss } from './boss.js';
import { createFlow } from './flow.js';
import { createEndless } from './endless.js';
import { createRainbow } from './rainbow.js';
import { createSight } from './sight.js';
import { createTutor } from './tutor.js';
import { createStutter } from './stutter.js';

const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;

export function createGame(kit) {
  applyFeel(kit);
  const MR = 0.021, X0 = -0.03, PITCH = 0.046, SY = 0.098, SZ = 0.1;
  const FOV = 75;
  const cam = kit.usePerspective({ fov: FOV, pos: [0, 1.7, 10], target: [0, 1.7, 0] });
  cam.rotation.order = 'YXZ';
  kit.add(cam);
  const $ = (id) => document.getElementById(id);
  initStyle(kit.scene);
  const sky = createSky(kit.scene);

  const popups = createPopups();
  const fx = createFx(kit.scene, cam, popups);
  const hud = createHud(kit);
  const world = createWorld(kit.scene);
  const inst = createInstancer(kit.scene);
  const sfx = createAudio(kit);

  const look = { yaw: 0, pitch: 0 };
  const touch = { on: false, mx: 0, mz: 0 };
  const G = {
    sky, counters: { swaps: 0 }, kit, cam, fx, hud, sfx, world, look, touch, palette: PALETTE,
    robots: [], popups, S: 0.55, forceVar: null, frozen: false, dashInv: 0, fovKick: 0, fovHold: 0, landDip: 0, ringPulse: 0, kills: 0,
    bombKit: createBombKit(), bolts: createBolts(kit.scene, cam),
  };
  const meter = G.meter = createMeter(G);
  const chain = G.chain = createChain(G);
  const stutter = G.stutter = createStutter(G);
  const pl = createPlayer(G);
  const player = G.player = pl.player;
  const dash = G.dash = pl.dash;
  const enemies = G.enemies = createEnemies(G);
  const hook = G.hook = createHook(G);
  const zones = G.zones = createZones(G);
  const boss = G.boss = createBoss(G);
  const endless = G.endless = createEndless(G);

  const ammoGeo = new THREE.SphereGeometry(0.13, 12, 10);
  const projGeo = new THREE.SphereGeometry(0.16, 14, 10);
  const ghostGeo = new THREE.SphereGeometry(BR, 12, 8);
  const magGeo = new THREE.SphereGeometry(MR, 14, 10);
  const weapon = new THREE.Group();
  weapon.renderOrder = 10;
  cam.add(weapon);
  const { stripeMat, muzzleRing, chamberRing, tube, rail, endRing, muzzle, flashMat, flashMesh } = createWeapon(weapon, { X0, SY, SZ });
  const ghost = new THREE.Mesh(ghostGeo, ghostMats[0]);
  ghost.visible = false;
  ghost.renderOrder = 3;
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(1, 0.025, 4, 48).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd23d, transparent: true, fog: false }));
  ringMesh.visible = false;
  kit.add(ringMesh);
  let ringT = 0, ringR = 6;
  G.ring = (pos, r) => { ringMesh.position.copy(pos); ringR = r; ringT = 0.4; ringMesh.visible = true; };

  const crosshair = document.createElement('div');
  crosshair.style.cssText = 'position:fixed;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border:3px solid #fff;border-radius:50%;pointer-events:none;box-sizing:border-box;box-shadow:0 0 4px #000';
  document.body.appendChild(crosshair);
  const reticle = document.createElement('div');
  reticle.id = 'ret';
  reticle.innerHTML = '<div id="pips"></div><div id="pvLabel"></div><div id="prompt"></div>';
  document.body.appendChild(reticle);
  const pipsEl = $('pips'), pvLabel = $('pvLabel'), promptEl = $('prompt');
  const pipEls = [];

  let hp = 3, wave = 1, score = 0, invuln = 0, fireCd = 0, gapTimer = 0, msgTimer = 0, recoil = 0, slowT = 0;
  let kick = 0, flashT = 0, bobT = 0, rollT = 9, rollA = 0, pitchK = 0;
  let fireHeld = false, pendingFire = false, pendingSwap = false, pendingDash = false, pendingJump = false, pendingHook = false;
  let projectiles = [], mag = [], ammos = [];
  let overArgs = null, lastPip = '';
  const assistInfo = { used: false, angle: 0, robot: -1, ball: -1, count: 0 };
  const tv = new THREE.Vector3(), tv2 = new THREE.Vector3(), mp = new THREE.Vector3(), cp = new THREE.Vector3(), aim = new THREE.Vector3(), chamberV = new THREE.Vector3();
  const tmpCol = new THREE.Color();
  const wl = { x: 0.12, sc: 1, pitch: PITCH, bk: 1, hk: 0 };
  const camY = () => 1.7 + player.y;

  G.setWave = (n) => { wave = n; };
  G.refreshMag = () => mag.forEach((it) => { if (!it.kept) it.c = chain.pickColor(); });
  G.heal = () => { if (hp >= kit.cfg.game.playerHp) return false; hp++; return true; };
  G.startCine = (core, ox, oz) => {
    const side = player.x >= ox ? 1 : -1;
    const from = new THREE.Vector3(core.x + side * 9, core.y + 1.5, core.z + 14.5);
    const look = new THREE.Vector3(core.x, core.y - 0.4, core.z);
    const fist = hook.cineFist();
    fist.position.set(core.x + side * 1.5, core.y - 0.6, core.z + 11);
    fist.lookAt(core);
    kit.add(fist);
    G.cine = { t: 0, from, look, core: core.clone(), fist, start: fist.position.clone(), ox, oz };
    document.body.classList.add('cine');
    fx.clear();
  };
  function endCine() {
    if (!G.cine) return;
    kit.scene.remove(G.cine.fist);
    G.cine = null;
    document.body.classList.remove('cine');
    cam.fov = FOV;
    cam.updateProjectionMatrix();
  }
  G.addScore = (n) => { score += Math.round(n * meter.mult()); };
  G.getScore = () => score;
  G.release = () => { fireHeld = false; pendingFire = false; };
  G.swapHelps = () => mag.length > 1 && G.robots.length > 0 && !G.robots.some((r) => r.chain.some((it) => it.c === mag[0].c)) && G.robots.some((r) => r.chain.some((it) => it.c === mag[1].c));
  G.roll = (a) => { rollA = a * settings.shake; rollT = 0; };
  G.pitchKick = (a) => { pitchK = a * settings.shake; };
  G.portrait = () => ui.isPortrait();

  const rainbow = G.rainbow = createRainbow(G);
  const sight = G.sight = createSight(G);
  G.mag = () => mag;
  G.setCur = (c) => { if (mag[0] && c !== undefined) mag[0].c = c; };
  G.setNext = (c) => { if (!mag[1] || c === undefined) return; mag[1].c = c; mag[1].m.userData.hop = 1; mag[1].m.userData.hs = 1; G.ringPulse = Math.max(G.ringPulse, 0.4); };
  G.wildShots = () => projectiles.forEach((p) => { p.wild = true; p.m.material = rainbow.mats[0]; });

  const canvas = kit.renderer.domElement;
  const locked = () => document.pointerLockElement === canvas;
  const hover = { on: false, x: 0 };
  let cursorHidden = false;
  const setCursorHidden = (v) => { cursorHidden = v; canvas.style.cursor = v ? 'none' : ''; };
  addEventListener('keydown', (e) => { if (e.code === 'Escape') setCursorHidden(false); });
  canvas.addEventListener('mousedown', (e) => {
    if (e.button === 0) {
      setCursorHidden(true);
      if (!locked() && canvas.requestPointerLock) {
        try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (err) { console.warn('[proto] pointer lock unavailable'); }
      }
      if (kit.state !== 'play') return;
      fireHeld = true;
      pendingFire = true;
    } else if (e.button === 2) {
      if (kit.state === 'play') pendingSwap = true;
    }
  });
  addEventListener('mouseup', (e) => { if (e.button === 0) fireHeld = false; });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('mouseleave', () => { hover.on = false; });
  document.addEventListener('mousemove', (e) => {
    const onCanvas = e.target === canvas;
    hover.on = onCanvas;
    hover.x = e.clientX;
    if (kit.state !== 'play' || touch.on) return;
    if (!locked() && !onCanvas) return;
    const s = kit.cfg.game.mouseSens * (locked() ? 1 : kit.cfg.game.freeLookScale);
    look.yaw -= e.movementX * s;
    look.pitch = clamp(look.pitch - e.movementY * s, -1.3, 1.3);
  });

  function edgeTurn(dt) {
    if (locked() || !hover.on) return 0;
    const g = kit.cfg.game;
    const gui = kit.gui && !kit.gui._hidden ? kit.gui.domElement.getBoundingClientRect() : null;
    const right = gui && gui.left > innerWidth * 0.5 ? gui.left : innerWidth;
    const zone = right * g.edgeZone;
    if (zone <= 0) return 0;
    if (hover.x < zone) return ((zone - hover.x) / zone) * g.edgeTurn * dt;
    if (hover.x > right - zone) return -((hover.x - (right - zone)) / zone) * g.edgeTurn * dt;
    return 0;
  }

  kit.popText = (text, pos, color, dur, pri) => popups.caption(text, color, dur, pri);
  const camPoint = (x, y, z) => new THREE.Vector3(x, y, z).applyQuaternion(cam.quaternion).add(cam.position);

  const ui = createUI(kit, {
    touch,
    crosshair,
    fire: (v) => { fireHeld = v; if (v) pendingFire = true; },
    dash: () => { pendingDash = true; },
    jump: () => { pendingJump = true; },
    swap: () => { pendingSwap = true; },
    finish: () => { pendingHook = true; },
    look: (dx, dy) => { look.yaw -= dx; look.pitch = clamp(look.pitch - dy, -1.3, 1.3); },
    release: () => { fireHeld = false; },
  });

  function newMagItem(c, startJ, grow = 0) {
    const m = new THREE.Mesh(magGeo, magMats[c]);
    m.userData = { p: startJ, grow, hop: 0, hs: 1 };
    m.scale.setScalar(0.001);
    m.renderOrder = 1;
    weapon.add(m);
    return { c, m };
  }

  const helpOn = () => $('help')?.style.display === 'block';

  function purgeMag() {
    if (rainbow.on()) return;
    const alive = new Set(chain.aliveColors());
    if (alive.size === 0 || G.robots.some((r) => r.reloadT > 0)) return;
    const dead = mag.filter((it) => !alive.has(it.c) && !it.kept);
    if (!dead.length) return;
    dead.forEach((it) => {
      it.m.getWorldPosition(tv);
      kit.burst(tv, PALETTE[it.c], 6, 1.2, 0.025);
      weapon.remove(it.m);
    });
    mag = mag.filter((it) => alive.has(it.c) || it.kept);
    while (mag.length < kit.cfg.game.magSize) mag.push(newMagItem(chain.pickColor(), mag.length + 1));
    const gone = [...new Set(dead.map((it) => it.c))].map((c) => cname(c)).join(', ');
    if (helpOn()) kit.toast(t('gone', gone));
  }

  function fillMag() {
    mag.forEach((it) => weapon.remove(it.m));
    mag = [];
    const n = kit.cfg.game.magSize;
    for (let j = 0; j < n; j++) mag.push(newMagItem(chain.pickColor(), j, 1));
  }

  function insertMag(c) {
    const item = newMagItem(c, 1);
    mag.splice(1, 0, item);
    while (mag.length > kit.cfg.game.magSize) {
      const last = mag.pop();
      last.m.getWorldPosition(tv);
      kit.burst(tv, PALETTE[last.c], 4, 1, 0.02);
      weapon.remove(last.m);
    }
    G.ringPulse = 1;
    return item;
  }

  G.spawnAmmo = (pos, n) => {
    let ax = pos.x - player.x, az = pos.z - player.z;
    const al = Math.hypot(ax, az) || 1;
    ax /= al; az /= al;
    for (let i = 0; i < n; i++) {
      const c = chain.pickColor();
      const m = new THREE.Mesh(ammoGeo, projMats[c]);
      m.position.copy(pos);
      kit.add(m);
      const sd = (i % 2 ? 1 : -1) * (2.5 + Math.random() * 1.8), fw = 0.5 + Math.random() * 2;
      ammos.push({ m, c, t: 0, floor: world.support(pos.x, pos.z, pos.y, 0.3).y + 0.15, v: new THREE.Vector3(ax * fw - az * sd, 2.5 + Math.random() * 2, az * fw + ax * sd) });
    }
  };

  G.catchBall = (c, pos) => {
    const g = kit.cfg.game;
    insertMag(c).kept = true;
    slowT = g.catchSlowTime;
    meter.add(g.meterCatch);
    G.addScore(5);
    fx.pop(tv.copy(pos).lerp(camPoint(0, 0.2, -3), 0.7), PALETTE[c], 'CATCH!', 1.5, 0.6, 3);
    kit.burst(pos, PALETTE[c], 20, 5, 0.12);
    kit.flash(HEX[c], 0.14, 0.25);
    sfx.catch();
  };

  const overText = () => (flow.isCampaign() ? t('lvlOver', flow.st.level + 1) : t('over', overArgs[0], overArgs[1]));

  G.hurt = (from) => {
    const g = kit.cfg.game;
    if (invuln > 0 || G.dashInv > 0 || hook.busy() || kit.state !== 'play' || G.cine || endless.state.over) return false;
    hp = Math.max(0, hp - 1);
    invuln = g.invulnTime;
    hud.hurt();
    buzz(touch.on, 60);
    flow.onHurt();
    kit.flash('#ff2020', 0.12, 0.25);
    kit.shake(0.3, 0.3);
    G.roll(0.06);
    kit.hitstop(0.08);
    sfx.hurt();
    kit.popText(t('hit', hp), camPoint(0, 0, -1.5), '#ff6060', 0.9, 5);
    if (hp <= 0 && !kit.debug.god) sfx.lose();
    if (hp <= 0 && endless.active()) {
      if (!kit.debug.god) endless.gameOver();
    } else if (hp <= 0) {
      overArgs = [wave, score];
      kit.gameOver(overText());
    }
    return true;
  };

  G.pitDamage = () => {
    invuln = 0; G.dashInv = 0;
    sfx.pit();
    G.hurt(null);
    kit.toast(t('pit'));
    invuln = Math.max(invuln, kit.cfg.game.pitInvuln);
    G.dashInv = Math.max(G.dashInv, kit.cfg.game.pitInvuln);
    for (const r of G.robots) {
      if (r.type === 'part') continue;
      const dx = r.g.position.x - player.x, dz = r.g.position.z - player.z;
      const d = Math.hypot(dx, dz) || 1;
      if (d > 7) continue;
      r.kv.x = (dx / d) * 16;
      r.kv.z = (dz / d) * 16;
      r.stun = 1.4;
      r.cool = Math.max(r.cool, 2);
      if (r.type === 'drone' && (r.mode === 'warn' || r.mode === 'dive')) r.mode = 'rise';
      else if (r.type === 'thrower') enemies.dropHeld(r);
    }
    for (let i = enemies.shots.length - 1; i >= 0; i--) if (enemies.shots[i].m.position.distanceTo(tv.set(player.x, player.y + 1, player.z)) < 9) { kit.scene.remove(enemies.shots[i].m); enemies.shots.splice(i, 1); }
    G.ring(tv.set(player.x, player.y + 0.3, player.z), 7);
  };

  const rayDir = new THREE.Vector3(), fwd = new THREE.Vector3(), bp = new THREE.Vector3(), edge = new THREE.Vector3(), rawDir = new THREE.Vector3(), toT = new THREE.Vector3();
  function assist(dir) {
    const g = kit.cfg.game;
    assistInfo.used = false;
    if (g.aimAssist !== 'on') return dir;
    const cone = THREE.MathUtils.degToRad(touch.on ? g.assistTouch : g.assistMouse);
    const strength = touch.on ? g.assistTouchPull : g.assistMousePull;
    fwd.set(0, 0, -1).applyQuaternion(cam.quaternion);
    let best = null, ba = cone;
    for (let ri = 0; ri < G.robots.length; ri++) {
      const r = G.robots[ri];
      for (let i = 0; i < r.chain.length; i++) {
        if (r.chain[i].c < 0) continue;
        chain.toWorld(r, 0, chain.slotY(r, i), r.cz, bp);
        toT.copy(bp).sub(cp);
        const d = toT.length();
        if (d > 32 || d < 1) continue;
        const a = Math.max(0, fwd.angleTo(toT) - Math.atan(BR / d));
        if (a < ba) { ba = a; best = { ri, i, p: bp.clone(), d }; }
      }
    }
    if (!best || !world.los(cp, best.p)) return dir;
    const along = toT.copy(best.p).sub(mp).dot(dir);
    const miss = edge.copy(mp).addScaledVector(dir, along).distanceTo(best.p);
    if (miss < BR + 0.1) return dir;
    edge.copy(cp).addScaledVector(fwd, best.d).sub(best.p);
    edge.clampLength(0, 0.09).add(best.p);
    rawDir.copy(dir);
    toT.copy(edge).sub(mp).normalize();
    dir.lerp(toT, strength).normalize();
    Object.assign(assistInfo, { used: true, angle: +THREE.MathUtils.radToDeg(ba).toFixed(2), robot: best.ri, ball: best.i });
    return dir;
  }

  function aimRay() {
    cam.rotation.set(look.pitch, look.yaw, 0);
    cam.position.set(player.x, camY(), player.z);
    cam.updateMatrixWorld(true);
    muzzle.getWorldPosition(mp);
    cam.getWorldPosition(cp);
    aim.set(0, 0, -1).applyQuaternion(cam.quaternion).multiplyScalar(40).add(cp);
    rayDir.subVectors(aim, mp).normalize();
    return assist(rayDir);
  }

  function stepProjectile(p, dt) {
    const from = p.p.clone();
    const to = from.clone().addScaledVector(p.v, dt);
    const n = Math.max(1, Math.ceil(from.distanceTo(to) / 0.12));
    const pt = new THREE.Vector3();
    for (let s = 1; s <= n; s++) {
      pt.lerpVectors(from, to, s / n);
      if (world.blocked(pt)) { kit.burst(pt, PALETTE[p.c], 6, 3, 0.1); return true; }
      const hit = chain.testProjectile(pt);
      if (hit) {
        const hw = chain.toWorld(hit.r, hit.local.x, hit.local.y, hit.local.z, new THREE.Vector3());
        p.lastResult = chain.insertBall(hit.r, hit.idx, p.wild ? rainbow.pick(hit.r, hit.idx) : p.c, hw, hit.local);
        return true;
      }
    }
    p.p.copy(to);
    p.age += dt;
    p.m.position.copy(to).addScaledVector(p.off, Math.max(0, 1 - p.age / 0.09));
    return false;
  }

  const probePt = new THREE.Vector3();
  function probeAim() {
    const dir = aimRay();
    for (let d = 0.2; d < 46; d += 0.12) {
      probePt.copy(mp).addScaledVector(dir, d);
      if (world.blocked(probePt)) return null;
      const hit = chain.testProjectile(probePt);
      if (hit) return hit;
    }
    return null;
  }

  function fire(force = false) {
    if (kit.state !== 'play' || mag.length === 0 || hook.busy()) return false;
    if (!force && fireCd > 0) return false;
    const g = kit.cfg.game;
    const dir = aimRay().clone();
    if (assistInfo.used) assistInfo.count++;
    const item = mag.shift();
    item.m.getWorldPosition(chamberV);
    weapon.remove(item.m);
    const wild = rainbow.on();
    const m = new THREE.Mesh(projGeo, wild ? rainbow.mats[0] : projMats[item.c]);
    m.position.copy(chamberV);
    kit.add(m);
    projectiles.push({ p: mp.clone(), v: dir.multiplyScalar(g.ballSpeed * (meter.over() ? 1.25 : 1)), c: item.c, wild, m, life: 3, off: chamberV.clone().sub(mp), age: 0 });
    mag.push(newMagItem(chain.pickColor(), mag.length + 1));
    fireCd = g.fireDelay * (meter.over() ? g.overdriveFire : 1);
    recoil = 1;
    kick += g.recoilKick * (meter.over() ? 0.5 : 1);
    flashT = 0.06;
    flashMat.color.setHex(PALETTE[item.c]);
    G.ringPulse = Math.max(G.ringPulse, 0.6);
    kit.shake(0.02, 0.06);
    sfx.shot();
    return true;
  }

  function swapMag() {
    if (mag.length < 2) return;
    G.counters.swaps++;
    [mag[0], mag[1]] = [mag[1], mag[0]];
    mag[0].m.userData.hop = 1; mag[0].m.userData.hs = 1;
    mag[1].m.userData.hop = 1; mag[1].m.userData.hs = -1;
    G.ringPulse = 1;
    sfx.swap();
  }

  function doHook() {
    const ok = hook.start();
    if (!ok && kit.state === 'play' && !hook.busy()) { kit.toast(t('noTarget')); sfx.reject(); }
    return ok;
  }

  function reset() {
    endCine();
    zones.reset();
    boss.clear();
    endless.stop();
    enemies.reset();
    stutter.reset();
    rainbow.reset();
    sight.reset();
    tutor.cancel();
    chain.reset();
    hook.reset();
    meter.reset();
    popups.clear();
    G.bolts.clear();
    projectiles.forEach((p) => kit.scene.remove(p.m));
    projectiles = [];
    ammos.forEach((a) => kit.scene.remove(a.m));
    ammos = [];
    ghost.visible = false;
    if (ghost.parent) ghost.parent.remove(ghost);
    ringMesh.visible = false;
    fx.clear();
    const g = kit.cfg.game;
    const mapName = flow.mapName();
    if (world.name !== mapName) world.load(mapName);
    world.time = 0;
    G.S = g.robotScale;
    hp = g.playerHp;
    wave = 1; score = 0; G.kills = 0; invuln = 0; G.dashInv = 0; fireCd = 0; gapTimer = 0; recoil = 0; slowT = 0;
    kick = 0; G.fovKick = 0; G.fovHold = 0; flashT = 0; G.ringPulse = 0; G.landDip = 0; rollT = 9; pitchK = 0;
    G.frozen = false;
    fireHeld = false; pendingFire = false; pendingSwap = false; pendingDash = false; pendingJump = false; pendingHook = false;
    overArgs = null;
    Object.assign(assistInfo, { used: false, count: 0 });
    pl.reset(world.map.start);
    look.yaw = world.map.start.yaw; look.pitch = 0;
    pipsEl.innerHTML = '';
    pipEls.length = 0;
    for (let i = 0; i < g.dashCharges; i++) {
      const p = document.createElement('div');
      p.className = 'pip full';
      p.innerHTML = '<i style="width:100%"></i>';
      pipEls.push(pipsEl.appendChild(p));
    }
    lastPip = '';
    mag.forEach((it) => weapon.remove(it.m));
    mag = [];
    G.counters.swaps = 0;
    flow.begin();
    if (world.name === 'endless') endless.begin();
    else if (!flow.isCampaign()) spawnWave();
    fillMag();
    if (flow.isCampaign() && flow.st.level === 0) mag[0].c = 1;
  }

  function spawnWave() {
    enemies.spawnWave(wave);
    msgTimer = 1.4;
    kit.message(t('wave', wave));
    mag.forEach((it) => { if (!it.kept) it.c = chain.pickColor(); });
  }

  function update(dtReal) {
    const g = kit.cfg.game;
    const inp = kit.input;
    if (ui.isPortrait() || flow.halted()) { fireHeld = false; pendingFire = false; pendingSwap = false; pendingDash = false; pendingJump = false; pendingHook = false; return; }
    let dt = dtReal * flow.timeScale(dtReal);
    if (slowT > 0) { slowT -= dtReal; dt *= g.catchSlow; }
    const turn = (inp.isDown('ArrowLeft') ? 1 : 0) - (inp.isDown('ArrowRight') ? 1 : 0);
    look.yaw += turn * g.arrowTurn * dt + edgeTurn(dt);

    if (inp.pressed('KeyQ')) pendingSwap = true;
    if (inp.pressed('ShiftLeft') || inp.pressed('ShiftRight')) pendingDash = true;
    if (inp.pressed('Space')) pendingJump = true;
    if (inp.pressed('KeyF')) pendingHook = true;

    if (hook.state.phase === 'impact') { stutter.flush(); hook.update(dtReal); return; }

    const lesson = tutor.gate(dtReal, { fire: pendingFire, swap: pendingSwap, dash: pendingDash, jump: pendingJump, hook: pendingHook });
    if (lesson.hold) { fireHeld = false; pendingFire = false; pendingSwap = false; pendingDash = false; pendingJump = false; pendingHook = false; return; }
    if (lesson.only) {
      pendingSwap = lesson.only === 'swap'; pendingDash = lesson.only === 'dash'; pendingJump = lesson.only === 'jump'; pendingHook = lesson.only === 'hook';
      pendingFire = lesson.only === 'fire'; fireCd = 0;
    }

    stutter.flush();
    world.update(dt);
    if (pendingSwap) { pendingSwap = false; swapMag(); }
    if (pendingHook) { pendingHook = false; doHook(); }
    if (pendingDash) {
      pendingDash = false;
      if (pl.doDash() && lesson.dir) { const l = Math.hypot(...lesson.dir) || 1; dash.dx = lesson.dir[0] / l; dash.dz = lesson.dir[1] / l; }
    }
    if (pendingJump) { pendingJump = false; pl.doJump(); }

    pl.step(dt);
    hook.update(dt);
    cam.position.set(player.x, camY(), player.z);
    cam.rotation.set(look.pitch, look.yaw, 0);

    if (fireCd > 0) fireCd -= dt;
    if (pendingFire) { pendingFire = false; fire(); }
    else if (fireHeld && g.autoFire === 'hold') fire();
    if (invuln > 0) invuln -= dt;

    for (let i = projectiles.length - 1; i >= 0; i--) {
      const p = projectiles[i];
      p.life -= dt;
      if (p.life <= 0 || stepProjectile(p, dt)) {
        kit.scene.remove(p.m);
        projectiles.splice(i, 1);
      } else kit.burst(p.p, PALETTE[p.c], 1, 0.4, 0.07);
    }

    for (let i = ammos.length - 1; i >= 0; i--) {
      const a = ammos[i];
      a.t += dt;
      if (a.t < 0.45) {
        a.v.y -= 14 * dt;
        a.m.position.addScaledVector(a.v, dt);
        if (a.m.position.y < a.floor) { a.m.position.y = a.floor; a.v.y *= -0.45; a.v.x *= 0.8; a.v.z *= 0.8; }
      } else {
        tv.set(player.x, camY() - 0.4, player.z).sub(a.m.position);
        const d = tv.length();
        if (d < 0.9) { insertMag(a.c); sfx.pick(); kit.scene.remove(a.m); ammos.splice(i, 1); continue; }
        a.m.position.addScaledVector(tv.multiplyScalar(1 / d), Math.min(d, (8 + (a.t - 0.45) * 18) * dt));
      }
      if (Math.random() < 0.5 && a.m.position.distanceTo(cam.position) > 2) kit.burst(a.m.position, PALETTE[a.c], 1, 0.3, 0.05);
    }

    chain.update(dt);
    enemies.update(dt);
    boss.update(dt);
    endless.update(dt);
    zones.update(dt);
    meter.update(dt);
    rainbow.update(dtReal);
    sight.update(dtReal);

    purgeMag();
    flow.update(dt);
    if (!flow.isCampaign() && !endless.active() && G.robots.length === 0 && gapTimer <= 0 && kit.state === 'play' && !chain.pending()) gapTimer = g.waveDelay;
    if (gapTimer > 0) {
      gapTimer -= dt;
      if (gapTimer <= 0) { gapTimer = 0; wave++; spawnWave(); }
    }
  }

  const arrowLayer = document.createElement('div');
  arrowLayer.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden';
  document.body.appendChild(arrowLayer);
  const arrowEls = [];
  const av = new THREE.Vector3();

  function updateArrows() {
    const g = kit.cfg.game;
    const show = g.offscreenArrows === 'on' && kit.state === 'play' && !G.cine && !endless.state.over;
    const gui = kit.gui && !kit.gui._hidden ? kit.gui.domElement.getBoundingClientRect() : null;
    const right = gui && gui.left > innerWidth * 0.5 ? gui.left : innerWidth;
    const used = { L: 0, R: 0 };
    let k = 0;
    if (show) {
      cam.updateMatrixWorld();
      for (const r of G.robots) {
        av.set(r.g.position.x, r.g.position.y + 0.9, r.g.position.z).applyMatrix4(cam.matrixWorldInverse);
        const behind = av.z > -0.1;
        const nx = behind ? Math.sign(av.x || 1) * 2 : (av.x / -av.z) / (Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.aspect);
        const ny = behind ? 0 : (av.y / -av.z) / Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
        if (Math.abs(nx) <= 1 && (Math.abs(ny) <= 1.05 || r.type === 'part')) continue;
        const vert = Math.abs(nx) <= 1;
        const side = nx < 0 ? 'L' : 'R';
        const el = arrowEls[k] ?? (arrowEls[k] = arrowLayer.appendChild(document.createElement('div')));
        const dist = Math.hypot(r.g.position.x - player.x, r.g.position.z - player.z);
        const near = clamp(1 - (dist - 2) / 14, 0, 1);
        const size = 22 + near * 22;
        const dy = r.g.position.y - player.y;
        const tier = dy > 6 ? '▲▲' : dy > 1.8 ? '▲' : dy < -6 ? '▼▼' : dy < -1.8 ? '▼' : '';
        el.textContent = side === 'L' ? `◀${tier}` : `${tier}▶`;
        el.style.cssText = `position:absolute;top:${innerHeight * 0.3 + used[side] * 44}px;${side === 'L' ? 'left:10px' : `left:${right - size * (tier ? 2 : 1) - 14}px`};font-size:${size}px;line-height:1;color:${r.stunned ? '#ffcc33' : r.mode === 'warn' ? '#ffffff' : `hsl(${50 - near * 50},100%,55%)`};text-shadow:0 0 6px #000;opacity:${0.55 + near * 0.45}`;
        if (vert) {
          el.textContent = ny > 0 ? '▲' : '▼';
          el.style.left = `${clamp((nx + 1) / 2, 0.22, 0.78) * innerWidth - size / 2}px`;
          el.style.top = `${ny > 0 ? Math.max(70, innerHeight * 0.13) : innerHeight * 0.74}px`;
        } else used[side]++;
        k++;
      }
    }
    for (let i = k; i < arrowEls.length; i++) arrowEls[i].style.display = 'none';
  }

  function batch() {
    inst.begin();
    for (const r of G.robots) {
      if (!r.g.visible) continue;
      r.g.updateMatrixWorld(true);
      for (const it of r.chain) if (it.c >= 0) inst.add(it.m);
      if (r.rig?.ringB) { inst.add(r.rig.ringB); inst.add(r.rig.ringT); }
    }
    for (const s of stutter.items) {
      if (!s.robot) continue;
      s.robot.g.updateMatrixWorld(true);
      for (const it of s.robot.chain) if (it.c >= 0) inst.add(it.m);
      if (s.robot.rig.ringB) { inst.add(s.robot.rig.ringB); inst.add(s.robot.rig.ringT); }
    }
    for (const a of ammos) { a.m.updateMatrixWorld(); inst.add(a.m); }
    inst.end();
  }

  const coarse = matchMedia('(pointer:coarse)').matches;
  const perf = { acc: 0, n: 0, fps: 60, good: 0, max: Math.min(devicePixelRatio, coarse ? 1.5 : 2), pr: Math.min(devicePixelRatio, coarse ? 1.5 : 2) };
  function setPR(v) {
    perf.pr = clamp(v, 0.5, perf.max);
    kit.renderer.setPixelRatio(perf.pr);
    kit.renderer.setSize(innerWidth, innerHeight);
  }
  function adaptRes(dt) {
    perf.acc += dt;
    perf.n++;
    if (perf.acc < 1) return;
    perf.fps = perf.n / perf.acc;
    perf.acc = 0;
    perf.n = 0;
    if (kit.cfg.game.adaptiveRes !== 'on') { if (perf.pr !== perf.max) setPR(perf.max); return; }
    if (perf.fps < 48) { perf.good = 0; if (perf.pr > 0.5) setPR(perf.pr - 0.15); }
    else if (perf.fps > 57) { perf.good++; if (perf.good >= 4 && perf.pr < perf.max) { perf.good = 0; setPR(perf.pr + 0.1); } }
    else perf.good = 0;
  }

  const pv = { sim: null, label: '', col: '', robot: -1, idx: -1 };
  let fclock = 0;

  function updatePreview() {
    const g = kit.cfg.game;
    for (const r of G.robots) { r.pvIdx = -1; for (const it of r.chain) it.hl = false; }
    let hit = null;
    if (g.preview === 'on' && kit.state === 'play' && mag.length && G.robots.length && !hook.busy()) hit = probeAim();
    let label = '', col = '#fff';
    pv.sim = null; pv.robot = -1; pv.idx = -1;
    if (hit) {
      const r = hit.r, wild = rainbow.on(), c = wild ? rainbow.pick(r, hit.idx) : mag[0].c;
      const sim = chain.simulate(r.chain.map((it) => it.c), hit.idx, c);
      if (ghost.parent !== r.g) r.g.add(ghost);
      ghost.visible = true;
      ghost.material = sim.full ? ghostFullMat : wild ? rainbow.ghost : ghostMats[c];
      if (!sim.full && !wild) ghost.material.opacity = sim.run ? 0.9 : 0.55;
      ghost.position.set(0, chain.slotY(r, hit.idx), r.cz);
      ghost.scale.setScalar((sim.run ? 1 : 0.88) * (1 + 0.07 * Math.sin(fclock * 12)));
      if (!sim.full) r.pvIdx = hit.idx;
      if (sim.run) {
        for (let i = sim.run[0]; i <= sim.run[1]; i++) {
          if (i === hit.idx) continue;
          const it = r.chain[i < hit.idx ? i : i - 1];
          if (it) it.hl = true;
        }
        label = sim.bomb ? t('pvBomb') : sim.cleared ? t('pvKill') : t('pvPop', sim.popped, sim.combo);
      } else label = sim.full ? t('pvFull') : t('pvGrow', cname(c));
      col = sim.full ? '#bbbbbb' : sim.bomb ? '#ff9a3a' : HEX[c];
      pv.sim = sim; pv.robot = G.robots.indexOf(r); pv.idx = hit.idx;
    } else if (ghost.visible) {
      ghost.visible = false;
      if (ghost.parent) ghost.parent.remove(ghost);
    }
    if (label !== pv.label || col !== pv.col) {
      pv.label = label; pv.col = col;
      pvLabel.textContent = label;
      pvLabel.style.color = col;
    }
  }

  function layoutWeapon(dt) {
    const g = kit.cfg.game;
    const a = cam.aspect;
    const k = clamp((a - 0.56) / 1.0, 0, 1);
    wl.x = lerp(-0.035, 0.12, k);
    wl.sc = lerp(1, 1.1, k);
    const hw = Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * 0.5 * a;
    const right = (hw * 0.93 - wl.x) / wl.sc;
    const n = g.magSize;
    wl.pitch = clamp((right - X0 - MR * 1.35) / Math.max(1, n - 1), 0.022, PITCH);
    wl.bk = Math.min(1, wl.pitch / PITCH);
    const hv = Math.hypot(player.vx, player.vz);
    const grounded = player.grounded;
    if (grounded && hv > 1) bobT += dt * hv * 1.5;
    const bobAmt = grounded ? clamp(hv / g.playerSpeed, 0, 1.2) : 0;
    G.landDip = Math.max(0, G.landDip - dt * 4);
    wl.hk += ((hook.busy() ? 1 : 0) - wl.hk) * (1 - Math.exp(-14 * dt));
    weapon.position.set(
      wl.x + Math.sin(bobT) * 0.006 * bobAmt + wl.hk * 0.09,
      -0.2 - Math.abs(Math.cos(bobT)) * 0.008 * bobAmt - G.landDip * 0.05 - (dash.t > 0 ? 0.03 : 0) - wl.hk * 0.16,
      -0.6 + recoil * 0.07 + (dash.t > 0 ? 0.04 : 0),
    );
    weapon.rotation.set(0.04 + recoil * 0.08 - wl.hk * 0.25, clamp(wl.x * 0.8, -0.03, 0.1) - wl.hk * 0.15, -wl.hk * 0.2);
    const over = meter.over();
    weapon.scale.setScalar(wl.sc * (over ? 1.04 + 0.015 * Math.sin(fclock * 30) : 1));
    const len = n * wl.pitch + 0.02;
    tube.scale.set(wl.bk, len, wl.bk);
    tube.position.x = X0 - 0.01 + (n * wl.pitch) / 2;
    rail.scale.set(wl.bk, len, wl.bk);
    rail.position.x = tube.position.x;
    endRing.position.x = X0 + n * wl.pitch;
    endRing.scale.setScalar(wl.bk);
    chamberRing.scale.setScalar(wl.bk * (1 + 0.25 * G.ringPulse));
    muzzleRing.scale.setScalar(1 + 0.2 * G.ringPulse + (over ? 0.25 : 0));
    const cur = mag[0] ? mag[0].c : 0;
    tmpCol.setHex(over && Math.floor(fclock * 12) % 2 ? 0xffe600 : PALETTE[cur]);
    if (rainbow.on()) tmpCol.copy(rainbow.mats[0].color);
    stripeMat.emissive.lerp(tmpCol, 1 - Math.exp(-12 * dt));
    stripeMat.emissiveIntensity = 1.4 + G.ringPulse * 1.2 + (over ? 1.2 : 0);
    G.ringPulse = Math.max(0, G.ringPulse - dt * 4);
    recoil = Math.max(0, recoil - dt * 8);
    if (flashT > 0) {
      flashT -= dt;
      flashMesh.visible = flashT > 0;
      flashMesh.scale.setScalar((0.6 + (flashT / 0.06) * 1.2) * (over ? 0.3 : 0.2));
    } else flashMesh.visible = false;
  }

  function nearScale(pos, rad, limit) {
    const d = pos.distanceTo(cam.position);
    return clamp((d - 0.7) / 0.8, 0, 1) * Math.min(1, (d * limit) / rad);
  }

  function frame(dt) {
    const g = kit.cfg.game;
    const still = kit.debug.paused;
    const stopped = hook.state.phase === 'impact';
    const asleep = tutor.active() || stutter.active();
    stutter.unshake();
    fclock += dt;
    adaptRes(dt);
    if (cursorHidden && (kit.state !== 'play' || kit.debug.paused)) setCursorHidden(false);
    ui.frame();
    if (kit.state === 'ready') kit.input.inject('Tap');
    updateArrows();
    kick *= Math.exp(-10 * dt);
    G.fovKick *= Math.exp(-(stopped ? 0.5 : 7) * dt);
    if (hook.state.phase !== 'fly') G.fovHold *= Math.exp(-8 * dt);
    rollT += dt;
    pitchK *= Math.exp(-9 * dt);
    const roll = rollT < 0.6 && kit.cfg.kit.shake ? rollA * Math.exp(-7 * rollT) * Math.cos(26 * rollT) : 0;
    const fv = FOV + G.fovKick + G.fovHold + (meter.over() ? 4 : 0);
    if (Math.abs(cam.fov - fv) > 0.02) { cam.fov = fv; cam.updateProjectionMatrix(); }
    cam.rotation.set(look.pitch, look.yaw, 0);
    cam.position.set(player.x, camY(), player.z);
    layoutWeapon(dt);
    const jolt = stutter.wave();
    weapon.position.x += jolt * 0.004;
    cam.updateMatrixWorld(true);
    styleFrame(kit.renderer, look.yaw);
    sky.update(cam.position, fclock);
    fx.update(stopped ? dt * 0.25 : dt);
    hud.frame(stopped ? 0 : dt);
    updatePreview();
    cam.rotation.set(look.pitch + kick + pitchK, look.yaw, roll);
    meter.frame();
    sfx.music(boss.state.active && !boss.state.dead ? 'boss' : 'main', meter.over() ? 3 : meter.state.tier, ui.isPortrait() ? 'mute' : kit.state !== 'play' || still || flow.halted() ? 'menu' : 'play');
    if (G.cine) {
      const c = G.cine;
      c.t += dt;
      const u = Math.min(1, c.t / 0.42);
      c.fist.position.lerpVectors(c.start, c.core, u * u * 0.9);
      c.fist.visible = c.t < 0.75;
      cam.position.copy(c.from);
      cam.position.z += Math.min(2.5, c.t * 0.7);
      cam.lookAt(c.look);
      if (cam.fov !== 58) { cam.fov = 58; cam.updateProjectionMatrix(); }
      cam.updateMatrixWorld(true);
      if (c.t > 3.6) endCine();
    }

    enemies.frame(stopped || asleep ? 0 : dt, fclock);
    world.lod(cam.position.x, cam.position.z);
    boss.frame(stopped || asleep || flow.halted() || still ? 0 : dt);
    rainbow.frame(fclock);
    sight.frame();
    tutor.frame(dt);
    endless.frame(fclock);
    flow.frame(dt);
    hook.frame(fclock);
    const marks = hook.markers();
    G.bolts.update(still ? 0 : dt);
    if (ringT > 0) {
      ringT -= still ? 0 : dt;
      const u = 1 - Math.max(0, ringT) / 0.4;
      ringMesh.scale.setScalar(Math.max(0.1, ringR * Math.sqrt(u)));
      ringMesh.material.opacity = 1 - u;
      ringMesh.visible = ringT > 0;
    }
    const e1 = 1 - Math.exp(-14 * dt);
    mag.forEach((it, j) => {
      const m = it.m, u = m.userData;
      u.p += (j - u.p) * e1;
      u.grow = Math.min(1, u.grow + dt * 5);
      u.hop = Math.max(0, u.hop - dt * 3.5);
      const gr = 1 - (1 - u.grow) ** 3;
      m.position.set(X0 + u.p * wl.pitch, SY + Math.sin(Math.PI * u.hop) * 0.035 * u.hs, SZ);
      m.scale.setScalar(Math.max(0.001, wl.bk * (1 + 0.5 * clamp(1 - u.p, 0, 1)) * gr));
      m.material = rainbow.on() ? rainbow.mats[j % 6] : j === 0 ? magHiMats[it.c] : magMats[it.c];
    });
    weapon.visible = !G.cine && !(invuln > 0 && Math.floor(invuln * 12) % 2 === 0);
    chain.frameDebris(nearScale);
    for (const a of ammos) {
      a.m.rotation.y += dt * 6;
      const sc = (1 + 0.15 * Math.sin(fclock * 10 + a.c)) * nearScale(a.m.position, 0.13, 0.032);
      a.m.visible = sc > 0.05;
      a.m.scale.setScalar(Math.max(0.01, sc));
    }
    if (msgTimer > 0 && !flow.isCampaign()) {
      msgTimer -= dt;
      if (msgTimer <= 0 && kit.state === 'play') kit.message('');
    }
    let want = null;
    if (kit.state === 'over' && overArgs) want = `${overText()}\n\n${t('again', touch.on)}`;
    if (want !== null && $('msgBox').textContent !== want) kit.message(want);

    const cur = mag[0] ? mag[0].c : 0;
    crosshair.style.borderColor = rainbow.on() ? `#${rainbow.mats[0].color.getHexString()}` : HEX[cur];
    crosshair.style.display = kit.state === 'over' || G.cine || endless.state.over ? 'none' : 'block';
    reticle.style.display = kit.state === 'over' || G.cine || endless.state.over ? 'none' : 'flex';
    if (kit.state === 'over' && locked()) document.exitPointerLock();

    let ps = '';
    pipEls.forEach((p, i) => {
      const fill = i < dash.charges ? 1 : i === dash.charges ? dash.timer / g.dashRecharge : 0;
      ps += `${i < dash.charges ? 'F' : ''}${fill.toFixed(2)}|`;
    });
    if (ps !== lastPip) {
      lastPip = ps;
      pipEls.forEach((p, i) => {
        const full = i < dash.charges;
        p.className = full ? 'pip full' : 'pip';
        p.firstChild.style.width = `${(full ? 1 : i === dash.charges ? dash.timer / g.dashRecharge : 0) * 100}%`;
      });
    }
    const sel = marks.sel;
    const pt = sel && !marks.shown ? t(sel.close ? 'promptPunch' : 'promptHook', touch.on) : '';
    if (promptEl.textContent !== pt) promptEl.textContent = pt;
    ui.setHook(!!sel, sel ? (sel.close ? 'bFin' : 'bHook') : 'bHook');

    stutter.shake(dt);
    hud.update({ hp, maxHp: g.playerHp, wave, level: flow.isCampaign() ? flow.st.level + 1 : 0, robots: endless.active() ? endless.remaining() : flow.remaining(), score, cur: cname(cur), hex: HEX[cur], invuln, frozen: G.frozen, touch: touch.on, locked: locked(), cursorHidden: cursorHidden || !!flow.menu.open });
    batch();
  }

  const flow = G.flow = createFlow(G);
  const tutor = G.tutor = createTutor(G, { probe: probeAim, refillDash: pl.refillDash });
  G.refillDash = pl.refillDash;

  async function prepare(step) {
    const late = new Promise((r) => setTimeout(r, 15000));
    sfx.part.on = (k) => step(0.75 * k);
    await Promise.race([sfx.effects, late]);
    sfx.part.on = () => 0;
    await warmUp(kit, G, (k) => step(0.75 + 0.25 * k));
  }

  return { reset, update, frame, prepare };
}
