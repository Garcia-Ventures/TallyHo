import { expect, it } from 'vitest';

import { emptyRequest, validateRequest } from './request';

const draft = { ...emptyRequest, gameName: '  Trash  ', gameCategory: 'Cards' };
it.each([
  '',
  '  ',
  'example.com',
  'ftp://example.org',
  'https://',
  'https://user:pass@example.org',
  'https://bad link',
  'javascript:alert(1)',
])('blocks missing or invalid links %s', (rulesUrl) => {
  expect(validateRequest({ ...draft, rulesUrl, instructions: '  ' }).payload).toBeUndefined();
});
it.each(['https://example.com/rules', 'http://example.org/game.pdf'])('accepts public web links %s', (rulesUrl) => {
  expect(validateRequest({ ...draft, rulesUrl }).payload).toMatchObject({
    rulesUrl,
    gameName: 'Trash',
    category: 'Game Request',
  });
});
it('accepts written rules without a URL and trims optional fields', () => {
  expect(
    validateRequest({
      ...draft,
      instructions: '  Draw one card. ',
      players: ' 4 ',
      notes: ' More ',
      email: ' a@example.org ',
    }).payload,
  ).toMatchObject({ instructions: 'Draw one card.', players: '4', notes: 'More', email: 'a@example.org' });
});
it.each([{ gameName: '  ' }, { gameCategory: '' }, { email: 'invalid' }, { rulesUrl: 'javascript:alert(1)' }])(
  'rejects invalid details %o',
  (fields) => {
    expect(validateRequest({ ...draft, instructions: 'Draw one card.', ...fields }).payload).toBeUndefined();
  },
);
