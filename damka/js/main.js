import { DefaultLoadingManager } from 'three';
import { net } from './net.js';
import { Input } from './input.js';
import { Game } from './game.js';
import { View } from './view.js';
import { Hud } from './hud.js';
import { Sound } from './audio.js';
import { t, getLang, setLang } from './i18n.js';
import { CFG } from './cfg.js';
import { ALL, useSkin } from './skins.js';
import { LOOK } from './models.js';
import { FX, KINDS } from './fx.js';
import { LEVELS, Look } from './look.js';
import { Quality } from './quality.js';

const art = new Promise((ok) => { DefaultLoadingManager.onLoad = ok; });
const $ = (id) => document.getElementById(id), stage = $('stage'), root = document.documentElement;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { return; } };
const app = { title: true, errors: [], paused: false, best: load('damka.best', 0), auto: true, loading: true, fps: 0, frames: [], bot: null, slowest: 0 };
window.addEventListener('error', (e) => app.errors.push(String(e.message)));
window.addEventListener('unhandledrejection', (e) => app.errors.push(String(e.reason)));

const query = new URLSearchParams(), pick = query.get('swap'), skin = ALL.find((q) => q.id === (query.get('style') || 'glaze'));
if (pick) CFG.swap = Math.max(0, pick - 1);
if (skin) useSkin(skin);
if (query.get('eyes')) LOOK.eyes = query.get('eyes');
if (KINDS[query.get('fx')]) FX.kind = query.get('fx');
const input = new Input(), done = load('damka.lessons', {}), game = new Game(input, done), view = new View($('gl')), hud = new Hud($('hud')), sound = new Sound();
Object.assign(app, { input, done, game, view, hud, sound, save });

const tone = LEVELS.includes(query.get('look')) ? query.get('look') : !skin || skin.id === 'glaze' ? '' : 'off';
view.look = new Look(view, tone || 'off');
app.scale = 1;
function probe() {
  const R = view.renderer, gl = R.getContext(), px = new Uint8Array(4), wait = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  view.look.set('full');
  for (let i = 0; i < 6; i++) view.render();
  wait();
  let best = Infinity;
  for (let k = 0; k < 3; k++) {
    const from = performance.now();
    for (let i = 0; i < 4; i++) view.render();
    wait();
    best = Math.min(best, (performance.now() - from) / 4);
  }
  return best;
}
app.quality = tone ? null : new Quality({
  saved: load('damka.gfx', null), desktop: matchMedia('(hover: hover) and (pointer: fine)').matches && !navigator.maxTouchPoints, probe,
  store: (v) => save('damka.gfx', v),
  apply: (q) => { view.look.set(q.look); app.scale = q.scale; if (app.size) size(); }
});
view.title = true;
view.wide = 6;
function begin() {
  if (!app.title || app.loading) return;
  app.title = false;
  view.gazeAt = null;
  view.title = false;
  setTimeout(() => view.goal(game, t), 260);
  $('title').classList.add('bye');
  setTimeout(() => { $('title').hidden = true; }, 260);
}
function restart(seed) {
  begin();
  $('end').hidden = true;
  app.ended = false;
  app.quality?.edge();
  game.reset(seed);
  resume();
}
function pause() {
  if (app.loading || app.paused || game.dead) return;
  begin();
  app.paused = true;
  input.up();
  $('note').textContent = '';
  $('pause').hidden = false;
  sound.sleep(true);
}
function resume() {
  app.paused = false;
  $('pause').hidden = true;
  if (!document.hidden) sound.sleep(false);
}
function relearn() {
  for (const k of Object.keys(done)) delete done[k];
  save('damka.lessons', done);
  restart();
}
Object.assign(app, { restart, pause, resume, relearn });

function dispatch() {
  for (const e of game.events.splice(0)) {
    view.on(e, game, t);
    sound.play(e);
    if (e.k === 'lessonDone') save('damka.lessons', done);
    if (e.k === 'bossDie') app.quality?.edge();
    if ((e.k === 'hurt' || e.k === 'die' || e.k === 'bossDie' || e.k === 'capture' || e.k === 'topple') && navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate(e.k === 'capture' ? 12 : e.k === 'bossDie' ? [60, 40, 120] : 70);
  }
}
function idle(dt) {
  game.real += dt;
  app.nod = (app.nod ?? 0.5) - dt;
  if (app.nod < 0) { app.nod = 1.5; view.sqv += 13; }
}
function step(dt) {
  if (app.title) { idle(dt); return; }
  if (app.bot) app.bot.tick(dt);
  game.tick(dt);
}
function frame(dt) {
  dispatch();
  if (game.dead && game.dead.t > 0.75 && !app.ended) {
    app.ended = true;
    const isBest = game.score > app.best;
    if (isBest) { app.best = game.score; save('damka.best', app.best); }
    hud.finish(game, app.best, isBest);
    $('end').hidden = false;
  }
  view.sync(game, dt);
  const p = input.press;
  if (p && !p.isKey && app.pointer === 'mouse' && (p.swiped || p.hold)) hud.mode = 'mouse';
  hud.draw(game, view, input, view.t);
  sound.setRumble(game.standing && !game.dead ? Math.min(0.9, (1 - game.gap / 3.2) * 1.1) : 0);
  view.render();
}
app.begin = begin;
app.step = (n = 1, draw = true) => { begin(); for (let i = 0; i < n; i++) { step(1 / 60); if (draw) { dispatch(); view.sync(game, 1 / 60); } } frame(0); };

function size() {
  const w = innerWidth, h = innerHeight;
  if (!w || !h) return;
  const d = Math.min(2, devicePixelRatio || 1);
  view.resize(w, h, d * app.scale);
  hud.resize(w, h, d);
  hud.dirty = true;
  root.classList.toggle('land', w > h);
  app.size = [w, h, devicePixelRatio];
}
const gauge = query.has('fps') ? document.body.appendChild(document.createElement('div')) : null;
if (gauge) gauge.style.cssText = 'position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translateX(-50%);font:700 15px/1.35 monospace;text-align:center;white-space:pre;color:#fff;background:#0b1440cc;padding:5px 10px;border-radius:8px;pointer-events:none';
let shown = 0;
function meter(ms) {
  shown += ms;
  if (shown < 500) return;
  shown = 0;
  const f = app.frames.slice(-120).sort((a, b) => a - b), s = view.renderer.getPixelRatio();
  gauge.textContent = `${Math.round(1000 / f[f.length >> 1])} FPS  худшие ${Math.round(f[Math.floor(f.length * 0.95)])} мс\n${view.look.level}  ×${s.toFixed(2)}  ${app.quality?.mode ?? 'adr'}${app.quality?.capped ? '  cap' : ''}`;
}
let last = performance.now();
view.renderer.setAnimationLoop((now) => {
  const ms = now - last;
  last = now;
  if (!app.size || app.size[0] !== innerWidth || app.size[1] !== innerHeight || app.size[2] !== devicePixelRatio) size();
  if (app.loading || app.busy) return;
  app.frames.push(ms);
  if (app.frames.length > 240) app.frames.shift();
  if (!app.auto) return;
  app.quality?.tick(ms, !app.paused && !app.title && !game.dead && !document.hidden);
  if (gauge) meter(ms);
  if (app.paused) { frame(0); return; }
  const dt = Math.min(0.05, ms / 1000);
  for (let k = dt; k > 1e-6; k -= 1 / 60) step(Math.min(k, 1 / 60));
  frame(dt);
});

let active = null;
stage.addEventListener('pointerdown', (e) => {
  if (e.button > 0) return;
  e.preventDefault();
  sound.unlock();
  app.pointer = e.pointerType;
  if (e.pointerType !== 'mouse') hud.mode = 'touch';
  if (app.bot) return;
  if (game.dead) { app.tapped = game.dead.t > 0.35; return; }
  begin();
  active = e.pointerId;
  try { stage.setPointerCapture(e.pointerId); } catch { active = e.pointerId; }
  input.down(e.clientX, e.clientY);
});
stage.addEventListener('pointermove', (e) => {
  if (app.title) view.watch(e.clientX, e.clientY);
  if (e.pointerId !== active || app.bot) return;
  const list = e.getCoalescedEvents?.();
  for (const q of list?.length ? list : [e]) input.move(q.clientX, q.clientY);
});
const lift = (e) => {
  if (game.dead && app.tapped) { app.tapped = false; restart(); return; }
  if (e.pointerId !== active) return;
  active = null;
  input.up();
};
stage.addEventListener('pointerup', lift);
stage.addEventListener('pointercancel', lift);
for (const n of ['contextmenu', 'selectstart', 'dragstart', 'gesturestart']) document.addEventListener(n, (e) => e.preventDefault());
document.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
document.addEventListener('touchstart', (e) => { if (e.target === stage) e.preventDefault(); }, { passive: false });
document.addEventListener('dblclick', (e) => e.preventDefault());
document.addEventListener('wheel', (e) => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });

const KEYS = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 };
addEventListener('keydown', (e) => {
  if (e.repeat) { if (e.code === 'Space') e.preventDefault(); return; }
  sound.unlock();
  if (e.code === 'Escape' || e.code === 'KeyP') { if (app.paused) resume(); else pause(); return; }
  if (app.loading || app.bot || (!KEYS[e.code] && e.code !== 'Space')) return;
  e.preventDefault();
  hud.mode = 'keys';
  if (app.paused) return;
  if (game.dead) { if (game.dead.t > 0.35) restart(); return; }
  begin();
  if (KEYS[e.code]) input.swipeKey(KEYS[e.code]);
  else input.down(innerWidth / 2, innerHeight * 0.85, true);
});
addEventListener('keyup', (e) => { if (e.code === 'Space' && input.press?.isKey) input.up(); });
addEventListener('blur', () => { input.up(); active = null; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); sound.sleep(true); } });

const click = (id, f) => $(id).addEventListener('click', (e) => { e.stopPropagation(); e.currentTarget.blur(); sound.unlock(); sound.play({ k: 'ui' }); f(); });
const showSound = () => { $('bsound').classList.toggle('off', !sound.on); $('bsound').setAttribute('aria-pressed', sound.on); $('psound').classList.toggle('off', !sound.on); };
const showGfx = () => { $('gfx').hidden = !app.quality; $('gfx').textContent = `${t('gfx')}: ${t(`gfx_${app.quality?.mode ?? 'auto'}`)}`; };
const texts = () => { showGfx(); document.documentElement.lang = getLang(); hud.texts(); document.title = t('title'); $('logo').src = `art/ui/logo-${getLang()}.webp`; $('logo').alt = t('title'); $('go').textContent = t(hud.mode === 'touch' ? 'start' : 'startKey'); $('tbest').textContent = app.best ? `${t('best')} ${app.best}` : ''; $('bpause').setAttribute('aria-label', t('pause')); $('bsound').setAttribute('aria-label', t('sound')); };
click('bpause', pause);
click('bsound', () => { sound.toggle(); showSound(); });
click('psound', () => { sound.toggle(); showSound(); });
click('resume', resume);
click('again', () => restart());
click('tap', () => restart());
click('relearn', relearn);
click('gfx', async () => {
  app.busy = (app.busy || 0) + 1;
  app.quality.next();
  showGfx();
  await view.heat();
  app.busy--;
});
click('relearn2', relearn);
click('plang', () => { setLang(getLang() === 'ru' ? 'en' : 'ru'); texts(); });
$('end').addEventListener('pointerup', (e) => { if (!e.target.closest('button')) { sound.unlock(); restart(); } });

size();
texts();
showSound();
const boot = window.boot, from = boot.calm(), share = (k) => boot.set(from + (1 - from) * k);
net.tick = () => share(0.75 * (net.got / net.all));
const late = (ms) => new Promise((ok) => setTimeout(ok, ms));
const calm = async (p, name) => { try { await p; } catch (e) { console.warn(name, e?.message || e); } };
await Promise.all([calm(view.ready, 'models'), Promise.race([calm(art, 'art'), late(20000)]), Promise.race([sound.ready, late(20000)])]);
net.tick = () => 0;
const looks = app.quality ? app.quality.looks : [view.look.level];
for (const [i, k] of looks.entries()) {
  share(0.8 + 0.18 * (i / looks.length));
  await late(30);
  view.look.set(k);
  await view.heat();
}
app.quality?.settle();
app.quality?.set();
view.render();
share(1);
app.loading = false;
boot.done();
window.focus();
