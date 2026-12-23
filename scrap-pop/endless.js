import * as THREE from 'three';
import { getLang } from './i18n.js';
import { toon } from './style.js';

const KEY = 'rmf-record';
const clamp = THREE.MathUtils.clamp;

const L = {
  en: {
    wave: (n) => `WAVE ${n}`, boss: (n) => `WAVE ${n} · MINI-BOSS UP NORTH!`, cleared: (n) => `WAVE ${n} CLEARED`,
    rest: (s, kit) => `next wave in ${s}${kit ? ' · grab the first aid kit' : ''}`, power: 'RAINBOW', guards: 'Guards on the upper deck - gold crate up there!', aid: 'FIRST AID', heal: '+1 ♥', bonus: '+30',
    over: 'ENDLESS RUN OVER', fresh: 'NEW RECORD!', sWave: 'wave', sScore: 'score', best: (w, s) => `record: wave ${w} · ${s}`, again: 'PLAY AGAIN', campaign: 'CAMPAIGN', bossName: 'MINI-BOSS',
    districts: { crane: 'CRANE', smelter: 'SMELTER', wheel: 'TYRE WHEEL', tank: 'GAS TANK', port: 'PORT' },
  },
  ru: {
    wave: (n) => `ВОЛНА ${n}`, boss: (n) => `ВОЛНА ${n} · МИНИ-БОСС НА СЕВЕРЕ!`, cleared: (n) => `ВОЛНА ${n} ОТБИТА`,
    rest: (s, kit) => `следующая через ${s}${kit ? ' · забери аптечку' : ''}`, power: 'РАДУГА', guards: 'Охрана наверху — там золотой ящик!', aid: 'АПТЕЧКА', heal: '+1 ♥', bonus: '+30',
    over: 'ЗАБЕГ ОКОНЧЕН', fresh: 'НОВЫЙ РЕКОРД!', sWave: 'волна', sScore: 'очки', best: (w, s) => `рекорд: волна ${w} · ${s}`, again: 'ЕЩЁ РАЗ', campaign: 'КАМПАНИЯ', bossName: 'МИНИ-БОСС',
    districts: { crane: 'КРАН', smelter: 'ПЛАВИЛЬНЯ', wheel: 'КОЛЕСО', tank: 'БАК', port: 'ПОРТ' },
  },
};
const tr = () => L[getLang()] ?? L.en;

const CSS = `
#endRest{position:fixed;left:50%;top:21%;transform:translate(-50%,-50%);z-index:5;pointer-events:none;display:none;background:#fff;border:4px solid #14101f;border-radius:14px;box-shadow:4px 5px 0 #14101f;padding:5px 16px;font:900 16px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:nowrap}
#aidMk{position:fixed;z-index:4;pointer-events:none;display:none;transform:translate(-50%,-50%);background:#fff;border:3px solid #14101f;border-radius:11px;box-shadow:2px 3px 0 #14101f;padding:2px 9px;font:900 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:nowrap}
#aidMk b{color:#ff2d4a;font-size:16px;margin-right:4px}
#powMk{position:fixed;z-index:4;pointer-events:none;display:none;transform:translate(-50%,-50%);background:#ffe600;border:3px solid #14101f;border-radius:11px;box-shadow:2px 3px 0 #14101f;padding:2px 9px;font:900 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:nowrap}
#endOver .box{background:linear-gradient(#fff4c2,#ff9a3a);overflow-x:hidden}
#endOver .fresh{font:italic 900 34px Impact,"Arial Black",system-ui,sans-serif;color:#fff;-webkit-text-stroke:7px #14101f;paint-order:stroke fill;text-shadow:4px 5px 0 #14101f;animation:gr .45s .15s both cubic-bezier(.2,2,.4,1)}
#endOver .rec{font:900 14px "Trebuchet MS","Segoe UI",system-ui,sans-serif}
@media (max-height:480px){#endRest{font-size:12px;top:24%;padding:2px 10px;border-width:3px}#endOver .fresh{font-size:22px}}
`;

function loadRecord() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && typeof s === 'object') return { wave: Math.max(0, Number(s.wave) || 0), score: Math.max(0, Number(s.score) || 0) };
  } catch { return { wave: 0, score: 0 }; }
  return { wave: 0, score: 0 };
}

export function createEndless(G) {
  const { kit, world, chain, enemies, fx, sfx } = G;
  const record = loadRecord();
  const st = { on: false, wave: 0, phase: 'intro', t: 0, spawnT: 0, queue: [], cap: 4, over: false, fresh: false, time: 0, aid: null, relocated: 0, aidTaken: 0, bosses: 0, lastBossStage: 0, spawned: 0, crate: null, crates: 0, guards: 0 };
  const tv = new THREE.Vector3();

  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  const el = (id, cls = '') => { const e = document.createElement('div'); e.id = id; e.className = cls; document.body.appendChild(e); return e; };
  const restEl = el('endRest'), aidEl = el('aidMk'), powEl = el('powMk'), overEl = el('endOver', 'ov');
  let shownAt = 0, lang = '';
  ['mousedown', 'pointerup'].forEach((n) => overEl.addEventListener(n, (e) => e.stopPropagation()));
  overEl.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || performance.now() - shownAt < 500) return;
    if (b.dataset.a === 'again') again(); else G.flow.campaign();
  });
  addEventListener('keydown', (e) => { if ((e.code === 'Enter' || e.code === 'Space') && st.over && performance.now() - shownAt > 900) { e.preventDefault(); again(); } });

  const aidMesh = new THREE.Group();
  const boxMat = toon({ color: 0xfff4f0, emissive: 0x554444 }), redMat = toon({ color: 0xff2d4a, emissive: 0x801020 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 0.8), boxMat);
  const crossA = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.84), redMat), crossB = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.84), redMat);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.45, 16, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xff6a7a, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  beam.position.y = 8;
  const box = new THREE.Group();
  box.add(body, crossA, crossB);
  aidMesh.add(box, beam);
  aidMesh.visible = false;
  kit.scene.add(aidMesh);

  const powMesh = new THREE.Group();
  const gold = toon({ color: 0xffd23d, emissive: 0x8a5a00 });
  const powBox = new THREE.Group();
  powBox.add(new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), gold), new THREE.Mesh(new THREE.OctahedronGeometry(0.62), toon({ color: 0xff6b35, emissive: 0x802800 })));
  const powBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.4, 14, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd23d, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  powBeam.position.y = 7;
  powMesh.add(powBox, powBeam);
  powMesh.visible = false;
  kit.scene.add(powMesh);

  const active = () => st.on;
  const bossEvery = () => Math.max(2, Math.round(kit.cfg.game.endlessBossEvery));
  const bossWave = () => st.wave % bossEvery() === 0;
  const tierOf = (y) => (y < 1.8 ? 0 : y < 7 ? 1 : 2);

  function begin() {
    Object.assign(st, { on: true, wave: 0, phase: 'intro', t: 1.2, spawnT: 0, queue: [], over: false, fresh: false, time: 0, aid: null, relocated: 0, aidTaken: 0, bosses: 0, lastBossStage: 0, spawned: 0, crate: null, crates: 0, guards: 0 });
    hide();
  }

  function hide() {
    overEl.classList.remove('on');
    restEl.style.display = 'none';
    aidEl.style.display = 'none';
    aidMesh.visible = false;
    st.aid = null;
    dropCrate(null);
    powEl.style.display = 'none';
  }

  function dropCrate(at) {
    st.crate = at ? { x: at.x, y: at.y, z: at.z } : null;
    powMesh.visible = !!at;
    if (at) powMesh.position.set(at.x, at.y, at.z);
  }

  function postList() {
    const p = G.player;
    return world.map.posts.filter((s) => Math.hypot(s.x - p.x, s.z - p.z) > 10);
  }

  function dropPower() {
    const list = postList();
    const s = kit.pick(list.length ? list : world.map.posts);
    dropCrate(s);
    return s;
  }

  function takeCrate() {
    const p = G.player, c = st.crate;
    if (!c || Math.hypot(p.x - c.x, p.z - c.z) > 1.5 || p.y < c.y - 0.8 || p.y > c.y + 2) return;
    st.crates++;
    tv.set(c.x, c.y + 1, c.z);
    kit.burst(tv, 0xffd23d, 36, 6, 0.18);
    fx.confetti(tv, 0xffd23d, 26);
    kit.flash('#ffd23d', 0.16, 0.35);
    kit.shake(0.14, 0.2);
    G.rainbow.start();
    G.refillDash();
    G.addScore(50);
    dropCrate(null);
  }

  function spawnGuards(types) {
    const list = postList().sort((a, b) => Math.hypot(a.x - G.player.x, a.z - G.player.z) - Math.hypot(b.x - G.player.x, b.z - G.player.z));
    const home = st.crate ?? list[0];
    if (!home) return;
    const near = world.map.posts.slice().sort((a, b) => Math.hypot(a.x - home.x, a.z - home.z) - Math.hypot(b.x - home.x, b.z - home.z));
    types.forEach((type, i) => {
      const s = near[(i + 1) % near.length];
      if (type === 'drone') spawnOne(type, { at: { x: s.x, y: s.y + 3, z: s.z }, post: s });
      else {
        const zone = world.support(s.x, s.z, s.y + 0.3, 0.1).solid;
        spawnOne(type, { at: { x: s.x, y: zone ? zone.top : s.y, z: s.z, zone }, post: s });
      }
      st.guards++;
    });
  }

  function stop() { st.on = false; st.over = false; hide(); }

  function again() {
    kit.restart();
    kit.input.inject('Tap');
  }

  function plan() {
    const w = st.wave;
    const list = [];
    if (bossWave()) {
      for (let i = 0; i < Math.min(4, Math.floor(w / bossEvery())); i++) list.push('walker');
      st.cap = 2;
      return list;
    }
    const total = Math.min(16, 2 + w + Math.floor(w / 4));
    const throwers = w >= 2 ? Math.min(3, 1 + Math.floor((w - 2) / 3)) : 0;
    const drones = w >= 3 ? Math.min(3, 1 + Math.floor((w - 3) / 3)) : 0;
    for (let i = 0; i < total - throwers - drones; i++) list.push('walker');
    for (let i = 0; i < throwers; i++) list.splice(1 + i * 2, 0, 'thrower');
    for (let i = 0; i < drones; i++) list.splice(2 + i * 3, 0, 'drone');
    st.cap = Math.min(5, 3 + Math.floor(w / 3));
    return list;
  }

  function startWave() {
    st.wave++;
    st.phase = 'fight';
    st.queue = plan();
    st.spawnT = 0;
    restEl.style.display = 'none';
    G.setWave(st.wave);
    sfx.wave();
    if (bossWave()) sfx.warn();
    if (bossWave()) {
      const rank = Math.round(st.wave / bossEvery());
      st.lastBossStage = ((rank - 1) % 3) + 1;
      st.bosses++;
      G.boss.build(st.lastBossStage, { x: world.map.boss.x, z: world.map.boss.z, mini: true, rank });
      if (rank === 1) dropAid();
      G.flow.messageFor(2.6);
      kit.message(tr().boss(st.wave));
    } else {
      const guards = [];
      const want = Math.min(3, 1 + Math.floor((st.wave - 1) / 2));
      for (const type of ['thrower', 'drone', 'walker']) {
        const k = st.queue.indexOf(type);
        if (guards.length < want && k >= 0) guards.push(...st.queue.splice(k, 1));
      }
      while (guards.length < want && st.queue.length > 1) guards.push(st.queue.pop());
      if (!st.crate) dropPower();
      spawnGuards(guards);
      G.flow.messageFor(st.wave === 1 ? 2.8 : 1.4);
      kit.message(st.wave === 1 ? `${tr().wave(1)}\n${tr().guards}` : tr().wave(st.wave));
    }
    G.refreshMag();
  }

  const behind = (x, z, d) => {
    const p = G.player;
    const fx0 = -Math.sin(G.look.yaw), fz0 = -Math.cos(G.look.yaw);
    return ((x - p.x) * fx0 + (z - p.z) * fz0) / (d || 1) < -0.35;
  };
  const free = (x, z, y) => G.robots.every((r) => Math.hypot(r.g.position.x - x, r.g.position.z - z) > 2.4 || Math.abs(r.g.position.y - y) > 2);

  function groundSpot() {
    const p = G.player, A = world.A - 2.5;
    let fallback = null;
    for (let k = 0; k < 80; k++) {
      const a = kit.randRange(0, Math.PI * 2), d = kit.randRange(13, k < 50 ? 24 : 36);
      const x = p.x + Math.sin(a) * d, z = p.z + Math.cos(a) * d;
      if (Math.abs(x) > A || Math.abs(z) > A || !world.clearOf(x, z, 0, 1.3) || !free(x, z, 0)) continue;
      const near = Math.hypot(x - p.x, z - p.z);
      if (behind(x, z, near) && near < 19) continue;
      const spot = { x, y: 0, z };
      fallback ??= spot;
      tv.set(x, 1.8, z);
      if (k > 35 || world.los(tv, G.cam.position)) return spot;
    }
    return fallback ?? { x: clamp(p.x, -30, 30), y: 0, z: p.z > 0 ? p.z - 20 : p.z + 20 };
  }

  function highSpot() {
    const p = G.player, tier = tierOf(p.y);
    const list = world.spawns.map((s) => ({ s, d: Math.hypot(s.x - p.x, s.z - p.z) }))
      .filter(({ s, d }) => d > 9 && d < 34 && free(s.x, s.z, s.y) && !(behind(s.x, s.z, d) && d < 19))
      .sort((a, b) => (tierOf(a.s.y) === tier ? 0 : 1) - (tierOf(b.s.y) === tier ? 0 : 1) || a.d - b.d);
    if (!list.length) return null;
    const same = list.filter((q) => tierOf(q.s.y) === tier);
    const pool = (same.length ? same : list).slice(0, 4);
    const { s } = kit.pick(pool);
    const zone = world.support(s.x, s.z, s.y + 0.3, 0.1).solid;
    return zone ? { x: s.x, y: zone.top, z: s.z, zone } : null;
  }

  function spawnOne(type, guard = null) {
    const g = kit.cfg.game;
    const w = st.wave;
    const speed = g.robotSpeed * Math.min(1.8, 1 + 0.06 * (w - 1)) * kit.randRange(0.9, 1.1);
    const base = 2 + Math.min(3, Math.floor((w + 1) / 3));
    const len = type === 'drone' ? (w < 8 ? 2 : 3) : clamp(base + kit.randInt(0, 1), 3, 7);
    const p = G.player;
    let at, zone = null;
    if (guard) {
      at = guard.at; zone = guard.at.zone ?? null;
    } else if (type === 'drone') {
      const q = groundSpot();
      at = { x: q.x, y: p.y + 6, z: q.z };
    } else {
      const up = tierOf(p.y) > 0 ? 0.75 : 0.2;
      const q = (kit.chance(type === 'thrower' ? up + 0.15 : up) ? highSpot() : null) ?? groundSpot();
      at = q; zone = q.zone ?? null;
    }
    const bomb = type === 'walker' && w >= 2 && kit.chance(world.map.waves.bombChance);
    const r = enemies.make(type, at, chain.genChain(len, bomb), { zone, flank: (st.spawned % 2 ? 1 : -1) * kit.randRange(0.4, 1) });
    r.speed = speed;
    r.unseen = 0;
    r.post = guard?.post ?? null;
    st.spawned++;
  }

  function rescue(dt) {
    const p = G.player;
    for (const r of G.robots) {
      if (r.type === 'part' || r.type === 'drone') continue;
      const pos = r.g.position;
      const d = Math.hypot(pos.x - p.x, pos.z - p.z);
      tv.set(pos.x, pos.y + 1, pos.z);
      const seen = d < 24 && world.los(tv, G.cam.position);
      r.unseen = seen ? 0 : (r.unseen ?? 0) + dt;
      if (r.unseen < (r.post ? 30 : d > 32 ? 7 : 14) || G.hook.holds(r)) continue;
      r.post = null;
      const q = tierOf(p.y) > 0 ? highSpot() ?? groundSpot() : groundSpot();
      enemies.dropHeld(r);
      pos.set(q.x, q.y, q.z);
      r.zone = q.zone ?? null;
      r.level = q.y;
      r.unseen = 0;
      r.detourT = 0;
      r.g.scale.setScalar(0.05);
      r.spawnT = 0;
      st.relocated++;
      tv.set(q.x, q.y + 0.1, q.z);
      fx.puff(tv, 'dust', 4, 1.2, 1.4);
    }
  }

  function dropAid() {
    const p = G.player;
    const mine = tierOf(p.y);
    const tiers = [0, 1, 2].filter((i) => i !== mine);
    const tier = kit.pick(tiers);
    const list = world.map.aid[tier].filter((s) => { const d = Math.hypot(s.x - p.x, s.z - p.z); return d > 8 && d < 42; });
    const s = kit.pick(list.length ? list : world.map.aid[tier]);
    st.aid = { x: s.x, y: s.y, z: s.z, tier };
    aidMesh.position.set(s.x, s.y, s.z);
    aidMesh.visible = true;
  }

  function takeAid() {
    const p = G.player, a = st.aid;
    if (!a || Math.hypot(p.x - a.x, p.z - a.z) > 1.5 || p.y < a.y - 0.8 || p.y > a.y + 2) return;
    const healed = G.heal();
    if (!healed) G.addScore(30);
    st.aidTaken++;
    tv.set(a.x, a.y + 1, a.z);
    kit.burst(tv, 0xff6a7a, 26, 5, 0.16);
    fx.confetti(tv, 0xfff4c2, 18);
    kit.flash('#ff9aa8', 0.14, 0.3);
    kit.punch(box, 0.2, 0.2);
    kit.popText(healed ? tr().heal : tr().bonus, tv, '#ff6a7a', 1.1, 3);
    sfx.heal();
    st.aid = null;
    aidMesh.visible = false;
  }

  function gameOver() {
    if (!st.on || st.over) return;
    st.over = true;
    const score = G.getScore();
    st.fresh = st.wave > record.wave || score > record.score;
    record.wave = Math.max(record.wave, st.wave);
    record.score = Math.max(record.score, score);
    try { localStorage.setItem(KEY, JSON.stringify(record)); } catch { st.saved = false; }
    st.result = { wave: st.wave, score, time: st.time };
    restEl.style.display = 'none';
    aidEl.style.display = 'none';
    kit.message('');
    G.release();
    document.exitPointerLock?.();
    shownAt = performance.now();
    draw();
    overEl.classList.add('on');
  }

  function draw() {
    const l = tr(), r = st.result;
    lang = getLang();
    const stat = (label, v) => `<div class="stat"><small>${label}</small><b>${v}</b></div>`;
    overEl.innerHTML = `<div class="box"><h2>${l.over}</h2>${st.fresh ? `<div class="fresh">${l.fresh}</div>` : ''}<div class="stats">${stat(l.sWave, r.wave)}${stat(l.sScore, r.score)}</div><div class="rec">${l.best(record.wave, record.score)}</div><div class="row"><button type="button" class="alt" data-a="campaign">${l.campaign}</button><button type="button" class="hot" data-a="again">${l.again}</button></div></div>`;
  }

  function update(dt) {
    if (!st.on || st.over) return;
    st.time += dt;
    takeAid();
    takeCrate();
    if (st.phase === 'intro' || st.phase === 'rest') {
      st.t -= dt;
      if (st.t <= 0) startWave();
      return;
    }
    st.spawnT -= dt;
    const alive = G.robots.filter((r) => r.type !== 'part' && !r.post).length;
    if (st.queue.length && alive < st.cap && st.spawnT <= 0) {
      spawnOne(st.queue.shift());
      st.spawnT = alive + 1 < Math.min(st.cap, 3) ? 0.25 : 1.1;
    }
    rescue(dt);
    const bossBusy = G.boss.state.active && !(G.boss.state.dead && G.boss.state.dying <= 0);
    st.held = !st.queue.length && !bossBusy && G.robots.length && G.robots.every((r) => r.post) ? (st.held ?? 0) + dt : 0;
    if (st.held > 6) {
      for (const r of G.robots) {
        if (r.type === 'drone') r.post = null;
        else if (st.held > 25) { r.post = null; r.unseen = 99; }
      }
    }
    if (!st.queue.length && !G.robots.length && !bossBusy && !chain.pending() && !G.hook.busy()) {
      if (G.boss.state.active) G.boss.clear();
      st.phase = 'rest';
      st.t = kit.cfg.game.endlessRest;
      G.addScore(10 * st.wave);
      G.flow.messageFor(1.4);
      kit.message(tr().cleared(st.wave));
      sfx.tier(2);
      dropAid();
    }
  }

  const v = new THREE.Vector3();
  function frame(clock) {
    if (!st.on) return;
    const playing = kit.state === 'play' && !st.over && !G.flow.halted() && !G.portrait();
    if (st.over && lang !== getLang()) draw();
    const resting = playing && st.phase === 'rest' && st.t < kit.cfg.game.endlessRest - 1.4;
    restEl.style.display = resting ? 'block' : 'none';
    if (resting) {
      const s = tr().rest(Math.ceil(st.t), !!st.aid);
      if (restEl.textContent !== s) restEl.textContent = s;
    }
    if (st.crate) {
      powBox.position.y = 0.95 + Math.sin(clock * 4) * 0.14;
      powBox.rotation.set(clock, clock * 1.7, 0);
    }
    marker(powEl, st.crate, playing, `<b>★</b> ${tr().power}`);
    if (st.aid) {
      box.position.y = 0.9 + Math.sin(clock * 3) * 0.15;
      box.rotation.y = clock * 1.6;
    }
    marker(aidEl, st.aid, playing, `<b>✚</b>${tr().aid}`);
  }

  function marker(elm, at, playing, label) {
    elm.style.display = playing && at && !G.cine ? 'block' : 'none';
    if (!playing || !at) return;
    v.set(at.x, at.y + 2.2, at.z);
    const dist = Math.round(Math.hypot(at.x - G.player.x, at.z - G.player.z));
    v.applyMatrix4(G.cam.matrixWorldInverse);
    const back = v.z > -0.5;
    const side = v.x;
    v.applyMatrix4(G.cam.projectionMatrix);
    const x = back ? (side < 0 ? -0.82 : 0.82) : clamp(v.x, -0.82, 0.82);
    const y = back ? (elm === powEl ? -0.34 : -0.2) : clamp(v.y, -0.55, 0.5);
    elm.style.left = `${((x + 1) / 2) * innerWidth}px`;
    elm.style.top = `${((1 - y) / 2) * innerHeight}px`;
    const dy = at.y - G.player.y;
    const html = `${label} ${dist}${getLang() === 'ru' ? ' м' : ' m'}${dy > 1.5 ? ' ▲' : dy < -1.5 ? ' ▼' : ''}`;
    if (elm.innerHTML !== html) elm.innerHTML = html;
  }

  function jump(n) {
    if (!st.on) return false;
    enemies.reset();
    G.boss.clear();
    G.zones.reset();
    st.aid = null;
    aidMesh.visible = false;
    dropCrate(null);
    st.wave = n - 1;
    st.phase = 'intro';
    st.t = 0.05;
    st.queue = [];
    return true;
  }

  const info = () => ({ on: st.on, wave: st.wave, phase: st.phase, queue: st.queue.length, cap: st.cap, rest: +Math.max(0, st.t).toFixed(1), over: st.over, fresh: st.fresh, record: { ...record }, time: +st.time.toFixed(1), aid: st.aid, aidTaken: st.aidTaken, relocated: st.relocated, bosses: st.bosses, spawned: st.spawned, crate: st.crate, crates: st.crates, guards: st.guards });

  return { begin, stop, update, frame, gameOver, jump, dropAid, dropPower, info, active, state: st, record, name: () => tr().bossName, remaining: () => G.robots.length + st.queue.length, districtNames: () => tr().districts };
}
