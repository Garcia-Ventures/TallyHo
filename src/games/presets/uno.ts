import { guide } from '../guides/uno';
import type { GamePreset } from '../types';
export const uno: GamePreset = {
  guide,
  category: 'Cards',
  id: 'uno',
  scoringProfile: {
    // Legacy rematches may supply the old low-score mode.
    modeOnCreate: 'preset',
    manualWinner: 'leader',
    playerSelection: 'retain',
    playTitle: 'Uno Play Mode',
    playerLabel: 'Round winner',
    instructions: 'Select the round winner and enter the combined value of all opponents’ remaining cards.',
  },
  name: 'Uno',
  description: 'The round winner collects the points from everyone else’s remaining cards. First to 500 wins.',
  icon: '🎴',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'SINGLE_WINNER',
  defaultTargetScore: 500,
  badgeText: 'First to 500',
};
