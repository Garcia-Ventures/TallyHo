import { it, expect } from 'vitest';

import { GAME_PRESETS } from './catalog';
import { searchGames } from './library';

it('preserves catalog order for blank queries', () => {
  expect(searchGames('  ')).toEqual(GAME_PRESETS);
});
it('combines category with case and punctuation insensitive aliases', () => {
  expect(searchGames(' 500-RUMMY ', 'Cards').map((game) => game.id)).toEqual(['rummy']);
  expect(searchGames('500 rummy', 'Tiles')).toEqual([]);
  expect(searchGames('house rules', 'Custom')[0]?.id).toBe('custom');
});
it('does not match everything for punctuation or non-Latin searches', () => {
  expect(searchGames('---')).toEqual([]);
  expect(searchGames('游戏')).toEqual([]);
});
