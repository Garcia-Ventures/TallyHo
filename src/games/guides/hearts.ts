import type { GameGuide } from '../types';
export const guide: GameGuide = {
  setup:
    'Deal all 52 cards to four players. Each chooses three cards before seeing incoming cards. Pass left on the first hand, right on the second, across on the third and keep your cards on the fourth. Repeat this cycle.',
  play: 'Open with the two of clubs. Follow suit if possible. Otherwise discard any card, avoiding hearts and the queen of spades on the first trick when possible. The highest card of the led suit takes the trick and leads next. Aces are high. Only lead hearts once someone has discarded a heart or you hold nothing else.',
  scoring:
    'After 13 tricks, count one point per heart taken and 13 for the queen of spades. Taking all 26 points shoots the moon. Score zero for yourself and 26 for each opponent.',
  example:
    'Taking the queen of spades and four hearts adds 17 to your total. The other three players split the remaining nine points.',
  finish:
    'When someone reaches 100 or more after a hand, the lowest total wins. If the leaders tie, play another hand to settle it.',
  tip: 'Enter penalty totals as positive scores. Lower is better.',
  source: { kind: 'reference', name: 'Pagat', url: 'https://www.pagat.com/reverse/hearts.html' },
};
