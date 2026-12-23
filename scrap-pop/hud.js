import { getLang } from './i18n.js';

const CSS = `
#hud{display:none}
#cg{position:fixed;left:10px;top:44px;display:flex;flex-direction:column;gap:6px;align-items:flex-start;pointer-events:none;font:800 14px/1.1 "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;z-index:5}
#cg .pn{display:flex;align-items:center;gap:7px;padding:5px 10px 5px 9px;background:#fff4c2;border:3px solid #14101f;border-radius:14px 14px 14px 4px;box-shadow:3px 4px 0 #14101f;white-space:nowrap}
#cg .hearts{font-size:20px;letter-spacing:2px;padding:3px 10px}
#cg .h1{color:#ff2d4a;-webkit-text-stroke:2px #14101f;paint-order:stroke fill}
#cg .h0{color:#fff4c2;-webkit-text-stroke:2px #14101f;paint-order:stroke fill}
#cg .inv{background:#ffe600;font-size:11px;padding:2px 6px;border:2px solid #14101f;border-radius:8px;transform:rotate(-4deg)}
#cg .lb{font-size:11px;opacity:.7;text-transform:uppercase;letter-spacing:.5px}
#cg .nm{font-size:20px;line-height:1}
#cg .ball{width:22px;height:22px;border-radius:50%;border:3px solid #14101f;box-shadow:inset -3px -3px 0 #0003,inset 3px 3px 0 #fff8}
#cg .dbg{background:#14101f;color:#ffe600;border-radius:8px;padding:3px 8px;font-size:11px;font-weight:700}
#cg .hint{background:#fff;font-size:11px;padding:3px 8px}
#msg{font:900 28px/1.15 "Trebuchet MS","Segoe UI",system-ui,sans-serif!important;color:#14101f!important;-webkit-text-stroke:0!important;text-shadow:none!important}
#msg:empty{display:none}
#msgBox{position:fixed;left:50%;top:34%;transform:translate(-50%,-50%) rotate(-2deg);max-width:80vw;padding:12px 22px;background:#ffe600;border:4px solid #14101f;border-radius:18px;box-shadow:5px 6px 0 #14101f;text-align:center;font:900 26px/1.15 "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:pre-line;pointer-events:none;z-index:6}
#msgBox.logo{background:none;border:0;box-shadow:none;padding:0;display:flex;flex-direction:column;align-items:center;max-width:none}
.logo b,.ov .title{font:italic 900 68px/1 Impact,"Arial Black",system-ui,sans-serif;color:#fff4c2;-webkit-text-stroke:11px #14101f;paint-order:stroke fill;text-shadow:6px 8px 0 #14101f;letter-spacing:2px;white-space:nowrap}
.logo b i,.ov .title i{color:#ff8a2a}
.logo small{margin-top:8px;font-size:17px;background:#ffe600;border:3px solid #14101f;border-radius:12px;box-shadow:3px 4px 0 #14101f;padding:3px 14px}
@media (max-height:480px){.logo b,.ov .title{font-size:36px;-webkit-text-stroke-width:7px;text-shadow:3px 4px 0 #14101f}.logo small{font-size:13px;margin-top:4px}}
#toast{background:#fff4c2!important;color:#14101f;font:800 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif;border:3px solid #14101f;border-radius:12px;box-shadow:3px 4px 0 #14101f;padding:5px 12px!important;bottom:92px!important;max-width:86vw;text-align:center}
.pop,#pvLabel:not(:empty),#prompt:not(:empty){background-color:currentColor;-webkit-text-fill-color:#14101f;-webkit-text-stroke:0!important;text-shadow:none!important;border:3px solid #14101f;border-radius:11px;box-shadow:3px 4px 0 #14101f;font:900 17px/1.2 "Trebuchet MS","Segoe UI",system-ui,sans-serif!important}
.pop{padding:3px 11px;font-size:20px!important;opacity:1!important}
#ret{font:800 13px "Trebuchet MS","Segoe UI",system-ui,sans-serif!important;-webkit-text-stroke:0!important}
#pvLabel:not(:empty),#prompt:not(:empty){padding:2px 9px}
#prompt:not(:empty){animation:promptPulse .3s infinite alternate}
#prompt:empty{display:none}
@keyframes promptPulse{from{transform:scale(1)}to{transform:scale(1.08)}}
#pips{gap:4px!important}
.pip{width:26px!important;height:9px!important;background:#fff4c2!important;border:2px solid #14101f!important;border-radius:5px!important;box-shadow:2px 2px 0 #14101f}
.pip i{background:#8ecae6!important}
.pip.full i{background:#25d8ff!important;box-shadow:none!important}
#hurt{position:fixed;inset:0;pointer-events:none;opacity:0;z-index:3;box-shadow:inset 0 0 0 10px #14101f,inset 0 0 0 26px #ff2d4a,inset 0 0 120px 30px #ff2d4aaa}
#hurt::after{content:"";position:absolute;inset:0;background:radial-gradient(#14101f 28%,transparent 30%) 0 0/9px 9px;-webkit-mask:radial-gradient(ellipse at center,transparent 58%,#000 100%);mask:radial-gradient(ellipse at center,transparent 58%,#000 100%);opacity:.55}
#spd{position:fixed;inset:0;pointer-events:none;opacity:0;z-index:4;background:repeating-conic-gradient(from 0deg at 50% 50%,#ffffffd0 0deg 1deg,transparent 1deg 6.5deg);-webkit-mask:radial-gradient(circle at 50% 50%,transparent 38%,#000 85%);mask:radial-gradient(circle at 50% 50%,transparent 38%,#000 85%)}
@media (max-aspect-ratio:4/5),(max-width:560px){
#cg{left:8px;right:8px;top:54px;flex-direction:row;flex-wrap:wrap;gap:5px;align-items:stretch}
#cg .pn{position:relative;gap:6px;padding:2px 8px;min-height:30px;border-width:2px;border-radius:11px 11px 11px 3px;box-shadow:2px 3px 0 #14101f}
#cg .hearts{font-size:17px;letter-spacing:1px;padding:2px 7px}
#cg .inv{position:absolute;right:-4px;bottom:-9px;font-size:9px;padding:0 4px;z-index:1}
#cg .wv>span,#cg .sc{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0}
#cg .lb{font-size:9px;letter-spacing:0}
#cg .nm{font-size:16px}
#cg .bl{padding:2px 6px}
#cg .bl .lb,#cg .bl .cn{display:none}
#cg .ball{width:20px;height:20px}
#cg .hint,#cg .dbg{min-height:0;font-size:10px}
}
@media (max-height:480px) and (min-aspect-ratio:4/3){
#cg{left:calc(8px + env(safe-area-inset-left));top:calc(42px + env(safe-area-inset-top));gap:4px}
#cg .pn{padding:1px 8px;border-width:2px;border-radius:10px 10px 10px 3px;box-shadow:2px 3px 0 #14101f;font-size:12px}
#cg .hearts{font-size:15px;padding:0 7px}
#cg .nm{font-size:15px}
#cg .lb{font-size:9px}
#cg .ball{width:15px;height:15px}
#cg .bl .lb{display:none}
#toast{bottom:6px!important;max-width:46vw!important;font-size:11px!important;padding:3px 9px!important}
}
`;

const L = {
  en: { wave: 'Wave', level: 'Level', bots: 'Enemies left', score: 'Score', ball: 'Ball', inv: 'SAFE!', lock: 'Click the game to aim with the mouse · Esc - pause' },
  ru: { wave: 'Волна', level: 'Уровень', bots: 'Осталось врагов', score: 'Счёт', ball: 'Шар', inv: 'ЩИТ!', lock: 'Кликни по игре — целиться мышью · Esc — пауза' },
};

export function createHud(kit) {
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);
  const $ = (id) => document.getElementById(id);
  const card = document.createElement('div');
  card.id = 'cg';
  document.body.appendChild(card);
  const hurt = document.createElement('div');
  hurt.id = 'hurt';
  const spd = document.createElement('div');
  spd.id = 'spd';
  const box = document.createElement('div');
  box.id = 'msgBox';
  box.style.display = 'none';
  document.body.append(hurt, spd, box);
  let clicked = false;
  addEventListener('pointerdown', () => { clicked = true; }, true);
  let key = '';
  let hurtT = 0, spdT = 0, hold = false;
  const origToast = kit.toast;
  kit.toast = (text, sec = 1.1) => origToast(text, Math.min(sec, 1.0));
  const origMsg = kit.message;
  kit.message = (text) => {
    origMsg('');
    const [head, ...rest] = text.split('\n');
    box.classList.toggle('logo', head === 'SCRAP POP');
    if (head === 'SCRAP POP') box.innerHTML = `<b>SCRAP <i>POP</i></b><small>${rest.join(' ')}</small>`;
    else box.textContent = text;
    box.style.display = text ? (head === 'SCRAP POP' ? 'flex' : 'block') : 'none';
  };

  function update(s) {
    const l = L[getLang()] ?? L.en;
    const dbg = false;
    const lock = !clicked && !s.touch && !s.locked && !s.cursorHidden;
    const k = [getLang(), s.level, s.hp, s.maxHp, s.wave, s.robots, s.score, s.cur, s.invuln > 0, dbg, s.frozen, lock].join('|');
    if (k === key) return;
    key = k;
    let h = '';
    for (let i = 0; i < s.maxHp; i++) h += `<span class="${i < s.hp ? 'h1' : 'h0'}">♥</span>`;
    card.innerHTML = `<div class="pn hearts">${h}${s.invuln > 0 ? `<span class="inv">${l.inv}</span>` : ''}</div>`
      + `<div class="pn wv"><span><span class="lb">${s.level ? l.level : l.wave}</span> <span class="nm">${s.level || s.wave}</span></span><span><span class="lb">${l.bots}</span> <span class="nm">${s.robots}</span></span></div>`
      + `<div class="pn sc"><span class="lb">${l.score}</span> <span class="nm">${s.score}</span></div>`
      + `<div class="pn bl"><span class="ball" style="background:${s.hex}"></span><span class="lb">${l.ball}</span><span class="cn">${s.cur}</span></div>`
      + (lock ? `<div class="pn hint">${l.lock}</div>` : '')
      ;
  }

  function frame(dt) {
    if (hold) return;
    if (hurtT > 0) { hurtT -= dt; hurt.style.opacity = Math.max(0, Math.min(1, hurtT / 0.4)); }
    if (spdT > 0) { spdT -= dt; spd.style.opacity = Math.max(0, Math.min(0.6, spdT / 0.2)); }
  }

  return { update, frame, setHold: (v) => { hold = v; }, speed: (v) => { spdT = v > 0 ? Math.max(spdT, 0.12) : 0; spd.style.opacity = v; }, hurt: () => { hurtT = 0.55; hurt.style.opacity = 1; }, dash: () => { spdT = 0.3; spd.style.opacity = 0.55; } };
}
