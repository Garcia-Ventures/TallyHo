import { fireEvent, render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('react-native-svg', () => ({ default: 'svg', Path: 'path' }));
vi.mock('@gv-tech/ui-native', () => ({
  useTheme: () => ({ resolvedTheme: 'dark' }),
  Button: ({ children, onPress, ...props }: React.ComponentProps<'button'> & { onPress?: () => void }) => (
    <button onClick={onPress} {...props}>
      {children}
    </button>
  ),
  Card: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  CardContent: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
  Badge: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
}));

vi.mock('react-native', () => ({
  Modal: ({ children, visible }: { children: React.ReactNode; visible?: boolean }) =>
    visible ? <div>{children}</div> : null,
  View: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
  ScrollView: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
}));

vi.mock('./ScreenContainer', () => ({
  ScreenContainer: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import type { GameSession } from '../types/game';
import { HistoryLogModal } from './HistoryLogModal';

describe('HistoryLogModal Component', () => {
  it('renders empty history placeholder when no matches are archived', () => {
    const html = renderToString(<HistoryLogModal history={[]} onClearHistory={vi.fn()} />);

    expect(html).toContain('No completed matches archived yet.');
  });

  it('renders list of completed match sessions when history is present', () => {
    const mockHistory: GameSession[] = [
      {
        id: 'hist_1',
        name: 'Grand Final Match',
        scoringMode: 'RACE_HIGH',
        roundScoringType: 'EVERY_PLAYER',
        status: 'COMPLETED',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        players: [{ id: 'p1', name: 'Champion Alice', initials: 'A', color: '#E5A93C' }],
        rounds: [
          { roundNumber: 1, timestamp: new Date().toISOString(), scores: { p1: { playerId: 'p1', points: 150 } } },
        ],
      },
    ];

    const clear = vi.fn();
    const view = render(<HistoryLogModal history={mockHistory} onClearHistory={clear} />);
    expect(view.getByText('Grand Final Match')).toBeTruthy();
    expect(view.getByText('Champion Alice (150 pts)')).toBeTruthy();
    fireEvent.click(view.getByText('Clear All History'));
    expect(clear).toHaveBeenCalledTimes(1);
  });
});
