import { T, V, clamp, mix, ss, damp, std } from '../game/lib.js';
import { pic } from '../game/art.js';
import S from '../game/sound.js';
import { tr } from '../game/lang.js';

let TOUCH = matchMedia('(pointer: coarse)').matches;
const FONT = 'Neucha,"Segoe Print","Bradley Hand","Noteworthy","Comic Sans MS",cursive';

function sketch(x, kind, p, tint, more) {
  const e = ss(0, 1, p), L = (...q) => { x.beginPath(); x.moveTo(q[0], q[1]); for (let i = 2; i < q.length; i += 2) x.lineTo(q[i], q[i + 1]); x.stroke(); }, O = (a, b, r, s = r) => { x.beginPath(); x.ellipse(a, b, r, s, 0, 0, 6.3); x.stroke(); }, R = (a, b, w, h) => { x.beginPath(); x.rect(a, b, w, h); x.stroke(); };
  const go = (pts) => { const n = pts.length, m = e * (n - 1); x.save(); x.strokeStyle = '#a3372a'; x.lineWidth = 9; x.beginPath(); let q = pts[0]; x.moveTo(...q); let b = q; for (let i = 1; i < n; i++) { const k = clamp(m - i + 1); if (k <= 0) break; b = pts[i - 1]; q = [mix(b[0], pts[i][0], k), mix(b[1], pts[i][1], k)]; x.lineTo(...q); } x.stroke(); const a = Math.atan2(q[1] - b[1], q[0] - b[0]); if (e > 0.05) { x.beginPath(); x.moveTo(q[0] - 26 * Math.cos(a - 0.55), q[1] - 26 * Math.sin(a - 0.55)); x.lineTo(...q); x.lineTo(q[0] - 26 * Math.cos(a + 0.55), q[1] - 26 * Math.sin(a + 0.55)); x.stroke(); } x.restore(); };
  const pic = () => { R(-120, -86, 240, 172); R(-98, -64, 196, 128); }, win = () => { R(-90, -80, 180, 160); R(-70, -60, 140, 120); }, potv = () => { O(0, 10, 78, 22); L(-78, 10, -66, 88, 66, 88, 78, 10); };
  const D = {
    tap() { pic(); L(-60, 40, -20, -10, 10, 24, 40, -20, 80, 40); go([[150, -110], [60, -20]]); },
    nail() { R(-130, -70, 90, 140); L(-60, 0, 20, 0); L(20, -16, 20, 16); L(120, -44, 40, -6, 120, 44); go([[30, 40], [150, 40]]); },
    lift() { R(-120, 0, 240, 84); R(-90, -30, 180, 90); go([[-60, -36], [-60, -110]]); go([[60, -36], [60, -110]]); },
    flip() { L(-92, 6, 92, 6, 132, 88, -132, 88, -92, 6); L(-66, 22, 66, 22, 94, 72, -94, 72, -66, 22); const c = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; c.push([112 * Math.cos(a), -14 - 88 * Math.sin(a)]); } go(c); },
    drop() { R(-90, 30, 180, 60); R(-120, -80, 240, 70); go([[-60, -4], [-60, 70]]); go([[60, -4], [60, 70]]); },
    sweep() { pic(); go([[-80, -44], [80, -44], [80, 0], [-80, 0], [-80, 44], [80, 44]]); },
    shake() { x.beginPath(); x.moveTo(-120, 70); x.bezierCurveTo(-90, 10, 60, 10, 120, 70); x.closePath(); x.stroke(); L(-20, -90, -20, -20, 40, -20, 40, -90); go([[-80, 0], [-30, 34], [20, 4], [70, 34]]); },
    cotton() { potv(); O(-28, -4, 30); O(26, -8, 32); O(0, -34, 28); go([[20, -50], [100, -96]]); },
    rub() { win(); const c = []; for (let i = 0; i < 34; i++) { const a = i * 0.55; c.push([-34 + i * 2.1 + 22 * Math.cos(a), 26 * Math.sin(a)]); } go(c); },
    ok() { go([[-60, 0], [-16, 48], [76, -56]]); },
    dip() { potv(); L(20, -110, 6, -34); L(-8, -34, 20, -34, 8, 0, -8, -34); go([[-70, -100], [-40, -50], [-14, -6]]); },
    wait() { L(-50, -86, 50, -86, -50, 86, 50, 86, -50, -86); go([[0, -40], [0, 60]]); },
    down() { win(); L(-46, -40, 46, -40); L(-46, -48, 46, -48); go([[0, -26], [0, 54]]); },
    flake() { L(-120, 60, 120, 60); x.beginPath(); x.moveTo(-70, 56); x.quadraticCurveTo(10, 50, 40, -6); x.stroke(); L(130, 10, 30, 52, 60, 52, 140, 26); go([[0, 20], [-20, -30], [-80, -80]]); },
    spool() { O(-20, -56, 52, 14); O(-20, 56, 52, 14); L(-56, -44, -56, 46); L(16, -44, 16, 46); for (let i = -30; i < 40; i += 16) L(-56, i, 16, i + 6); go([[16, 20], [80, 40], [130, -20]]); },
    stitch() { x.beginPath(); x.moveTo(-130, 10); x.quadraticCurveTo(-50, -40, 10, 6); x.quadraticCurveTo(70, 40, 130, -10); x.stroke(); for (const a of [-70, 0, 70]) { O(a, -58, 7); O(a, 62, 7); } L(-70, -50, -70, 54); go([[0, -50], [0, 52]]); },
    line() { x.save(); x.setLineDash([16, 14]); x.beginPath(); x.moveTo(-130, 40); x.quadraticCurveTo(-50, -20, 10, 26); x.quadraticCurveTo(70, 60, 130, 10); x.stroke(); x.restore(); const c = []; for (let i = 0; i <= 12; i++) c.push([-120 + i * 19, 4 + 26 * Math.sin(i * 0.85 + 1.4)]); go(c); },
    pick() { O(0, 0, 134, 84); for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(-76 + i * 38, -42 + Math.abs(i - 2) * 6, 14, 11, 0, 0, 6.3); if (tint && tint.i === i) { x.fillStyle = tint.c; x.fill(); } x.stroke(); } if (tint) { const a = -76 + tint.i * 38; go([[a + 40, -130], [a + 6, -62]]); } },
    mix() { O(0, 0, 134, 84); O(-78, 10, 26, 20); O(82, 10, 26, 20); go([[-50, 10], [52, 10]]); },
    sheet() { L(-90, -40, -90, 80, 110, 80, 110, -40, -90, -40); L(-120, -20, -120, 104, -20, 104); x.save(); x.globalAlpha = 0.5; R(-50, -110, 180, 116); x.restore(); go([[30, -84], [10, 20]]); },
    marks() { R(-70, -66, 150, 130); L(-100, -60, -100, -94, -64, -94); L(110, 60, 110, 92, 76, 92); go([[-20, -20], [-62, -58]]); },
    peel() { L(-120, 84, -120, -70, 100, -70, 100, 10); L(-120, 84, 20, 84); x.beginPath(); x.moveTo(20, 84); x.quadraticCurveTo(16, 10, -36, -6); x.quadraticCurveTo(50, -24, 100, 10); x.closePath(); x.stroke(); go([[120, 100], [40, 40], [-60, -30]]); },
    gouge() { x.save(); x.globalAlpha = 0.45; x.lineWidth = 16; x.beginPath(); x.moveTo(-10, 40); x.quadraticCurveTo(60, 60, 130, 10); x.stroke(); x.restore(); x.beginPath(); x.moveTo(-10, 40); x.quadraticCurveTo(-44, 6, -20, -14); x.quadraticCurveTo(8, -20, 2, 6); x.stroke(); L(-20, 36, -84, -40); L(-4, 24, -70, -52); O(-96, -72, 30, 26); go([[10, 74], [70, 74], [126, 44]]); },
    strop() { R(-130, 10, 260, 50); L(-116, 24, 116, 24); L(-30, 6, -60, -90); L(0, 6, -24, -96); go([[20, -20], [110, -20], [20, -44], [110, -44]]); },
    roll() { R(-120, 40, 240, 44); O(-10, 4, 34); L(-10, 4, -60, -60, -96, -110); go([[40, 4], [120, 4]]); },
    pinup() { x.beginPath(); x.moveTo(-134, -84); x.quadraticCurveTo(0, -50, 134, -84); x.stroke(); R(-50, -6, 100, 104); go([[0, 60], [0, -40]]); },
    pin() { x.beginPath(); x.moveTo(-134, -64); x.quadraticCurveTo(0, -40, 134, -64); x.stroke(); R(-70, -46, 140, 130); R(-62, -84, 16, 60); R(46, -84, 16, 60); go([[-110, -124], [-62, -92]]); go([[110, -124], [62, -92]]); },
    split() { pic(); L(0, -64, 0, 64); go([[-20, 0], [-84, 0]]); go([[20, 0], [84, 0]]); }
  };
  D.pen = () => { x.save(); x.globalAlpha = 0.4; x.lineWidth = 20; L(-110, -50, -110, 70); L(-110, -50, -30, -50); L(-30, -50, -30, 70); x.restore(); L(10, 40, 34, 10, 120, -90); L(10, 40, 40, 26, 132, -78); go([[-110, 66], [-110, -50], [-34, -50], [-30, 60]]); };
  D.hammer = () => { R(-120, 40, 240, 40); R(-46, -40, 60, 34); L(14, -24, 130, -70); go([[-16, -110], [-16, -52]]); go([[-80, 30], [-80, 6]]); };
  D.press = () => { R(-120, 50, 240, 34); R(-34, -10, 68, 40); L(0, -10, 0, -70); O(0, -84, 22, 14); go([[80, -80], [80, 34]]); };
  D.sew = () => { for (let i = -2; i < 3; i++) L(i * 44, -84, i * 44, 84); L(0, 84, 0, 20); O(0, -2, 6, 22); go([[70, 84], [70, -70]]); };
  D.wheel = () => { L(-130, 70, 130, 70); O(-20, 30, 38); O(-20, 30, 6); L(-20, 30, 60, -90); go([[40, 46], [128, 46]]); };
  D.fold = () => { L(-120, 70, 60, 70, 60, -60, -120, -60, -120, 70); x.beginPath(); x.moveTo(60, 70); x.quadraticCurveTo(120, 60, 110, 0); x.quadraticCurveTo(100, -40, 60, -60); x.stroke(); go([[136, 6], [60, 6], [-10, 6]]); };
  D.iron = () => { L(-120, 70, 130, 70); x.beginPath(); x.moveTo(-80, 50); x.quadraticCurveTo(-70, -10, 20, -10); x.lineTo(60, 50); x.closePath(); x.stroke(); L(-40, -10, -30, -50, 40, -50, 30, -10); go([[-60, 96], [60, 96]]); };
  D.cut = () => { x.save(); x.setLineDash([14, 12]); L(-130, 40, 130, 40); x.restore(); O(-96, -50, 22); O(-60, -84, 22); L(-80, -38, 40, 44); L(-48, -66, 46, 34); go([[50, 74], [130, 74]]); };
  const ms = () => { x.beginPath(); x.roundRect(-52, -90, 104, 170, 50); x.stroke(); L(-52, -20, 52, -20); L(0, -90, 0, -20); }, fing = (a, b) => { O(a, b, 24); O(a, b, 9); };
  D.zin = () => { if (TOUCH) { fing(-34, 26); fing(34, -26); go([[-62, 46], [-122, 86]]); go([[62, -46], [122, -86]]); } else { ms(); R(-10, -72, 20, 36); go([[96, 50], [96, -70]]); } };
  D.zout = () => { if (TOUCH) { fing(-116, 78); fing(116, -78); go([[-86, 56], [-22, 14]]); go([[86, -56], [22, -14]]); } else { ms(); R(-10, -72, 20, 36); go([[96, -70], [96, 50]]); } };
  D.zmove = () => { if (TOUCH) { fing(-90, -30); fing(-90, 36); go([[-50, -30], [90, -30]]); go([[-50, 36], [90, 36]]); } else { ms(); x.save(); x.fillStyle = '#a3372a'; x.fillRect(-12, -74, 24, 40); x.restore(); go([[70, 104], [-90, 104]]); go([[-70, 104], [90, 104]]); } };
  if (more) Object.assign(D, more({ x, e, L, O, R, go, pic, win, potv }));
  D[kind]();
}
const CSS = `#ok{position:fixed;z-index:5;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));min-width:208px;min-height:68px;padding:10px 30px 13px;border-radius:7px;background:linear-gradient(175deg,#a93a28,#8a2a1c);color:#fff4dd;font:700 29px/1.15 ${FONT.replace(/"/g, "'")};box-shadow:0 10px 22px #0008,0 2px 3px #0007,inset 0 0 0 2px #ffdfa84d;transform:translateX(-50%) rotate(-1.4deg);transition:opacity .25s,transform .3s cubic-bezier(.2,1.5,.5,1),background .2s;touch-action:none}
#ok:hover{background:linear-gradient(175deg,#bf4632,#9b3222)}#ok:active{transform:translateX(-50%) rotate(-1.4deg) scale(.96)}
#ok.no{opacity:0;pointer-events:none;transform:translateX(-50%) translateY(26px) rotate(-1.4deg) scale(.9)}#ok.dim{opacity:.22;pointer-events:none}
#ok.full{animation:okp 1.5s ease-in-out infinite}
#ok.skip{background:#efe5cc;color:#6b4a35;box-shadow:0 8px 18px #0007}
#ok.low{min-width:150px;min-height:52px;font-size:23px;padding:6px 20px 9px;bottom:calc(12px + env(safe-area-inset-bottom))}
@keyframes okp{50%{box-shadow:0 10px 22px #0008,0 0 0 9px #ffd98a66,0 0 34px 8px #ffd98a88,inset 0 0 0 2px #ffdfa8}}
@media(max-height:480px){#ok:not(.low){min-width:150px;min-height:52px;font-size:23px;padding:6px 20px 9px;bottom:14px}}
@media(prefers-reduced-motion:reduce){#ok.full{animation:none;box-shadow:0 0 0 7px #ffd98a}}`;
const BTN = { done: 'Готово', back: 'Назад', hang: 'Повесить' };
const LESSON = [
  { id: 'in', need: 0.32, name: 'Приблизь работу', mouse: 'Крути колесо мыши вперёд.', touch: 'Разведи два пальца на экране.', art: 'zin' },
  { id: 'move', need: 110, name: 'Подвинь работу', mouse: 'Зажми колесо мыши и веди. Можно и правой кнопкой.', touch: 'Веди двумя пальцами вместе.', art: 'zmove' },
  { id: 'out', need: 0.3, name: 'Отдали работу', mouse: 'Крути колесо мыши назад.', touch: 'Сведи два пальца.', art: 'zout' }
];

export function createNote(st, TX, GOAL, more, names) {
  const TXT = { other: ['', 'Здесь готово. Возьми со стола другой инструмент.', 'lift', 1], ...TX }, auto = Object.values(TX).some((q) => q[3]), told = new Set(); let need = null, hold = 0, stuck = 0, best = -1, free = false, self = false, at0 = -1;
  const NAMES = { ...BTN, ...names }, cv = document.createElement('canvas'), x = cv.getContext('2d'), tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
  const g = new T.PlaneGeometry(1, 1, 14, 14).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i) * 2, b = p.getZ(i) * 2; p.setY(i, 0.012 + 0.05 * Math.pow(clamp((a + b) / 2), 3) + 0.028 * Math.pow(clamp((-a + b) / 2), 3) + 0.006 * Math.sin(a * 3 + b * 2)); } g.computeVertexNormals();
  const m = new T.Mesh(g, std({ map: tx, roughness: 0.95, side: T.DoubleSide, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.16, transparent: true, depthTest: false, depthWrite: false })); m.renderOrder = 999; m.castShadow = true; m.receiveShadow = false; m.frustumCulled = false; m.visible = false; st.scene.add(m);
  const live = document.querySelector('#say'), dir = V(), at = V(), cam = st.cam; let ink = 0, key = null, next = null, k = 0, pen = 0, port = false, side = 'l', want = 'l', btn = null, tip = null, off = false, mini = false, small = false, age = 0, used = 0, down = false, px = -1, py = -1, G = null, W0 = null, les = -1, base = 0, wait = 0, duck = false, hush = !!st.taught, part = 0, lost = 0, lock = false, poke = 0, bump = 0, flip = null, robot = false;
  const css = document.createElement('style'); css.textContent = CSS; document.head.append(css); const ok = document.createElement('button'); ok.id = 'ok'; ok.className = 'no'; ok.tabIndex = -1; document.body.append(ok);
  ok.onclick = () => { ok.blur(); S.start(); if (les >= 0) { if (!lock && flip === null) finish(); return; } if (G && G.ready) G.accept(); };
  const ears = new AbortController(); for (const n of ['pointermove', 'pointerdown']) st.cv.addEventListener(n, (e) => { const b = st.cv.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; }, { signal: ears.signal });
  const say = (t) => { if (live) live.textContent = tr(t); };
  const lesson = (i) => { les = i; pen = 0; wait = 0; if (i >= 0) { TOUCH = W0 ? W0.touch : TOUCH; base = W0 ? W0.sum[LESSON[i].id] : 0; say(tr(LESSON[i].name) + '. ' + tr(LESSON[i][TOUCH ? 'touch' : 'mouse'])); } draw(); };
  const finish = () => { hush = st.taught = true; age = used = 0; flip = -1; S.note(6, 0.06); };
  const owed = () => !hush && !robot && !!W0 && W0.can();
  const wrap = (s, w) => { const o = []; let l = ''; for (const q of s.split(' ')) { const t = l ? l + ' ' + q : q; if (x.measureText(t).width > w && l) { o.push(l); l = q; } else l = t; } o.push(l); return o; };
  const size = () => mini ? port ? [960, 150] : [640, 190] : port ? [960, 400] : [640, 620];
  function text(s, f, lh, color, cx, w, top, bot) { x.font = f; x.fillStyle = color; const l = wrap(tr(s), w); let y = top + (bot - top - l.length * lh) / 2 + lh * 0.76; for (const t of l) { x.fillText(t, cx, y); y += lh; } }
  function draw() {
    const q = GOAL[key]; if (!q) return; const [w, h] = size(), h2 = tip && TXT[tip], L = les >= 0 ? LESSON[les] : null; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; tx.dispose(); }
    x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(pic('D05'), 0, 0, w, h, 0, 0, w, h); x.globalCompositeOperation = 'multiply'; x.fillStyle = '#f6ead2'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 0.5; x.fillStyle = '#c9b78e'; x.fillRect(0, h - 3, w, 3); x.fillRect(w - 3, 0, 3, h); x.globalAlpha = 1;
    x.textBaseline = 'alphabetic'; x.textAlign = 'left'; const cx = mini ? 34 : port ? 338 : 36, tw = mini ? w - 130 : port ? 570 : 570;
    if (!mini) { x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#4b3c2e'; x.lineWidth = 5; x.save(); if (port) x.translate(168, 205); else x.translate(w / 2, 165); x.scale(1.06, 1.06); sketch(x, L ? L.art : h2 ? h2[2] : q[1], pen, null, more); x.restore(); }
    const top = mini ? 8 : port ? 20 : 310, bot = mini ? h - 8 : h - 24;
    if (L) { text(L.name, `700 48px ${FONT}`, 58, '#7a2a1e', cx, tw, top, port ? 160 : 410); text(L[TOUCH ? 'touch' : 'mouse'], `700 42px ${FONT}`, 52, '#5b4a39', cx, tw, port ? 160 : 410, bot); for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(w - 36 - (2 - i) * 34, 40, 10, 0, 6.3); x.lineWidth = 3; x.strokeStyle = '#8a745c'; x.stroke(); if (i < les || i === les && wait > 0) { x.fillStyle = '#7a2a1e'; x.fill(); } } }
    else if (h2) { text(h2[1], `700 42px ${FONT}`, 52, '#5b4a39', cx, tw, top, self ? bot : bot - 62); if (!self) { x.font = `700 32px ${FONT}`; x.fillStyle = '#7a2a1e'; const s = tr('Как приблизить и сдвинуть'); x.fillText(s, cx, bot - 12); x.fillRect(cx, bot - 4, x.measureText(s).width, 3); } }
    else { text(q[0], `700 ${mini ? 46 : 48}px ${FONT}`, mini ? 56 : 60, '#7a2a1e', cx, tw, top, bot); if (key !== 'intro') { const a = w - 46, b = mini ? h / 2 : 46; x.strokeStyle = '#8a745c'; x.lineWidth = 3.5; x.beginPath(); x.arc(a, b, 27, 0, 6.3); x.stroke(); x.font = `700 38px ${FONT}`; x.textAlign = 'center'; x.fillStyle = '#8a745c'; x.fillText('?', a, b + 13); } }
    tx.needsUpdate = true;
  }
  function set(n, o = {}) {
    off = !!o.off; down = !!o.down; const s = o.side || 'l', b = o.btn || null, h = o.tip || null; if (!h && tip) self = false; if (b && !btn) S.tick(2600, 0.06, 0.1, 0.6); btn = b; if (n === null) return; want = s;
    if (h !== tip) { pen = 0; if (h && TXT[h]) say(TXT[h][1]); tip = h; age = used = 0; if (key && !mini) draw(); } if (next !== null ? next === n : key === n) return; next = n; age = used = 0;
  }
  function sync(state, g, view, bot) {
    G = g; W0 = view; robot = !!bot; const po = st.aspect < 0.9; if (state === 'intro') { lock = view.lock = false; set('intro', { side: po ? 'b' : 'i' }); lamp(null); return; }
    const q = state === 'play' ? g.note() : null; if (q) set(q.goal, { side: po ? g.noteLow ? 'b' : 't' : 'l', btn: q.btn, tip: q.tip, down: g.I.down }); else set(null, { off: state === 'finale' || g.G.finale, down: g.I.down });
    if (g.G.i !== at0) { at0 = g.G.i; stuck = 0; best = -1; }
    const nd = q && !bot && q.need || null; if (nd !== need) { need = nd; hold = 0; stuck = Math.min(stuck, 0); } free = hush || !view.can(); lock = state === 'play' && !free && !bot && !g.G.finale; view.lock = lock;
    if (les < 0 && flip === null && q && owed() && !tip && key && key !== 'intro' && !next) flip = part; lamp(state === 'play' && !g.G.finale ? g : null);
  }
  function lamp(g) {
    const on = !!g && !lock && (les >= 0 || !!btn); let c = on ? '' : 'no'; if (on) { const t = tr(les >= 0 ? 'Пропустить' : NAMES[btn]); if (ok.textContent !== t) ok.textContent = t; if (les >= 0) c = 'skip'; else if (g.full && !down) c = 'full'; const b = ok.getBoundingClientRect(), o = st.cv.getBoundingClientRect(), x1 = px + o.left, y1 = py + o.top; if (down && x1 > b.left - 90 && y1 > b.top - 70 && x1 < b.right + 40 && y1 < b.bottom + 60) c += ' dim'; }
    if (st.aspect < 0.9) { c += ' low'; const q = rect(); if (side === 'b') ok.style.top = Math.round(q.y - q.h / 2 - ok.offsetHeight - 10) + 'px'; else if (ok.style.top) ok.style.top = ''; } else if (ok.style.top) ok.style.top = ''; if (ok.className !== c) { ok.className = c; ok.tabIndex = on ? 0 : -1; }
  }
  function rect() {
    const W = st.W, H = st.HT, [a, b] = size(); if (!port) { const w = mini ? clamp(W * 0.18, 180, 250) : clamp(W * 0.21, 170, Math.min(340, H * 0.44)), h = w * b / a, y = document.querySelector('#devopen:not([hidden]),#home:not([hidden])') ? 66 : 14; return { w, h, x: (mini ? 14 : 34) + w / 2, y: side === 'i' ? H - 30 - h / 2 : y + h / 2, ox: -w * 1.6, oy: 0 }; }
    const w = Math.min(W - 20, 460), h = w * b / a; return { w, h, x: W / 2, y: side === 'b' ? H - 16 - h * 0.44 : 66 + h * 0.44, ox: 0, oy: side === 'b' ? h * 1.8 : -h * 2 };
  }
  const ask = () => { self = true; G.tip(8); if (tip) draw(); };
  function guide(dt) {
    if (!auto || !G || !need || les >= 0 || !free || next || k < 0.95) return; if (G.full && G.ready) { hold = stuck = 0; return; }
    const p = G.prog; if (p > best + 0.002 || p < best - 0.02) { best = p; stuck = Math.min(stuck, 0); } else stuck = G.full ? 0 : stuck + dt;
    if (TXT[need] && TXT[need][3] && !told.has(need)) { if ((hold += dt) > (tip ? 0.3 : 1.2)) { told.add(need); stuck = 0; ask(); } }
    else if (stuck > 10 && !tip) { stuck = -15; ask(); }
  }
  const look = V();
  function frame(dt) {
    guide(dt); if (poke > 0 && (poke -= dt) <= 0 && lock && les >= 0 && !W0.busy) { bump = 1; pen = 0; S.tick(420, 0.07, 0.14, 0.8); } bump = Math.max(0, bump - dt * 2.4);
    if (!st.W) return; const po = st.aspect < 0.9; if (po !== port) { port = po; draw(); } if (k > 0.9) { age += dt; if (down) used += dt; }
    if (les >= 0 && W0) { lost = W0.can() ? 0 : lost + dt; if (lost > 0.5 && flip === null) { part = les; lost = 0; flip = -1; } }
    if (les >= 0 && W0 && flip === null) { const L = LESSON[les]; if (wait > 0) { wait -= dt; if (wait <= 0) { if (les < 2) lesson(les + 1); else finish(); } } else if (W0.sum[L.id] - base > L.need) { wait = 0.7; S.note(2 + les * 2, 0.08); draw(); } }
    small = !!key && key !== 'intro' && !next && !tip && les < 0 && (age > 7 || used > 1);
    const q0 = rect(); duck = down && les < 0 && px > -1 && Math.abs(px - q0.x) < q0.w / 2 + 26 && Math.abs(py - q0.y) < q0.h / 2 + 26;
    const swap = next && next !== key || want !== side || small !== mini || flip !== null; if (swap) { k = Math.max(0, k - dt * 5); if (k === 0) { const nw = !!next, to = flip !== null ? flip : nw && owed() ? part : les; side = want; if (next) { key = next; mini = false; } else mini = small && flip === null; next = flip = null; pen = mini ? 1 : 0; if (to !== les) lesson(to); else draw(); if (nw || to < 0 && !mini) { S.tick(2600, 0.09, 0.12, 0.6); S.tick(1300, 0.12, 0.08, 0.5, 0.05); if (to < 0) say(GOAL[key] ? GOAL[key][0] : ''); } } } else if (key) k = off || duck ? Math.max(0, k - dt * 5) : Math.min(1, k + dt * (mini ? 5 : 2.6));
    m.visible = k > 0 && !!key; if (!m.visible) return; if (k > 0.85 && pen < 1) { pen = Math.min(1, pen + dt * 0.9); if (pen === 1 || (ink += dt) > 0.045) { ink = 0; draw(); } }
    const q = rect(), e = 1 - Math.pow(1 - k, 3), sx = q.x + q.ox * (1 - e), sy = q.y + q.oy * (1 - e); dir.set(sx / st.W * 2 - 1, 1 - sy / st.HT * 2, 0.5).unproject(cam).sub(cam.position).normalize();
    const room = st.air || st.C.b === 'room' || st.C.b === 'wall' || cam.getWorldDirection(look).y > -0.35; let t = st.air || 40; if (!room) { t = ((st.noteUp || (st.noteY ?? 2.05)) - cam.position.y) / dir.y; if (t < 0 || t > 160) t = 60; at.copy(cam.position).addScaledVector(dir, t); if (!st.noteUp && (Math.abs(at.x) > 13 || Math.abs(at.z) > 14.5)) t = (0.45 - cam.position.y) / dir.y; }
    at.copy(cam.position).addScaledVector(dir, t); m.castShadow = !room; const fw = V(0, 0, -1).applyQuaternion(cam.quaternion), z = at.clone().sub(cam.position).dot(fw), u = 2 * z * Math.tan(cam.fov * Math.PI / 360) / st.HT; m.position.copy(at); const bs = 1 + 0.07 * Math.sin((1 - bump) * 12.6) * bump;
    m.scale.set(q.w * u * bs, q.w * u, q.h * u * bs * (room ? 1 : 1.12)); if (room) { m.quaternion.copy(cam.quaternion).multiply(new T.Quaternion().setFromEuler(new T.Euler(Math.PI / 2 - 0.12, -0.02, 0))); } else m.rotation.set(0, -0.025 - 0.25 * (1 - e), 0);
  }
  const hit = (a, b) => { if (!m.visible || k < 0.6 || !st.W || key === 'intro' || self && tip) return null; const q = rect(), c = st.cv.getBoundingClientRect(), u = (a - c.left - q.x) / q.w, v = (b - c.top - q.y) / q.h; if (Math.abs(u) > 0.5 || Math.abs(v) > 0.5) return null; return tip && les < 0 && !mini && v > 0.3 ? 'cam' : 'note'; };
  const click = (a, b) => { if (lock) { poke = 0.22; return true; } const h = hit(a, b); if (!h) return false; if (h === 'cam') lesson(0); else if (les < 0 && G) G.tip(); return true; };
  return { set, sync, click, frame, hit, m, ok, teach: () => lesson(0), get lesson() { return les; }, get lock() { return lock; }, get key() { return key; }, hide() { next = null; key = null; k = 0; m.visible = false; }, free() { ears.abort(); css.remove(); ok.remove(); st.scene.remove(m); say(''); } };
}
