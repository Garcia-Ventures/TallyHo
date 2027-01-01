import { findGamePreset } from './catalog';

export function getRulebook(presetId?: string) {
  const preset = findGamePreset(presetId);
  if (!preset || preset.category === 'Custom') return null;
  const entry =
    preset.scoringProfile?.instructions ??
    (preset.roundScoringType === 'EVERY_PLAYER'
      ? 'Enter a score for each player, including zero. The next round starts after everyone has a score.'
      : 'Enter one player’s score per turn. Each entry starts a new round.');
  const leader = preset.scoringMode === 'RACE_LOW' ? 'lowest' : 'highest';
  const target = preset.defaultTargetScore;
  return {
    name: preset.name,
    id: preset.id,
    sections: [
      { title: 'Goal', body: preset.description },
      { title: 'Recording scores', body: entry },
      {
        title: 'Finishing a match',
        body: [
          target ? `The preset target is ${target} points.` : '',
          `When any player reaches the target, the ${leader} total wins.`,
          'Change the target during setup or leave it blank to end the match manually.',
        ]
          .filter(Boolean)
          .join(' '),
      },
    ],
  };
}
