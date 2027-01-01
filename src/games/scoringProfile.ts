import type { GameSession, ScoringMode } from '../types/game';
import { findGamePreset } from './catalog';
import type { ScoringProfile } from './types';

const standard: ScoringProfile = {
  modeOnCreate: 'setup',
  manualWinner: 'target',
  playerSelection: 'rotate',
  playTitle: 'Turn-by-Turn Play Mode',
  playerLabel: 'Logging score for:',
};

export function getScoringProfile(presetId?: string): ScoringProfile {
  return findGamePreset(presetId)?.scoringProfile ?? standard;
}

export function resolveCreationMode(setup: Pick<GameSession, 'presetId' | 'scoringMode'>): ScoringMode {
  const preset = findGamePreset(setup.presetId);
  return preset?.scoringProfile?.modeOnCreate === 'preset' ? preset.scoringMode : setup.scoringMode;
}
