import { SOUNDS, renderSound } from './synth.js';
import { SFX_FILES, LOOP_START, LOOPS } from './audio-files.js';
import { settings } from './settings.js';

const TIER_STEP = [0, 3, 7];
const MAX_VARY = 0.01;
const MUSIC_BUS = 0.42;
const TIER_GAIN = [0.8, 0.88, 0.95, 1];
const HEAT_HOLD = 12;
const HEAT_STEP = 4;
const HEAT_SOUNDS = new Set(['kill', 'rip', 'punch', 'break']);
const TIER_CUT = [6500, 9500, 14000, 18000];
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

export function createAudio(kit) {
  let actx = null, master = null, sfxBus = null, duck = null, musicBus = null, musicLp = null;
  const buffers = {}, tracks = {};
  const live = new Map();
  const last = new Map();
  const count = { started: 0, ended: 0, dropped: 0, music: 0, musicEnded: 0 };
  let playing = null, want = { track: 'main', tier: 0, mode: 'play' }, applied = '';
  let tap = null;
  let heat = 0, heatUntil = 0;

  async function load(path) {
    const res = await fetch(new URL(path, import.meta.url));
    if (!res.ok) throw new Error(`audio ${res.status}: ${path}`);
    return new OfflineAudioContext(2, 1, 44100).decodeAudioData(await res.arrayBuffer());
  }

  async function loadSound(name) {
    try {
      buffers[name] = SFX_FILES.includes(name) ? await load(`./audio/sfx/${name}.wav`) : await renderSound(name);
    } catch (e) {
      console.warn(e);
      buffers[name] = await renderSound(name);
    }
  }

  async function loadTrack(name) {
    tracks[name] = await load(`./audio/music_${name}.mp3`);
    applied = '';
  }

  const names = Object.keys(SOUNDS), part = { got: 0, on: () => 0 };
  const effects = Promise.all(names.map((n) => loadSound(n).finally(() => part.on(++part.got / names.length)))).catch((e) => console.warn(e));
  const ready = effects
    .then(() => loadTrack('main'))
    .then(() => loadTrack('boss'))
    .catch((e) => console.warn(e));

  function unlock() {
    if (!actx) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        actx = new Ctx();
        const comp = actx.createDynamicsCompressor();
        comp.threshold.value = -4;
        comp.knee.value = 6;
        comp.ratio.value = 10;
        comp.attack.value = 0.002;
        comp.release.value = 0.12;
        comp.connect(actx.destination);
        master = actx.createGain();
        master.connect(comp);
        sfxBus = actx.createGain();
        sfxBus.connect(master);
        duck = actx.createGain();
        duck.connect(master);
        musicLp = actx.createBiquadFilter();
        musicLp.type = 'lowpass';
        musicLp.frequency.value = 18000;
        musicLp.connect(duck);
        musicBus = actx.createGain();
        musicBus.gain.value = 0;
        musicBus.connect(musicLp);
      } catch { actx = null; return; }
    }
    if (actx.state !== 'running' && !document.hidden) actx.resume?.().catch(() => {});
    applied = '';
  }
  ['pointerdown', 'pointerup', 'keydown', 'touchend', 'click'].forEach((n) => addEventListener(n, unlock, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => {
    if (!actx) return;
    const p = document.hidden ? actx.suspend() : actx.resume();
    p?.catch?.(() => {});
  });

  const enabled = () => kit.cfg.game.sound === 'on' && !settings.mute;

  function play(name, o = {}) {
    const def = SOUNDS[name];
    if (!def) return;
    let status = 'ok';
    const now = actx ? actx.currentTime : 0;
    const set = live.get(name) ?? live.set(name, new Set()).get(name);
    if (!enabled()) status = 'off';
    else if (!actx || !buffers[name]) status = 'locked';
    else if (now - (last.get(name) ?? -9) < def.gap) status = 'gap';
    tap?.(name, status);
    if (status !== 'ok') { if (status === 'gap') count.dropped++; return; }
    last.set(name, now);
    if (HEAT_SOUNDS.has(name)) heatUntil = now + HEAT_HOLD;
    if (set.size >= def.voices) {
      const oldest = set.values().next().value;
      set.delete(oldest);
      try { oldest.stop(now + 0.015); } catch { count.dropped++; }
    }
    const src = actx.createBufferSource(), g = actx.createGain();
    src.buffer = buffers[name];
    src.playbackRate.value = (o.rate ?? 1) * (1 + (Math.random() * 2 - 1) * Math.min(MAX_VARY, def.vary));
    g.gain.value = o.vol ?? 1;
    src.connect(g).connect(sfxBus);
    count.started++;
    set.add(src);
    src.onended = () => { count.ended++; set.delete(src); src.disconnect(); g.disconnect(); };
    src.start();
    if (name === 'hurt') {
      duck.gain.cancelScheduledValues(now);
      duck.gain.setValueAtTime(0.55, now);
      duck.gain.setTargetAtTime(1, now + 0.2, 0.12);
    }
  }

  function startTrack(name) {
    const t0 = actx.currentTime + 0.05;
    const src = actx.createBufferSource(), out = actx.createGain();
    src.buffer = tracks[name];
    src.loop = true;
    src.loopStart = LOOP_START;
    src.loopEnd = LOOP_START + LOOPS[name];
    out.gain.value = 0;
    src.connect(out).connect(musicBus);
    count.music++;
    src.onended = () => { count.musicEnded++; src.disconnect(); out.disconnect(); };
    src.start(t0, LOOP_START);
    return { name, out, src };
  }

  function stopTrack(tr) {
    const now = actx.currentTime;
    tr.out.gain.cancelScheduledValues(now);
    tr.out.gain.setTargetAtTime(0, now, 0.2);
    tr.src.stop(now + 1.2);
  }

  function warm(tier) {
    const now = actx.currentTime;
    if (tier > heat) {
      heat = tier;
      heatUntil = Math.max(heatUntil, now + HEAT_HOLD);
    } else if (heat > tier && now > heatUntil) {
      heat--;
      heatUntil = now + HEAT_STEP;
    }
    return heat;
  }

  function music(track, rawTier, mode) {
    want = { track, tier: rawTier, mode };
    if (!actx || !tracks[track]) return;
    const cooling = heat;
    const tier = warm(rawTier);
    const vol = enabled() ? settings.music * MUSIC_BUS * (mode === 'play' ? 1 : mode === 'menu' ? 0.45 : 0) : 0;
    const key = `${track}|${tier}|${mode}|${vol}|${settings.sfx}|${enabled()}`;
    if (key === applied) return;
    applied = key;
    const now = actx.currentTime;
    sfxBus.gain.setTargetAtTime(enabled() ? settings.sfx : 0, now, 0.03);
    musicBus.gain.setTargetAtTime(vol, now, 0.12);
    musicLp.frequency.setTargetAtTime(mode === 'menu' ? 900 : TIER_CUT[tier], now, mode !== 'menu' && tier < cooling ? 1.2 : 0.12);
    if (!playing || playing.name !== track) {
      if (playing) stopTrack(playing);
      playing = startTrack(track);
    }
    playing.out.gain.setTargetAtTime(TIER_GAIN[tier], now, tier < cooling ? 1.2 : 0.15);
  }

  const simple = ['shot', 'clank', 'reject', 'swap', 'zap', 'boom', 'rope', 'taut', 'fly', 'wind', 'punch', 'rip', 'kill', 'pick', 'jump', 'jump2', 'step', 'dash', 'bounce', 'hurt', 'stun', 'warn', 'drone', 'dive', 'throw', 'catch', 'heal', 'power', 'spawn', 'slam', 'break', 'pit', 'wave', 'win', 'lose', 'ui'];
  const api = Object.fromEntries(simple.map((n) => [n, (o) => play(n, o)]));

  return {
    ...api,
    play,
    pop: (n = 1) => play('pop', { rate: 2 ** (PENTA[Math.max(0, Math.min(PENTA.length - 1, n - 1))] / 12) }),
    tier: (n = 1) => play('tier', { rate: 2 ** (TIER_STEP[Math.max(0, Math.min(2, n - 1))] / 12), vol: 0.8 + n * 0.1 }),
    land: (v = 10) => play('land', { vol: Math.max(0.25, Math.min(1, v / 14)) }),
    music,
    unlock,
    ready, effects, part,
    setTap: (fn) => { tap = fn; },
    stats: () => ({
      ...count,
      active: count.started - count.ended + (count.music - count.musicEnded),
      sfx: count.started - count.ended,
      stems: count.music - count.musicEnded,
      state: actx?.state ?? 'none',
      track: playing?.name ?? null,
      tier: want.tier,
      heat,
      mode: want.mode,
      gain: playing ? +playing.out.gain.value.toFixed(2) : 0,
      cut: musicLp ? Math.round(musicLp.frequency.value) : 0,
      tracks: Object.keys(tracks),
      buffers: Object.keys(buffers).length,
    }),
  };
}
