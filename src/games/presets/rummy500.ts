import type { GamePreset } from '../types';
export const rummy500: GamePreset = {
  id: 'rummy',
  name: 'Rummy 500',
  description: 'First to reach 500 points across melds & tricks. Every player scores each round.',
  icon: '🃏',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'EVERY_PLAYER',
  defaultTargetScore: 500,
  badgeText: 'First to 500',
};
