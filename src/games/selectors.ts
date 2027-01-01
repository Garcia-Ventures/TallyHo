import type { GameSession } from '../types/game';
import { calculatePlayerTotals, getSortedPlayers } from '../utils/scoring';

export function getMatchSummary(game: GameSession) {
  const totals = calculatePlayerTotals(game);
  const winner = game.winnerId
    ? game.players.find((player) => player.id === game.winnerId)
    : getSortedPlayers(game, totals)[0];
  return { game, totals, winner };
}
