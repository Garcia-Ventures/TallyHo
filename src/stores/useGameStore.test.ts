import { beforeEach, describe, expect, it, vi } from 'vitest';

import { storage } from '../services/storage';
import { GAME_PRESETS } from '../types/game';
import { calculatePlayerTotals } from '../utils/scoring';
import { useGameStore } from './useGameStore';

describe('useGameStore', () => {
  beforeEach(() => {
    storage.clearAll();
    useGameStore.setState({
      activeGame: null,
      matchHistory: [],
      isPlayMode: false,
    });
  });

  const uno = GAME_PRESETS.find((preset) => preset.id === 'uno')!;
  const setup = {
    name: uno.name,
    presetId: uno.id,
    scoringMode: uno.scoringMode,
    roundScoringType: uno.roundScoringType,
    targetScore: uno.defaultTargetScore,
    players: [
      { id: 'a', name: 'Alice', initials: 'A', color: '#E5A93C' },
      { id: 'b', name: 'Bob', initials: 'B', color: '#6A9C78' },
    ],
  };

  it.each([
    [499, 1],
    [480, 55],
  ])('awards Uno to Bob after %i plus %i points', (first, last) => {
    expect(uno.scoringMode).toBe('RACE_HIGH');
    expect(uno.defaultTargetScore).toBe(500);
    const store = useGameStore.getState();
    store.createGame(setup);
    store.submitRoundScore({ playerId: 'a', points: 75 });
    expect(store.submitRoundScore({ playerId: 'b', points: first }).hasWinner).toBe(false);
    expect(store.submitRoundScore({ playerId: 'b', points: last })).toEqual({ hasWinner: true, winnerId: 'b' });
    const game = useGameStore.getState().activeGame!;
    expect(game.rounds).toHaveLength(3);
    expect(calculatePlayerTotals(game)).toEqual({ a: 75, b: first + last });
    expect(game.winnerId).toBe('b');
  });

  it('uses high scores for legacy Uno rematches and keeps Hearts low', () => {
    const store = useGameStore.getState();
    store.createGame({ ...setup, scoringMode: 'RACE_LOW' });
    store.submitRoundScore({ playerId: 'b', points: 75 });
    store.endMatchManually();
    expect(useGameStore.getState().activeGame?.winnerId).toBe('b');
    const hearts = GAME_PRESETS.find((preset) => preset.id === 'hearts')!;
    store.createGame({ ...setup, presetId: hearts.id, scoringMode: hearts.scoringMode });
    expect(useGameStore.getState().activeGame?.scoringMode).toBe('RACE_LOW');
  });

  it('creates a new game session on the scoreboard (not play mode)', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Test Uno Match',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'SINGLE_WINNER',
      targetScore: 500,
      players: [
        { id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' },
        { id: 'p2', name: 'Noah', initials: 'N', color: '#6A9C78' },
      ],
    });

    const active = useGameStore.getState().activeGame;
    expect(active).not.toBeNull();
    expect(active?.name).toBe('Test Uno Match');
    expect(active?.players.length).toBe(2);
    expect(active?.rounds.length).toBe(1);
    expect(active?.id.startsWith('game_')).toBe(true);
    expect(useGameStore.getState().isPlayMode).toBe(false);
  });

  it('loads initial data from storage when active game exists', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Persisted Game',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'EVERY_PLAYER',
      players: [{ id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' }],
    });

    // Reset store in-memory state
    useGameStore.setState({ activeGame: null, matchHistory: [] });
    expect(useGameStore.getState().activeGame).toBeNull();

    // Call loadInitialData
    useGameStore.getState().loadInitialData();
    expect(useGameStore.getState().activeGame?.name).toBe('Persisted Game');
  });

  it('submits round score and advances round automatically in SINGLE_WINNER mode', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Single Winner Match',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'SINGLE_WINNER',
      targetScore: 200,
      players: [
        { id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' },
        { id: 'p2', name: 'Noah', initials: 'N', color: '#6A9C78' },
      ],
    });

    const result = store.submitRoundScore({
      playerId: 'p1',
      points: 50,
    });

    expect(result.hasWinner).toBe(false);
    const active = useGameStore.getState().activeGame;
    // In SINGLE_WINNER, submitting advances to round 2
    expect(active?.rounds.length).toBe(2);
    expect(active?.rounds[0].scores['p1'].points).toBe(50);
  });

  it('submits round score and detects win condition in RACE_HIGH', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Quick Race',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'SINGLE_WINNER',
      targetScore: 50,
      players: [
        { id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' },
        { id: 'p2', name: 'Noah', initials: 'N', color: '#6A9C78' },
      ],
    });

    const result = store.submitRoundScore({
      playerId: 'p1',
      points: 60,
    });

    expect(result.hasWinner).toBe(true);
    expect(result.winnerId).toBe('p1');
    expect(useGameStore.getState().activeGame?.status).toBe('COMPLETED');
    expect(useGameStore.getState().activeGame?.rounds.length).toBe(1);
    expect(useGameStore.getState().matchHistory.length).toBe(1);
  });

  it('returns false when submitRoundScore is called without an active game', () => {
    useGameStore.setState({ activeGame: null });
    const result = useGameStore.getState().submitRoundScore({
      playerId: 'p1',
      points: 10,
    });
    expect(result.hasWinner).toBe(false);
    expect(result.winnerId).toBe('');
  });

  it('handles submitRoundScore when activeGame rounds array is empty', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Empty Rounds Game',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'EVERY_PLAYER',
      players: [{ id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' }],
    });

    // Artificially clear rounds
    const current = useGameStore.getState().activeGame;
    expect(current).toBeDefined();
    if (!current) {
      throw new Error('expected activeGame to be set');
    }
    useGameStore.setState({ activeGame: { ...current, rounds: [] } });

    const result = store.submitRoundScore({ playerId: 'p1', points: 20 });
    expect(result.hasWinner).toBe(false);
    expect(useGameStore.getState().activeGame?.rounds.length).toBe(2);
  });

  it('reorders players and persists to storage', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Reorder Game',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'EVERY_PLAYER',
      players: [
        { id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' },
        { id: 'p2', name: 'Noah', initials: 'N', color: '#6A9C78' },
      ],
    });

    store.reorderPlayers([
      { id: 'p2', name: 'Noah', initials: 'N', color: '#6A9C78' },
      { id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' },
    ]);

    const active = useGameStore.getState().activeGame;
    expect(active?.players[0].id).toBe('p2');
    expect(active?.players[1].id).toBe('p1');
  });

  it('safely handles reorderPlayers when activeGame is null', () => {
    useGameStore.setState({ activeGame: null });
    expect(() => useGameStore.getState().reorderPlayers([])).not.toThrow();
  });

  it('updates rounds in active game', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Rounds Update Game',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'EVERY_PLAYER',
      players: [{ id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' }],
    });

    const newRounds = [
      {
        roundNumber: 1,
        timestamp: new Date().toISOString(),
        scores: { p1: { playerId: 'p1', points: 99 } },
      },
    ];

    store.updateRounds(newRounds);
    expect(useGameStore.getState().activeGame?.rounds[0].scores['p1'].points).toBe(99);
  });

  it('safely handles updateRounds when activeGame is null', () => {
    useGameStore.setState({ activeGame: null });
    expect(() => useGameStore.getState().updateRounds([])).not.toThrow();
  });

  it('ends match manually and moves it to history', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Manual End Match',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'EVERY_PLAYER',
      players: [{ id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' }],
    });

    store.endMatchManually();
    expect(useGameStore.getState().activeGame?.status).toBe('COMPLETED');
    expect(useGameStore.getState().matchHistory.length).toBe(1);
  });

  it('safely handles endMatchManually when activeGame is null', () => {
    useGameStore.setState({ activeGame: null });
    expect(() => useGameStore.getState().endMatchManually()).not.toThrow();
  });

  it('deletes a match from history', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'To Delete',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'EVERY_PLAYER',
      players: [{ id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' }],
    });
    const gameAfterCreate = useGameStore.getState().activeGame;
    expect(gameAfterCreate).toBeDefined();
    if (!gameAfterCreate) {
      throw new Error('expected activeGame to be set');
    }
    const gameId = gameAfterCreate.id;
    store.endMatchManually();
    expect(useGameStore.getState().matchHistory.length).toBe(1);

    store.deleteMatchFromHistory(gameId);
    expect(useGameStore.getState().matchHistory.length).toBe(0);
  });

  it('clears full match history and clears active game', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Match To Clear',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'EVERY_PLAYER',
      players: [{ id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' }],
    });
    store.endMatchManually();
    expect(useGameStore.getState().matchHistory.length).toBe(1);

    store.clearHistory();
    expect(useGameStore.getState().matchHistory.length).toBe(0);
    useGameStore.getState().loadInitialData();
    expect(useGameStore.getState().matchHistory.length).toBe(0);

    store.clearActiveGame();
    expect(useGameStore.getState().activeGame).toBeNull();
    expect(useGameStore.getState().isPlayMode).toBe(false);
  });

  it('sets isPlayMode directly', () => {
    const store = useGameStore.getState();
    store.setIsPlayMode(true);
    expect(useGameStore.getState().isPlayMode).toBe(true);

    store.setIsPlayMode(false);
    expect(useGameStore.getState().isPlayMode).toBe(false);
  });

  it('keeps the in-memory history empty when storage throws during clearHistory', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Error Handling Match',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'EVERY_PLAYER',
      players: [{ id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' }],
    });
    store.endMatchManually();
    expect(useGameStore.getState().matchHistory.length).toBe(1);

    const clearMatchHistory = vi.spyOn(storage, 'clearMatchHistory').mockImplementation(() => {
      throw new Error('Simulated storage error');
    });

    expect(() => store.clearHistory()).not.toThrow();
    expect(clearMatchHistory).toHaveBeenCalled();
    expect(useGameStore.getState().matchHistory.length).toBe(0);
    clearMatchHistory.mockRestore();
  });

  it('clears active game, history, and storage together', () => {
    const store = useGameStore.getState();
    store.createGame({
      name: 'Erase Me',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'EVERY_PLAYER',
      players: [{ id: 'p1', name: 'Eric', initials: 'E', color: '#E5A93C' }],
    });
    store.endMatchManually();

    store.clearSession();
    expect(useGameStore.getState().activeGame).toBeNull();
    expect(useGameStore.getState().matchHistory).toEqual([]);

    useGameStore.getState().loadInitialData();
    expect(useGameStore.getState().activeGame).toBeNull();
    expect(useGameStore.getState().matchHistory).toEqual([]);
    expect(storage.getMatchHistory()).toEqual([]);
  });
});
