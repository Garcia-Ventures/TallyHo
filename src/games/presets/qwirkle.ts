import type { GamePreset } from '../types';
export const qwirkle: GamePreset = {
  category: 'Tiles',
  id: 'qwirkle',
  name: 'Qwirkle',
  description: 'Match colors and shapes. Every player logs tile points each round.',
  icon: '🟧',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'EVERY_PLAYER',
  defaultTargetScore: 300,
  badgeText: 'Target 300',
};
