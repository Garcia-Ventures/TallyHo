import { it, expect, vi } from 'vitest';

import { uno } from './presets/uno';
import { createDraft, selectPreset, buildGameSetup, addPendingPlayer, validateDraft } from './setup';

it('switches rules without losing edits to the roster', () => {
  const draft = { ...createDraft(null), newPlayerName: ' Mia ', targetScoreStr: '42' };
  const selected = selectPreset(draft, uno);
  expect(buildGameSetup(selected, [], () => 'mia')).toMatchObject({
    presetId: 'uno',
    targetScore: 500,
    roundScoringType: 'SINGLE_WINNER',
    players: [{ id: 'p1' }, { id: 'p2' }, { name: 'Mia', id: 'mia' }],
  });
  expect(draft.players).toHaveLength(2);
  expect(draft.targetScoreStr).toBe('42');
});
it('reuses saved identities and rejects duplicate names before generating IDs', () => {
  const draft = createDraft(null);
  const saved = { id: 'mia', name: 'Mia', initials: 'MI', color: 'red' };
  const id = vi.fn();
  const next = addPendingPlayer({ ...draft, newPlayerName: ' MIA ' }, [saved], id);
  expect(next.players[2]).toBe(saved);
  expect(next.newPlayerName).toBe('');
  expect(buildGameSetup({ ...next, newPlayerName: ' mia ' }, [saved], id)).toBeNull();
  expect(id).not.toHaveBeenCalled();
});
it.each(['0', '-2', '3.5', '1e3', '9007199254740992'])('blocks invalid target %s', (targetScoreStr) => {
  const draft = { ...createDraft(null), targetScoreStr };
  expect(validateDraft(draft, []).invalidTarget).toBe(true);
  expect(buildGameSetup(draft, [], vi.fn())).toBeNull();
});
it('allows manual scoring with a single pending player', () => {
  const draft = { ...createDraft(null), players: [], matchName: ' ', targetScoreStr: ' ' };
  expect(buildGameSetup(draft, [], vi.fn())).toBeNull();
  expect(buildGameSetup({ ...draft, newPlayerName: 'Lee' }, [], () => 'lee')).toMatchObject({
    name: 'Game Night',
    players: [{ id: 'lee' }],
    targetScore: undefined,
  });
});
