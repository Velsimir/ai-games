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
    shots: [
      { src: 'media/damka/1.jpg', en: 'Every piece you jump over joins your stack', ru: 'Каждая съеденная фигура ложится в стопку' },
      { src: 'media/damka/2.jpg', en: 'The stack is your ammo and your health', ru: 'Стопка — это и патроны, и жизни' },
      { src: 'media/damka/3.jpg', en: 'Every boss attacks its own way: the knight lands right on the board', ru: 'Каждый босс бьёт по-своему: конь прыгает прямо на доску' },
      { src: 'media/damka/4.jpg', en: 'Then they shatter into real pieces', ru: 'А потом разлетаются на куски' }
    ]
  }
];
