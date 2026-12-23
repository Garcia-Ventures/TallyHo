import { create } from 'zustand';

import { storage } from '../services/storage';
import type { Player } from '../types/game';

interface PlayerLibraryState {
  players: Player[];
  loadPlayers: () => void;
  savePlayer: (player: Player) => void;
  rememberRoster: (players: Player[]) => void;
  deletePlayer: (playerId: string) => void;
}

export const usePlayerLibraryStore = create<PlayerLibraryState>((set, get) => ({
  players: [],

  loadPlayers: () => {
    const loaded = storage.getPlayerLibrary();
    set({ players: loaded });
  },

  savePlayer: (player) => {
    storage.savePlayersToLibrary([player]);
    set({ players: storage.getPlayerLibrary() });
  },

  rememberRoster: (players) => {
    const names = new Set(get().players.map((player) => player.name.toLowerCase()));
    const additions = players.filter((player) => !names.has(player.name.toLowerCase()));
    if (additions.length === 0) return;
    storage.savePlayersToLibrary(additions);
    get().loadPlayers();
  },

  deletePlayer: (playerId) => {
    storage.deletePlayerFromLibrary(playerId);
    set({ players: storage.getPlayerLibrary() });
  },
}));
