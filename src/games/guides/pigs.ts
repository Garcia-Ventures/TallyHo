import type { GameGuide } from '../types';
export const guide: GameGuide = {
  setup:
    'Choose a starting player and a scorekeeper. Start everyone at zero and roll both pigs together on a flat surface.',
  play: 'Add each roll to a temporary turn total. Stop to bank it and pass left, or risk it on another roll. Two pigs lying on opposite sides, one dot showing, cause a Pig Out. End the turn with zero. Touching pigs cause an Oinker. End the turn and wipe out the roller’s entire score.',
  scoring:
    'Two side poses with matching dots up or both hidden earn one. A pig on its back or feet earns five, on its snout and front feet earns 10, and leaning on its cheek, ear and one front foot earns 15. A side pose alongside these adds nothing. Add unlike upright or back poses. Two identical special poses earn four times the single value.',
  example:
    'Two pigs on their backs earn 20. Roll matching sides next and bank 21, or risk the full 21 on another throw.',
  finish: 'The first player to bank 100 points or more wins.',
  tip: 'Log one total per turn. TallyHo does not detect an Oinker. To cancel 35 banked points, log zero and edit that turn in the round log. Type or paste -35.',
  source: { kind: 'publisher', name: 'Winning Moves', url: 'https://winning-moves.com/images/PTP_Rule_2023.pdf' },
};
