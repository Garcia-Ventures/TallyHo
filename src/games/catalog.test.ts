import { expect, it } from 'vitest';

import { findGamePreset, GAME_PRESETS } from './catalog';
it('keeps legacy IDs addressable and reserves rummy for Rummy 500', () => {
  for (const preset of GAME_PRESETS) expect(findGamePreset(preset.id)).toBe(preset);
  expect(findGamePreset('rummy')?.name).toBe('Rummy 500');
});
it('leaves setup unselected for missing or unknown IDs', () => {
  expect(findGamePreset()).toBeNull();
  expect(findGamePreset('unknown')).toBeNull();
});
