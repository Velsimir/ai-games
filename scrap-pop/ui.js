import { getLang, setLang, t } from './i18n.js';

export function createUI(kit, io) {
  const touch = io.touch;
  const $ = (id) => document.getElementById(id);
  const touchRoot = document.createElement('div');
  touchRoot.id = 'touch';
  touchRoot.innerHTML = '<div class="zone" id="tzMove"></div><div class="zone" id="tzLook"></div><div id="stickBase"><i id="stickKnob"></i></div>'
    + '<button class="tb" id="tFire" type="button"><b>●</b><span data-k="bFire"></span></button>'
    + '<button class="tb" id="tDash" type="button"><b>»</b><span data-k="bDash"></span></button>'
    + '<button class="tb" id="tJump" type="button"><b>▲</b><span data-k="bJump"></span></button>'
    + '<button class="tb" id="tSwap" type="button"><b>⇄</b><span data-k="bSwap"></span></button>'
    + '<button class="tb" id="tFin" type="button"><b>◎</b><span data-k="bHook"></span></button>';
  document.body.appendChild(touchRoot);
  const gear = document.createElement('button');
  gear.id = 'gear';
  gear.type = 'button';
  gear.textContent = '⚙';
  gear.addEventListener('click', () => { kit.gui?.show(kit.gui._hidden); });
  document.body.appendChild(gear);
  const full = document.createElement('button');
  full.id = 'full';
  full.type = 'button';
  full.textContent = '⛶';
  full.addEventListener('click', () => {
    const el = document.documentElement;
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else { const p = (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el); if (p?.catch) p.catch(() => {}); }
    } catch { full.blur(); }
  });
  full.addEventListener('pointerdown', (e) => e.stopPropagation());
  document.body.appendChild(full);
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) return;
    try { const p = screen.orientation?.lock?.('landscape'); if (p?.catch) p.catch(() => {}); } catch { full.blur(); }
  });
  const turn = document.createElement('div');
  turn.id = 'turn';
  turn.innerHTML = '<div class="ph"><i></i></div><b></b><span></span>';
  document.body.appendChild(turn);
  const portraitQ = () => touch.on && innerHeight > innerWidth;
  let wasPortrait = false;
  const langEl = document.createElement('div');
  langEl.id = 'lang';
  langEl.innerHTML = '<button type="button" data-l="en">EN</button><button type="button" data-l="ru">RU</button>';
  document.body.appendChild(langEl);

  function applyLang() {
    turn.querySelector('b').textContent = t('rotate');
    turn.querySelector('span').textContent = t('rotateSub');
    document.documentElement.lang = getLang();
    document.title = t('title');
    langEl.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.l === getLang()));
    touchRoot.querySelectorAll('[data-k]').forEach((s) => { s.textContent = t(s.dataset.k); });
  }
  langEl.addEventListener('click', (e) => {
    const l = e.target.dataset && e.target.dataset.l;
    if (!l) return;
    setLang(l);
    applyLang();
  });
  langEl.addEventListener('pointerdown', (e) => e.stopPropagation());

  function setTouch(on) {
    if (touch.on === on) return;
    touch.on = on;
    touchRoot.classList.toggle('on', on);
    gear.style.display = on && kit.gui ? 'block' : 'none';
    full.style.display = on && document.documentElement.requestFullscreen ? 'block' : 'none';
    if (on) {
      io.crosshair.style.opacity = 0.8;
      if (kit.gui && !kit.gui._hidden) kit.gui.hide();
    }
  }

  const startIfNeeded = () => { if (kit.state !== 'play') kit.input.inject('Tap'); };

  function bindStick(zone) {
    const base = $('stickBase'), knob = $('stickKnob');
    const R = 58;
    let id = null, ox = 0, oy = 0;
    zone.addEventListener('pointerdown', (e) => {
      if (id !== null) return;
      id = e.pointerId;
      try { zone.setPointerCapture(id); } catch { id = e.pointerId; }
      ox = e.clientX; oy = e.clientY;
      base.style.cssText = `display:block;left:${ox - R}px;top:${oy - R}px`;
      knob.style.transform = 'translate(0px,0px)';
      startIfNeeded();
      e.preventDefault();
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      let dx = e.clientX - ox, dy = e.clientY - oy;
      const l = Math.hypot(dx, dy);
      if (l > R) { dx = (dx / l) * R; dy = (dy / l) * R; }
      touch.mx = dx / R; touch.mz = dy / R;
      knob.style.transform = `translate(${dx}px,${dy}px)`;
    });
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null; touch.mx = 0; touch.mz = 0;
      base.style.display = 'none';
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
  }

  function bindLook(zone) {
    let id = null, lx = 0, ly = 0;
    zone.addEventListener('pointerdown', (e) => {
      if (id !== null) return;
      id = e.pointerId;
      try { zone.setPointerCapture(id); } catch { id = e.pointerId; }
      lx = e.clientX; ly = e.clientY;
      startIfNeeded();
      e.preventDefault();
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id || kit.state !== 'play') return;
      const s = kit.cfg.game.touchLook;
      io.look((e.clientX - lx) * s, (e.clientY - ly) * s);
      lx = e.clientX; ly = e.clientY;
    });
    const end = (e) => { if (e.pointerId === id) id = null; };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
  }

  function bindButton(el, down, up) {
    let id = null;
    el.addEventListener('pointerdown', (e) => {
      if (id !== null) return;
      id = e.pointerId;
      try { el.setPointerCapture(id); } catch { id = e.pointerId; }
      el.classList.add('down');
      if (kit.state !== 'play') { startIfNeeded(); e.preventDefault(); return; }
      down();
      e.preventDefault();
    });
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      el.classList.remove('down');
      if (up) up();
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  bindStick($('tzMove'));
  bindLook($('tzLook'));
  bindButton($('tFire'), () => io.fire(true), () => io.fire(false));
  bindButton($('tDash'), io.dash);
  bindButton($('tJump'), io.jump);
  bindButton($('tSwap'), io.swap);
  bindButton($('tFin'), io.finish);
  addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') setTouch(true); }, { capture: true });
  if (matchMedia('(pointer: coarse)').matches) setTouch(true);
  if (kit.gui && !kit.gui._hidden) kit.gui.hide();
  const hudEl = $('hud');
  if (hudEl) hudEl.style.top = '40px';
  applyLang();


  let hookKey = 'bHook', hookOn = false;
  function setHook(on, key) {
    const b = $('tFin');
    if (on !== hookOn) { hookOn = on; b.classList.toggle('on', on); }
    if (key !== hookKey) { hookKey = key; const s = b.querySelector('[data-k]'); s.dataset.k = key; s.textContent = t(key); }
  }

  function frame() {
    const p = portraitQ();
    if (p === wasPortrait) return;
    wasPortrait = p;
    turn.classList.toggle('on', p);
    if (p) { touch.mx = 0; touch.mz = 0; io.release(); $('stickBase').style.display = 'none'; }
  }

  return { setTouch, applyLang, setHook, frame, isPortrait: portraitQ };
}
