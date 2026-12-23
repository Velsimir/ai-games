import { t } from './i18n.js';

const CSS = `
#combo{position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top));transform:translateX(-50%);width:min(240px,30vw);pointer-events:none;z-index:5;display:flex;flex-direction:column;align-items:center;gap:2px;font:900 14px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f}
#combo .bar{width:100%;height:12px;background:#fff4c2;border:3px solid #14101f;border-radius:9px;box-shadow:2px 3px 0 #14101f;overflow:hidden;position:relative}
#combo .bar i{display:block;height:100%;width:0;background:#25d8ff}
#combo .bar u{position:absolute;top:0;bottom:0;width:2px;background:#14101f88}
#combo .nm{padding:1px 10px;border:3px solid #14101f;border-radius:10px;box-shadow:2px 3px 0 #14101f;transform:rotate(-3deg);background:#fff4c2;white-space:nowrap}
#combo .nm:empty{display:none}
#combo.bump .nm{animation:cbump .25s}
@keyframes cbump{0%{transform:rotate(-3deg) scale(1.7)}100%{transform:rotate(-3deg) scale(1)}}
#over{position:fixed;inset:0;pointer-events:none;z-index:2;opacity:0;box-shadow:inset 0 0 0 6px #14101f,inset 0 0 0 14px #ffe600,inset 0 0 0 19px #ff2d4a,inset 0 0 70px 24px #ff8a00aa}
#over.on{opacity:1;animation:overp .25s infinite alternate}
@keyframes overp{from{filter:brightness(1)}to{filter:brightness(1.35)}}
@media (max-aspect-ratio:4/5),(max-width:560px){#combo{top:128px;width:180px}}
`;

export const TIERS = [{ at: 35, key: 'nice', col: '#25d868', mult: 1.5 }, { at: 65, key: 'brutal', col: '#ff8a2a', mult: 2 }, { at: 100, key: 'overkill', col: '#ff2d4a', mult: 3 }];

export function createMeter(G) {
  const { kit, sfx } = G;
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);
  const el = document.createElement('div');
  el.id = 'combo';
  el.innerHTML = `<div class="bar"><i></i><u style="left:35%"></u><u style="left:65%"></u></div><div class="nm"></div>`;
  const over = document.createElement('div');
  over.id = 'over';
  document.body.append(el, over);
  const fill = el.querySelector('i'), name = el.querySelector('.nm');
  const s = { value: 0, idle: 0, tier: 0, over: 0, overs: 0, best: 0 };
  let shown = '';

  const tierOf = (v) => TIERS.reduce((n, x, i) => (v >= x.at ? i + 1 : n), 0);

  function bump() {
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  }

  function add(n) {
    s.idle = 0;
    if (s.over > 0) return;
    s.value = Math.max(0, Math.min(100, s.value + n));
    const tier = tierOf(s.value);
    if (tier > s.tier) {
      bump();
      sfx.tier(tier);
      if (tier === 3) {
        s.over = kit.cfg.game.overdriveTime;
        s.overs++;
        kit.flash('#ffe600', 0.2, 0.3);
        kit.shake(0.2, 0.3);
      }
    }
    s.tier = tier;
    s.best = Math.max(s.best, tier);
  }

  function update(dt) {
    const g = kit.cfg.game;
    if (s.over > 0) {
      s.over -= dt;
      s.value = Math.max(0, (s.over / g.overdriveTime) * 100);
      if (s.over <= 0) { s.over = 0; s.value = 0; s.tier = 0; }
      return;
    }
    s.idle += dt;
    if (s.idle > g.meterHold) s.value = Math.max(0, s.value - g.meterDecay * dt);
    s.tier = tierOf(s.value);
  }

  function frame() {
    const on = kit.state === 'play';
    el.style.display = on ? 'flex' : 'none';
    over.classList.toggle('on', on && s.over > 0);
    fill.style.width = `${s.value}%`;
    const tier = s.over > 0 ? 3 : s.tier;
    const label = tier ? `${t(TIERS[tier - 1].key)} x${TIERS[tier - 1].mult}` : '';
    const key = `${label}|${tier}`;
    if (key !== shown) {
      shown = key;
      name.textContent = label;
      name.style.background = tier ? TIERS[tier - 1].col : '#fff4c2';
      fill.style.background = tier ? TIERS[tier - 1].col : '#25d8ff';
    }
  }

  return {
    add, update, frame, state: s,
    over: () => s.over > 0,
    mult: () => (s.over > 0 ? 3 : s.tier ? TIERS[s.tier - 1].mult : 1),
    reset: () => { Object.assign(s, { value: 0, idle: 0, tier: 0, over: 0, overs: 0, best: 0 }); over.classList.remove('on'); },
  };
}
