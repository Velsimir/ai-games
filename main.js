{
  const GAMES = window.GAMES;
  const TEXT = {
    en: {
      role: 'AI Game Builder',
      h1: 'Games I build with AI agents',
      lead: 'I come up with the mechanic, choose the style and decide what to cut. Claude Code agents write the code, models and effects. I play every build and send it back until it feels right.',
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
      made: 'How I made ',
      before: 'Before',
      after: 'After',
      scope: 'This is the time to prototype the idea and find a mechanic worth playing. A full game takes many times longer.',
      bench: 'Tools for design decisions',
      benchLead: 'When a mechanic is hard to judge in words, I ask agents to build a small HTML page for that one question: variants side by side, sliders or an editor. I play, compare and move the best one into the game.',
      chose: 'What I chose',
      tab: 'Opens in a new tab',
      kits: ['Before', 'Guitar'],
      ads: 'Playable ads',
      adsLead: 'I also build playable ads: short interactive versions of a game that people try right inside the ad. Mobile games I made them for:',
      port: 'Need it on another engine?',
      portText: 'Three.js is my fastest way to test an idea. I am ready to move any of these games to the engine your team works with: Unity, Godot, Unreal or another one.',
      rows: { me: 'What I decided', ai: 'What the agents did', test: 'How it was tested', cut: 'What I cut and why', tools: 'Tools' },
      steps: [
        ['Mix mechanics', 'I combine mechanics from different games, even ones that seem impossible to put together, and sketch the idea on plain shapes.'],
        ['Prototype on primitives', 'Agents build a playable version in Three.js. Cubes and spheres are enough to feel the core mechanic.'],
        ['Play it and decide', 'If it is fun, the game moves on. If not, I change the idea and we build again.', 'Not fun yet? Back to step 1'],
        ['Try different looks', 'Agents rebuild the prototype in several art styles with assets generated in code. The best one becomes a light MVP.'],
        ['Go to production', 'Game design agents calculate balance and lay out levels. Development continues in Three.js or moves to Unity, Godot, Unreal or another engine, with art from artists or made in Gemini, Krea, Tripo and ComfyUI.'],
        ['Test and improve', 'Bots play the game to check the balance, automated tests catch broken rules, and I play on a real phone. The code is modular, so any mechanic, level or art set can be swapped at any stage.', 'Something feels off? Next iteration']
      ]
    },
    ru: {
      role: 'AI Game Builder',
      h1: 'Игры, которые я делаю с ИИ\u2060-\u2060агентами',
      lead: 'Я придумываю механику, выбираю стиль и решаю, что вырезать. Агенты Claude Code пишут код, модели и эффекты. Я играю в каждую сборку и возвращаю её на доработку, пока не станет хорошо.',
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
      made: 'Как я сделал ',
      before: 'Было',
      after: 'Стало',
      scope: 'Это время на прототип: проверить идею и найти интересную механику. Полноценная игра занимает кратно больше.',
      bench: 'Инструменты для решений',
      benchLead: 'Когда механику трудно оценить на словах, я прошу агентов собрать под этот вопрос маленькую HTML-страницу: варианты рядом, ползунки или редактор. Играю, сравниваю и переношу лучшее в игру.',
      chose: 'Что я выбрал',
      tab: 'Откроется в новой вкладке',
      kits: ['Раньше', 'Гитара'],
      ads: 'Плееблы',
      adsLead: 'Ещё я делаю плееблы: короткие интерактивные версии игры, в которые играют прямо в рекламе. Мобильные игры, для которых я их собирал:',
      port: 'Нужен другой движок?',
      portText: 'На Three.js я быстрее всего проверяю идею. Готов перенести любую из этих игр на движок, с которым работает ваша команда: Unity, Godot, Unreal или другой.',
      rows: { me: 'Что решил я', ai: 'Что сделали агенты', test: 'Как проверяли', cut: 'Что вырезал и почему', tools: 'Инструменты' },
      steps: [
        ['Смешиваю механики', 'Беру механики из разных игр, даже те, что на первый взгляд несовместимы, и набрасываю идею на простых фигурах.'],
        ['Прототип на примитивах', 'Агенты собирают играбельную версию на Three.js. Кубов и сфер хватает, чтобы почувствовать главную механику.'],
        ['Играем и решаем', 'Если играть интересно, идём дальше. Если нет, меняю идею и собираем заново.', 'Не зацепило? Назад к шагу 1'],
        ['Примеряем стиль', 'Агенты пересобирают прототип в нескольких стилях на графике, созданной кодом. Лучший вариант становится лёгким MVP.'],
        ['Разработка', 'Агенты-геймдизайнеры считают баланс и собирают уровни. Игра остаётся на Three.js или переезжает на Unity, Godot, Unreal или другой движок, а графику делают художники или Gemini, Krea, Tripo и ComfyUI.'],
        ['Проверяем и улучшаем', 'Боты проходят игру и проверяют баланс, автотесты ловят сломанные правила, а я играю на настоящем телефоне. Код модульный, поэтому механику, уровень или графику можно заменить на любом этапе.', 'Что-то не так? Новая итерация']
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

  const away = (a, url) => Object.assign(a, { href: url, target: '_blank', rel: 'noopener' });

  function screen(game, lang) {
    const a = make('a', 'screen');
    away(a, game.play);
    a.setAttribute('aria-label', game.name[lang]);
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

  const same = (game, build) => {
    const box = make('div', 'same');
    GAMES.forEach((g) => {
      const n = build(g);
      if (g !== game) n.classList.add('ghost');
      box.append(n);
    });
    return box;
  };

  function card(game, lang) {
    const box = make('article', 'game');
    const panel = make('div', 'panel');
    const buttons = make('div', 'buttons');
    const play = make('a', 'btn out', TEXT[lang].play);
    away(play, game.play).title = TEXT[lang].tab;
    buttons.append(play);
    if (game.itch) {
      const itch = make('a', 'btn alt out', 'itch.io');
      away(itch, game.itch).title = TEXT[lang].tab;
      buttons.append(itch);
    }
    const pitch = same(game, (g) => make('p', 'pitch', g.pitch[lang]));
    const facts = same(game, (g) => {
      const list = make('ul', 'facts');
      list.append(...g.facts[lang].map((f) => make('li', '', f)));
      return list;
    });
    const title = make('h2', '', game.name ? game.name[lang] : game.title);
    if (game.logo) {
      const mark = make('img');
      Object.assign(mark, { src: game.logo[lang], alt: title.textContent });
      title.className = 'mark';
      title.replaceChildren(mark);
    }
    panel.append(title, buttons, pitch, facts);
    box.append(screen(game, lang), panel);
    return box;
  }

  function made(game, lang) {
    const t = TEXT[lang], c = game.made;
    document.getElementById('madeTitle').textContent = game.how ? game.how[lang] : t.made + game.title;
    document.getElementById('time').replaceChildren(make('b', '', c.time[lang]), make('span', '', t.scope));
    document.getElementById('pair').hidden = !c.before;
    document.getElementById('pair').replaceChildren(...(c.before ? ['before', 'after'] : []).map((k) => {
      const f = make('figure');
      const img = make('img');
      Object.assign(img, { src: c[k].src, alt: c[k][lang], loading: 'lazy', width: 1280, height: 720 });
      const cap = make('figcaption');
      cap.append(make('b', '', t[k]), c[k][lang]);
      f.append(img, cap);
      return f;
    }));
    document.getElementById('turned').textContent = c.turned[lang];
    document.getElementById('case').replaceChildren(...Object.keys(t.rows).map((k) => {
      const d = make('div', k);
      d.append(make('dt', '', t.rows[k]), make('dd', '', c[k][lang]));
      return d;
    }));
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

  let kit = 1, voice = null;

  function hear(tool, id) {
    voice?.pause();
    voice = new Audio(tool.kits[kit] + id + '.wav');
    voice.volume = 0.8;
    voice.play().catch(() => {});
  }

  function pads(tool, lang) {
    const box = make('div', 'pads'), pick = make('div', 'kits'), keys = make('div', 'hits');
    const mark = () => [...pick.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === kit)));
    let last = tool.sounds[0][0];
    TEXT[lang].kits.forEach((name, i) => {
      const b = make('button', '', name);
      b.type = 'button';
      b.addEventListener('click', () => { kit = i; mark(); hear(tool, last); });
      pick.append(b);
    });
    tool.sounds.forEach(([id, en, ru]) => {
      const b = make('button', '', lang === 'ru' ? ru : en);
      b.type = 'button';
      b.addEventListener('click', () => { last = id; hear(tool, id); });
      keys.append(b);
    });
    mark();
    box.append(pick, keys);
    return box;
  }

  function clip(tool) {
    const v = make('video');
    Object.assign(v, { src: tool.video, poster: tool.poster, muted: true, loop: true, playsInline: true, preload: 'none', width: 960, height: 540 });
    v.setAttribute('muted', '');
    v.setAttribute('aria-hidden', 'true');
    if (!calm) reel.observe(v);
    return v;
  }

  const reel = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) e.target.play().catch(() => {});
    else e.target.pause();
  }), { rootMargin: '120px' });

  function bench(lang) {
    reel.disconnect();
    document.getElementById('tests').replaceChildren(...window.TOOLS.map((tool) => {
      const t = tool[lang], box = make('article', 'test'), choice = make('p', 'chose');
      choice.append(make('b', '', TEXT[lang].chose), t.chose);
      box.append(tool.sounds ? pads(tool, lang) : clip(tool), make('p', 'from', t.from), make('h3', '', t.ask), make('p', '', t.tool), choice);
      if (tool.open) {
        const a = make('a', 'link', t.open);
        a.href = tool.open;
        box.append(a);
      }
      return box;
    }));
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
    made(game, tongue);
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
    document.querySelectorAll('a.out').forEach((n) => { n.title = t.tab; });
    ['en', 'ru'].forEach((l) => document.getElementById(l).setAttribute('aria-pressed', String(l === lang)));
    document.getElementById('deck').setAttribute('aria-label', t.games);
    ['prev', 'next'].forEach((id) => document.getElementById(id).setAttribute('aria-label', t[id]));
    show(0);
    bench(lang);
    document.getElementById('adsList').replaceChildren(...window.PLAYABLES.map(([name, url]) => {
      const li = make('li');
      const a = make('a', '', name);
      a.href = url;
      li.append(a);
      return li;
    }));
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
    store.set('satisfying-lang', l);
    draw(l);
  }));
  const saved = store.get('ai-games-lang');
  draw(saved === 'en' || saved === 'ru' ? saved : /^(ru|be|uk|kk)/i.test(navigator.language) ? 'ru' : 'en');
}
