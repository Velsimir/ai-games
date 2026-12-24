export const CFG = {
  hopSlow: 0.41, hopFast: 0.215, crouch: 0.14, captureStretch: 1.3,
  heatStart: 0.04, heatCapture: 0.014, heatLoss: 0.7, heatFloorPerBoss: 0.09, heatFloorMax: 0.6,
  maxDiscs: 10, fireGap: 0.15, fireGapLesson: 0.32, shotTime: 0.36,
  holdDelay: 0.17, swipePx: 24,
  collapseRows: 3.2, collapseTime: 2.5, collapseLessonBoost: 1.5, collapseRecover: 2.6,
  warnTime: 1.25, warnMoves: [3, 5], crossTime: 0.4, stampStay: 1.5, invulnerable: 1.0,
  kingTime: 4, kingHop: 0.42, kingReach: 3, kingDiscs: 4,
  swap: 3, swapDelay: 0.5, swapTurn: 2,
  crackAt: [34, 44], rageAt: 55, rageFirst: 90, rageStep: 12,
  asideFrom: 11.5, asideTo: 17,
  bonusFrom: 5, bonusMult: 3, bonusCooldown: 3.5, bonusMissed: 1.2, bonusGrace: 0.32, holdDelayGold: 0.09, stampMult: 2,
  shieldEvery: 13,
  lessonSpeed: 0.05, lessonIn: 0.3, lessonOut: 0.25, lessonHint: 3, lessonGap: 8, lessonGapFirst: 2.5, lessonGapGoal: 1.9, lessonGapSolo: 0.9,
  overMax: 3, overLeft: 5, nagWords: 5,
  attackEvery: 2.6
};
export const BOSSES = [
  { t: 'pawn', hp: 18, size: 9.9 },
  { t: 'rook', hp: 48, size: 9.6 },
  { t: 'bishop', hp: 74, size: 7.7 },
  { t: 'knight', hp: 88, size: 8.4 },
  { t: 'queen', hp: 100, size: 7 }
];
export const bossOf = (n) => BOSSES[(n - 1) % BOSSES.length];
export const bossHp = (n) => (n <= BOSSES.length ? BOSSES[n - 1].hp : Math.round(BOSSES[4].hp * Math.pow(1.04, n - 5)));
export const LESSONS = [
  { id: 'move', boss: 1 }, { id: 'capture', boss: 1 }, { id: 'shoot', boss: 1 }, { id: 'release', boss: 1 }, { id: 'full', boss: 1 },
  { id: 'volley', boss: 2 }, { id: 'bonus', boss: 2 },
  { id: 'pawn', boss: 3 },
  { id: 'stamp', boss: 4 }, { id: 'hole', boss: 4 },
  { id: 'shield', boss: 5 }, { id: 'wall', boss: 5 }
];
export const lessonBoss = Object.fromEntries(LESSONS.map((l) => [l.id, l.boss]));
