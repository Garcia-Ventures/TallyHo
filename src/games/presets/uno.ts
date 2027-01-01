import type { GamePreset } from '../types';
export const uno: GamePreset = {
  id: 'uno',
  name: 'Uno',
  description: 'The round winner collects the points from everyone else’s remaining cards. First to 500 wins.',
  icon: '🎴',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'SINGLE_WINNER',
  defaultTargetScore: 500,
  badgeText: 'First to 500',
};
