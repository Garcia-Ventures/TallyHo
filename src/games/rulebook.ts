import { findGamePreset } from './catalog';

export function getRulebook(presetId?: string) {
  const preset = findGamePreset(presetId);
  if (!preset?.guide) return null;
  const { guide } = preset;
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
    source: guide.source,
    sections: [
      { title: 'Goal', body: preset.description },

      { title: 'Setup', body: guide.setup },
      { title: 'How to play', body: guide.play },
      { title: 'Scoring', body: guide.scoring },
      { title: 'Scoring example', body: guide.example },
      { title: 'Winning', body: guide.finish },
      { title: 'Recording scores in TallyHo', body: [entry, guide.tip].filter(Boolean).join(' ') },
      {
        title: 'Finishing a match',
        body: [
          target ? `Preset target • ${target} points` : '',
          `TallyHo checks after each entry. When anyone reaches the target, the ${leader} total wins.`,
          preset.roundScoringType === 'EVERY_PLAYER'
            ? 'To count the whole final round before deciding the winner, leave the target blank in setup and end manually.'
            : 'Leave the target blank in setup to end manually.',
        ]
          .filter(Boolean)
          .join('\n'),
      },
    ],
  };
}
