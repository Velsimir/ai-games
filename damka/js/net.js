export const net = { all: 0, got: 0, tick: () => 0 };
const IDLE = 9000, TRIES = 4;

export const bytes = async (url, booked = false) => {
  if (!booked) net.all++;
  let mine = 0;
  const mark = (v) => { net.got += v - mine; mine = v; net.tick(); };
  for (let k = 1; ; k++) {
    const stop = new AbortController();
    let timer = 0;
    const alive = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(), IDLE); };
    try {
      alive();
      const r = await fetch(url, { signal: stop.signal });
      if (!r.ok) throw new Error(`${url} ${r.status}`);
      const size = +r.headers.get('content-length') || 0, list = [], from = r.body.getReader();
      let n = 0;
      for (;;) {
        const { done, value } = await from.read();
        if (done) break;
        alive();
        list.push(value);
        n += value.length;
        if (size) mark(Math.min(0.98, n / size));
      }
      clearTimeout(timer);
      const all = new Uint8Array(n);
      let o = 0;
      for (const q of list) { all.set(q, o); o += q.length; }
      mark(1);
      return all;
    } catch (e) {
      clearTimeout(timer);
      if (k >= TRIES) { mark(1); throw e; }
      mark(0);
      await new Promise((ok) => setTimeout(ok, 400 * k));
    }
  }
};
