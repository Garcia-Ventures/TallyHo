import { fireEvent, render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('react-native-reanimated', () => ({
  default: { View: ({ children }: React.PropsWithChildren) => <div>{children}</div> },
  cancelAnimation: vi.fn(),
  useAnimatedStyle: vi.fn(),
  useReducedMotion: () => true,
  useSharedValue: () => ({ value: 1 }),
}));
vi.mock('react-native-svg', () => ({ default: 'svg', Path: 'path' }));
vi.mock('@gv-tech/ui-native', () => ({
  useTheme: () => ({ resolvedTheme: 'dark' }),
  Button: ({ children, onPress }: React.ComponentProps<'button'> & { onPress?: () => void }) => (
    <button onClick={onPress}>{children}</button>
  ),
  Card: ({ children, style }: React.ComponentProps<'div'>) => <div style={style}>{children}</div>,
  CardContent: ({ children, style }: React.ComponentProps<'div'>) => <div style={style}>{children}</div>,
  Text: ({ children, style }: React.ComponentProps<'span'>) => <span style={style}>{children}</span>,
}));

vi.mock('react-native', () => ({
  View: ({ children, style }: React.ComponentProps<'div'>) => <div style={style}>{children}</div>,
  Text: ({ children, style }: React.ComponentProps<'span'>) => <span style={style}>{children}</span>,
  Pressable: ({ children, onPress }: React.ComponentProps<'button'> & { onPress?: () => void }) => (
    <button onClick={onPress}>{children}</button>
  ),
  ScrollView: ({ children, style }: React.ComponentProps<'div'>) => <div style={style}>{children}</div>,
}));

vi.mock('./ScreenContainer', () => ({
  ScreenContainer: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import type { GameSession } from '../types/game';
import { PlayModeView } from './PlayModeView';

describe('PlayModeView Component', () => {
  const mockGame: GameSession = {
    id: 'game_pm',
    name: 'Play Mode Match',
    scoringMode: 'RACE_HIGH',
    roundScoringType: 'EVERY_PLAYER',
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    players: [
      { id: 'p1', name: 'Alice', initials: 'A', color: '#E5A93C' },
      { id: 'p2', name: 'Bob', initials: 'B', color: '#6A9C78' },
    ],
    rounds: [
      {
        roundNumber: 1,
        timestamp: new Date().toISOString(),
        scores: {},
      },
    ],
  };

  it('keeps the selected Uno winner for consecutive rounds', () => {
    const submit = vi.fn();
    const view = render(
      <PlayModeView
        game={{ ...mockGame, presetId: 'uno', roundScoringType: 'SINGLE_WINNER' }}
        onScoreSubmitted={submit}
        onFlipToDashboard={vi.fn()}
        onEndMatch={vi.fn()}
      />,
    );
    fireEvent.click(view.getByText('Bob'));
    expect(view.getByText('✓ Bob')).toBeTruthy();
    for (const digit of ['7', '5']) {
      fireEvent.click(view.getByText(digit));
      fireEvent.click(view.getByText(/Submit Round Score/));
      expect(submit).toHaveBeenLastCalledWith(expect.objectContaining({ playerId: 'p2', points: Number(digit) }));
    }
  });

  it('renders active player turn, keypad, and action buttons', () => {
    const onScoreSubmitted = vi.fn();
    const onFlipToDashboard = vi.fn();
    const onEndMatch = vi.fn();

    const html = renderToStaticMarkup(
      <PlayModeView
        game={mockGame}
        onScoreSubmitted={onScoreSubmitted}
        onFlipToDashboard={onFlipToDashboard}
        onEndMatch={onEndMatch}
      />,
    );

    expect(html).toContain('✓ Alice');
    expect(html).toContain('tabular-nums');
    expect(html).toContain('Bob');
    expect(html).toContain('Submit Round Score');
    expect(html).toContain('📋 Dashboard');
  });
});
