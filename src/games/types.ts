import type { ScoringMode, RoundScoringType } from '../types/game';

export interface ScoringProfile {
  modeOnCreate: 'setup' | 'preset';
  manualWinner: 'target' | 'leader';
  playerSelection: 'rotate' | 'retain';
  playTitle: string;
  playerLabel: string;
  instructions?: string;
}

export const GAME_CATEGORIES = ['Cards', 'Dice', 'Tiles', 'Custom'] as const;
export type GameCategory = (typeof GAME_CATEGORIES)[number];

export interface GamePreset {
  category: GameCategory;
  guide?: GameGuide;
  aliases?: readonly string[];
  scoringProfile?: ScoringProfile;
  id: string;
  name: string;
  description: string;
  icon: string;
  scoringMode: ScoringMode;
  roundScoringType: RoundScoringType;
  defaultTargetScore?: number;
  badgeText: string;
}

export interface GameGuide {
  setup: string;
  play: string;
  scoring: string;
  example: string;
  finish: string;
  tip?: string;
  source: { kind: 'publisher' | 'reference'; name: string; url: string };
}
