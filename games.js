window.GAMES = [
  {
    id: 'scrap-pop',
    title: 'SCRAP POP',
    play: 'scrap-pop/',
    itch: 'https://velsimir.itch.io/scrap-pop',
    poster: 'media/scrap-pop/punch.jpg',
    video: 'media/scrap-pop/gameplay.mp4',
    pitch: {
      en: 'A first-person shooter where every robot is a match-3 puzzle. Pop its colour balls, then fly in on a cable and finish it with your fist.',
      ru: 'Шутер от первого лица, где каждый робот — головоломка «три в ряд». Лопай шары в его груди, подлетай на тросе и добивай кулаком.'
    },
    facts: {
      en: ['About 5 minutes', 'Browser, no install', 'Desktop and phone'],
      ru: ['Около 5 минут', 'В браузере, без установки', 'Компьютер и телефон']
    },
    controls: {
      en: [['WASD', 'move'], ['Mouse', 'aim and fire'], ['Q', 'swap ball'], ['Space', 'double jump'], ['Shift', 'dash'], ['F', 'cable and punch']],
      ru: [['WASD', 'движение'], ['Мышь', 'прицел и огонь'], ['Q', 'обмен шара'], ['Space', 'двойной прыжок'], ['Shift', 'дэш'], ['F', 'трос и удар']]
    },
    phone: { en: 'On a phone, hold it sideways.', ru: 'На телефоне держите его горизонтально.' },
    made: {
      time: { en: '3 days, about 4-5 hours of my time', ru: '3 дня, около 4-5 часов моего времени' },
      before: { src: 'media/scrap-pop/before.jpg', en: 'Grey shapes and a tuning panel to find the mechanic', ru: 'Серые фигуры и панель настройки, чтобы найти механику' },
      after: { src: 'media/scrap-pop/punch.jpg', en: 'The same rule in a comic-book scrapyard', ru: 'То же правило на свалке из комикса' },
      turned: {
        en: 'The turning point was pace. The first levels dragged, so I cut enemies from 24-31 per level to 7-8. A test bot now clears level one in 26 seconds instead of 187.',
        ru: 'Перелом случился с темпом. Уровни затягивались, и я сократил врагов с 24-31 до 7-8 на уровень. Тестовый бот теперь проходит первый уровень за 26 секунд вместо 187.'
      },
      me: { en: 'To cross a match-3 puzzle with a fast shooter in the spirit of Doom 2016. The cable finisher, the art style, the sound and the length of the demo.', ru: 'Соединить «три в ряд» с быстрым шутером в духе Doom 2016. Добивание на тросе, стиль, звук и длина демо тоже мои решения.' },
      ai: { en: 'Code, 3D models, effects, music, sound, texts and automated tests. They also suggested enemy types, and I picked the ones that fit.', ru: 'Код, 3D-модели, эффекты, музыку, звуки, тексты и автотесты. Ещё они предлагали виды врагов, а я отбирал подходящие.' },
      test: { en: 'I played on a PC and a phone and gave it to other people. A bot with three skill levels checked the balance.', ru: 'Я играл на компьютере и телефоне и давал поиграть другим. Баланс проверял бот с тремя уровнями умения.' },
      cut: { en: 'Portrait mode, because it was awkward to play. About three quarters of the enemies, because the demo dragged.', ru: 'Вертикальный режим: играть было неудобно. Около трёх четвертей врагов: демо затягивалось.' },
      tools: { en: 'Claude Code, Three.js, ComfyUI, ACE-Step 1.5, Stable Audio 3', ru: 'Claude Code, Three.js, ComfyUI, ACE-Step 1.5, Stable Audio 3' }
    },
    shots: [
      { src: 'media/scrap-pop/boss.jpg', en: 'The Compactor: break its guns, tear off the armour, reach the core', ru: 'Босс Мусородав: сбить пушки, сорвать броню, добраться до ядра' },
      { src: 'media/scrap-pop/tier.jpg', en: 'Endless mode: one map, three tiers', ru: 'Бесконечный режим: одна карта, три яруса' },
      { src: 'media/scrap-pop/flight.jpg', en: 'Hooks carry you between tiers', ru: 'Крюки переносят между ярусами' },
      { src: 'media/scrap-pop/merge.jpg', en: 'Three of a colour in a row pop', ru: 'Три шара одного цвета подряд лопаются' }
    ]
  },
  {
    id: 'damka',
    title: 'DAMKA',
    name: { en: 'DAMKA', ru: 'ДАМКА' },
    inside: { en: 'Inside DAMKA', ru: 'Что внутри «Дамки»' },
    logo: { en: 'damka/art/ui/logo-en.webp', ru: 'damka/art/ui/logo-ru.webp' },
    play: 'damka/',
    itch: 'https://velsimir.itch.io/damka',
    poster: 'media/damka/poster.jpg',
    video: 'media/damka/gameplay.mp4',
    pitch: {
      en: 'An endless runner on a checkerboard crossed with a boss shooter. Jump over porcelain chess pieces to take them, then fire the stack at the giant at the end of the board.',
      ru: 'Бесконечный забег по шашечной доске и бой с боссами. Перепрыгивай фарфоровые шахматы, забирай их в стопку и расстреливай ею великана в конце доски.'
    },
    facts: {
      en: ['Endless run', 'Browser, no install', 'Desktop and phone'],
      ru: ['Бесконечный забег', 'В браузере, без установки', 'Компьютер и телефон']
    },
    controls: {
      en: [['← →', 'change side'], ['Space', 'hold to fire'], ['Mouse', 'swipe or hold'], ['Esc', 'pause']],
      ru: [['← →', 'сменить сторону'], ['Space', 'держать — огонь'], ['Мышь', 'свайп или зажатие'], ['Esc', 'пауза']]
    },
    phone: { en: 'On a phone, swipe to change side and hold to fire. Any orientation works.', ru: 'На телефоне: свайп меняет сторону, зажатие стреляет. Держите как удобно.' },
    how: { en: 'How I made DAMKA', ru: 'Как я сделал «Дамку»' },
    made: {
      time: { en: '2 days, about 4-6 hours of my time', ru: '2 дня, около 4-6 часов моего времени' },
      before: { src: 'media/damka/before.jpg', en: 'Day one: counters, a health bar and a busy board', ru: 'Первый день: счётчики, полоса здоровья и пёстрая доска' },
      after: { src: 'media/damka/2.jpg', en: 'Day two: a clean screen, and the boss itself cracks', ru: 'Второй день: чистый экран, а трескается сам босс' },
      turned: {
        en: 'The turning point was the tutorial. Its timer rushed the player, and it was not clear that you had to shoot the boss. Now the game shows each move first and waits for you to repeat it.',
        ru: 'Перелом случился с обучением. Таймер торопил игрока, и было непонятно, что надо стрелять в босса. Теперь игра сначала показывает приём, а потом ждёт, пока вы его повторите.'
      },
      me: { en: 'I asked the agents to cross two genres that do not fit together, the way Ball x Pit does, and picked this idea out of 14. The main rule is mine: the stack is both your lives and your ammo. So are the sound style, the clean screen without counters, the countdown to a boss hit in moves, and the look in each piece\'s eyes.', ru: 'Я поставил агентам задачу соединить два несовместимых жанра, как в Ball x Pit, и выбрал эту идею из 14. Главное правило моё: стопка - это и жизни, и патроны. Ещё я выбрал стиль звука, убрал с экрана счётчики, придумал отсчёт удара босса в ходах и настроил фигурам взгляд.' },
      ai: { en: 'Developed ideas from my brief, then built the code, 3D models, sound, light, texts and tests. I made the 2D art in Gemini from their prompts.', ru: 'Развили идеи по моему заданию, затем собрали код, 3D-модели, звук, свет, тексты и тесты. 2D-арт я генерировал в Gemini по их промптам.' },
      test: { en: 'I played on a Galaxy Z Fold 5, where it runs at 60 FPS. Bots and automated tests checked the tutorial, controls and balance.', ru: 'Я играл на Galaxy Z Fold 5, там игра держит 60 FPS. Боты и автотесты проверяли обучение, управление и баланс.' },
      cut: { en: 'The tutorial timer, because it rushed the player. The health bar and counters, because they pulled eyes away from the board.', ru: 'Таймер обучения: он торопил игрока. Полосу здоровья и счётчики: они отвлекали от доски.' },
      tools: { en: 'Claude Code, Three.js, Gemini, Meshy, Blender, ComfyUI, ACE-Step 1.5, Stable Audio 3', ru: 'Claude Code, Three.js, Gemini, Meshy, Blender, ComfyUI, ACE-Step 1.5, Stable Audio 3' }
    },
    shots: [
      { src: 'media/damka/1.jpg', en: 'Every piece you jump over joins your stack', ru: 'Каждая съеденная фигура ложится в стопку' },
      { src: 'media/damka/2.jpg', en: 'The stack is your ammo and your health', ru: 'Стопка — это и патроны, и жизни' },
      { src: 'media/damka/3.jpg', en: 'Every boss attacks its own way: the knight lands right on the board', ru: 'Каждый босс бьёт по-своему: конь прыгает прямо на доску' },
      { src: 'media/damka/4.jpg', en: 'Then they shatter into real pieces', ru: 'А потом разлетаются на куски' }
    ]
  },
  {
    id: 'triodomino',
    title: 'TRIODOMINO',
    name: { en: 'TRIODOMINO', ru: 'ТРИОДОМИНО' },
    inside: { en: 'Inside TRIODOMINO', ru: 'Что внутри «Триодомино»' },
    play: 'triodomino/',
    poster: 'media/triodomino/poster.jpg',
    video: 'media/triodomino/gameplay.mp4',
    pitch: {
      en: 'Online dominoes with triangles for 2-4 players. Send friends a link and play from any browser, or start a match against a bot right now.',
      ru: 'Домино с треугольными костями на 2-4 игроков по сети. Отправь друзьям ссылку и играйте прямо в браузере или сразу начни партию с ботом.'
    },
    facts: {
      en: ['Online, 2-4 players, or a bot', 'Browser, no install', 'Desktop and phone'],
      ru: ['По сети на 2-4 игроков или с ботом', 'В браузере, без установки', 'Компьютер и телефон']
    },
    controls: {
      en: [['Drag', 'place a tile'], ['Click', 'pick a tile, then a spot'], ['Wheel', 'zoom the table']],
      ru: [['Тянуть', 'поставить кость'], ['Клик', 'выбрать кость, затем место'], ['Колесо', 'масштаб стола']]
    },
    phone: { en: 'On a phone, drag tiles with a finger and pinch to zoom.', ru: 'На телефоне тяните кости пальцем, масштаб меняется щипком.' },
    how: { en: 'How I made TRIODOMINO', ru: 'Как я сделал «Триодомино»' },
    made: {
      time: { en: 'A quick prototype, almost none of my time', ru: 'Быстрый прототип, моего времени почти не ушло' },
      turned: {
        en: 'This is a prototype of turn-based multiplayer. The hard part was secrets: only the room host has everyone\'s tiles, and they are never sent to the other players. If you lose connection, you come back to the same seat with the same tiles.',
        ru: 'Это прототип пошагового мультиплеера. Самым сложным были секреты: все кости знает только создатель комнаты, а остальным игрокам чужие кости не отправляются. Если связь оборвалась, вы возвращаетесь на своё место с теми же костями.'
      },
      me: { en: 'To make a board game for my friends that opens from a link. The look of a boxed game on a blue table, the turn timer, quick reactions and coming back to a match.', ru: 'Сделать настольную игру для друзей, которая открывается по ссылке. Вид настольной игры из коробки на синем столе, таймер хода, быстрые реакции и возврат в партию.' },
      ai: { en: 'Studied the networking library, then wrote the rules, multiplayer, table, sounds, bot and tests. They also turned this work into a reusable multiplayer agent.', ru: 'Изучили сетевую библиотеку, затем написали правила, мультиплеер, стол, звуки, бота и тесты. Из этой работы собрали агента, который добавляет мультиплеер в другие игры.' },
      test: { en: 'Three browsers played a full match to 400 points over the internet. After every move a test compared the table on all screens and looked for leaked tiles.', ru: 'Три браузера сыграли через интернет полную партию до 400 очков. После каждого хода тест сравнивал стол на всех экранах и искал утечку чужих костей.' },
      cut: { en: 'Turning tiles by hand. A full check showed that a tile never fits the same spot in two different ways, so the game turns it for you.', ru: 'Ручной поворот костей. Полный перебор показал, что кость не подходит к одному месту двумя разными способами, поэтому игра поворачивает её сама.' },
      tools: { en: 'Claude Code, Three.js, PurrNet Cheetah, Playwright', ru: 'Claude Code, Three.js, PurrNet Cheetah, Playwright' }
    },
    shots: [
      { src: 'media/triodomino/1.jpg', en: 'Pick a tile and the table shows where it fits', ru: 'Выберите кость, и стол покажет, куда она подходит' },
      { src: 'media/triodomino/2.jpg', en: 'Two to four players, with bots in empty seats', ru: 'От двух до четырёх игроков, свободные места занимают боты' },
      { src: 'media/triodomino/3.jpg', en: 'Friends join by a link or a code', ru: 'Друзья входят по ссылке или коду' },
      { src: 'media/triodomino/4.jpg', en: 'After a round everyone shows the tiles they have left', ru: 'После раунда все показывают оставшиеся кости' }
    ]
  }
];

window.PLAYABLES = [
  ['Orc Evolution: Monster RPG', 'https://play.google.com/store/apps/details?id=primal.hunger.beast.rampage'],
  ['Wasteland Defender', 'https://play.google.com/store/apps/details?id=com.idlewasteland.game'],
  ['Bag Battle: Units Clash', 'https://play.google.com/store/apps/details?id=bag.battle.units.clash'],
  ['Idle Sword Master', 'https://play.google.com/store/apps/details?id=com.kkgames.idleswordmaster'],
  ['Idle Zombie Summoner: AFK RPG', 'https://play.google.com/store/apps/details?id=idle.merge.dungeon.rpg'],
  ['Dino Merge: Jurassic Zoo', 'https://play.google.com/store/apps/details?id=park.dragon.pocket.match'],
  ['Train Attack: Merge War', 'https://apps.apple.com/us/app/train-attack-merge-war/id6747774853'],
  ['TOYS: Crash Arena', 'https://play.google.com/store/apps/details?id=com.toys.battle.crash.arena'],
  ['Country Balls: State Takeover', 'https://play.google.com/store/apps/details?id=idle.world.war.dictators']
];
