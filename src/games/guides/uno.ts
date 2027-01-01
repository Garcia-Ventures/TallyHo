import type { GameGuide } from '../types';
export const guide: GameGuide = {
  setup:
    'Use the classic deck for 2–10 players. Deal seven each. Flip the top draw card onto the discard pile. Start clockwise from the dealer’s left, applying any opening action. Return an opening Wild Draw Four to the deck and flip again.',
  play: 'Match the top discard by color, number or symbol, or play a Wild to choose the color. If you cannot play or choose to draw, take one card. Only that new card may be played now. Recycle spent discards when needed. Skip misses the next player, Reverse changes direction and Draw Two makes the next player draw two and lose the turn. With two players, Reverse acts like Skip.\n\nWild Draw Four changes color and makes the next player draw four and lose the turn. It is legal only without the current color in hand. If challenged, show the challenger your cards. An illegal play costs you four cards instead. A failed challenge costs the challenger six. Call UNO when playing down to one card or draw two if caught before the next turn begins.',
  scoring:
    'The first empty hand wins. Resolve any final draw penalty, then total all cards opponents hold. Numbers keep their value. Skip, Reverse and Draw Two are worth 20 each. Both kinds of Wild are worth 50 each.',
  example: 'An opponent holds a Reverse and a nine. Another has a Wild. Award the winner 20 + 9 + 50 = 79 points.',
  finish: 'Deal another hand until one player accumulates at least 500 points.',
  source: { kind: 'publisher', name: 'Mattel', url: 'https://service.mattel.com/instruction_sheets/B0001-Eng.pdf' },
};
