import type { GamePreset } from '../types';
export const pigs: GamePreset = {
  category: 'Dice',
  aliases: ['Pass the Pig', 'Pigs'],
  id: 'pigs',
  name: 'Pass the Pigs',
  description: 'Push your luck! Winner of each pig roll turn logs points.',
  icon: '🐖',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'SINGLE_WINNER',
  defaultTargetScore: 100,
  badgeText: 'Race to 100',
};
