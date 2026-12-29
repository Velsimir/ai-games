(() => {
  const root = document.documentElement, set = document.currentScript.dataset;
  const ask = root.requestFullscreen || root.webkitRequestFullscreen;
  if (!ask) return;
  const on = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  const near = (e, list) => !!list && e.target instanceof Element && !!e.target.closest(list);
  let tried = false, ours = false;

  function enter() {
    tried = true;
    try { ask.call(root, { navigationUI: 'hide' })?.catch?.(show); } catch { show(); }
  }

  function leave() {
    ours = true;
    (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  }

  const css = document.createElement('style');
  css.textContent = '#fullBtn[hidden]{display:none!important}#fullBtn:not(.icon){position:fixed;z-index:99999;display:grid;place-items:center;width:44px;height:44px;padding:0;border:2px solid #fff8;border-radius:12px;background:#0008;color:#fff;cursor:pointer}#fullBtn svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}';
  document.head.append(css);
  const button = document.createElement('button');
  button.id = 'fullBtn';
  button.type = 'button';
  button.hidden = true;
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>';
  const home = set.home && document.querySelector(set.home);
  if (home) {
    button.className = 'icon';
    home.prepend(button);
  } else {
    button.style.top = `calc(${set.top || '12px'} + env(safe-area-inset-top,0px))`;
    button.style.right = `calc(${set.right || '12px'} + env(safe-area-inset-right,0px))`;
    document.body.append(button);
  }
  ['pointerdown', 'pointerup', 'mousedown', 'touchstart'].forEach((n) => button.addEventListener(n, (e) => e.stopPropagation()));
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    button.blur();
    if (on()) leave();
    else enter();
  });

  function show() {
    const spare = 'own' in set && matchMedia('(pointer:coarse)').matches;
    button.hidden = !tried || on() || spare;
    button.title = document.documentElement.lang === 'ru' ? 'На весь экран' : 'Full screen';
    button.setAttribute('aria-label', button.title);
  }

  function changed() {
    show();
    if (on() || ours) { ours = false; return; }
    if (!set.pause) return;
    setTimeout(() => {
      const busy = set.pause.split(',').some((q) => { const n = document.querySelector(q); return n && !n.hidden; });
      if (!busy) dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', key: 'Escape' }));
    }, 60);
  }
  document.addEventListener('fullscreenchange', changed);
  document.addEventListener('webkitfullscreenchange', changed);

  function first(e) {
    if (tried || on()) return;
    if (e.type === 'keydown') {
      if (!('keys' in set) || e.repeat || e.ctrlKey || e.altKey || e.metaKey || /^(Escape|Tab|F\d+|Shift.*)$/.test(e.code)) return;
    } else if (e.button || near(e, set.skip) || (set.start && !near(e, set.start))) return;
    enter();
  }
  addEventListener('pointerup', first, true);
  addEventListener('keydown', first, true);
})();
