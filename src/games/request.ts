import { GAME_CATEGORIES } from './types';

export const REQUEST_CATEGORIES = [...GAME_CATEGORIES, 'Board', 'Other'] as const;
export const emptyRequest = {
  gameName: '',
  gameCategory: '',
  rulesUrl: '',
  instructions: '',
  players: '',
  notes: '',
  email: '',
};
export type GameRequest = typeof emptyRequest;

function isRulesLink(value: string) {
  if (!/^https?:\/\/[^/\s]/i.test(value) || /\s/.test(value)) return false;
  try {
    const url = new URL(value);
    return Boolean(url.hostname && !url.username && !url.password);
  } catch {
    return false;
  }
}

export function validateRequest(draft: GameRequest) {
  const gameName = draft.gameName.trim();
  const gameCategory = draft.gameCategory;
  const rulesUrl = draft.rulesUrl.trim();
  const instructions = draft.instructions.trim();
  const email = draft.email.trim();
  if (!gameName) return { error: 'Enter the game name.' };
  if (!REQUEST_CATEGORIES.some((category) => category === gameCategory)) return { error: 'Choose a game category.' };
  if (!rulesUrl && !instructions) return { error: 'Add a rules link or write the instructions.' };
  if (rulesUrl && !isRulesLink(rulesUrl))
    return { error: 'Use a full http:// or https:// rules link, or clear the link and write instructions.' };
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: 'Check the reply email or leave it blank.' };
  return {
    payload: {
      category: 'Game Request' as const,
      gameName,
      gameCategory,
      rulesUrl: rulesUrl || undefined,
      instructions: instructions || undefined,
      players: draft.players.trim() || undefined,
      notes: draft.notes.trim() || undefined,
      email: email || undefined,
      message: `Game request for ${gameName}`,
    },
  };
}
