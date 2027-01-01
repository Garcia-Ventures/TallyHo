import { expect, it } from 'vitest';

import type { GameSession } from '../types/game';
import { getMatchSummary } from './selectors';

const game: GameSession = {
  id: '1',
  name: 'Match',
  createdAt: '',
  updatedAt: '',
  status: 'COMPLETED',
  scoringMode: 'RACE_HIGH',
  roundScoringType: 'EVERY_PLAYER',
  players: ['a', 'b'].map((id) => ({ id, name: id, initials: id, color: '' })),
  rounds: [{ roundNumber: 1, timestamp: '', scores: { a: { playerId: 'a', points: -2 } } }],
};
it('honors a recorded result even when scores disagree or a player is missing', () => {
  expect(getMatchSummary({ ...game, winnerId: 'a' }).winner?.id).toBe('a');
  expect(getMatchSummary({ ...game, winnerId: 'missing' }).winner).toBeUndefined();
});
it('ranks unrecorded results by mode and preserves player order for ties', () => {
  expect(getMatchSummary(game)).toMatchObject({ winner: { id: 'b' }, totals: { a: -2, b: 0 } });
  expect(getMatchSummary({ ...game, scoringMode: 'RACE_LOW' }).winner?.id).toBe('a');
  expect(getMatchSummary({ ...game, rounds: [] }).winner?.id).toBe('a');
  expect(getMatchSummary({ ...game, players: [] }).winner).toBeUndefined();
});
