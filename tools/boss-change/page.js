import { Input } from '../../damka/js/input.js';
import { Game } from '../../damka/js/game.js';
import { View } from '../../damka/js/view.js';
import { Look } from '../../damka/js/look.js';
import { CFG, LESSONS } from '../../damka/js/cfg.js';
import { SWAPS } from '../../damka/js/swap.js';
import { Bot } from './bot.js';

const TEXT = {
  en: {
    title: 'DAMKA: how one boss replaces another',
    back: 'All games',
    h1: 'How should one boss replace another?',
    lead: 'The same moment of the game in five versions. The game plays itself, only the path of the bosses differs. I asked for this page to pick the version by eye.',
    real: 'Game speed', slow: 'Slow motion', pause: 'Pause',
    wait: 'Loading the bosses...',
    fail: 'The bosses did not load. Reload the page to try again.',
    pick: 'My choice',
    roll: ['Roll', 'The beaten boss rolls left and sinks behind the board. The new one rolls in from the right.'],
    fall: ['Fall', 'The boss topples like a cut tree. The new one gets up on the right.'],
    sink: ['Sink', 'The boss tilts a little and goes down. The new one floats up.'],
    flip: ['Flip', 'Two bosses stand foot to foot, like the halves of a playing card, and the pair turns over.'],
    relay: ['One by one', 'The same roll, but the new boss waits until the old one is gone.']
  },
  ru: {
    title: 'ДАМКА: как меняется босс',
    back: 'Все игры',
    h1: 'Как один босс сменяет другого?',
    lead: 'Один и тот же момент игры в пяти вариантах. Игра идёт сама, отличается только путь боссов. Я попросил собрать эту страницу, чтобы выбрать вариант глазами.',
    real: 'Как в игре', slow: 'Медленно', pause: 'Пауза',
    wait: 'Боссы загружаются...',
    fail: 'Боссы не загрузились. Обновите страницу, чтобы попробовать ещё раз.',
    pick: 'Мой выбор',
    roll: ['Перекат', 'Побитый босс катится влево и тонет за доской. Новый выкатывается справа.'],
    fall: ['Падение', 'Босс валится, как срубленное дерево. Новый поднимается справа.'],
    sink: ['Погружение', 'Босс слегка кренится и уходит вниз. Новый всплывает.'],
    flip: ['Перевёртыш', 'Два босса стоят подножием к подножию, как половины игральной карты, и пара переворачивается.'],
    relay: ['По очереди', 'Тот же перекат, но новый босс ждёт, пока старый не исчезнет.']
  }
};
const MINE = 'flip', W = 360, H = 560, STEP = 1 / 60;
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const keep = (k, v) => { try { localStorage.setItem(k, v); } catch { return; } };
const $ = (id) => document.getElementById(id);
const make = (tag, cls) => Object.assign(document.createElement(tag), { className: cls || '' });

const cards = SWAPS.map((s, i) => {
  const el = make('article', s.id === MINE ? 'mine' : ''), c = make('canvas'), name = make('h2'), text = make('p'), pick = make('span', 'pick');
  c.width = W;
  c.height = H;
  c.setAttribute('role', 'img');
  el.append(c, name, text);
  if (s.id === MINE) el.append(pick);
  $('grid').append(el);
  return { id: s.id, i, c, x: c.getContext('2d'), name, text, pick, seen: true };
});
const eye = new IntersectionObserver((list) => list.forEach((e) => { cards.find((q) => q.c === e.target).seen = e.isIntersecting; }), { rootMargin: '40px' });
cards.forEach((q) => eye.observe(q.c));

const speak = (lang) => {
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = t[n.dataset.t]; });
  cards.forEach((q) => {
    q.name.textContent = t[q.id][0];
    q.text.textContent = t[q.id][1];
    q.pick.textContent = t.pick;
    q.c.setAttribute('aria-label', t[q.id].join('. '));
  });
  ['en', 'ru'].forEach((l) => $(l).setAttribute('aria-pressed', String(l === lang)));
};
['en', 'ru'].forEach((l) => $(l).addEventListener('click', () => { keep('ai-games-lang', l); speak(l); }));
const saved = read('ai-games-lang');
speak(TEXT[saved] ? saved : /^(ru|be|uk|kk)/i.test(navigator.language) ? 'ru' : 'en');

let speed = 0;
const pace = (v) => {
  speed = v;
  document.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.v === v)));
};
document.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => pace(+b.dataset.v)));

const boot = async () => {
  const input = new Input(), game = new Game(input, Object.fromEntries(LESSONS.map((l) => [l.id, 1]))), view = new View($('gl')), bot = new Bot(game, input, {});
  await view.ready;
  view.smash = null;
  view.look = new Look(view, 'lite');
  view.resize(W, H, 1);
  let idle = 0, last = 0;
  const start = () => { game.reset(77); view.reset(game); game.god = true; game.setBoss(1); game.hero.discs = 6; idle = 0; };
  const tick = (dt) => {
    bot.tick(dt);
    game.tick(dt);
    idle = game.boss.swap ? 0 : idle + dt;
    if (idle > 1.1) { game.boss.n > 5 ? start() : game.boss.hurt(999, { gold: false }); idle = 0; }
  };
  const draw = (dt) => {
    for (const e of game.events.splice(0)) if (e.k !== 'bossDie') view.on(e, game, () => '');
    view.sync(game, dt);
    for (const q of cards) {
      if (!q.seen) continue;
      CFG.swap = q.i;
      view.boss(game, 0);
      view.render();
      q.x.drawImage(view.renderer.domElement, 0, 0, W, H);
    }
  };
  start();
  for (let k = 0; k < 30; k++) tick(STEP);
  draw(STEP);
  $('wait').hidden = true;
  pace(matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.35);
  view.renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.05, (now - last) / 1000) * speed;
    last = now;
    if (!dt) return;
    for (let k = dt; k > 1e-6; k -= STEP) tick(Math.min(k, STEP));
    draw(dt);
  });
  window.__swap = { game, view, tick, draw, cards, stop: () => view.renderer.setAnimationLoop(null) };
};
boot().catch((e) => { console.error(e); $('wait').textContent = TEXT[document.documentElement.lang].fail; });
