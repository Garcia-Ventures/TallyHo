import { guide } from '../guides/hearts';
import type { GamePreset } from '../types';
export const hearts: GamePreset = {
  guide,
  category: 'Cards',
  id: 'hearts',
  name: 'Hearts',
  description: 'Avoid penalty hearts & Queen of Spades. Lowest total score wins.',
  icon: '♥️',
  scoringMode: 'RACE_LOW',
  roundScoringType: 'EVERY_PLAYER',
  defaultTargetScore: 100,
  badgeText: 'Lowest Score Wins',
};
