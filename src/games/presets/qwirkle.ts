import { guide } from '../guides/qwirkle';
import type { GamePreset } from '../types';
export const qwirkle: GamePreset = {
  guide,
  category: 'Tiles',
  id: 'qwirkle',
  name: 'Qwirkle',
  description: 'Build intersecting lines by color or shape. Finish a line of six for a bonus.',
  icon: '🟧',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'EVERY_PLAYER',
  defaultTargetScore: 300,
  badgeText: 'Target 300',
};
