import { clamp } from '../game/lib.js';

export function createSlide(st, host) {
  const cv = st.cv, old = document.createElement('canvas'), post = document.createElement('div'), x = old.getContext('2d', { alpha: false }), still = matchMedia('(prefers-reduced-motion:reduce)'); let t = 1, d = 1, busy = false;
  old.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;visibility:hidden'; post.className = 'post'; post.style.visibility = 'hidden'; cv.after(old, post);
  const put = () => {
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, W = host.clientWidth, w = post.offsetWidth, L = W + w;
    if (still.matches) { old.style.opacity = 1 - e; return; } old.style.transform = `translate3d(${-d * e * L}px,0,0)`; cv.style.transform = `translate3d(${d * (1 - e) * L}px,0,0)`; post.style.transform = `translate3d(${d > 0 ? W - e * L : e * L - w}px,0,0)`;
  };
  const end = () => { busy = false; t = 1; cv.style.transform = ''; old.style.visibility = post.style.visibility = 'hidden'; old.style.opacity = 1; };
  return {
    get busy() { return busy; },
    run(k, swap) {
      busy = true; d = k; t = 0; st.frame(1 / 240, 0); if (old.width !== cv.width || old.height !== cv.height) { old.width = cv.width; old.height = cv.height; } x.drawImage(cv, 0, 0); old.style.visibility = 'visible'; if (!still.matches) post.style.visibility = 'visible'; put(); swap();
      const t0 = performance.now(), go = (n) => { t = clamp((n - t0) / 900); if (t >= 1) { end(); return; } put(); requestAnimationFrame(go); }; requestAnimationFrame(go); setTimeout(() => { if (busy) end(); }, 1600);
    }
  };
}
