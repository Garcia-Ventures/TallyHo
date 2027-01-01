import { PALETTE } from '../constants/colors';

export type ScoringMode = 'RACE_HIGH' | 'RACE_LOW';
export type RoundScoringType = 'EVERY_PLAYER' | 'SINGLE_WINNER';

export type { GamePreset } from '../games/types';
export { GAME_PRESETS } from '../games/catalog';
export interface Player {
  id: string;
  name: string;
  color: string;
  avatar?: string;
  initials: string;
}

export interface RoundScore {
  playerId: string;
  points: number;
  bonusPoints?: number;
  penaltyPoints?: number;
  note?: string;
}

export interface Round {
  roundNumber: number;
  timestamp: string;
  scores: Record<string, RoundScore>; // Keyed by playerId
}

export interface GameSession {
  id: string;
  name: string;
  presetId?: string;
  scoringMode: ScoringMode;
  roundScoringType: RoundScoringType;
  targetScore?: number;
  players: Player[];
  rounds: Round[];
  status: 'ACTIVE' | 'COMPLETED';
  createdAt: string;
  updatedAt: string;
  winnerId?: string;
}

export interface GameHighlight {
  title: string;
  playerName: string;
  playerColor: string;
  description: string;
  badge: string;
}

export interface UserSettings {
  themeMode: 'system' | 'light' | 'dark';
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  paperGridTexture: boolean;
  isAdFree?: boolean;
  isAdBlocked?: boolean;
}

export const DEFAULT_USER_SETTINGS: UserSettings = {
  themeMode: 'system',
  soundEnabled: true,
  hapticsEnabled: true,
  paperGridTexture: true,
  isAdFree: false,
  isAdBlocked: false,
};

export const PLAYER_COLORS = [
  { name: 'Mustard', hex: PALETTE.chip.mustard, bg: 'bg-chip-mustard', text: 'text-chip-mustard' },
  { name: 'Sage', hex: PALETTE.chip.sage, bg: 'bg-chip-sage', text: 'text-chip-sage' },
  { name: 'Terracotta', hex: PALETTE.chip.terracotta, bg: 'bg-chip-terracotta', text: 'text-chip-terracotta' },
  { name: 'Navy', hex: PALETTE.chip.navy, bg: 'bg-chip-navy', text: 'text-chip-navy' },
  { name: 'Purple', hex: PALETTE.chip.purple, bg: 'bg-chip-purple', text: 'text-chip-purple' },
  { name: 'Rose', hex: PALETTE.chip.rose, bg: 'bg-chip-rose', text: 'text-chip-rose' },
];
