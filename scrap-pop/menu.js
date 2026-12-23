import * as THREE from 'three';
import { t } from './i18n.js';
import { LEVELS } from './levels.js';
import { settings, setSetting } from './settings.js';
import { goalText } from './goals.js';

const CSS = `
.ov{position:fixed;inset:0;z-index:1500;display:none;align-items:center;justify-content:center;background:radial-gradient(#14101f55 1.5px,transparent 2px) 0 0/9px 9px,#14101fa8;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);font:900 16px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
.ov.on{display:flex}
.ov .box{display:flex;flex-direction:column;align-items:center;gap:12px;background:#fff4c2;border:5px solid #14101f;border-radius:24px;box-shadow:8px 10px 0 #14101f;padding:18px 34px 22px;min-width:min(380px,80vw);max-height:92vh;overflow:auto;animation:ovin .25s cubic-bezier(.2,1.6,.5,1)}
@keyframes ovin{from{transform:scale(.6) rotate(-4deg)}to{transform:scale(1) rotate(0)}}
.ov h2{margin:0;font:italic 900 30px/1.1 Impact,"Arial Black",system-ui,sans-serif;letter-spacing:1px;background:#ffe600;border:4px solid #14101f;border-radius:14px;padding:4px 18px;transform:rotate(-2deg);text-align:center}
.ov .row{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.ov button{font:900 18px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;background:#25d8ff;border:4px solid #14101f;border-radius:16px;box-shadow:4px 5px 0 #14101f;padding:9px 22px;cursor:pointer;min-height:46px}
.ov button.alt{background:#fff}
.ov button.hot{background:#ff8a2a}
.ov button:active{transform:translate(3px,4px);box-shadow:1px 1px 0 #14101f}
.ov button:disabled{background:#c9c2b0;opacity:.6;cursor:default}
.ov .grade{font:italic 900 96px/0.95 Impact,"Arial Black",system-ui,sans-serif;-webkit-text-stroke:8px #14101f;paint-order:stroke fill;text-shadow:5px 6px 0 #14101f;animation:gr .45s .15s both cubic-bezier(.2,2,.4,1)}
@keyframes gr{from{transform:scale(3) rotate(20deg);opacity:0}to{transform:scale(1) rotate(-6deg);opacity:1}}
.ov .stars{font-size:38px;line-height:1;letter-spacing:6px}
.ov .stars span{-webkit-text-stroke:5px #14101f;paint-order:stroke fill;color:#fff}
.ov .stars span.on{color:#ffcf3f}
.ov .stats{display:flex;gap:10px}
.ov .stat{display:flex;flex-direction:column;align-items:center;background:#fff;border:3px solid #14101f;border-radius:12px;padding:4px 14px;min-width:86px}
.ov .stat small{font-size:10px;text-transform:uppercase;opacity:.65}
.ov .stat b{font-size:24px}
.ov .goals{display:flex;flex-direction:column;gap:5px;min-width:300px}
.ov .goal{display:flex;align-items:center;gap:10px;background:#fff;border:3px solid #14101f;border-radius:11px;padding:3px 12px}
.ov .goal i{font-style:normal;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;border:3px solid #14101f;background:#ff6a7a}
.ov .goal.ok i{background:#25d868}
.ov .goal span{flex:1;text-align:left}
#goals{position:fixed;left:50%;bottom:calc(9% + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:5;pointer-events:none;display:none;width:max-content;max-width:min(640px,60vw);text-align:center;background:#fff4c2;border:3px solid #14101f;border-radius:12px;box-shadow:3px 4px 0 #14101f;padding:4px 14px;font:900 14px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
.ov .lv{width:66px;height:62px;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:22px}
.ov .lv small{font-size:11px;line-height:1;letter-spacing:1px}
.ov .lv.cur{background:#ffe600}
#final .box{background:linear-gradient(#ffe600,#ff9a3a)}
#final h2{background:#fff;font-size:38px}
#final .big{font:italic 900 74px/1 Impact,"Arial Black",system-ui,sans-serif;color:#fff;-webkit-text-stroke:9px #14101f;paint-order:stroke fill;text-shadow:5px 6px 0 #14101f}
#pauseBtn{position:fixed;left:calc(102px + env(safe-area-inset-left));top:calc(8px + env(safe-area-inset-top));z-index:30;width:36px;height:30px;border-radius:9px;border:3px solid #14101f;background:#fff4c2;box-shadow:2px 3px 0 #14101f;font:900 13px system-ui;color:#14101f;cursor:pointer;padding:0}
#hintPl{position:fixed;left:50%;top:21%;transform:translate(-50%,-50%);z-index:6;pointer-events:none;display:none;max-width:min(520px,60vw);text-align:center;background:#fff;border:4px solid #14101f;border-radius:14px;box-shadow:4px 5px 0 #14101f;padding:6px 16px;font:900 17px/1.25 "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
#gest{position:fixed;left:50%;top:64%;margin-left:-23px;z-index:6;pointer-events:none;display:none;width:46px;height:66px;border:5px solid #14101f;border-radius:23px;background:#fff;box-shadow:4px 5px 0 #14101f}
#gest i{position:absolute;left:0;top:0;width:18px;height:26px;border-radius:18px 0 0 0;background:#ff2d4a;border-right:4px solid #14101f;border-bottom:4px solid #14101f;animation:gclick .7s infinite}
#gest.tap{box-sizing:border-box;left:auto;top:auto;margin:0;right:calc(14px + env(safe-area-inset-right));bottom:calc(20px + env(safe-area-inset-bottom));width:calc(clamp(52px,11vmin,76px)*1.55);height:calc(clamp(52px,11vmin,76px)*1.55);border-radius:50%;border:7px solid #ffe600;background:none;box-shadow:0 0 0 4px #14101f,inset 0 0 0 4px #14101f;animation:gtap .5s infinite alternate}
#gest.tap i{display:none}
@keyframes gclick{0%,45%{opacity:1}55%,100%{opacity:.1}}
@keyframes gtap{from{transform:scale(1.14)}to{transform:scale(.92)}}
#boss{position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top));transform:translateX(-50%);z-index:5;pointer-events:none;display:none;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:center;gap:1px 8px;width:min(420px,44vw);font:900 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
#boss b{background:#ff2d4a;color:#fff4c2;border:3px solid #14101f;border-radius:9px;padding:0 12px;box-shadow:2px 3px 0 #14101f;white-space:nowrap}
#boss .segs{display:flex;gap:4px;width:100%;order:3}
#boss .seg{flex:1;height:13px;background:#fff4c2;border:3px solid #14101f;border-radius:7px;box-shadow:2px 3px 0 #14101f;overflow:hidden}
#boss .seg i{display:block;height:100%;background:#ff2d4a}
#boss .pips{display:flex;gap:9px;order:2}
#boss .pips span{display:flex;gap:2px}
#boss .pips u{width:11px;height:11px;border-radius:50%;border:2px solid #14101f;background:#57506a;box-shadow:1px 2px 0 #14101f}
#boss .pips u.on{background:#fff04a}
body.boss #combo{top:calc(56px + env(safe-area-inset-top))}
#warn{position:fixed;inset:0;pointer-events:none;z-index:3;display:none;box-shadow:inset 0 -60px 70px -10px #ff1a2acc,inset 0 0 0 7px #ff1a2a;animation:blink .18s infinite alternate}
#warn b{position:absolute;left:50%;bottom:22%;transform:translateX(-50%);background:#ff1a2a;color:#fff;border:4px solid #14101f;border-radius:12px;box-shadow:3px 4px 0 #14101f;padding:3px 16px;font:italic 900 22px Impact,"Arial Black",system-ui,sans-serif;white-space:nowrap}
.ov .title{font-size:44px;-webkit-text-stroke-width:8px}
.ov .set{display:grid;grid-template-columns:auto 110px auto 110px;gap:4px 10px;align-items:center;font-size:13px}
.ov input[type=range]{width:110px;accent-color:#ff8a2a;height:22px;margin:0;cursor:pointer}
#muteBtn{position:fixed;left:calc(146px + env(safe-area-inset-left));top:calc(8px + env(safe-area-inset-top));z-index:30;width:36px;height:30px;border-radius:9px;border:3px solid #14101f;background:#fff4c2;box-shadow:2px 3px 0 #14101f;font:900 14px system-ui;color:#14101f;cursor:pointer;padding:0}
#muteBtn.off{background:#ff8a2a;text-decoration:line-through}
body.cine #muteBtn{visibility:hidden}
@media (max-height:480px){.ov .title{font-size:28px;-webkit-text-stroke-width:6px}.ov .set{font-size:11px;gap:0 8px}.ov input[type=range]{height:18px}}
#goMk{position:fixed;z-index:4;pointer-events:none;display:none;transform:translate(-50%,-50%);background:#25d868;border:4px solid #14101f;border-radius:12px;box-shadow:3px 4px 0 #14101f;padding:3px 14px;font:italic 900 20px Impact,"Arial Black",system-ui,sans-serif;color:#14101f;white-space:nowrap}
body.cine #goals,body.cine #cg,body.cine #combo,body.cine #boss,body.cine #hintPl,body.cine #pauseBtn,body.cine #lang,body.cine #touch,body.cine #gear,body.cine #full,body.cine .pop,body.cine #over,body.cine #toast{visibility:hidden}
@media (max-height:480px){
.ov .box{gap:5px;padding:6px 24px 10px}
.ov .goals{gap:3px;font-size:12px}
.ov .goal{padding:0 10px;border-width:2px}
.ov .goal i{width:15px;height:15px;line-height:15px;border-width:2px;font-size:11px}
#card .stats{display:none}
#goals{font-size:11px;max-width:46vw;bottom:4px;padding:2px 9px;border-width:2px}
.ov h2{font-size:21px}
#final h2{font-size:24px}
.ov .grade{font-size:56px}
#final .big{font-size:42px}
.ov .stars{font-size:26px}
.ov .stat b{font-size:18px}
.ov button{font-size:15px;min-height:38px;padding:5px 16px}
.ov .lv{width:52px;height:46px;font-size:17px;padding:0}
#hintPl{font-size:13px;top:24%;max-width:46vw;padding:3px 11px;border-width:3px}
#boss{width:36vw;font-size:11px}
#boss .seg{height:10px;border-width:2px}
#boss{width:30vw;top:calc(3px + env(safe-area-inset-top))}
#boss b{font-size:10px;padding:0 8px;border-width:2px}
#boss .seg{height:7px}
#boss .pips{gap:6px}
#boss .pips u{width:7px;height:7px;border-width:1px}
body.boss #combo{left:auto;transform:none;right:calc(8px + env(safe-area-inset-right));top:calc(52px + env(safe-area-inset-top));width:104px;font-size:10px}
body.boss #combo .bar{height:7px;border-width:2px}
body.boss #hintPl{top:auto;bottom:calc(6px + env(safe-area-inset-bottom));transform:translateX(-50%);font-size:11px;max-width:40vw;padding:1px 9px}
#warn b{font-size:17px;bottom:30%}
}
`;

export function createMenu(G, flow) {
  const { kit } = G;
  const el = (id, cls, html = '', tag = 'div') => {
    const e = document.createElement(tag);
    if (id) e.id = id;
    if (cls) e.className = cls;
    e.innerHTML = html;
    document.body.appendChild(e);
    return e;
  };
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);
  const pauseEl = el('pause', 'ov'), cardEl = el('card', 'ov'), finalEl = el('final', 'ov');
  const pauseBtn = el('pauseBtn', '', 'II', 'button');
  const muteBtn = el('muteBtn', '', '♪', 'button');
  muteBtn.addEventListener('click', () => { muteBtn.blur(); setSetting('mute', !settings.mute); muteBtn.classList.toggle('off', settings.mute); G.sfx.ui(); });
  muteBtn.classList.toggle('off', settings.mute);
  const hintEl = el('hintPl'), gest = el('gest', '', '<i></i>'), bossEl = el('boss', '', '<b></b><div class="segs"><div class="seg"><i></i></div><div class="seg"><i></i></div><div class="seg"><i></i></div></div><div class="pips"></div>');
  const warn = el('warn', '', '<b></b>'), goMk = el('goMk'), goalsEl = el('goals');
  const stop = (e) => { e.stopPropagation(); };
  [pauseEl, cardEl, finalEl, pauseBtn, muteBtn].forEach((e) => { e.addEventListener('mousedown', stop); e.addEventListener('pointerup', stop); });
  pauseBtn.addEventListener('click', () => { pauseBtn.blur(); G.sfx.ui(); flow.togglePause(); });
  pauseEl.addEventListener('input', (e) => { const k = e.target.dataset.s; if (k) setSetting(k, Number(e.target.value)); });
  pauseEl.addEventListener('change', (e) => { if (e.target.dataset.s) { G.sfx.ui(); e.target.blur(); } });
  let shownAt = 0, open = null, hintKey = '', hintAt = 0, redraw = null;

  const act = { resume: () => flow.togglePause(false), retry: () => flow.retry(), next: () => flow.next(), endless: () => flow.endless(), campaign: () => flow.campaign(), tutor: () => { G.tutor.again(); kit.toast(t('tutorReset')); } };
  [pauseEl, cardEl, finalEl].forEach((ov) => ov.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled || performance.now() - shownAt < 350) return;
    b.blur();
    G.sfx.ui();
    if (b.dataset.lv !== undefined) flow.go(Number(b.dataset.lv));
    else act[b.dataset.a]?.();
  }));

  const btn = (a, label, cls = '') => `<button type="button" class="${cls}" data-a="${a}">${label}</button>`;
  const stars = (n) => `<div class="stars">${[0, 1, 2].map((i) => `<span class="${i < n ? 'on' : ''}">★</span>`).join('')}</div>`;
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const stat = (label, v) => `<div class="stat"><small>${label}</small><b>${v}</b></div>`;
  const COL = { S: '#ffcf3f', A: '#25d868', B: '#25d8ff', C: '#ff8a9a' };
  const goalRows = (list) => `<div class="goals">${list.map((g) => `<div class="goal ${g.ok ? 'ok' : ''}"><i>${g.ok ? '✓' : '✗'}</i><span>${goalText(g)}</span><b>${g.value}</b></div>`).join('')}</div>`;

  function show(ov, html) {
    [pauseEl, cardEl, finalEl].forEach((e) => e.classList.toggle('on', e === ov));
    if (ov) ov.innerHTML = html;
    if (open !== ov) shownAt = performance.now();
    open = ov;
  }

  const slider = (k, label) => `<span>${t(label)}</span><input type="range" min="0" max="1" step="0.05" value="${settings[k]}" data-s="${k}">`;
  const sliders = () => `<div class="set">${slider('music', 'sMusic')}${slider('sfx', 'sSfx')}${slider('shake', 'sShake')}${slider('flash', 'sFlash')}</div>`;

  function pause(progress, fs) {
    redraw = () => pause(progress, fs);
    const lv = LEVELS.map((l, i) => `<button type="button" class="lv ${fs.mode === 'campaign' && i === fs.level ? 'cur' : 'alt'}" data-lv="${i}" ${i < progress.unlocked ? '' : 'disabled'}>${i < progress.unlocked ? i + 1 : '🔒'}<small>${'★'.repeat(progress.stars[i])}</small></button>`).join('');
    show(pauseEl, `<div class="box"><div class="title">SCRAP <i>POP</i></div><h2>${t('paused')}</h2><div class="row">${btn('resume', t('resume'))}${btn('retry', t('retry'), 'alt')}</div><div class="row">${lv}</div>${sliders()}<div class="row">${btn('tutor', t('tutorAgain'), 'alt')}</div><div class="row">${fs.mode === 'waves' ? btn('campaign', t('campaign'), 'hot') : btn('endless', t('endless'), 'hot')}</div></div>`);
  }

  function card(r) {
    redraw = () => card(r);
    show(cardEl, `<div class="box"><h2>${t('levelDone', r.level + 1)}</h2><div class="grade" style="color:${COL[r.grade]}">${r.grade}</div>${stars(r.stars)}${goalRows(r.goals)}<div class="stats">${stat(t('sScore'), r.score)}</div><div class="row">${btn('retry', t('retry'), 'alt')}${btn('next', t('next'), 'hot')}</div></div>`);
  }

  function final(r, progress) {
    redraw = () => final(r, progress);
    const total = progress.score.reduce((a, b) => a + b, 0);
    const got = progress.stars.reduce((a, b) => a + b, 0);
    show(finalEl, `<div class="box"><h2>${t('victory')}</h2><div class="big">${total}</div><div class="stats">${stat(t('sStars'), `${got}/15`)}${stat(t('sBoss'), r.grade)}${stat(t('sTime'), clock(r.time))}</div>${stars(r.stars)}<div class="row">${btn('campaign', t('playAgain'), 'alt')}${btn('endless', t('endless'), 'hot')}</div></div>`);
  }

  function closeAll() { redraw = null; show(null, ''); }

  addEventListener('keydown', (e) => {
    if (e.code === 'Escape') { flow.togglePause(); return; }
    if ((e.code === 'Enter' || e.code === 'Space') && open === cardEl && performance.now() - shownAt > 600) { e.preventDefault(); flow.next(); }
  });
  let wasLocked = false;
  document.addEventListener('pointerlockchange', () => {
    const now = !!document.pointerLockElement;
    if (wasLocked && !now && !flow.halted() && kit.state === 'play') flow.togglePause(true);
    wasLocked = now;
  });

  const v = new THREE.Vector3();
  let lang = '';
  function frame() {
    const touch = G.touch.on;
    const playing = kit.state === 'play' && !flow.halted() && !G.portrait();
    if (lang !== document.documentElement.lang) { lang = document.documentElement.lang; hintKey = ''; redraw?.(); }
    pauseBtn.style.display = open || G.portrait() ? 'none' : 'block';
    muteBtn.style.display = G.portrait() ? 'none' : 'block';
    muteBtn.style.zIndex = open ? 1600 : 30;
    const brief = playing && !G.tutor.active() ? flow.briefing() : '';
    goalsEl.style.display = brief ? 'block' : 'none';
    if (brief && goalsEl.textContent !== brief) goalsEl.textContent = brief;
    const h = playing && !G.tutor.active() ? flow.hint() : null;
    const key = h ? `${h.key}|${touch}|${lang}` : '';
    if (key !== hintKey) {
      hintKey = key;
      hintAt = performance.now();
      hintEl.textContent = h ? t(h.key, touch) : '';
      hintEl.style.display = h ? 'block' : 'none';
    }
    gest.style.display = h?.gesture ? 'block' : 'none';
    gest.classList.toggle('tap', touch);
    const bar = playing ? G.boss.bar() : null;
    if (h) hintEl.style.display = (bar && performance.now() - hintAt > 3200) || document.querySelector('#msgBox.logo')?.style.display === 'flex' ? 'none' : 'block';
    bossEl.style.display = bar ? 'flex' : 'none';
    document.body.classList.toggle('boss', !!bar);
    const combo = document.getElementById('combo');
    if (combo) combo.style.top = bar && innerHeight > 480 ? `${Math.ceil(bossEl.getBoundingClientRect().bottom) + 8}px` : '';
    if (bar) {
      const name = bar.mini ? G.endless.name() : `${t('bossName')} · ${bar.stage}/3`;
      if (bossEl.firstChild.textContent !== name) bossEl.firstChild.textContent = name;
      const pips = bar.pips.map((p) => `<span>${Array.from({ length: p.max }, (_, i) => `<u class="${i < p.n ? 'on' : ''}"></u>`).join('')}</span>`).join('');
      if (bossEl.lastChild.dataset.v !== pips) { bossEl.lastChild.dataset.v = pips; bossEl.lastChild.innerHTML = pips; }
      bossEl.querySelectorAll('.seg i').forEach((s, i) => { s.style.width = `${bar.f[i] * 100}%`; s.parentNode.style.display = bar.mini && i !== bar.stage - 1 ? 'none' : ''; });
    }
    const danger = playing && G.zones.threat();
    warn.style.display = danger ? 'block' : 'none';
    if (danger) warn.firstChild.textContent = t('warnZone', touch);
    const goal = playing ? flow.goal() : null;
    goMk.style.display = goal ? 'block' : 'none';
    if (goal) {
      v.copy(goal).applyMatrix4(G.cam.matrixWorldInverse);
      const behind = v.z > -0.5;
      v.applyMatrix4(G.cam.projectionMatrix);
      const x = behind ? 0 : Math.max(-0.8, Math.min(0.8, v.x));
      const y = behind ? -0.55 : Math.max(-0.5, Math.min(0.35, v.y));
      goMk.style.left = `${((x + 1) / 2) * innerWidth}px`;
      goMk.style.top = `${((1 - y) / 2) * innerHeight}px`;
      goMk.textContent = behind ? t('goBack') : t('goOn');
    }
  }

  return { pause, card, final, closeAll, frame, get open() { return open?.id ?? null; } };
}
