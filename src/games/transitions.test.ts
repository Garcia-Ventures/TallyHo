import { it, expect } from 'vitest';

import type { GameSession } from '../types/game';
import { applyScore, finishManually } from './transitions';

const game: GameSession = {
  id: '1',
  name: 'Match',
  createdAt: '',
  updatedAt: '',
  status: 'ACTIVE',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'EVERY_PLAYER',
  players: ['a', 'b'].map((id) => ({ id, name: id, initials: id, color: '' })),
  rounds: [],
};
const score = { playerId: 'b', points: 5 };
it('replaces a score without mutating the earlier round and advances after both players', () => {
  const first = applyScore(game, score, 'first').updatedGame;
  const edited = applyScore(first, { ...score, points: -1 }, 'edit').updatedGame;
  expect(game.rounds).toEqual([]);
  expect(first.rounds[0].scores.b.points).toBe(5);
  expect(edited.rounds).toHaveLength(1);
  const next = applyScore(edited, { playerId: 'a', points: 0 }, 'next').updatedGame;
  expect(next.rounds[1]).toEqual({ roundNumber: 2, timestamp: 'next', scores: {} });
  expect(finishManually(next).rounds).toEqual([next.rounds[0]]);
});
it('checks the target even during an incomplete round', () => {
  expect(applyScore({ ...game, targetScore: 5 }, score, 'now').completedGame).toMatchObject({
    winnerId: 'b',
    status: 'COMPLETED',
    updatedAt: 'now',
  });
});
it('keeps the new round only on the active snapshot and resolves manual Uno by rank', () => {
  const { updatedGame, completedGame } = applyScore(
    { ...game, presetId: 'uno', targetScore: 5, roundScoringType: 'SINGLE_WINNER' },
    score,
    'now',
  );
  expect(updatedGame.rounds).toHaveLength(2);
  expect(completedGame?.rounds).toHaveLength(1);
  expect(finishManually({ ...updatedGame, targetScore: 500 }).winnerId).toBe('b');
});
