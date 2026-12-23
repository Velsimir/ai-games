import * as THREE from 'three';
import { t } from './i18n.js';
import { setMood } from './style.js';
import { LEVELS, MOODS } from './levels.js';
import { MAPS } from './maps.js';
import { createMenu } from './menu.js';
import { evaluate, briefing } from './goals.js';

const KEY = 'rmf-progress';
const clamp = THREE.MathUtils.clamp;

function loadProgress() {
  const p = { unlocked: 1, stars: [0, 0, 0, 0, 0], score: [0, 0, 0, 0, 0] };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && typeof s === 'object') {
      p.unlocked = clamp(Number(s.unlocked) || 1, 1, LEVELS.length);
      if (Array.isArray(s.stars)) p.stars = p.stars.map((v, i) => Number(s.stars[i]) || 0);
      if (Array.isArray(s.score)) p.score = p.score.map((v, i) => Number(s.score[i]) || 0);
    }
  } catch { p.unlocked = 1; }
  return p;
}

export function createFlow(G) {
  const { kit, world, chain, enemies, sfx } = G;
  const progress = loadProgress();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch { return false; } return true; };
  const q = new URLSearchParams();
  const st = {
    mode: 'campaign', level: clamp((Number(q.get('level')) || (progress.stars[LEVELS.length - 1] ? 1 : progress.unlocked)) - 1, 0, LEVELS.length - 1), loaded: -1,
    stage: 1, phase: 'play', group: 0, t: 0, hurts: 0, score: 0, clearT: 0, paused: false, sandbox: false, slow: 1, slowT: 0, msgT: 0, result: null,
  };

  const isCampaign = () => st.mode === 'campaign';
  const def = () => LEVELS[st.level];

  function mapName() {
    const forced = q.get('map') ?? (q.get('mode') === 'endless' && !st.left ? 'endless' : null);
    st.mode = forced || kit.cfg.game.mode === 'waves' ? 'waves' : 'campaign';
    return isCampaign() ? def().map : forced || kit.cfg.game.map;
  }

  const levelName = (i = st.level) => t('levelNames')[i];

  function fairSpot(e) {
    const p = G.player, A = world.A - 2;
    const near = (x, z) => Math.hypot(x - p.x, z - p.z);
    if (near(e.x, e.z) >= 8) return e;
    let best = e, bd = near(e.x, e.z);
    for (const [x, z] of [[-e.x, e.z], [e.x + 11, e.z], [e.x - 11, e.z], [e.x, e.z - 6], [-e.x - 8, e.z], [-e.x + 8, e.z]]) {
      if (Math.abs(x) > A || Math.abs(z) > A || !world.clearOf(x, z, 0, 1) || near(x, z) <= bd) continue;
      best = { x, z }; bd = near(x, z);
      if (bd >= 8) break;
    }
    return best;
  }

  function spawnGroup(grp) {
    const g = kit.cfg.game;
    for (const e of grp.list) {
      const speed = e.speed ?? g.robotSpeed * (def().pace ?? 1) * kit.randRange(0.9, 1.1);
      const colors = e.colors ?? chain.genChain(e.len, !!e.bomb, def().pal);
      let y = 0, zone = null;
      const at = fairSpot(e);
      if (e.type === 'drone') y = 6;
      else {
        const s = world.support(at.x, at.z, 30, 0.2);
        y = Math.max(0, s.y);
        zone = s.solid && s.solid.kind !== 'mover' && s.solid.kind !== 'bouncer' ? s.solid : null;
      }
      const r = enemies.make(e.type, { x: at.x, y, z: at.z }, colors, { zone, flank: kit.randRange(-0.9, 0.9), instant: st.group === 0 });
      r.speed = speed;
      if (e.calm) { r.calm = true; r.stunned = false; }
    }
  }

  function nextGroup() {
    const grp = def().groups[st.group];
    spawnGroup(grp);
    if (grp.crate) G.rainbow.spawn(grp.crate[0], Math.max(0, world.support(grp.crate[0], grp.crate[1], 6, 0.3).y), grp.crate[1]);
    st.group++;
  }

  let seenLogo = false;

  function begin() {
    st.banner = null;
    menu.closeAll();
    Object.assign(st, { phase: 'play', group: 0, t: 0, hurts: 0, score: 0, clearT: 0, paused: false, sandbox: false, slow: 1, slowT: 0, msgT: 0, result: null });
    G.boss.clear();
    const big = !isCampaign() && G.world.name === 'endless';
    G.sky.setSpread(big ? 1.55 : 1);
    if (!isCampaign()) { const m = big ? MOODS.endless : MOODS.dusk; setMood(kit.scene, m); G.sky.setStops(m.sky); return; }
    const d = def();
    if (st.loaded !== st.level) st.stage = 1;
    st.loaded = st.level;
    setMood(kit.scene, MOODS[d.mood]);
    G.sky.setStops(MOODS[d.mood].sky);
    const intro = `${t('levelWord', st.level + 1)} · ${levelName()}`;
    st.banner = seenLogo ? intro : `SCRAP POP\n${intro}`;
    messageFor(seenLogo ? 1.5 : 2.4);
    seenLogo = true;
    if (d.boss) G.boss.build(st.stage);
    else nextGroup();
    if (st.level === 0) { G.look.yaw = 0; G.look.pitch = -0.12; }
    else if (st.level === 2) G.look.pitch = -0.05;
    else if (d.boss) G.look.pitch = 0.2;
  }

  function messageFor(sec) { st.msgT = sec; }

  const halted = () => st.paused || st.phase === 'card' || st.phase === 'final' || !!G.endless?.state.over;

  function slowMo(k, sec) { st.slow = k; st.slowT = sec; }

  function timeScale(dt) {
    if (st.slowT <= 0) return 1;
    st.slowT -= dt;
    return st.slow;
  }

  function complete() {
    const { grade, stars, list } = evaluate(G, st.level, def().par, st.t, st.hurts);
    const score = G.getScore();
    st.result = { level: st.level, grade, goals: list, stars, score, time: st.t, hurts: st.hurts };
    progress.stars[st.level] = Math.max(progress.stars[st.level], stars);
    progress.score[st.level] = Math.max(progress.score[st.level], score);
    progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, st.level + 2));
    save();
    sfx.win();
    if (st.level === LEVELS.length - 1) {
      st.phase = 'final';
      st.stage = 1;
      st.loaded = -1;
      menu.final(st.result, progress);
    } else {
      st.phase = 'card';
      menu.card(st.result);
    }
    document.exitPointerLock?.();
  }

  function go(level) {
    st.left = true;
    st.level = clamp(level, 0, LEVELS.length - 1);
    st.stage = 1;
    st.loaded = -1;
    kit.cfg.game.mode = 'campaign';
    kit.restart();
    kit.input.inject('Tap');
  }

  const next = () => go(st.level + 1);
  const retry = () => go(st.level);
  const campaign = () => { kit.cfg.game.mode = 'campaign'; progress.unlocked = Math.max(1, progress.unlocked); go(0); };
  function endless() {
    kit.cfg.game.mode = 'waves';
    kit.cfg.game.map = 'endless';
    st.left = false;
    kit.restart();
    kit.input.inject('Tap');
  }

  let lastToggle = 0;
  function togglePause(v) {
    if (st.phase === 'card' || st.phase === 'final' || G.endless?.state.over || kit.state !== 'play') return;
    const want = v ?? !st.paused;
    if (want === st.paused || performance.now() - lastToggle < 250) return;
    lastToggle = performance.now();
    st.paused = want;
    G.release();
    if (want) { document.exitPointerLock?.(); menu.pause(progress, st); }
    else menu.closeAll();
  }

  function update(dt) {
    if (!isCampaign() || st.sandbox) return;
    if (st.phase !== 'play') return;
    st.t += dt;
    const d = def();
    if (d.boss) {
      if (G.boss.state.dead && G.boss.state.dying <= 0) complete();
      return;
    }
    const alive = G.robots.length;
    if (st.group < d.groups.length) {
      const grp = d.groups[st.group];
      const p = G.player;
      const ready = grp.area ? p.x >= grp.area[0] && p.x <= grp.area[1] && p.z >= grp.area[2] && p.z <= grp.area[3] && p.grounded : alive <= (grp.left ?? 1);
      if (ready) nextGroup();
    } else if (alive === 0 && !chain.pending() && !G.hook.busy()) {
      st.clearT += dt;
      if (st.clearT > 1.1) complete();
    }
  }

  function goal() {
    if (!isCampaign() || st.phase !== 'play' || st.sandbox) return null;
    const d = def();
    const grp = d.groups[st.group];
    if (!grp?.area || G.robots.length) return null;
    return new THREE.Vector3(0, 1.6, (grp.area[2] + grp.area[3]) / 2);
  }

  function hint() {
    if (!isCampaign() || st.phase !== 'play' || st.sandbox || kit.state !== 'play') return null;
    const p = G.player, cs = chain.stats, hk = G.hook.stats, es = enemies.stats;
    if (st.level === 0) {
      if (!cs.pops) return { key: 'hShoot', gesture: true };
      if (!cs.booms && G.robots.some((r) => r.chain.some((x) => x.c < 0))) return { key: 'hBomb' };
      if (!G.counters.swaps && G.swapHelps()) return { key: 'hSwap' };
      return null;
    }
    if (st.level === 1) {
      if (p.z > 9 && !G.robots.length) return { key: 'hJump' };
      if (p.z > 9 && st.t < 12) return { key: 'hJump' };
      if (p.z > -1.6 && p.z < 5.8 && st.group >= 2 && G.robots.length <= 1) return { key: 'hDash' };
      return null;
    }
    if (st.level === 2) {
      if (!hk.punches) return { key: 'hCable' };
      if (!hk.released && p.z > -6 && st.group >= 2) return { key: 'hHook' };
      return null;
    }
    if (st.level === 3) {
      if (G.robots.some((r) => r.type === 'drone' && (r.mode === 'warn' || r.mode === 'dive'))) return { key: 'hDrone' };
      if (!es.caught && G.robots.some((r) => r.type === 'thrower' && !r.stunned)) return { key: 'hCatch' };
      return null;
    }
    const b = G.boss.info();
    if (!b.active || b.dead) return null;
    if (b.stage === 1) return { key: 'hBoss1' };
    if (b.stage === 2) return { key: b.plates.some((x) => x.ready) ? 'hPlate' : 'hBoss2' };
    return { key: b.parts.some((x) => x.ready) ? 'hFinal' : 'hBoss3' };
  }

  function frame(dt) {
    if (st.banner && kit.state === 'play') { kit.message(st.banner); st.banner = null; }
    if (st.msgT > 0 && st.msgT < 2.1 && G.chain.stats.pops > 0 && st.level === 0 && isCampaign()) st.msgT = Math.min(st.msgT, 0.05);
    if (st.msgT > 0 && kit.state === 'play') {
      st.msgT -= dt;
      if (st.msgT <= 0) kit.message('');
    }
    menu.frame(dt);
  }

  const onHurt = () => { st.hurts++; };

  const api = {
    st, progress, mapName, begin, update, frame, halted, timeScale, slowMo, togglePause, next, retry, go, endless, campaign, hint, goal, complete, onHurt, messageFor, levelName, isCampaign,
    get stage() { return st.stage; },
    set stage(v) { st.stage = v; },
    palette: () => def().pal ?? [0, 1, 2, 3, 4],
    briefing: () => (isCampaign() && st.phase === 'play' && !st.sandbox && st.t > 0 && st.t < 6 ? briefing(G, st.level, def().par) : ''),
    sandbox: () => { st.sandbox = true; G.boss.clear(); G.zones.reset(); },
    remaining: () => (isCampaign() && !def().boss ? G.robots.length + def().groups.slice(st.group).reduce((n, g) => n + g.list.length, 0) : G.robots.length),
    info: () => ({ mode: st.mode, level: st.level + 1, stage: st.stage, phase: st.phase, group: st.group, groups: isCampaign() ? def().groups.length : 0, time: +st.t.toFixed(2), hurts: st.hurts, paused: st.paused, sandbox: st.sandbox, unlocked: progress.unlocked, stars: progress.stars, result: st.result, hint: hint()?.key ?? null }),
  };
  const menu = createMenu(G, api);
  api.menu = menu;
  api.maps = MAPS;
  return api;
}
