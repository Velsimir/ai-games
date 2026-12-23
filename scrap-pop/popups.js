const MAX = 3;

const CSS = `
.pop.cap{left:calc(50% + min(240px,24vw));white-space:nowrap;z-index:5;animation:capin .18s cubic-bezier(.2,2,.4,1)}
.pop.cap.bump{animation:capbump .18s}
@keyframes capin{from{transform:translate(-50%,-50%) scale(.4)}to{transform:translate(-50%,-50%) scale(1)}}
@keyframes capbump{0%{transform:translate(-50%,-50%) scale(1.3)}100%{transform:translate(-50%,-50%) scale(1)}}
.pop.s0{top:calc(50% - 150px)}
.pop.s1{top:calc(50% - 108px)}
.pop.s2{top:calc(50% - 66px)}
body.cine .pop{visibility:hidden}
@media (max-height:480px) and (min-aspect-ratio:4/3){
.pop.cap{left:calc(50% + 23vw + 10px);translate:50% 0}
}
@media (max-height:480px){
.pop.cap{font-size:13px!important;padding:1px 8px;border-width:2px}
.pop.s0{top:calc(50% - 92px)}
.pop.s1{top:calc(50% - 66px)}
.pop.s2{top:calc(50% - 40px)}
}
`;

export function createPopups() {
  const st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);
  const items = [];
  const stats = { shown: 0, merged: 0, evicted: 0, refused: 0, peak: 0 };

  const label = (text, n) => (n > 1 ? `${text} ×${n}` : text);

  function drop(i) {
    const [it] = items.splice(i, 1);
    it.h.remove();
  }

  function push(key, pri, dur, make, arg) {
    const found = items.find((q) => q.key === key);
    if (found) {
      found.n++;
      found.t = 0;
      found.dur = dur;
      found.h.set(found.n, arg);
      stats.merged++;
      return found.h;
    }
    if (items.length >= MAX) {
      let low = 0;
      items.forEach((q, i) => { if (q.pri < items[low].pri || (q.pri === items[low].pri && q.t > items[low].t)) low = i; });
      if (items[low].pri > pri) { stats.refused++; return null; }
      drop(low);
      stats.evicted++;
    }
    const h = make(items);
    items.push({ key, pri, dur, t: 0, n: 1, h });
    stats.shown++;
    stats.peak = Math.max(stats.peak, items.length);
    return h;
  }

  function caption(text, color, dur = 0.9, pri = 2) {
    push(`cap:${text}`, pri, Math.max(dur, 0.6), () => {
      const used = new Set(items.map((q) => q.h.slot));
      const slot = [0, 1, 2].find((i) => !used.has(i)) ?? 0;
      const el = document.createElement('div');
      el.className = `pop cap s${slot}`;
      el.textContent = text;
      el.style.color = color;
      document.body.appendChild(el);
      return {
        slot,
        set: (n) => { el.textContent = label(text, n); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); },
        remove: () => el.remove(),
      };
    });
  }

  function update(dt) {
    for (let i = items.length - 1; i >= 0; i--) {
      items[i].t += dt;
      if (items[i].t >= items[i].dur) drop(i);
    }
  }

  function clear() { while (items.length) drop(0); }

  return { push, caption, update, clear, label, stats, count: () => items.length, keys: () => items.map((q) => q.key + (q.n > 1 ? ` x${q.n}` : '')) };
}
