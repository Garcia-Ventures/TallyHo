import type { GameSession, Player } from '../types/game';
import { PLAYER_COLORS } from '../types/game';
import type { GamePreset } from './types';

export type GameSetup = Pick<
  GameSession,
  'name' | 'presetId' | 'scoringMode' | 'roundScoringType' | 'targetScore' | 'players'
>;

export interface SetupDraft {
  preset: GamePreset | null;
  matchName: string;
  targetScoreStr: string;
  players: Player[];
  newPlayerName: string;
}

export function createDraft(preset: GamePreset | null): SetupDraft {
  return {
    preset,
    matchName: preset?.name || 'Friday Game Night',
    targetScoreStr: String(preset?.defaultTargetScore ?? 100),
    newPlayerName: '',
    players: [
      { id: 'p1', name: 'Player 1', initials: 'P1', color: PLAYER_COLORS[0].hex },
      { id: 'p2', name: 'Player 2', initials: 'P2', color: PLAYER_COLORS[1].hex },
    ],
  };
}

export function selectPreset(draft: SetupDraft, preset: GamePreset): SetupDraft {
  return {
    ...draft,
    preset,
    matchName: preset.name,
    targetScoreStr: String(preset.defaultTargetScore ?? draft.targetScoreStr),
  };
}

export function validateDraft({ players, newPlayerName, targetScoreStr }: SetupDraft, library: Player[]) {
  const rosterNames = new Set(players.map((player) => player.name.toLowerCase()));
  const available = library.filter((player) => !rosterNames.has(player.name.toLowerCase()));
  const name = newPlayerName.trim();
  const duplicate = rosterNames.has(name.toLowerCase());
  const target = targetScoreStr.trim();
  const targetScore = target ? Number(target) : undefined;
  const invalidTarget =
    targetScore !== undefined && (!/^\d+$/.test(target) || !Number.isSafeInteger(targetScore) || targetScore < 1);
  const canStart = !invalidTarget && !duplicate && (players.length > 0 || Boolean(name));

  return { available, name, duplicate, targetScore, invalidTarget, canStart };
}

export function addToRoster(draft: SetupDraft, player: Player): SetupDraft {
  if (draft.players.some((entry) => entry.id === player.id || entry.name.toLowerCase() === player.name.toLowerCase()))
    return draft;
  return {
    ...draft,
    players: [...draft.players, player],
    newPlayerName: player.name.toLowerCase() === draft.newPlayerName.trim().toLowerCase() ? '' : draft.newPlayerName,
  };
}

export function addPendingPlayer(draft: SetupDraft, library: Player[], createId: () => string): SetupDraft {
  return appendPending(draft, validateDraft(draft, library), createId);
}

function appendPending(
  draft: SetupDraft,
  { name, duplicate, available }: ReturnType<typeof validateDraft>,
  createId: () => string,
): SetupDraft {
  if (!name || duplicate) return draft;
  const saved = available.find((player) => player.name.toLowerCase() === name.toLowerCase());
  return addToRoster(
    draft,
    saved ?? {
      id: createId(),
      name,
      initials: name.slice(0, 2).toUpperCase(),
      color: PLAYER_COLORS[draft.players.length % PLAYER_COLORS.length].hex,
    },
  );
}

export function buildGameSetup(draft: SetupDraft, library: Player[], createId: () => string): GameSetup | null {
  const validation = validateDraft(draft, library);
  const { canStart, targetScore } = validation;
  if (!canStart) return null;
  const { preset, players, matchName } = appendPending(draft, validation, createId);
  return {
    name: matchName.trim() || 'Game Night',
    presetId: preset?.id,
    scoringMode: preset?.scoringMode ?? 'RACE_HIGH',
    roundScoringType: preset?.roundScoringType ?? 'EVERY_PLAYER',
    targetScore,
    players,
  };
}
