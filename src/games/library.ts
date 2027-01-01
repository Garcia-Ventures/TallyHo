import { GAME_PRESETS } from './catalog';
import type { GameCategory } from './types';

function normalize(value: string) {
  return (
    value
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/[\s./_-]+/g, '') || value.trim()
  );
}

export function searchGames(query: string, category: GameCategory | 'All' = 'All') {
  const term = normalize(query);
  return GAME_PRESETS.filter(
    (game) =>
      (category === 'All' || game.category === category) &&
      [game.name, ...(game.aliases ?? [])].some((name) => normalize(name).includes(term)),
  );
}
