import type { GameGuide } from '../types';
export const guide: GameGuide = {
  setup:
    'Mix all 108 tiles in the bag. Each of 2–4 players draws six privately. Whoever can make the longest line of distinct tiles sharing a color or shape plays it first. The oldest tied player starts.',
  play: 'Play clockwise. Add one or more tiles along one row or column connected to the grid. Existing tiles can fill gaps. Every line you touch must share one color with different shapes or one shape with different colors. Draw back to six. Instead of playing, set aside tiles to exchange, draw replacements and return the old tiles to the bag. Score zero for that turn.',
  scoring:
    'Score the length of each line formed or extended this turn, including existing tiles. A crossing tile counts in both lines. Completing a six-tile line earns six extra points.',
  example: 'Your tile completes a line of six and makes a crossing line of three. Score 6 + 6 + 3 = 15.',
  finish:
    'After the bag empties, keep playing without refilling. The first person to use their last tile adds six points and ends play. Highest total wins.',
  tip: 'For the published ending, clear the target in setup and end manually after recording the final bonus. The 300-point race is a TallyHo option.',
  source: {
    kind: 'publisher',
    name: 'MindWare',
    url: 'https://www.mindware.orientaltrading.com/pdf/instructions/52132.pdf',
  },
};
