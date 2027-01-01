import { it, expect } from 'vitest';

import { GAME_PRESETS } from './catalog';
import { getRulebook } from './rulebook';
it('provides offline scoring guidance for each named game', () => {
  for (const game of GAME_PRESETS.filter((p) => p.category !== 'Custom')) {
    const book = getRulebook(game.id);
    expect(book?.name).toBe(game.name);
    expect(book?.sections.every((section) => section.body.trim())).toBe(true);
  }
});
it.each([undefined, 'custom', 'missing'])('handles unavailable rules for %s', (id) =>
  expect(getRulebook(id)).toBeNull(),
);
it('explains the low score win condition for Hearts', () => {
  expect(getRulebook('hearts')?.sections.at(-1)?.body).toContain('lowest total wins');
});
it('includes playable instructions, examples and secure sources for all named presets', () => {
  for (const game of GAME_PRESETS.filter((p) => p.category !== 'Custom')) {
    const book = getRulebook(game.id);
    expect(book?.sections.map((section) => section.title)).toEqual(
      expect.arrayContaining(['Setup', 'How to play', 'Scoring', 'Scoring example', 'Winning']),
    );
    expect(book?.source.url).toMatch(/^https:\/\//);
  }
});
