import type { GameSession, Round, RoundScore } from '../types/game';
import { checkWinCondition, getSortedPlayers, shouldAdvanceRound } from '../utils/scoring';
import { getScoringProfile } from './scoringProfile';

function dropTrailingEmptyRound(rounds: Round[]): Round[] {
  const last = rounds[rounds.length - 1];
  if (!last || Object.keys(last.scores).length > 0) {
    return rounds;
  }
  return rounds.slice(0, -1);
}

function complete(game: GameSession, winnerId?: string): GameSession {
  return { ...game, rounds: dropTrailingEmptyRound(game.rounds), status: 'COMPLETED', winnerId };
}

export function finishManually(game: GameSession) {
  const winnerId =
    getScoringProfile(game.presetId).manualWinner === 'leader'
      ? getSortedPlayers(game)[0]?.id
      : checkWinCondition(game).winnerId || game.winnerId;
  return complete(game, winnerId);
}

export function applyScore(activeGame: GameSession, score: RoundScore, timestamp: string) {
  const currentRounds = [...activeGame.rounds];
  if (currentRounds.length === 0) {
    currentRounds.push({
      roundNumber: 1,
      timestamp: timestamp,
      scores: {},
    });
  }

  const latestRoundIdx = currentRounds.length - 1;
  const latestRound = { ...currentRounds[latestRoundIdx] };
  const updatedScores = { ...latestRound.scores, [score.playerId]: score };
  latestRound.scores = updatedScores;
  currentRounds[latestRoundIdx] = latestRound;

  if (shouldAdvanceRound(activeGame, updatedScores)) {
    currentRounds.push({
      roundNumber: latestRound.roundNumber + 1,
      timestamp: timestamp,
      scores: {},
    });
  }

  const updatedGame: GameSession = {
    ...activeGame,
    rounds: currentRounds,
    updatedAt: timestamp,
  };

  const winResult = checkWinCondition(updatedGame);
  return {
    updatedGame,
    roundNumber: latestRound.roundNumber,
    winResult,
    completedGame: winResult.hasWinner ? complete(updatedGame, winResult.winnerId) : undefined,
  };
}
