import { expect, it } from 'vitest';

import { getScoringProfile, resolveCreationMode } from './scoringProfile';

it.each([undefined, 'unknown', 'custom', 'hearts', 'pigs'])('preserves setup and turn order for %s', (presetId) => {
  expect(resolveCreationMode({ presetId, scoringMode: 'RACE_LOW' })).toBe('RACE_LOW');
  expect(getScoringProfile(presetId)).toMatchObject({ manualWinner: 'target', playerSelection: 'rotate' });
});

it('uses the current Uno mode on creation and keeps winner selection between rounds', () => {
  expect(resolveCreationMode({ presetId: 'uno', scoringMode: 'RACE_LOW' })).toBe('RACE_HIGH');
  expect(getScoringProfile('uno')).toMatchObject({
    manualWinner: 'leader',
    playerSelection: 'retain',
    playerLabel: 'Round winner',
  });
});
