import { t } from './i18n.js';

const STYLE = [
  { key: 'gChain', need: 3, value: (G) => G.chain.stats.chains + G.chain.stats.booms },
  { key: 'gDry', max: 0, value: (G) => G.player.pitFalls },
  { key: 'gPunch', need: 4, value: (G) => G.hook.stats.punches },
  { key: 'gCatch', need: 2, value: (G) => G.enemies.stats.caught },
  { key: 'gShell', need: 1, value: (G) => G.enemies.stats.caught },
];

export const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function evaluate(G, level, par, time, hurts) {
  const s = STYLE[level];
  const v = s.value(G);
  const list = [
    { id: 'time', ok: Math.floor(time) <= par, label: ['gTime', clock(par)], value: clock(time) },
    { id: 'guard', ok: hurts <= 1, label: ['gGuard'], value: String(hurts) },
    { id: 'style', ok: s.max !== undefined ? v <= s.max : v >= s.need, label: [s.key, s.need], value: s.max !== undefined ? String(v) : `${v}/${s.need}` },
  ];
  const n = list.filter((g) => g.ok).length;
  return { list, grade: ['C', 'B', 'A', 'S'][n], stars: Math.max(1, n) };
}

export const goalText = (g) => t(...g.label);

export const briefing = (G, level, par) => evaluate(G, level, par, 0, 0).list.map((g) => goalText(g)).join('  ·  ');
