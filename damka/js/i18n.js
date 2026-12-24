const RU = {
  title: 'Дамка', boss: 'Босс', tempo: 'темп в конце', best: 'рекорд', pause: 'Пауза', resume: 'Продолжить', again: 'Заново', relearn: 'Обучение заново', relearnDone: 'Обучение начнётся со следующего забега', tap: 'Ещё раз', start: 'Свайпни, чтобы начать', startKey: 'Жми ← или →, чтобы начать', record: 'Новый рекорд!', time: 'время', score: 'счёт', bosses: 'разбито боссов', taken: 'съедено фигур', streak: 'лучшая серия', full: 'башня полна', shield: 'щит!', shieldBreak: 'Щит пал!', broken: 'Разбит!', crack2: 'Диски бьют ×2!', crack3: 'Диски бьют ×3!', rage: 'Босс в ярости!', rageMore: 'Ещё злее!', now: 'Теперь ты!', look: 'Смотри', sound: 'Звук', lang: 'EN', king: 'Дамка!',
  boss_pawn: 'Пешка-великан', boss_rook: 'Ладья', boss_bishop: 'Слон', boss_knight: 'Конь', boss_queen: 'Ферзь',
  l_move: 'Свайпни — шашка сменит сторону', l_capture: 'Поверни на фигуру и съешь её: плюс диск', l_shoot: 'Зажми и держи: диски летят в босса', l_release: 'Доска рушится! Отпусти палец', l_volley: 'Цифра — через сколько ходов удар. Уходи', l_bonus: 'Клетка ×3! Зажми, чтобы встать и стрелять', l_pawn: 'Злая пешка бьёт красные клетки. Обойди', l_stamp: 'Конь прыгнет сюда через столько ходов. Уходи', l_hole: 'Дыра! Сверни в сторону', l_shield: 'Щит босса держат пешки. Съешь одну', l_wall: 'За фигурой ладья: не перепрыгнуть. Сверни',
  k_shoot: 'Зажми пробел', k_release: 'Отпусти пробел',
  d_collapse: 'Доска ушла из-под ног', d_volley: 'Попал под удар босса', d_wall: 'Ударился в заслон', d_hole: 'Упал в дыру', d_pawn: 'Побила злая пешка', d_stamp: 'Раздавил конь'
};
const EN = {
  title: 'Damka', boss: 'Boss', tempo: 'final tempo', best: 'best', pause: 'Paused', resume: 'Resume', again: 'Restart', relearn: 'Replay tutorial', relearnDone: 'Tutorial starts with your next run', tap: 'Play again', start: 'Swipe to start', startKey: 'Press ← or → to start', record: 'New best!', time: 'time', score: 'score', bosses: 'bosses smashed', taken: 'pieces taken', streak: 'best streak', full: 'tower full', shield: 'shield!', shieldBreak: 'Shield down!', broken: 'Shattered!', crack2: 'Discs hit ×2!', crack3: 'Discs hit ×3!', rage: 'The boss is furious!', rageMore: 'Even angrier!', now: 'Your turn!', look: 'Watch', sound: 'Sound', lang: 'RU', king: 'King!',
  boss_pawn: 'Giant Pawn', boss_rook: 'Rook', boss_bishop: 'Bishop', boss_knight: 'Knight', boss_queen: 'Queen',
  l_move: 'Swipe to switch sides', l_capture: 'Turn into the piece to take it: plus one disc', l_shoot: 'Press and hold to fire discs at the boss', l_release: 'The board is falling! Let go', l_volley: 'The number is moves until the strike. Move away', l_bonus: 'A ×3 tile! Hold to stop there and fire', l_pawn: 'Angry pawns hit the red tiles. Go around', l_stamp: 'The Knight lands here in that many moves. Move away', l_hole: 'A hole! Turn aside', l_shield: 'Pawns hold the boss shield. Take one', l_wall: 'A rook stands behind: no room to land. Turn',
  k_shoot: 'Hold Space', k_release: 'Release Space',
  d_collapse: 'The board fell away', d_volley: 'Hit by the boss', d_wall: 'Ran into a wall', d_hole: 'Fell into a hole', d_pawn: 'Beaten by an angry pawn', d_stamp: 'Crushed by the Knight'
};
let lang = 'en';
try { lang = localStorage.getItem('damka.lang') || ''; } catch { lang = ''; }
if (lang !== 'ru' && lang !== 'en') lang = (navigator.language || 'en').toLowerCase().startsWith('ru') ? 'ru' : 'en';
export const t = (k) => (lang === 'ru' ? RU : EN)[k] ?? k;
export const getLang = () => lang;
export const setLang = (l) => { lang = l; document.documentElement.lang = l; try { localStorage.setItem('damka.lang', l); } catch { return; } };
