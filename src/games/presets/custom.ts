import type { GamePreset } from '../types';
export const custom: GamePreset = {
  category: 'Custom',
  aliases: ['House Rules'],
  id: 'custom',
  name: 'Custom Game',
  description: 'Configure custom scoring modes, win conditions, and round rules.',
  icon: '✏️',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'EVERY_PLAYER',
  defaultTargetScore: 100,
  badgeText: 'Flexible Rules',
};
