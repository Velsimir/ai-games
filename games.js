window.GAMES = [
  {
    id: 'scrap-pop',
    title: 'SCRAP POP',
    name: { en: 'SCRAP POP', ru: 'ХЛАМ ХЛОП' },
    logo: { en: 'media/scrap-pop/logo-en.webp', ru: 'media/scrap-pop/logo-ru.webp' },
    inside: { en: 'Inside SCRAP POP', ru: 'Что внутри «Хлам Хлоп»' },
    how: { en: 'How I made SCRAP POP', ru: 'Как я сделал «Хлам Хлоп»' },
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
      time: { en: '3 days', ru: '3 дня' },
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
      time: { en: '2 days', ru: '2 дня' },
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
    id: 'grandpa-below',
    title: 'GRANDPA BELOW',
    name: { en: 'GRANDPA BELOW', ru: 'ДЕД ВНИЗУ' },
    logo: { en: 'media/grandpa-below/logo-en.webp', ru: 'media/grandpa-below/logo-ru.webp' },
    inside: { en: 'Inside GRANDPA BELOW', ru: 'Что внутри «Деда внизу»' },
    play: 'grandpa-below/',
    itch: 'https://velsimir.itch.io/grandpa-below',
    poster: 'media/grandpa-below/poster.jpg',
    video: 'media/grandpa-below/gameplay.mp4',
    pitch: {
      en: 'Pachinko that digs down. Pour balls into the pipes, press the button and watch them gnaw through sand, ice, lava and honeycomb. Kuzmich the mole is looking for his grandpa, who never came back from below.',
      ru: 'Пачинко, которое копает вниз. Насыпь шары в трубы, жми кнопку и смотри, как они грызут песок, лёд, лаву и соты. Крот Кузьмич ищет деда, который ушёл вниз и не вернулся.'
    },
    facts: {
      en: ['8 balls that merge into 15 new ones', '7 places, each with its own material', 'Desktop and phone, no install'],
      ru: ['8 шаров и 15 слияний', '7 мест, у каждого свой материал', 'Компьютер и телефон, без установки']
    },
    controls: {
      en: [['Click a pipe', 'pour in a ball, hold for more'], ['Ball card', 'choose which ball to pour'], ['Red button or Space', 'drop the balls'], ['Esc', 'pause']],
      ru: [['Клик по трубе', 'насыпать шар, держи - ещё'], ['Карточка шара', 'выбрать, какой сыпать'], ['Красная кнопка или пробел', 'пуск'], ['Esc', 'пауза']]
    },
    phone: { en: 'On a phone, everything is played with one finger, upright or sideways.', ru: 'На телефоне всё делается одним пальцем, держать можно и прямо, и боком.' },
    how: { en: 'How I made GRANDPA BELOW', ru: 'Как я сделал «Деда внизу»' },
    made: {
      time: { en: '3 days', ru: '3 дня' },
      before: { src: 'media/grandpa-below/before.jpg', en: 'Day one: big blocks', ru: 'Первый день: крупные блоки' },
      after: { src: 'media/grandpa-below/after.jpg', en: 'Day three: thousands of small crumbs', ru: 'Третий день: тысячи мелких крошек' },
      turned: {
        en: 'The turning point was the ground. Big blocks were dull to break. I asked for crumbs as small as pixels, and digging became the fun part: balls gnaw burrows, and anything left without support falls.',
        ru: 'Перелом случился с землёй. Крупные блоки было скучно ломать. Я попросил крошки мелкие, как пиксели, и копать стало приятно: шары грызут норы, а всё, что осталось без опоры, падает.'
      },
      me: {
        en: 'To send a pachinko machine underground with a limited supply of balls. I chose the slow pace, the pouring by pipe, the mole in a cage on chains and the feel of satisfying videos: kinetic sand, slime, crushed soap. I went through sketches of every material, ball, danger and button and kept what felt right.',
        ru: 'Отправить автомат пачинко под землю и дать мало шаров. Я выбрал медленный темп, насыпание по трубам, крота в клети на цепях и ощущение сатисфай-роликов: кинетический песок, слайм, крошка мыла. Смотрел наброски каждого материала, шара, опасности и кнопки и оставлял то, что нравилось.'
      },
      ai: {
        en: 'Wrote the code, the physics of the ground, the balance, the texts and the English version. All the art is drawn by code, and the sounds and music are made by a script.',
        ru: 'Написали код, физику земли, баланс, тексты и английскую версию. Вся графика нарисована кодом, а звуки и музыку собрал скрипт.'
      },
      test: {
        en: 'I played on a PC and on my phone and sent screenshots with notes. Bots played full dives to check the balance. Playtests with other people come next.',
        ru: 'Я играл на компьютере и телефоне и присылал скриншоты с правками. Боты проходили спуски целиком и проверяли баланс. Проверка на других игроках впереди.'
      },
      cut: {
        en: 'The slot machine that started the idea: it went to the backlog. Enemies and bosses too, because I am not sure the game needs them. Also the magnets in the factory walls and some of the objects on each layer, so you can read it at a glance.',
        ru: 'Игровой автомат, с которого всё началось: он отложен на потом. Врагов и боссов тоже: я не уверен, что они тут нужны. А ещё магниты в стенах завода и часть предметов на пластах, чтобы уровень читался сразу.'
      },
      tools: { en: 'Claude Code, Canvas 2D, WebGL, Playwright', ru: 'Claude Code, Canvas 2D, WebGL, Playwright' }
    },
    shots: [
      { src: 'media/grandpa-below/1.jpg', en: 'Bombs blow up the crust, ice cools the lava', ru: 'Бомбы рвут корку, лёд остужает лаву' },
      { src: 'media/grandpa-below/2.jpg', en: 'Touch a glowing thread, and it bursts like a fuse', ru: 'Задень светящуюся нить, и она лопнет, как фитиль' },
      { src: 'media/grandpa-below/3.jpg', en: 'Honeycombs hold frozen balls: break them out', ru: 'В сотах застыли шары: выбей их' },
      { src: 'media/grandpa-below/4.jpg', en: 'Between dives, upgrade balls and look at the next mountains', ru: 'Между спусками улучшай шары и смотри на следующие горы' }
    ]
  },
  {
    id: 'workshop',
    title: 'THE WORKSHOP',
    name: { en: 'THE WORKSHOP', ru: 'МАСТЕРСКАЯ' },
    logo: { en: 'media/workshop/logo-en.webp', ru: 'media/workshop/logo-ru.webp' },
    inside: { en: 'Inside THE WORKSHOP', ru: 'Что внутри «Мастерской»' },
    play: 'workshop/',
    itch: 'https://velsimir.itch.io/the-workshop',
    poster: 'media/workshop/poster.jpg',
    video: 'media/workshop/gameplay.mp4',
    pitch: {
      en: 'A calm game about five crafts. Restore a painting, sew a dress, bind a book, carve a print and repair a boot, doing every step by hand.',
      ru: 'Спокойная игра о пяти ремёслах. Отреставрируй картину, сшей сарафан, переплети книгу, вырежи гравюру и почини сапог - каждый шаг своими руками.'
    },
    facts: {
      en: ['5 crafts, 51 steps', 'Browser, no install', 'Desktop and phone'],
      ru: ['5 ремёсел, 51 этап', 'В браузере, без установки', 'Компьютер и телефон']
    },
    controls: {
      en: [['← →', 'change workplace'], ['Mouse', 'pick up a tool, hold to work'], ['Wheel', 'zoom'], ['Wheel button', 'hold to move the view']],
      ru: [['← →', 'сменить рабочее место'], ['Мышь', 'взять инструмент, зажать - работать'], ['Колесо', 'приблизить'], ['Кнопка колеса', 'зажать - сдвинуть вид']]
    },
    phone: {
      en: 'On a phone, work with one finger. Use two fingers to zoom and move the view.',
      ru: 'На телефоне работайте одним пальцем. Двумя можно приблизить и сдвинуть вид.'
    },
    how: { en: 'How I made THE WORKSHOP', ru: 'Как я сделал «Мастерскую»' },
    made: {
      time: { en: 'A little over 3 days', ru: 'Чуть больше 3 дней' },
      before: { src: 'media/workshop/before-room.jpg', en: 'A bright 3D room and a plain table', ru: 'Светлая 3D-комната и простой стол' },
      after: { src: 'media/workshop/after-room.jpg', en: 'A dark studio based on my photo references', ru: 'Тёмная студия по моим фото-образцам' },
      turned: {
        en: 'The turning point was control. The first version finished the work for the player and moved the camera, and it caused motion sickness. Now the camera stays still, tools follow only your hand, and you decide when a step is done.',
        ru: 'Перелом случился с управлением. Первая версия доделывала работу за игрока и сама двигала камеру, от этого укачивало. Теперь камера стоит на месте, инструмент идёт только за рукой, а закончить шаг решает сам игрок.'
      },
      me: {
        en: 'To turn seven short sketches into one workshop where each craft is done from start to finish. The main rule is mine: the game never does the work for you. So are the changing daylight, the sewing machine you guide by hand, two separate boards for a two-colour print, the dark studio and the arrow menu.',
        ru: 'Превратить семь коротких набросков в одну мастерскую, где каждое ремесло проходится целиком. Главное правило моё: игра ничего не делает за игрока. Ещё я придумал смену света в течение дня, шитьё, где ткань ведёшь сам, две доски для двухцветной гравюры, тёмную студию и меню стрелками.'
      },
      ai: {
        en: 'Studied craft videos and suggested the steps, then built the code, sound, light, texts and tests. They made 16 models in Blender and 5 in Meshy. The 2D art was made in Gemini from their prompts.',
        ru: 'Изучили ролики о ремёслах и предложили этапы, затем собрали код, звук, свет, тексты и тесты. Сделали 16 моделей в Blender и 5 в Meshy. 2D-арт создан в Gemini по их промптам.'
      },
      test: {
        en: 'I played all five crafts on a PC, tested the game on a Galaxy Z Fold 5, and sent notes with screenshots after each round. A bot played every craft from start to finish. Playtests with other people come next.',
        ru: 'Я играл во все пять дел на компьютере, проверял игру на Galaxy Z Fold 5 и после каждого круга писал правки со снимками экрана. Бот проходил каждое дело от начала до конца. Плейтесты с другими людьми впереди.'
      },
      cut: {
        en: 'Automatic finishing, because it took the work away from the player. Camera moves, because they caused motion sickness. My own idea of a greyed-out Done button, because it got in the way.',
        ru: 'Автоматическое доделывание: оно отнимало работу у игрока. Движение камеры: от него укачивало. Мою же идею с серой кнопкой «Готово»: она мешала.'
      },
      tools: { en: 'Claude Code, Three.js, Blender, Gemini, Meshy', ru: 'Claude Code, Three.js, Blender, Gemini, Meshy' }
    },
    shots: [
      { src: 'media/workshop/7-before-after.jpg', en: 'Clean an old painting, then pull the line back to compare', ru: 'Очистите старую картину и сравните, как было и как стало' },
      { src: 'media/workshop/2-print.jpg', en: 'Carve the board and peel off your print', ru: 'Вырежьте доску и снимите с неё отпечаток' },
      { src: 'media/workshop/4-boot.jpg', en: 'Clean and polish a worn boot', ru: 'Отмойте и начистите старый сапог' },
      { src: 'media/workshop/3-book.jpg', en: 'Bind an old book and press gold into the leather', ru: 'Переплетите старую книгу и вытисните золото на коже' }
    ]
  },
  {
    id: 'farlands',
    title: 'FARLANDS',
    name: { en: 'FARLANDS', ru: 'ТРИДЕВЯТЬ' },
    logo: { en: 'media/farlands/logo-en.webp', ru: 'media/farlands/logo-ru.webp' },
    inside: { en: 'Inside FARLANDS', ru: 'Что внутри «Тридевять»' },
    play: 'farlands/',
    itch: 'https://velsimir.itch.io/farlands',
    poster: 'media/farlands/poster.jpg',
    video: 'media/farlands/gameplay.mp4',
    pitch: {
      en: 'Lay tiles and grow a forest kingdom in the sky, with friends by link or against bots. The game is fully based on the rules of the board game Carcassonne and only shows how they can work on phones and PC. It is unofficial.',
      ru: 'Выкладывай плитки и строй лесное царство в небе: с друзьями по ссылке или против ботов. Игра полностью основана на правилах настольной игры «Каркассон» и служит только примером её интерпретации для телефонов и ПК. Она неофициальная.'
    },
    facts: {
      en: ['Online, 2-4 players, or bots', 'Six expansions to mix', 'Desktop and phone, no install'],
      ru: ['По сети на 2-4 игроков или с ботами', 'Шесть дополнений на выбор', 'Компьютер и телефон, без установки']
    },
    controls: {
      en: [['Drag', 'take a tile and place it'], ['Round arrow', 'turn the tile'], ['Click', 'pick a spot for a pawn'], ['Wheel', 'zoom the map']],
      ru: [['Тянуть', 'взять плитку и положить'], ['Круглая стрелка', 'повернуть плитку'], ['Клик', 'выбрать место фигурке'], ['Колесо', 'масштаб карты']]
    },
    phone: { en: 'On a phone, drag tiles with a finger and pinch to zoom.', ru: 'На телефоне тяните плитки пальцем, масштаб меняется щипком.' },
    how: { en: 'How I made FARLANDS', ru: 'Как я сделал «Тридевять»' },
    made: {
      time: { en: '2 days', ru: '2 дня' },
      before: { src: 'media/farlands/before.jpg', en: 'Day one: a sketch of the style I picked out of six', ru: 'Первый день: эскиз стиля, который я выбрал из шести' },
      after: { src: 'media/farlands/2.jpg', en: 'Day two: a forest kingdom where every player has an animal', ru: 'Второй день: лесное царство, где у каждого игрока свой зверь' },
      turned: {
        en: 'The turning point was the finished city. At first points were just added to a number. Now the camera pulls back, the tiles jump, and the points fly to the players.',
        ru: 'Перелом случился с достроенным городом. Сначала к числу просто прибавлялись очки. Теперь камера отъезжает, плитки подпрыгивают, а очки разлетаются по игрокам.'
      },
      me: {
        en: 'To bring a tile-laying board game to the browser. A tile stays plain until you place it, then houses and bushes grow on it. You take tiles from the stack yourself, the little workers live on the map, and on a phone all buttons sit at the edges.',
        ru: 'Перенести настольную игру с плитками в браузер. Плитка простая, пока её не положишь, а на карте на ней вырастают дома и кусты. Плитки игрок берёт из стопки сам, фигурки живут на карте, а на телефоне все кнопки убраны к краям.'
      },
      ai: {
        en: 'Wrote the rules, bots, multiplayer, tutorial, sounds, texts and tests. They built the 3D models in Blender with a script, using reference pictures made in Gemini.',
        ru: 'Написали правила, ботов, мультиплеер, обучение, звуки, тексты и тесты. 3D-модели собрали скриптом в Blender по образцам из Gemini.'
      },
      test: {
        en: 'Three browsers played full matches, and a test compared the map on all screens after every turn.',
        ru: 'Три браузера проходили партии до конца, а тест сверял карту на всех экранах после каждого хода.'
      },
      cut: {
        en: 'The river expansion. Also the numbers that told you in advance how many points a pawn would bring: now points appear only when something is finished.',
        ru: 'Дополнение с рекой. И числа, которые заранее показывали, сколько очков принесёт фигурка: теперь очки появляются, только когда что-то достроено.'
      },
      tools: { en: 'Claude Code, Three.js, PurrNet Cheetah, Blender, Gemini, Playwright', ru: 'Claude Code, Three.js, PurrNet Cheetah, Blender, Gemini, Playwright' }
    },
    shots: [
      { src: 'media/farlands/1.jpg', en: 'The game shows what a tile will finish before you place it', ru: 'Игра заранее показывает, что достроит плитка' },
      { src: 'media/farlands/2.jpg', en: 'Close the wall, and the city is finished', ru: 'Замкните стену, и город достроен' },
      { src: 'media/farlands/3.jpg', en: 'Houses take the colours of the animal that holds the city', ru: 'Дома окрашены в цвета зверя, который держит город' },
      { src: 'media/farlands/4.jpg', en: 'Turn on any mix of six expansions', ru: 'Включайте любые из шести дополнений' }
    ]
  },
  {
    id: 'triodomino',
    title: 'TRIODOMINO',
    name: { en: 'TRIODOMINO', ru: 'ТРИОДОМИНО' },
    logo: { en: 'media/triodomino/logo-en.webp', ru: 'media/triodomino/logo-ru.webp' },
    inside: { en: 'Inside TRIODOMINO', ru: 'Что внутри «Триодомино»' },
    play: 'triodomino/',
    itch: 'https://velsimir.itch.io/triodomino',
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
      time: { en: 'A quick prototype', ru: 'Быстрый прототип' },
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
  },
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
