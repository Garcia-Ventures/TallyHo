import type { ScoringMode, RoundScoringType } from '../types/game';
export interface GamePreset {
  id: string;
  name: string;
  description: string;
  icon: string;
  scoringMode: ScoringMode;
  roundScoringType: RoundScoringType;
  defaultTargetScore?: number;
  badgeText: string;
}
