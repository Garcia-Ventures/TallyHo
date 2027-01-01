import type { GameGuide } from '../types';
export const guide: GameGuide = {
  setup:
    'For 2–4 players, shuffle a standard deck with two jokers. Deal 13 cards each for two players or seven each otherwise. Turn one stock card face up to start the discard pile.',
  play: 'Start left of the dealer. Draw from the stock or take a discard and everything above it. Use a buried card immediately in a meld. Play sets of three or four matching ranks in different suits, or runs of at least three in one suit. Aces can be high or low. Declare what each wild joker represents. You can extend anyone’s meld and score the cards you add. Discard one card unless you went out. If you took only the top discard, discard something else.',
  scoring:
    'When a hand empties, or the stock runs out and the next player declines the discards, subtract cards held from cards played. Count numbers at face value, court cards at 10 and jokers and aces at 15. A low ace played in a run counts as one.',
  example: 'You play three queens and finish holding a seven. Your hand earns 30 − 7 = 23 points.',
  finish:
    'For this version, compare totals after a complete hand at 500 or more. Highest wins. Play another hand to break a tie.',
  tip: 'Scores can be negative. For a loss of 8, enter zero, finish recording the hand, then edit that score in the round log. Type or paste -8.',
  source: { kind: 'reference', name: 'Pagat', url: 'https://www.pagat.com/rummy/500rum.html' },
};
