import { guide } from '../guides/pigs';
import type { GamePreset } from '../types';
export const pigs: GamePreset = {
  guide,
  category: 'Dice',
  aliases: ['Pass the Pig', 'Pigs'],
  id: 'pigs',
  name: 'Pass the Pigs',
  description: 'Roll for points or bank your turn before you lose it. First to 100 wins.',
  icon: '🐖',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'SINGLE_WINNER',
  defaultTargetScore: 100,
  badgeText: 'Race to 100',
};
