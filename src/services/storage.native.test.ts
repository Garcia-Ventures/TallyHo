import AsyncStorage from '@react-native-async-storage/async-storage';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { GameSession } from '../types/game';

const disk = new Map<string, string>();

vi.mock('@react-native-async-storage/async-storage', () => ({
  default: {
    getMany: async (keys: string[]) =>
      Object.fromEntries(keys.map((key) => [key, disk.get(key) ?? null])) as Record<string, string | null>,
    setItem: async (key: string, value: string) => {
      disk.set(key, value);
    },
    removeItem: async (key: string) => {
      disk.delete(key);
    },
  },
}));

describe('native storage hydration', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    disk.clear();
    vi.resetModules();
  });

  it('shares one startup read and never writes unchanged data back', async () => {
    disk.set('tallyho_match_history', '[]');
    disk.set('tallyho_settings', '{"soundEnabled":false}');
    const read = vi.spyOn(AsyncStorage, 'getMany');
    const write = vi.spyOn(AsyncStorage, 'setItem');
    const { hydrateStorage, storage } = await import('./storage.native');
    await Promise.all([hydrateStorage(), hydrateStorage()]);
    expect(storage.getSettings().soundEnabled).toBe(false);
    expect(read).toHaveBeenCalledOnce();
    expect(write).not.toHaveBeenCalled();
  });

  it('keeps edits and deletions made while the startup snapshot is in flight', async () => {
    disk.set('tallyho_active_game', '{"id":"old","players":[],"rounds":[]}');
    disk.set('tallyho_settings', '{"soundEnabled":true}');
    const { hydrateStorage, storage } = await import('./storage.native');
    const write = vi.spyOn(AsyncStorage, 'setItem');
    const loading = hydrateStorage();
    storage.clearActiveGame();
    storage.saveSettings({ ...storage.getSettings(), soundEnabled: false });
    await loading;
    expect(storage.getActiveGame()).toBeNull();
    expect(disk.has('tallyho_active_game')).toBe(false);
    expect(storage.getSettings().soundEnabled).toBe(false);
    expect(write).toHaveBeenCalledOnce();
  });

  it('round-trips an active game through AsyncStorage', async () => {
    const game: GameSession = {
      id: 'game_saved',
      name: 'Basement Rummy',
      scoringMode: 'RACE_HIGH',
      roundScoringType: 'EVERY_PLAYER',
      status: 'ACTIVE',
      createdAt: '2026-11-15T00:00:00.000Z',
      updatedAt: '2026-11-15T00:00:00.000Z',
      players: [{ id: 'p1', name: 'Ada', initials: 'A', color: '#E5A93C' }],
      rounds: [],
    };
    disk.set('tallyho_active_game', JSON.stringify(game));

    const { hydrateStorage, storage } = await import('./storage.native');
    await hydrateStorage();

    expect(storage.getActiveGame()?.name).toBe('Basement Rummy');

    storage.saveActiveGame({ ...game, name: 'Basement Rummy Rematch' });
    await vi.waitFor(() => {
      expect(disk.get('tallyho_active_game')).toContain('Rematch');
    });
  });

  it('does not seed the default roster before hydration finishes', async () => {
    const { storage, hydrateStorage } = await import('./storage.native');
    expect(storage.getPlayerLibrary()).toEqual([]);

    await hydrateStorage();
    expect(storage.getPlayerLibrary()).toHaveLength(4);
    await vi.waitFor(() => {
      expect(disk.get('tallyho_player_library')).toContain('Player 1');
    });
  });
});
