import * as THREE from 'three';
import { t } from './i18n.js';
import { toon, Builder, inkGroup, vcMat } from './style.js';

export const RAINBOW_TIME = 7;

const CSS = `
#rb{position:fixed;left:50%;top:50%;width:104px;height:104px;margin:-52px 0 0 -52px;pointer-events:none;z-index:5;display:none}
#rb i{position:absolute;inset:0;border-radius:50%;background:conic-gradient(#ff2d4a,#ff8a2a,#ffe600,#25d868,#25d8ff,#2f6bff,#b44cff,#ff2d4a);-webkit-mask:var(--m);mask:var(--m);filter:drop-shadow(0 0 2px #14101f) drop-shadow(0 0 2px #14101f)}
#rb b{position:absolute;left:50%;top:-34px;transform:translateX(-50%);white-space:nowrap;font:italic 900 28px/1 Impact,'Arial Black',system-ui,sans-serif;color:#fff;-webkit-text-stroke:6px #14101f;paint-order:stroke fill}
#rb.low b{color:#ff5a6a}
#rbMk{position:fixed;z-index:4;pointer-events:none;display:none;transform:translate(-50%,-50%);border:3px solid #14101f;border-radius:11px;box-shadow:2px 3px 0 #14101f;padding:2px 10px;background:linear-gradient(90deg,#ff8a9a,#ffe600,#7ef0a8,#7ad8ff,#d59cff);font:900 14px "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#14101f;white-space:nowrap}
body.cine #rb,body.cine #rbMk{visibility:hidden}
@media (max-height:480px){#rb{width:80px;height:80px;margin:-40px 0 0 -40px}#rb b{font-size:21px;top:-26px}#rbMk{font-size:11px}}
`;

export function createRainbow(G) {
  const { kit, cam, fx, sfx, chain } = G;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  const hud = document.createElement('div');
  hud.id = 'rb';
  hud.innerHTML = '<i></i><b></b>';
  const mk = document.createElement('div');
  mk.id = 'rbMk';
  document.body.append(hud, mk);
  const ring = hud.firstChild, num = hud.lastChild;

  const mats = [0, 1, 2, 3, 4, 5].map(() => toon({ color: 0xffffff, emissive: 0xffffff, ei: 0.7, ball: true }));
  const ghost = toon({ color: 0xffffff, emissive: 0xffffff, ei: 0.8, ball: true, transparent: true, opacity: 0.75, depthWrite: false });

  const mesh = new THREE.Group();
  const b = new Builder();
  b.add(new THREE.BoxGeometry(0.9, 0.9, 0.9), 0xfff4c2, { p: [0, 0.75, 0] });
  [0xff2d4a, 0xffe600, 0x25d868, 0x2f6bff, 0xb44cff].forEach((c, i) => b.add(new THREE.BoxGeometry(0.96, 0.13, 0.96), c, { p: [0, 0.45 + i * 0.15, 0], jit: 0 }));
  const box = inkGroup(b.build(), vcMat());
  const beamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.5, 9, 10, 1, true), beamMat);
  beam.position.y = 5.5;
  mesh.add(box, beam);
  mesh.visible = false;
  kit.scene.add(mesh);

  const st = { t: 0, crate: null, boss: false, taken: 0, starts: 0 };
  const tv = new THREE.Vector3(), v = new THREE.Vector3();
  const col = new THREE.Color();
  let shown = '';

  const on = () => st.t > 0;

  function start() {
    st.t = RAINBOW_TIME;
    st.starts++;
    G.wildShots();
    G.ringPulse = 1;
    kit.flash('#ffffff', 0.16, 0.3);
    kit.shake(0.14, 0.2);
    sfx.power();
    tv.set(0, 0.1, -3).applyQuaternion(cam.quaternion).add(cam.position);
    kit.popText(t('rainbow'), tv, '#ffd23d', 1.2, 5);
  }

  function spawn(x, y, z) {
    st.crate = { x, y, z };
    mesh.position.set(x, y, z);
    mesh.visible = true;
    tv.set(x, y + 1, z);
    kit.burst(tv, 0xffd23d, 24, 5, 0.16);
  }

  function drop() {
    st.crate = null;
    mesh.visible = false;
  }

  function bossCrate() {
    if (st.boss) return;
    st.boss = true;
    const p = G.player;
    const x = p.x > 0 ? -6 : 6;
    spawn(x, Math.max(0, G.world.support(x, 1, 6, 0.3).y), 1);
  }

  function take() {
    const c = st.crate, p = G.player;
    if (!c || Math.hypot(p.x - c.x, p.z - c.z) > 1.5 || p.y < c.y - 0.8 || p.y > c.y + 2) return;
    st.taken++;
    tv.set(c.x, c.y + 1, c.z);
    [0xff2d4a, 0xffe600, 0x25d868, 0x2f6bff, 0xb44cff].forEach((k) => kit.burst(tv, k, 9, 6, 0.18));
    fx.confetti(tv, 0xffd23d, 26);
    drop();
    start();
  }

  function update(dt) {
    take();
    if (st.t <= 0) return;
    const was = st.t;
    st.t -= dt;
    if ((was > 2 && st.t <= 2) || (was > 1 && st.t <= 1)) sfx.tier(1);
    if (st.t <= 0) {
      st.t = 0;
      G.sight.refill();
      G.ringPulse = 1;
      sfx.swap();
    }
  }

  function pick(r, idx) {
    const colors = r.chain.map((it) => it.c);
    let best = 0, bs = -1;
    for (let c = 0; c < 5; c++) {
      const sim = chain.simulate(colors, idx, c);
      let s = colors.filter((x) => x === c).length;
      if (sim.run) {
        const left = sim.left.filter((x) => x >= 0);
        s += 10000 + sim.popped * 100 + sim.combo * 500 + (sim.cleared ? 50000 : 0) + (sim.bomb ? 2000 : 0) + (left.length && left.every((x) => x === left[0]) ? 3000 : 0);
      } else {
        let a = idx - 1, z = idx, n = 1;
        while (a >= 0 && colors[a] === c) { a--; n++; }
        while (z < colors.length && colors[z] === c) { z++; n++; }
        s += n * 100;
      }
      if (s > bs) { bs = s; best = c; }
    }
    return best;
  }

  function arc(u) {
    ring.style.setProperty('--m', `radial-gradient(closest-side,#0000 78%,#000 80%) , conic-gradient(#000 ${(u * 360).toFixed(0)}deg,#0000 0)`);
    ring.style.webkitMaskComposite = 'source-in';
    ring.style.maskComposite = 'intersect';
  }

  function prime(v) {
    arc(0.6);
    num.textContent = v ? `${t('rainbowHud')} 7` : '';
    shown = '';
    hud.style.cssText = v ? 'display:block;opacity:.02;z-index:3001' : 'display:none';
  }

  function frame(clock) {
    const h = (clock * 0.7) % 1;
    mats.forEach((m, i) => { col.setHSL((h + i / 6) % 1, 0.95, 0.56); m.color.copy(col); m.emissive.copy(col); });
    ghost.color.copy(mats[0].color);
    ghost.emissive.copy(mats[0].color);
    const playing = kit.state === 'play' && !G.flow.halted() && !G.portrait();
    const vis = playing && on() && !G.cine;
    hud.style.display = vis ? 'block' : 'none';
    if (vis) {
      const u = st.t / RAINBOW_TIME;
      arc(u);
      const label = `${t('rainbowHud')} ${Math.ceil(st.t)}`;
      if (label !== shown) { shown = label; num.textContent = label; }
      const low = st.t < 2;
      hud.classList.toggle('low', low);
      hud.style.opacity = low && Math.floor(st.t * 8) % 2 ? 0.25 : 1;
    }
    if (!st.crate) { mk.style.display = 'none'; return; }
    box.rotation.y = clock * 1.6;
    box.position.y = Math.sin(clock * 3) * 0.12;
    beamMat.color.copy(mats[0].color);
    mk.style.display = playing && !G.cine && !G.tutor.active() ? 'block' : 'none';
    v.set(st.crate.x, st.crate.y + 2.4, st.crate.z).applyMatrix4(cam.matrixWorldInverse);
    const behind = v.z > -0.5;
    const side = v.x;
    v.applyMatrix4(cam.projectionMatrix);
    const x = behind ? (side < 0 ? -0.8 : 0.8) : THREE.MathUtils.clamp(v.x, -0.82, 0.82);
    const y = behind ? -0.2 : THREE.MathUtils.clamp(v.y, -0.5, 0.45);
    mk.style.left = `${((x + 1) / 2) * innerWidth}px`;
    mk.style.top = `${((1 - y) / 2) * innerHeight}px`;
    const text = `★ ${t('rainbowHud')}`;
    if (mk.textContent !== text) mk.textContent = text;
  }

  function reset() {
    st.t = 0;
    st.boss = false;
    st.taken = 0;
    st.starts = 0;
    drop();
    hud.style.display = 'none';
    mk.style.display = 'none';
  }

  return { on, start, spawn, bossCrate, update, frame, pick, prime, reset, mats, ghost, state: st };
}
