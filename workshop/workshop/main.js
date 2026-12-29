import { createStudio } from '../game/studio.js';
import { T } from '../game/lib.js';
import S from '../game/sound.js';
import { createView } from '../game/view.js';
import { step, warm, reopen, close, pause } from '../game/load.js';
import { ROOM, models, skin, use } from '../game/models.js';
import { DECOR, art } from '../game/art.js';
import { createNote } from '../core/note.js';
import { createSlide } from './slide.js';
import { createSet } from './set.js';
import { createBackdrop } from './backdrop.js';
import { createHub, PLACES } from './hub.js';
import { CARD, cards } from './cards.js';
import { tr, lang, setLang, miss } from '../game/lang.js';
import { ART } from '../game/scenes.js';
import { createPainting } from '../game/painting.js';
import { createTools as paintTools } from '../game/tools.js';
import { createGame as paintGame, STEPS as PAINT } from '../game/steps.js';
import { createNote as paintNote } from '../game/note.js';
import { createPlate } from '../print/plate.js';
import { createTools as printTools } from '../print/tools.js';
import { createGame as printGame, STEPS as PRINT } from '../print/steps.js';
import { createNote as printNote } from '../print/note.js';
import * as BOOK from '../book/steps.js';
import * as CLOTH from '../cloth/steps.js';
import * as SHOES from '../shoes/steps.js';

const $ = (q) => document.querySelector(q), host = $('#game'), KEY = 'satisfying-workshop-v1', qs = new URLSearchParams(location.search), dev = qs.has('dev'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (_) { return {}; } }, write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
const core = (m) => ({ STEPS: m.STEPS, make(ev) { const { E, stage, K } = m.createGame(st, ev), N = createNote(st, m.TXT, m.GOAL, m.draw); return { g: E.ready(), N, E, stage, K }; } });
const GAMES = {
  paint: { key: 'satisfying-paint-v3', name: 'Реставрация картины', kit: ['P03', 'P04', 'T02'], STEPS: PAINT, async make(ev) { const pt = await createPainting(st, (k) => step(0.05 + 0.4 * k)), K = paintTools(st), N = paintNote(st); return { g: paintGame(st, pt, K, ev), N, pt, K }; } },
  print: { key: 'satisfying-print-v3', name: 'Печатня', kit: ['P04', 'T05', 'T09'], STEPS: PRINT, off: 1, make(ev) { const pt = createPlate(st), K = printTools(st), N = printNote(st); return { g: printGame(st, pt, K, ev), N, pt, K }; } },
  book: { key: 'satisfying-book-v3', name: 'Книга', kit: ['P02', 'P03', 'P01', 'T01', 'T06', 'T07'], ...core(BOOK) }, cloth: { key: 'satisfying-cloth-v3', name: 'Одежда', kit: ['P02', 'P03', 'P05', 'P06', 'T03', 'T04'], ...core(CLOTH) }, shoes: { key: 'satisfying-shoes-v4', name: 'Обувь', kit: ['P02', 'P03', 'P01', 'T01', 'T02', 'T08'], ...core(SHOES) }
};
const mem = Object.assign({ done: {}, light: 'auto', quality: 'auto', sound: true, open: false, taught: false, at: 'paint' }, read(KEY)), save = () => { mem.taught = !!st.taught; write(KEY, mem); };
const load = (d) => Object.assign({ plan: {}, fact: {}, work: {}, done: [] }, read(d.key)); let paint = load(GAMES.paint).done;

const kept = new Set(), listen = T.EventDispatcher.prototype.addEventListener; let hold = false;
T.EventDispatcher.prototype.addEventListener = function (n, f) { if (hold && n === 'dispose' && (this.isTexture || this.isBufferGeometry || this.isRenderTarget || this.isInstancedMesh)) kept.add(this); return listen.call(this, n, f); };

const mob = Math.min(innerWidth, innerHeight) < 700, t00 = performance.now(), KIT = ['P01', 'P02', 'P03', 'P04', 'P05', 'P06', 'T01', 'T02', 'T03', 'T04', 'T05', 'T06', 'T07', 'T08', 'T09'];
await step(0.03); await cards(); await models([...ROOM, ...KIT], (k) => step(0.03 + 0.37 * k), { M02: mob ? 1024 : 2048 }); await skin('boot'); await art([...DECOR, 'D01', 'A01', 'A02', 'A03', 'A04', 'A05', 'X06', 'X07', 'X08', 'X10', 'R01', 'R02', 'R03'], (k) => step(0.4 + 0.3 * k));
const st = createStudio(host); st.taught = mem.taught; await step(0.76); const sets = {}; for (const [i, [n]] of PLACES.entries()) try { sets[n] = await createSet(st, n, (k) => step(0.76 + 0.016 * (i + k))); } catch (e) { console.warn('set', n, e); } const far = await createBackdrop(st), hub = createHub(st, { get done() { return mem.done; }, paint: () => paint }, sets), slide = createSlide(st, host); hub.at = Math.max(0, PLACES.findIndex((p) => p[0] === mem.at)); await step(0.84);

const LIGHT = { auto: null, day: 0, warm: 0.5, night: 1 }, lights = ['auto', 'day', 'warm', 'night'], over0 = []; st.room.updateMatrixWorld(true); st.room.traverse((o) => { if (o.isMesh && new T.Box3().setFromObject(o).min.y > 50) over0.push(o); });
let cur = null, mode = 'hub', slow = 1, paused = false, bot = 0, botRest = 0, near = null, walk = null; const stats = { n: 0, s: 0, max: 0, enter: {}, load: 0 };
function light(v, now) { mem.light = v; save(); $('#light').dataset.v = v; $('#light').setAttribute('aria-label', tr({ auto: 'Свет: по ходу дня', day: 'Свет: утро', warm: 'Свет: вечернее солнце', night: 'Свет: лампа' }[v])); st.setDay(LIGHT[v] ?? (cur && cur.g.G.i >= 0 ? cur.g.days[cur.g.G.i] : 0), now, 3); }
$('#light').onclick = () => light(lights[(lights.indexOf(mem.light) + 1) % 4]);
const QN = { auto: 'сам', high: 'высокое', mid: 'среднее', low: 'лёгкое' }, quals = Object.keys(QN); if (!QN[mem.quality]) mem.quality = 'auto';
function quality(v) { mem.quality = v; save(); st.quality.set(v); const b = $('#quality'); b.dataset.v = v; b.setAttribute('aria-label', tr('Качество картинки: ') + tr(QN[v])); } quality(mem.quality);
$('#quality').onclick = () => { if (mode !== 'hub') return; S.start(); S.tick(1200, 0.06, 0.12, 0.7); quality(quals[(quals.indexOf(mem.quality) + 1) % 4]); }; const inRoom = (v) => { $('#quality').hidden = $('#lang').hidden = !v; for (const n of ['#prev', '#next', '#place']) $(n).hidden = !v; if (v) sign(); };
function sign() { const [id, name] = PLACES[hub.at], s = hub.state(id); $('#place b').textContent = tr(name); const m = $('#place small'); m.textContent = s === true ? tr('Готово') : s || ''; m.className = s === true ? 'ok' : ''; m.hidden = !s; $('#place').setAttribute('aria-label', tr(name) + tr(s === true ? ', готово. Сделать ещё раз' : '. Начать')); [['#prev', -1], ['#next', 1]].forEach(([q, d]) => $(q).setAttribute('aria-label', tr(PLACES[(hub.at + d + 5) % 5][1]))); }
async function travel(d) { if (mode !== 'hub' || slide.busy) return; S.start(); S.leather(0.3, 0.05, 620, 220); near = null; hub.hover(null); slide.run(d, () => { hub.at += d; mem.at = hub.id; save(); sign(); }); $('#say').textContent = tr(PLACES[hub.at][1]); }
$('#prev').onclick = () => travel(-1); $('#next').onclick = () => travel(1); $('#place').onclick = () => enter(hub.id, hub.id === 'paint' ? hub.free() : 0);
addEventListener('keydown', (e) => { if (mode !== 'hub' || e.repeat || e.target.closest && e.target.closest('input,textarea')) return; if (e.key === 'ArrowLeft') travel(-1); else if (e.key === 'ArrowRight') travel(1); else if (e.key === 'Enter' && e.target === document.body) $('#place').click(); });
function sound(v) { mem.sound = v; save(); S.start(); S.set(v); $('#sound').dataset.v = v ? 1 : 0; $('#sound').setAttribute('aria-label', tr(v ? 'Выключить звук' : 'Включить звук')); }
$('#sound').onclick = () => sound(!mem.sound); S.on = mem.sound; $('#sound').dataset.v = mem.sound ? 1 : 0;
const H = $('#home'); let ask = 0; function leave(v) { H.hidden = !v; H.classList.remove('ask'); clearTimeout(ask); H.setAttribute('aria-label', tr('В мастерскую')); }
function words() { document.title = tr('Мастерская'); $('#lang').textContent = lang().toUpperCase(); $('#lang').setAttribute('aria-label', lang() === 'ru' ? 'Switch to English' : 'Переключить на русский'); $('#sound').setAttribute('aria-label', tr(mem.sound ? 'Выключить звук' : 'Включить звук')); $('#again').setAttribute('aria-label', tr('В мастерскую')); leave(!H.hidden); quality(mem.quality); light(mem.light, true); }
$('#lang').onclick = () => { if (mode !== 'hub' || slide.busy) return; S.start(); S.tick(1200, 0.06, 0.12, 0.7); setLang(lang() === 'ru' ? 'en' : 'ru'); words(); sign(); }; words();
$('#again').onclick = () => out(); H.onclick = () => { H.blur(); if (H.classList.contains('ask')) { out(); return; } S.tick(900, 0.06, 0.16, 0.8); H.classList.add('ask'); H.setAttribute('aria-label', tr('Уйти в мастерскую? Работа начнётся сначала')); ask = setTimeout(() => leave(true), 4500); };
function dots(i) { [...$('#dots').children].forEach((d, k) => { d.className = k < i ? 'ok' : k === i ? 'on' : ''; }); }

function events(c) {
  return {
    plan: (q) => c.mem.plan[q.id] || q.t, done: () => ART.map((a, k) => paint.includes(a.id) ? k : -1).filter((k) => k >= 0), art() { if (c.g) board(c); }, auto: () => mem.light === 'auto',
    begin(i) { c.began = c.active = 0; leave(c.state === 'play'); dots(i); panel.sync(); },
    time() { const i = c.g.G.i; if (i < 0 || bot || c.began < 1) return; const id = c.STEPS[i].id; c.mem.fact[id] = Math.round(c.began * 10) / 10; c.mem.work[id] = Math.round(c.active * 10) / 10; write(c.def.key, c.mem); panel.sync(); },
    finale() { c.state = 'finale'; if (c.id === 'paint') { const id = ART[c.g.G.art].id; if (!paint.includes(id)) paint.push(id); c.mem.done = paint; write(c.def.key, c.mem); c.g.mark(c.g.G.art); } else mem.done[c.id] = true; save(); leave(false); $('#again').hidden = false; document.body.classList.add('fin'); }
  };
}
const board = (c) => { $('#dots').innerHTML = c ? c.STEPS.map(() => '<i></i>').join('') : ''; panel.build(c); };

async function enter(id, k = 0) {
  if (mode !== 'hub' || slide.busy) return; mode = 'walk'; inRoom(false); near = null; hub.hover(null); S.start(); S.tick(900, 0.1, 0.2, 0.6); S.tone(196, 0.06, 0.6, 'sine', 0, 262); hub.dolly(id, k); await new Promise((r) => { walk = { t: 0, r }; });
  reopen(CARD[id]()); await wait(420); const t0 = performance.now(); mode = 'load'; const def = GAMES[id], c = { id, def, STEPS: def.STEPS, mem: load(def), state: 'load', began: 0, active: 0, base: new Set(st.scene.children), g: null };
  hub.show(false); hub.enter(id); st.deep(true); far.set(id); hold = true; use(def.kit); await step(0.05); Object.assign(c, await def.make(events(c))); await step(0.5); cur = c; if (id !== 'paint') c.STEPS.forEach((s, i) => { if (c.mem.plan[s.id]) c.g.G.times[i] = c.mem.plan[s.id]; }); else c.g.setArt(k); board(c);
  await warm(st, id === 'paint' ? { G: c.g.G, heat: c.g.heat, frame: c.g.frame, idle: c.g.idle, go: c.g.go } : c.g, c.STEPS.length, dev, 0.5, () => { dots(-1); if (id !== 'paint') hub.side(); light(mem.light, true); c.state = 'play'; if (id === 'paint' && !sets.paint) c.g.choose(k); else { c.g.start(k); for (let i = 0; i < 42 || (id === 'paint' && c.g.G.i < 0 && i < 400); i++) { c.g.frame(1 / 60); st.sim(1 / 60); } } mode = 'play'; tick(1 / 60, 0); });
  stats.enter[id] = Math.round(performance.now() - t0); last = performance.now();
}
function wipe() {
  const c = cur; if (!c) return; c.g.release(); c.g.idle(); c.N.free(); cur = null; hold = false; for (const o of [...st.scene.children]) if (!c.base.has(o)) st.scene.remove(o); for (const o of kept) o.dispose(); kept.clear(); over0.forEach((o) => { o.visible = true; });
  st.pic.intensity = 0; st.hangAt(null); st.noteUp = 0; st.noteY = undefined; st.still(); far.set(null); st.deep(false); st.C.b = 'hub'; S.move(0, 0, 0, 1); S.want = 0; S.frame(); board(null); dots(-1); hub.show(true); light(mem.light, true); mode = 'hub'; inRoom(true);
}
function out() { if (mode !== 'play') return; mode = 'out'; $('#again').hidden = true; leave(false); document.body.classList.remove('fin'); cur.g.release(); S.leather(0.35, 0.08, 700, 240); st.cut(wipe); }

const ray = new T.Raycaster(), wp = new T.Plane(new T.Vector3(0, 0, 1), 0), nd = new T.Vector2(), hit = new T.Vector3(), cv = st.cv; let grab = false, toy = false, over = null, pan = null;
const up = (x, y) => { const b = cv.getBoundingClientRect(); wp.constant = -cur.g.LZ - (cur.def.off || 0); nd.set((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2); ray.setFromCamera(nd, st.cam); return ray.ray.intersectPlane(wp, hit) ? { x: hit.x, z: hit.y } : null; };
const raw = (e) => { const g = cur.g, t = e.pointerType === 'touch'; if (g.E && g.E.flat) { const p = g.I.raw = g.E.flat.pick(e.clientX, e.clientY); g.I.touch = t; return (g.I.tap = g.at(p.x, p.z)); } if (g.wall) { const w = up(e.clientX, e.clientY); if (w) { g.I.raw = w; g.I.touch = t; } return true; } const q = st.pick(e.clientX, e.clientY, g.tapY()), on = q && (g.I.down ? grab : g.at(q.x, q.z)), p = on ? q : st.pick(e.clientX, e.clientY, g.planeY()); if (p) { g.I.raw = p; g.I.touch = t; g.I.tap = !!on; } return !!on; };
const live = () => mode === 'play' && cur, plays = () => live() && cur.state === 'play', toys = () => live() && cur.state === 'finale' && cur.g.E && cur.g.E.toy;
const view = createView(st, { play: () => plays() && !cur.g.G.finale, free: () => !!cur && !!cur.g.free, release: () => cur && cur.g.release(), cursor: () => mode === 'hub' ? pan && pan.on ? 'grabbing' : near ? 'pointer' : 'default' : !live() ? 'default' : toys() ? toy ? 'grabbing' : 'grab' : !plays() || cur.g.G.finale ? 'default' : over ? 'pointer' : cur.g.cursor() });
const ready = () => !!(plays() && cur.g.ready);
const seize = (e) => { try { cv.setPointerCapture(e.pointerId); } catch (_) {} };
cv.addEventListener('pointerdown', (e) => {
  if (e.button || view.busy) return; S.start(); if (bot) return; if (mode === 'hub') { if (pan) return; pan = { id: e.pointerId, x: e.clientX, x0: e.clientX, y0: e.clientY, on: false }; seize(e); return; } if (!live()) return;
  const c = cur, g = c.g; if (toys()) { seize(e); raw(e); toy = true; g.E.toy.down(); return; } if (c.state !== 'play' || c.N.click(e.clientX, e.clientY)) return; seize(e); g.I.down = false; grab = raw(e); g.press();
});
cv.addEventListener('pointermove', (e) => {
  if (mode === 'hub') { if (pan) { if (e.pointerId !== pan.id) return; if (!pan.on && Math.hypot(e.clientX - pan.x0, e.clientY - pan.y0) > 9) pan.on = true; if (pan.on) { hub.hover(near = null); if (Math.abs(e.clientX - pan.x0) > Math.min(90, innerWidth * 0.16)) { const d = e.clientX < pan.x0 ? 1 : -1; pan.x0 = e.clientX; if (!pan.gone) { pan.gone = true; travel(d); } } } } else if (e.pointerType !== 'touch') { hub.look(e.clientX / innerWidth * 2 - 1); near = slide.busy ? null : hub.pick(e.clientX, e.clientY); hub.hover(near); } return; } if (!live()) return;
  if (toy) { raw(e); return; } over = cur.N.hit(e.clientX, e.clientY); if (cur.state === 'play' && !bot && !view.busy && !view.lock && (e.pointerType !== 'touch' || cur.g.I.down)) raw(e);
});
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(n, (e) => { if (pan && e.pointerId === pan.id) { const p = pan; pan = null; if (mode === 'hub' && !p.on && n === 'pointerup') { const q = hub.pick(e.clientX, e.clientY); const f = e.clientX / innerWidth; if (q) enter(q.id, q.k); else if (f < 0.33) travel(-1); else if (f > 0.67) travel(1); } return; } if (toy) { toy = false; if (toys()) cur.g.E.toy.up(); return; } if (live() && !bot) cur.g.release(); });
addEventListener('contextmenu', (e) => e.preventDefault()); addEventListener('blur', () => { if (live()) cur.g.release(); });

st.over = (dt, tm) => !cur && st.C.b === 'hub' && hub.over(dt, tm);
st.after = (dt) => { if (cur) { if (cur.g.camera) cur.g.camera(); cur.N.sync(cur.state, cur.g, view, bot); cur.N.frame(dt); far.frame(); } else hub.frame(dt); view.frame(); };
const IDLE = { G: { i: -1 } };

function botStep(dt) {
  const g = cur.g, I = g.I; if (!I.raw) I.raw = { x: 8, z: 5 }; const b = g.bot(); if (!b) return; if (ready() && !b.keep && g.full && (botRest += dt) > 0.8) { botRest = 0; g.accept(); return; } const v = (b.slow || (b.down ? bot : bot * 2)) * dt, dx = b.x - I.raw.x, dz = b.z - I.raw.z, d = Math.hypot(dx, dz);
  if (d > v) { I.raw = { x: I.raw.x + dx / d * v, z: I.raw.z + dz / d * v }; } else I.raw = { x: b.x, z: b.z };
  if (!ready() || !g.full) botRest = 0; const s = g.G.step, by = cur.id !== 'paint' ? d < 2.5 : d < 1.2 || d < 2.5 && !(s && s.at && s.at(I.raw.x, I.raw.z));
  if (b.snap) { if (d <= v) { if (!I.down) g.press(); } else if (I.down) g.release(); } else if (b.down && !I.down && by) g.press(); else if (!b.down && I.down) g.release();
}
let last = 0;
function clockUp(dt) { const c = cur; if (c && c.state === 'play' && c.g.G.step && !c.g.G.closing) { c.began += dt; if (c.g.I.down || c.g.G.idle < 2) c.active += dt; } }
function tick(dt, rawDt) { if (walk) { walk.t = Math.min(1, walk.t + dt / 0.8); hub.k = walk.t; if (walk.t === 1) { const r = walk.r; walk = null; r(); } } if (cur) { clockUp(dt); if (bot && mode === 'play') botStep(dt); if (toy && toys()) cur.g.E.toy.frame(dt); cur.g.frame(dt); } st.frame(dt, rawDt); }
function loop(t) { requestAnimationFrame(loop); const r = (t - last) / 1000; last = t; if (paused || document.hidden || mode === 'load') return; if (r < 0.5) { stats.n++; stats.s += r; stats.max = Math.max(stats.max, r); } tick(Math.min(0.033, Math.max(0.001, r)) * slow, r); if (dev && (t % 250) < 17) panel.clock(); }

const fmt = (s) => s == null ? '–' : s < 60 ? `${Math.round(s)} с` : `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const jump = (i) => { if (!cur) return; S.start(); cur.state = 'play'; $('#again').hidden = true; document.body.classList.remove('fin'); cur.g.go(i); };
const panel = (() => {
  if (!dev) return { sync() {}, clock() {}, build() {} };
  const D = $('#dev'), O = $('#devopen'); let c = null, rows = [], base = null; const sum = (o) => c.STEPS.reduce((a, s, i) => a + (o(s, i) || 0), 0), tgl = (v) => { mem.open = v; save(); D.classList.toggle('shut', !v); O.setAttribute('aria-expanded', v); }; O.onclick = () => tgl(D.classList.contains('shut'));
  const sync = () => { if (!c || !c.g || rows.length !== c.STEPS.length) return; const G = c.g.G; rows.forEach((r, i) => { const s = c.STEPS[i]; r.querySelector('input').value = G.times[i]; r.querySelector('output').textContent = fmt(G.times[i]); r.querySelector('.f').textContent = c.mem.fact[s.id] ? fmt(c.mem.fact[s.id]) : '–'; r.classList.toggle('cur', G.i === i && c.state === 'play'); }); $('#all').value = sum((s, i) => G.times[i]); $('#allv').textContent = fmt(sum((s, i) => G.times[i])); const f = sum((s) => c.mem.fact[s.id]); $('#allf').textContent = f ? fmt(f) : '–'; };
  const keep = () => { c.STEPS.forEach((s, i) => { c.mem.plan[s.id] = c.g.G.times[i]; }); write(c.def.key, c.mem); sync(); };
  $('#all').onpointerdown = () => { base = c.g.G.times.slice(); }; $('#all').oninput = () => { base = base || c.g.G.times.slice(); const k = +$('#all').value / base.reduce((a, b) => a + b, 0); c.g.G.times = base.map((v) => Math.max(5, Math.min(120, Math.round(v * k)))); keep(); }; $('#all').onchange = () => { base = null; if (c.state === 'play' && c.g.G.i >= 0) jump(c.g.G.i); };
  $('#reset').onclick = () => { c.mem.plan = {}; c.g.G.times = c.STEPS.map((s) => s.t); c.mem.fact = {}; c.mem.work = {}; keep(); };
  $('#copy').onclick = async () => { const G = c.g.G, tx = ['Замеры: ' + c.def.name, ...c.STEPS.map((s, i) => `${i + 1}. ${s.name}: настройка ${G.times[i]} с, факт ${c.mem.fact[s.id] ? c.mem.fact[s.id] + ' с' : 'не сыграно'}${c.mem.work[s.id] ? `, из них руками ${c.mem.work[s.id]} с` : ''}`), `Всего: настройка ${fmt(sum((s, i) => G.times[i]))}, факт ${fmt(sum((s) => c.mem.fact[s.id]))}`].join('\n'), a = $('#txt'); let ok = false; try { await navigator.clipboard.writeText(tx); ok = true; } catch (_) {} if (!ok) { a.hidden = false; a.value = tx; a.focus(); a.select(); try { ok = document.execCommand('copy'); } catch (_) {} } $('#copy').textContent = ok ? 'Скопировано' : 'Выдели и скопируй'; setTimeout(() => { $('#copy').textContent = 'Скопировать замеры'; }, 2200); };
  return {
    sync, clock() { if (c && c.g && c.state === 'play' && c.g.G.i >= 0 && c.g.G.step && rows[c.g.G.i]) rows[c.g.G.i].querySelector('.f').textContent = fmt(c.began); },
    build(q) { c = q; rows = []; D.hidden = O.hidden = !c; if (!c) return; tgl(innerWidth < 1300 ? false : mem.open); $('#rows').innerHTML = c.STEPS.map((s, i) => `<li data-i="${i}"><button class="jump" aria-label="Перейти к шагу: ${s.name}"><b>${i + 1}. ${s.name}</b></button><input type="range" min="5" max="120" step="1" aria-label="Сколько секунд длится: ${s.name}"><output></output><span class="f"></span></li>`).join(''); rows = [...$('#rows').children]; rows.forEach((r, i) => { r.querySelector(".jump").onclick = () => jump(i); const n = r.querySelector('input'); n.oninput = () => { c.g.G.times[i] = +n.value; keep(); }; n.onchange = () => { if (c.g.G.i === i && c.state === 'play') jump(i); }; }); sync(); }
  };
})();

const DAYS3 = [1, 0.5, 0]; st.C.b = 'hub'; hub.show(true); await warm(st, { G: IDLE.G, go(i) { st.setDay(DAYS3[i], true); }, frame() {}, idle() { hub.show(true); light(mem.light, true); } }, 3, dev, 0.84); if (sets[hub.id]) { sets[hub.id].warm(); st.frame(1 / 60, 0); } inRoom(true); stats.load = Math.round(performance.now() - t00); last = performance.now(); requestAnimationFrame(loop);
window.__game = {
  st, hub, slide, miss, travel, S, T, stats, tick, mem, kept, enter, out, get cur() { return cur; }, get g() { return cur && cur.g; }, get N() { return cur && cur.N; }, get K() { return cur && cur.K; }, get mode() { return mode; }, get state() { return cur ? cur.state : mode; }, get began() { return cur ? cur.began : 0; },
  play(i) { jump(i); }, bot(v) { bot = v; if (!v && cur) cur.g.release(); }, pause(v) { paused = v; }, upto(i, t) { paused = true; this.play(i); bot = 15; return this.run(t); },
  run(sec, dt = 1 / 60) { const n = Math.round(sec / dt), g = cur.g; for (let i = 0; i < n; i++) { clockUp(dt); if (bot) botStep(dt); g.frame(dt); st.sim(dt); st.after(dt); } st.frame(dt, 0.01); return { i: g.G.i, prog: +g.prog.toFixed(3), began: +cur.began.toFixed(1), closing: g.G.closing, state: cur.state }; },
  sweep(a = 0, b = cur.STEPS.length, lim = 240) { paused = true; this.play(a); bot = 15; const o = []; for (let i = a; i < b; i++) { let t = 0, l = 0, r; while (t < lim) { r = this.run(0.25); t += 0.25; if (!r.closing && r.i === i && r.state !== 'finale') l = r.began; if (r.i > i || r.state === 'finale') break; } o.push(i + ':' + l); if (r.i === i && r.state !== 'finale') { o.push('STUCK ' + JSON.stringify(r)); break; } } bot = 0; return o.join(' | ') + ' ' + cur.state; },
  leaveNow() { mode = 'out'; $('#again').hidden = true; leave(false); document.body.classList.remove('fin'); wipe(); }
};
void pause; void close;
