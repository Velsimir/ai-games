import * as THREE from 'three';
import { t } from './i18n.js';

const KEY = 'rmf-tutor';
const PI = Math.PI;
const clamp = THREE.MathUtils.clamp;

const CSS = `
#tut{position:fixed;inset:0;z-index:9;pointer-events:none;display:none}
#tut svg{position:absolute;inset:0;width:100%;height:100%}
#tut circle{fill:none;stroke:#ffe600;stroke-width:6;animation:tutp .45s infinite alternate;transform-box:fill-box;transform-origin:center}
@keyframes tutp{from{transform:scale(1)}to{transform:scale(1.14)}}
#tutText{position:fixed;left:50%;top:18%;transform:translate(-50%,-50%);z-index:11;pointer-events:none;display:none;width:max-content;max-width:min(620px,70vw);text-align:center;background:#ffe600;border:5px solid #14101f;border-radius:18px;box-shadow:5px 6px 0 #14101f;padding:9px 22px;font:900 22px/1.2 "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
#tutKey{position:fixed;left:50%;bottom:14%;transform:translateX(-50%);z-index:11;pointer-events:none;display:none;flex-direction:column;align-items:center;gap:6px;font:900 30px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
#tutKey kbd{font:inherit;background:#fff;border:5px solid #14101f;border-radius:16px;box-shadow:0 8px 0 #14101f;padding:10px 30px;min-width:70px;text-align:center;white-space:nowrap;animation:tutk .4s infinite alternate}
#tutKey .ms{width:62px;height:90px;border:5px solid #14101f;border-radius:31px;background:#fff;box-shadow:0 8px 0 #14101f;position:relative;overflow:hidden;animation:tutk .4s infinite alternate}
#tutKey .ms::before{content:"";position:absolute;left:0;top:0;width:28px;height:38px;background:#ff2d4a;border-right:4px solid #14101f;border-bottom:4px solid #14101f}
@keyframes tutk{from{translate:0 0}to{translate:0 6px}}
#tutSkip{position:fixed;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:1101;display:none;font:900 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;background:#fff4c2;border:3px solid #14101f;border-radius:10px;padding:4px 14px;cursor:pointer}
body.tut #touch .tb{opacity:.12;animation:none}
body.tut #touch .tb.tut{opacity:1;background:#ffe600;border-color:#14101f;color:#14101f;box-shadow:0 0 0 6px #fff,0 0 0 11px #14101f,0 0 30px 14px #ffe600;animation:tutb .4s infinite alternate}
@keyframes tutb{from{scale:1}to{scale:1.14}}
body.tut #hintPl,body.tut #gest,body.tut #goMk,body.tut #goals,body.tut .pop{visibility:hidden}
@media (max-height:480px){#tutText{font-size:15px;top:20%;max-width:52vw;padding:5px 12px;border-width:3px}#tutSkip{font-size:11px}}
`;

export function createTutor(G, api) {
  const { kit, world, cam, look, sfx } = G;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  const make = (id, html = '', tag = 'div') => {
    const e = document.createElement(tag);
    e.id = id;
    e.innerHTML = html;
    document.body.appendChild(e);
    return e;
  };
  const veil = make('tut', '<svg><path fill="#14101f" fill-opacity=".62" fill-rule="evenodd"/><circle r="0"/></svg>');
  const textEl = make('tutText'), keyEl = make('tutKey'), skipBtn = make('tutSkip', '', 'button');
  const path = veil.querySelector('path'), circle = veil.querySelector('circle');

  let learned = new Set();
  try { learned = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { learned = new Set(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...learned])); } catch { return false; } return true; };
  const learn = (id) => { learned.add(id); save(); };

  let cur = null, carry = null, cool = 0, off = false;
  const log = [];
  const tv = new THREE.Vector3(), at = new THREE.Vector3();

  const chest = () => tv.set(G.player.x, G.player.y + 1.1, G.player.z);
  const robotPoint = (r, out) => (r.centre ? r.centre(out) : out.set(r.g.position.x, r.g.position.y + (r.type === 'drone' ? 0.4 : 1.6), r.g.position.z));
  const dist = (r) => Math.hypot(r.g.position.x - G.player.x, r.g.position.z - G.player.z);
  const hookList = () => G.hook.survey();

  const onStrip = () => Math.abs(G.player.x) < 12.3;

  function findShot() {
    const c = chest();
    return G.enemies.shots.find((s) => {
      if (s.boss) return false;
      const d = s.m.position.distanceTo(c);
      return d > 1.8 && d < 4.6 && s.v.x * (c.x - s.m.position.x) + s.v.z * (c.z - s.m.position.z) > 0;
    }) ?? null;
  }

  function cross(id, mine, z0, z1) {
    const p = G.player;
    if (!p.grounded || !onStrip() || p.z < z0 || p.z > z1 || carry) return null;
    return { id, act: 'jump', text: mine, stage: 1, point: () => at.set(p.x, 0.2, z0 - (id === 'jump2' ? 4.6 : 8.4)), look: () => at.set(p.x, 0.2, z0 - 6), valid: () => true };
  }

  function hookLesson(id, find, text) {
    const item = find(hookList().list);
    if (!item) return null;
    const obj = item.obj;
    return {
      id, act: 'hook', text,
      point: () => (item.kind === 'hook' ? at.set(obj.x, obj.y - 0.1, obj.z) : robotPoint(obj, at)),
      valid: () => hookList().list.some((x) => x.obj === obj),
      accept: () => hookList().best?.obj === obj,
      turn: true,
    };
  }

  const LESSONS = [
    { id: 'shoot', level: 0, find() {
      if (G.chain.stats.pops > 0) { learn('shoot'); return null; }
      const r = G.robots.find((o) => G.sight.seen(o));
      if (!r || G.flow.st.t < 0.8) return null;
      G.setCur(r.chain[0].c);
      return { id: 'shoot', act: 'fire', text: 'tShoot', turn: true, point: () => robotPoint(r, at), aim: () => G.chain.toWorld(r, 0, G.chain.slotY(r, 0) + 0.15, r.cz, at), valid: () => !r.dead, accept: () => api.probe()?.r === r };
    } },
    { id: 'swap', level: 0, find() {
      if (!learned.has('shoot') || cool > 0 || G.chain.pending()) return null;
      const r = G.robots.find((o) => !o.calm && !o.stunned && G.sight.seen(o) && dist(o) < 20 && o.spawnT >= 0.5);
      const mag = G.mag();
      if (!r || mag.length < 2) return null;
      const have = r.chain.map((it) => it.c);
      const wrong = [0, 1, 2, 3, 4].find((c) => !have.includes(c) && G.flow.palette().includes(c)) ?? [0, 1, 2, 3, 4].find((c) => !have.includes(c));
      G.setCur(wrong);
      G.setNext(have.find((c) => c >= 0));
      return { id: 'swap', act: 'swap', text: 'tSwap', turn: true, point: () => robotPoint(r, at), valid: () => !r.dead };
    } },
    { id: 'jump2', level: 1, find() {
      if (G.player.grounded && G.player.z < 5.6) { learn('jump2'); return null; }
      return cross('jump2', 'tJump', 9.15, 10.7);
    } },
    { id: 'dash', level: 1, find() {
      if (G.player.grounded && G.player.z < -8.8) { learn('dash'); return null; }
      return cross('dash', 'tJumpWide', -1.45, 0.1);
    } },
    { id: 'cable', level: 2, find() {
      if (G.hook.stats.punches > 0) { learn('cable'); return null; }
      if (G.flow.st.t < 1.2) return null;
      return hookLesson('cable', (list) => list.find((x) => x.kind === 'robot' && x.obj.spawnT >= 0.5 && G.sight.seen(x.obj)), 'tCable');
    } },
    { id: 'grapple', level: 2, find() {
      if (G.hook.stats.released > 0) { learn('grapple'); return null; }
      const p = G.player;
      if (!learned.has('cable') || cool > 0 || !p.grounded || p.z < 5.8 || G.robots.some((r) => dist(r) < 6)) return null;
      return hookLesson('grapple', (list) => list.filter((x) => x.kind === 'hook' && x.obj.z < p.z - 8).sort((a, b) => Math.abs(a.obj.x - p.x) - Math.abs(b.obj.x - p.x))[0], 'tGrapple');
    } },
    { id: 'catch', level: 3, find() {
      if (G.enemies.stats.caught > 0) { learn('catch'); return null; }
      const s = findShot();
      if (!s) return null;
      return { id: 'catch', act: 'dash', text: 'tCatch', turn: true, point: () => at.copy(s.m.position), valid: () => G.enemies.shots.includes(s), dir: () => [s.m.position.x - G.player.x, s.m.position.z - G.player.z] };
    } },
    { id: 'drone', level: 3, find() {
      const r = G.robots.find((o) => o.type === 'drone' && o.mode === 'dive' && !o.hit && dist(o) < 6.5 && dist(o) > 2.2);
      if (!r) return null;
      return { id: 'drone', act: 'dash', text: 'tDrone', turn: true, point: () => robotPoint(r, at), valid: () => !r.dead && r.mode === 'dive', dir: () => {
        const dx = r.g.position.x - G.player.x, dz = r.g.position.z - G.player.z;
        const side = [-dz, dx];
        const free = world.clearOf(G.player.x + (side[0] / Math.hypot(...side)) * 4, G.player.z + (side[1] / Math.hypot(...side)) * 4, G.player.y, 0.4);
        return free ? side : [dz, -dx];
      } };
    } },
    { id: 'plate', level: 4, find: () => hookLesson('plate', (list) => list.find((x) => x.obj.kind === 'plate'), 'tPlate') },
    { id: 'core', level: 4, find: () => hookLesson('core', (list) => list.find((x) => x.obj.kind === 'core'), 'tCore') },
  ];

  const KEYS = { fire: null, swap: 'RMB / Q', jump: 'SPACE', dash: 'SHIFT', hook: 'F' };
  const BTNS = { fire: 'tFire', swap: 'tSwap', jump: 'tJump', dash: 'tDash', hook: 'tFin' };

  function freeze(lesson) {
    cur = { ...lesson, t: 0, at: performance.now() };
    G.release();
    log.push(`${lesson.id}:${lesson.act}`);
    G.flow.st.msgT = 0;
    G.flow.st.banner = null;
    kit.message('');
    sfx.ui();
  }

  function release() {
    cur = null;
    cool = 1;
  }

  const active = () => !!cur;

  function able() {
    const fs = G.flow.st;
    return !off && G.flow.isCampaign() && !fs.sandbox && fs.phase === 'play' && kit.state === 'play' && !G.cine && !G.hook.busy();
  }

  function airborne() {
    const p = G.player;
    if (carry.kind === 'hook') {
      if (G.hook.busy()) { carry.flew = true; return; }
      if (p.grounded && carry.t > 0.2) { carry = null; return; }
      p.vz = Math.min(p.vz, -8);
      return;
    }
    if (p.grounded && carry.t > 0.2) {
      learn(carry.id);
      carry = null;
      return;
    }
    if (G.dash.t <= 0) { p.vx = 0; p.vz = -kit.cfg.game.playerSpeed; }
    if (cur || p.grounded || p.vy > 0.5 || G.dash.t > 0) return;
    const c = carry;
    const ahead = () => at.set(p.x, 0.2, p.z - 5);
    const base = { id: c.id, point: ahead, look: ahead, valid: () => true };
    if (c.stage === 1 && p.jumps === 1) freeze({ ...base, act: 'jump', text: 'tJumpAgain', stage: 2 });
    else if (c.stage === 2 && c.id === 'dash') freeze({ ...base, act: 'dash', text: 'tDash', stage: 3, dir: () => [0, -1] });
  }

  function gate(dt, input) {
    cool = Math.max(0, cool - dt);
    if (cur) {
      if (!able() || !cur.valid()) { release(); return { hold: false }; }
      if (input[cur.act] && (!cur.accept || cur.accept())) {
        const c = cur;
        release();
        const out = { hold: false, only: c.act, dir: c.dir?.() };
        if (c.act === 'jump' || c.stage === 3) carry = { id: c.id, stage: c.stage, t: 0 };
        else if (c.id === 'grapple') { carry = { id: c.id, kind: 'hook', t: 0 }; learn(c.id); }
        else learn(c.id);
        if (c.act === 'dash') api.refillDash();
        return out;
      }
      return { hold: true };
    }
    if (carry) {
      carry.t += dt;
      if (!able() && !G.hook.busy()) carry = null;
      else airborne();
      if (cur) return { hold: true };
      return { hold: false };
    }
    if (!able()) return { hold: false };
    const level = G.flow.st.level;
    for (const l of LESSONS) {
      if (l.level !== level || learned.has(l.id)) continue;
      const found = l.find();
      if (found) { freeze(found); return { hold: true }; }
    }
    return { hold: false };
  }

  function turn(dt) {
    const p = (cur.aim ?? cur.look ?? cur.point)();
    const dx = p.x - G.player.x, dz = p.z - G.player.z, dy = p.y - (G.player.y + 1.7);
    const wantY = Math.atan2(-dx, -dz), wantP = clamp(Math.atan2(dy, Math.hypot(dx, dz)), -0.9, 0.9);
    const k = 1 - Math.exp(-9 * dt);
    let d = wantY - look.yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    look.yaw += d * k;
    look.pitch += (wantP - look.pitch) * k;
  }

  let shown = '';
  function frame(dt) {
    const vis = !!cur && kit.state === 'play' && !G.flow.halted() && !G.portrait() && !kit.debug.paused;
    if (cur && !G.flow.halted() && !G.portrait()) {
      cur.t += dt;
      if (cur.t < 0.7 && (cur.turn || cur.look)) turn(dt);
    }
    document.body.classList.toggle('tut', !!cur);
    veil.style.display = vis ? 'block' : 'none';
    textEl.style.display = vis ? 'block' : 'none';
    skipBtn.style.display = vis ? 'block' : 'none';
    keyEl.style.display = vis && !G.touch.on ? 'flex' : 'none';
    document.querySelectorAll('#touch .tb').forEach((b) => b.classList.toggle('tut', !!cur && b.id === BTNS[cur.act]));
    if (!vis) return;
    const key = `${cur.text}|${G.touch.on}|${document.documentElement.lang}|${cur.act}`;
    if (key !== shown) {
      shown = key;
      textEl.textContent = t(cur.text, G.touch.on);
      keyEl.innerHTML = cur.act === 'fire' ? `<div class="ms"></div>` : `<kbd>${cur.act === 'jump' ? t('kSpace') : cur.act === 'swap' ? t('kSwap') : KEYS[cur.act]}</kbd>`;
      skipBtn.textContent = t('tSkip');
    }
    const w = innerWidth, h = innerHeight;
    cam.updateMatrixWorld();
    const p = cur.point();
    const d = p.distanceTo(cam.position);
    tv.copy(p).applyMatrix4(cam.matrixWorldInverse);
    let d0 = `M0 0H${w}V${h}H0Z`;
    if (tv.z < -0.3) {
      tv.applyMatrix4(cam.projectionMatrix);
      const x = ((tv.x + 1) / 2) * w, y = ((1 - tv.y) / 2) * h;
      const r = clamp(900 / Math.max(3, d), 55, 150) * clamp(h / 720, 0.55, 1.3);
      d0 += `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
      circle.setAttribute('cx', x);
      circle.setAttribute('cy', y);
      circle.setAttribute('r', r);
    } else circle.setAttribute('r', 0);
    path.setAttribute('d', d0);
  }

  const stop = (e) => e.stopPropagation();
  skipBtn.addEventListener('mousedown', stop);
  skipBtn.addEventListener('pointerdown', stop);
  skipBtn.addEventListener('click', () => {
    skipBtn.blur();
    if (!cur) return;
    learn(cur.id);
    carry = null;
    release();
  });

  return {
    gate, frame, active,
    cancel: () => { cur = null; carry = null; cool = 0; },
    again: () => { learned = new Set(); save(); },
    learnAll: () => { LESSONS.forEach((l) => learned.add(l.id)); save(); release(); carry = null; },
    setOff: (v) => { off = v; if (v) { cur = null; carry = null; } },
    info: () => ({ active: cur ? cur.id : null, act: cur?.act ?? null, carry: carry?.id ?? null, learned: [...learned], log: log.slice(-20) }),
  };
}
