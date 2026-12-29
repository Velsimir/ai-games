const ZOOMED = ['work', 'back', 'zoom', 'tear'];

export function createView(st, o) {
  const cv = st.cv, touches = new Map(), A = { busy: false, touch: matchMedia('(pointer: coarse)').matches, used: false, lock: false, sum: { in: 0, out: 0, move: 0 } }, zoomed = (f) => { const l = Math.log(f); if (l < 0) A.sum.in -= l; else A.sum.out += l; }, moved = (a, b, c, d) => { A.sum.move += Math.hypot(c - a, d - b); }; let pan = null, last = null, cur = '';
  const can = () => o.play() && (ZOOMED.includes(st.C.b) || o.free && o.free());
  const mid = () => { const [a, b] = [...touches.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)) }; };
  cv.addEventListener('wheel', (e) => { e.preventDefault(); if (!can()) return; A.used = true; const d = Math.max(-120, Math.min(120, e.deltaY * (e.deltaMode === 1 ? 33 : 1))); const f = Math.exp(d * (e.ctrlKey ? 0.008 : 0.0014)); zoomed(f); st.scale(f, e.clientX, e.clientY); }, { passive: false });
  cv.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') { A.touch = true; touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (touches.size === 2 && can()) { o.release(); A.busy = true; last = mid(); } return; }
    A.touch = false; if ((e.button === 2 || e.button === 1) && can()) { e.preventDefault(); o.release(); pan = { x: e.clientX, y: e.clientY }; A.busy = true; try { cv.setPointerCapture(e.pointerId); } catch (_) {} }
  }, true);
  cv.addEventListener('pointermove', (e) => {
    if (pan) { st.drag(pan.x, pan.y, e.clientX, e.clientY); moved(pan.x, pan.y, e.clientX, e.clientY); pan = { x: e.clientX, y: e.clientY }; A.used = true; return; }
    if (!touches.has(e.pointerId)) return; touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (A.busy && touches.size === 2) { const m = mid(); st.drag(last.x, last.y, m.x, m.y); moved(last.x, last.y, m.x, m.y); zoomed(last.d / m.d); st.scale(last.d / m.d, m.x, m.y); last = m; A.used = true; }
  }, true);
  const up = (e) => { if (pan && e.pointerType !== 'touch') { pan = null; A.busy = false; } if (touches.delete(e.pointerId) && !touches.size) A.busy = false; };
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, up, true);
  A.can = can; A.frame = () => { const c = pan ? 'grabbing' : A.lock ? 'default' : o.cursor(); if (c !== cur) { cur = c; cv.style.cursor = c; } };
  return A;
}
