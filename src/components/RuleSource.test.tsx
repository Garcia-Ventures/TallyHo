import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { it, expect, vi } from 'vitest';

import { getRulebook } from '../games/rulebook';
import { RuleSource } from './RuleSource';
const openURL = vi.hoisted(() => vi.fn());
vi.mock('react-native', () => ({
  Linking: { openURL },
  View: 'div',
  Pressable: ({ onPress, children }: { onPress: () => void; children: React.ReactNode }) => (
    <button type="button" onClick={onPress}>
      {children}
    </button>
  ),
}));
vi.mock('@gv-tech/ui-native', () => ({
  Text: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));
vi.mock('../hooks/useTallyHoTheme', () => ({ useTallyHoTheme: () => ({}) }));
function sourceFor(id: string) {
  const book = getRulebook(id);
  if (!book) throw new Error('Missing rulebook for ' + id);
  return book.source;
}

it('opens official links only on request and recovers from browser failure', async () => {
  const source = sourceFor('uno');
  openURL.mockRejectedValueOnce(new Error()).mockResolvedValueOnce(true);
  render(<RuleSource source={source} />);
  expect(openURL).not.toHaveBeenCalled();
  const link = screen.getByText(/Official rules · Mattel/);
  fireEvent.click(link);
  expect(await screen.findByText(source.url)).toBeTruthy();
  expect(openURL).toHaveBeenCalledWith(source.url);
  fireEvent.click(link);
  await waitFor(() => expect(screen.queryByText(source.url)).toBeNull());
});
it('labels traditional references separately', () => {
  render(<RuleSource source={sourceFor('hearts')} />);
  expect(screen.getByText(/Traditional rules reference · Pagat/)).toBeTruthy();
});
