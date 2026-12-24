{
  const GAMES = window.GAMES;
  const TEXT = {
    en: {
      role: 'Unity Developer',
      h1: 'Games I build with AI agents',
      lead: 'This is a portfolio of browser games. I choose the mechanic, the style and what gets cut. Claude Code agents write the code, models and effects from my plans, and I play every build and send it back until it feels right.',
      agents: 'See examples of my agents and skills on GitHub',
      games: 'Games',
      prev: 'Previous game',
      next: 'Next game',
      how: 'How a game gets made',
      agentsBtn: 'Agents and skills on GitHub',
      agentsNote: 'The open part of my library for Claude Code: agents, skills and the knowledge bases they read.',
      foot: 'Want to talk about a game or a job?',
      play: 'Play',
      inside: 'Inside ',
      steps: [
        ['Mix mechanics', 'I combine mechanics from different games, even ones that seem impossible to put together, and sketch the idea on plain shapes.'],
        ['Prototype on primitives', 'Agents build a playable version in Three.js. Cubes and spheres are enough to feel the core mechanic.'],
        ['Play it and decide', 'If it is fun, the game moves on. If not, I change the idea and we build again.', 'Not fun yet? Back to step 1'],
        ['Try different looks', 'Agents rebuild the prototype in several art styles with assets generated in code. The best one becomes a light MVP.'],
        ['Go to production', 'Game design agents calculate balance and lay out levels. Development continues in Three.js or moves to Unity, with art from artists or made in Gemini, Krea, Tripo and ComfyUI.'],
        ['Measure and improve', 'The code is modular, so any mechanic, level or art set can be swapped at any stage. Analytics on each platform shows where players leave and what to fix.', 'Next iteration starts from the data']
      ]
    },
    ru: {
      role: 'Unity-разработчик',
      h1: 'Игры, которые я делаю с ИИ\u2060-\u2060агентами',
      lead: 'Это портфолио браузерных игр. Я выбираю механику, стиль и то, что надо вырезать. Агенты Claude Code пишут код, модели и эффекты по моим планам, а я играю в каждую сборку и возвращаю её на доработку, пока не станет хорошо.',
      agents: 'Примеры моих агентов и скиллов на GitHub',
      games: 'Игры',
      prev: 'Предыдущая игра',
      next: 'Следующая игра',
      how: 'Как делается игра',
      agentsBtn: 'Агенты и скиллы на GitHub',
      agentsNote: 'Открытая часть моей библиотеки для Claude Code: агенты, скиллы и базы знаний, которые они читают.',
      foot: 'Хотите обсудить игру или работу?',
      play: 'Играть',
      inside: 'Что внутри ',
      steps: [
        ['Смешиваю механики', 'Беру механики из разных игр, даже те, что на первый взгляд несовместимы, и набрасываю идею на простых фигурах.'],
        ['Прототип на примитивах', 'Агенты собирают играбельную версию на Three.js. Кубов и сфер хватает, чтобы почувствовать главную механику.'],
        ['Играем и решаем', 'Если играть интересно, идём дальше. Если нет, меняю идею и собираем заново.', 'Не зацепило? Назад к шагу 1'],
        ['Примеряем стиль', 'Агенты пересобирают прототип в нескольких стилях на графике, созданной кодом. Лучший вариант становится лёгким MVP.'],
        ['Разработка', 'Агенты-геймдизайнеры считают баланс и собирают уровни. Игра остаётся на Three.js или переезжает на Unity, а графику делают художники или Gemini, Krea, Tripo и ComfyUI.'],
        ['Измеряем и улучшаем', 'Код модульный, поэтому механику, уровень или графику можно заменить на любом этапе. Аналитика на площадках показывает, где игроки уходят и что исправить.', 'Данные запускают новую итерацию']
      ]
    }
  };
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { return false; } return true; }
  };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const make = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  function screen(game) {
    const a = make('a', 'screen');
    a.href = game.play;
    a.setAttribute('aria-label', game.title);
    const img = make('img');
    img.src = game.poster;
    img.alt = '';
    a.append(img);
    if (game.video) {
      const v = make('video');
      Object.assign(v, { src: game.video, poster: game.poster, muted: true, loop: true, playsInline: true, autoplay: !calm, preload: calm ? 'none' : 'auto' });
      v.setAttribute('muted', '');
      v.addEventListener('error', () => v.remove());
      a.append(v);
    }
    return a;
  }

  function card(game, lang) {
    const box = make('article', 'game');
    const panel = make('div', 'panel');
    const buttons = make('div', 'buttons');
    const play = make('a', 'btn', TEXT[lang].play);
    play.href = game.play;
    buttons.append(play);
    if (game.itch) {
      const itch = make('a', 'btn alt', 'itch.io');
      itch.href = game.itch;
      buttons.append(itch);
    }
    const facts = make('ul', 'facts');
    game.facts[lang].forEach((f) => facts.append(make('li', '', f)));
    const title = make('h2', '', game.name ? game.name[lang] : game.title);
    if (game.logo) {
      const mark = make('img');
      Object.assign(mark, { src: game.logo[lang], alt: title.textContent });
      title.className = 'mark';
      title.replaceChildren(mark);
    }
    panel.append(title, buttons, make('p', '', game.pitch[lang]), facts);
    box.append(screen(game), panel);
    return box;
  }

  function details(game, lang) {
    document.getElementById('shotsTitle').textContent = game.inside ? game.inside[lang] : TEXT[lang].inside + game.title;
    const frames = document.getElementById('frames');
    frames.replaceChildren(...game.shots.map((s) => {
      const f = make('figure');
      const img = make('img');
      Object.assign(img, { src: s.src, alt: s[lang], loading: 'lazy', width: 1280, height: 720 });
      f.append(img, make('figcaption', '', s[lang]));
      return f;
    }));
    document.querySelectorAll('.keys,.phone').forEach((n) => n.remove());
    const keys = make('dl', 'keys');
    game.controls[lang].forEach(([k, v]) => {
      const d = make('div');
      d.append(make('dt', '', k), make('dd', '', v));
      keys.append(d);
    });
    frames.after(keys, make('p', 'phone', game.phone[lang]));
  }

  let tongue = 'en';
  let at = Math.max(0, GAMES.findIndex((g) => '#' + g.id === location.hash));

  function show(step) {
    at = (at + step + GAMES.length) % GAMES.length;
    const game = GAMES[at], root = document.documentElement, box = card(game, tongue);
    root.dataset.game = game.id;
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--page').trim();
    if (step && !calm) box.classList.add(step > 0 ? 'from-right' : 'from-left');
    document.getElementById('featured').replaceChildren(box);
    document.getElementById('dots').replaceChildren(...GAMES.map((g, i) => {
      const dot = make('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', g.name ? g.name[tongue] : g.title);
      dot.setAttribute('aria-pressed', String(i === at));
      dot.addEventListener('click', () => { if (i !== at) turn(i - at); });
      return dot;
    }));
    details(game, tongue);
    place();
  }

  function place() {
    const s = document.querySelector('#featured .screen');
    document.querySelectorAll('.turn').forEach((b) => { b.style.top = 5 + (s.offsetHeight - b.offsetHeight) / 2 + 'px'; });
  }
  addEventListener('resize', place);

  function turn(step) {
    show(step);
    history.replaceState(null, '', '#' + GAMES[at].id);
  }

  const deck = document.getElementById('deck');
  const many = GAMES.length > 1;
  deck.classList.toggle('single', !many);
  if (many) {
    document.getElementById('prev').addEventListener('click', () => turn(-1));
    document.getElementById('next').addEventListener('click', () => turn(1));
    deck.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') turn(-1);
      if (e.key === 'ArrowRight') turn(1);
    });
    let from = null;
    deck.addEventListener('touchstart', (e) => { from = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
    deck.addEventListener('touchend', (e) => {
      if (!from) return;
      const dx = e.changedTouches[0].clientX - from[0], dy = e.changedTouches[0].clientY - from[1];
      from = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.8) turn(dx < 0 ? 1 : -1);
    }, { passive: true });
    addEventListener('hashchange', () => {
      const i = GAMES.findIndex((g) => '#' + g.id === location.hash);
      if (i >= 0 && i !== at) show(i - at);
    });
    addEventListener('load', () => GAMES.forEach((g) => { new Image().src = g.poster; }));
  }

  function draw(lang) {
    const t = TEXT[lang];
    tongue = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = t[n.dataset.t]; });
    ['en', 'ru'].forEach((l) => document.getElementById(l).setAttribute('aria-pressed', String(l === lang)));
    document.getElementById('deck').setAttribute('aria-label', t.games);
    ['prev', 'next'].forEach((id) => document.getElementById(id).setAttribute('aria-label', t[id]));
    show(0);
    document.getElementById('steps').replaceChildren(...t.steps.map(([h, p, loop]) => {
      const li = make('li');
      li.append(make('h3', '', h), make('p', '', p));
      if (loop) li.append(make('p', 'loop', loop));
      return li;
    }));
  }

  ['en', 'ru'].forEach((l) => document.getElementById(l).addEventListener('click', () => {
    store.set('ai-games-lang', l);
    store.set('rmf-lang', l);
    store.set('damka.lang', l);
    draw(l);
  }));
  const saved = store.get('ai-games-lang');
  draw(saved === 'en' || saved === 'ru' ? saved : /^(ru|be|uk|kk)/i.test(navigator.language) ? 'ru' : 'en');
}
