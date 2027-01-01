import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { it, expect, vi, afterEach } from 'vitest';

import GameRequestScreen from '../../app/modal/game-request';
import { FEEDBACK_ENDPOINT } from '../constants/config';
import { sendFeedback } from '../services/feedback';

const box = ({ children }: { children: ReactNode }) => <div>{children}</div>;
vi.mock('react-native', () => ({
  View: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Pressable: ({ children, onPress, disabled }: { children: ReactNode; onPress: () => void; disabled: boolean }) => (
    <button type="button" disabled={disabled} onClick={onPress}>
      {children}
    </button>
  ),
}));
vi.mock('@gv-tech/ui-native', () => ({
  useTheme: () => ({ resolvedTheme: 'light' }),
  Text: ({ children }: { children: ReactNode }) => <span>{children}</span>,
  Input: ({
    value,
    onChangeText,
    accessibilityLabel,
  }: {
    value: string;
    onChangeText: (value: string) => void;
    accessibilityLabel: string;
  }) => <input aria-label={accessibilityLabel} value={value} onChange={(e) => onChangeText(e.target.value)} />,
}));
vi.mock('./ScreenContainer', () => ({ ScreenContainer: ({ children }: { children: ReactNode }) => box({ children }) }));
vi.mock('./stationery/PaperCard', () => ({ PaperCard: ({ children }: { children: ReactNode }) => box({ children }) }));
const change = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

afterEach(() => vi.unstubAllGlobals());
it('keeps entries through failures and clears only after successful submission', async () => {
  const post = vi
    .fn()
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce({ ok: false })
    .mockResolvedValueOnce({ ok: true });
  vi.stubGlobal('fetch', post);
  render(<GameRequestScreen />);
  change('Game name', ' Trash ');
  fireEvent.click(screen.getByText('Cards'));
  fireEvent.click(screen.getByText('Send game request'));
  expect(post).not.toHaveBeenCalled();
  change('Instructions', 'Fill ten slots.');
  fireEvent.click(screen.getByText('Send game request'));
  fireEvent.click(await screen.findByText('Try again'));
  fireEvent.click(await screen.findByText('Try again'));
  await screen.findByText(/Your game request was sent/);
  expect(post).toHaveBeenCalledTimes(3);
  expect(post).toHaveBeenLastCalledWith(FEEDBACK_ENDPOINT, expect.objectContaining({ method: 'POST' }));
  expect(JSON.parse(post.mock.calls[2][1].body)).toEqual({
    gameName: 'Trash',
    gameCategory: 'Cards',
    instructions: 'Fill ten slots.',
    message: 'Game request for Trash',
    category: 'Game Request',
    timestamp: expect.any(String),
  });
  fireEvent.click(screen.getByText('Request another game'));
  expect(screen.queryByDisplayValue('Fill ten slots.')).toBeNull();
});
it('retains the existing feedback payload', async () => {
  const post = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal('fetch', post);
  const feedback = {
    category: 'Bug' as const,
    email: 'Anonymous User',
    message: 'Report',
    settings: { theme: 'dark', sound: true, haptics: false },
  };
  expect(await sendFeedback(feedback)).toBe(true);
  expect(JSON.parse(post.mock.calls[0][1].body)).toEqual({ ...feedback, timestamp: expect.any(String) });
});
