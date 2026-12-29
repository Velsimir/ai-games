import { PLACES } from './hub.js';
import { tr } from '../game/lang.js';

export const CARD = {}, kept = [];
export async function cards() {
  await Promise.all(PLACES.map(async ([id, name]) => {
    let u = `sets/load/${id}.webp`; try { const r = await fetch(u); if (r.ok) u = URL.createObjectURL(await r.blob()); const i = new Image(); i.src = u; await i.decode(); kept.push(i); } catch (e) { console.warn('card', id, e); }
    CARD[id] = () => `<img src="${u}" alt=""><img src="${u}" alt=""><b>${tr(name)}</b>`;
  }));
}
