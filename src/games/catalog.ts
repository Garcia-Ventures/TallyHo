import { custom } from './presets/custom';
import { hearts } from './presets/hearts';
import { pigs } from './presets/pigs';
import { qwirkle } from './presets/qwirkle';
import { rummy500 } from './presets/rummy500';
import { uno } from './presets/uno';
import type { GamePreset } from './types';
export const GAME_PRESETS: GamePreset[] = [rummy500, uno, pigs, qwirkle, hearts, custom];
export function findGamePreset(id?: string) {
  return GAME_PRESETS.find((preset) => preset.id === id) ?? null;
}
