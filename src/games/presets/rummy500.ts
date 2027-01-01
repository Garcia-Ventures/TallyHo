import { guide } from '../guides/rummy500';
import type { GamePreset } from '../types';
export const rummy500: GamePreset = {
  guide,
  category: 'Cards',
  aliases: ['500 Rummy', '500 Rum'],
  id: 'rummy',
  name: 'Rummy 500',
  description: 'Build sets and runs. Score the cards you play and subtract those left in hand.',
  icon: '🃏',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'EVERY_PLAYER',
  defaultTargetScore: 500,
  badgeText: 'First to 500',
};
