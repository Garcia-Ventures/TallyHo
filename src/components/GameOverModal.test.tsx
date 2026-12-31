import { fireEvent, render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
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
  Pressable: ({ children, onPress }: { children: React.ReactNode; onPress: () => void }) => (
    <button onClick={onPress}>{children}</button>
  ),
  Modal: ({ children, visible }: { children: React.ReactNode; visible?: boolean }) =>
    visible ? <div>{children}</div> : null,
  View: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
  ScrollView: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
}));

vi.mock('../services/audio', () => ({
  nativeSound: {
    playVictoryFanfare: vi.fn(),
  },
}));

vi.mock('./AdBannerCard', () => ({
  AdBannerCard: () => <div>AdBanner</div>,
}));

vi.mock('./ScreenContainer', () => ({
  ScreenContainer: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import type { GameSession } from '../types/game';
import { GameOverModal } from './GameOverModal';

describe('GameOverModal Component', () => {
  const mockGame: GameSession = {
    id: 'game_go',
    name: 'Championship Match',
    scoringMode: 'RACE_HIGH',
    roundScoringType: 'EVERY_PLAYER',
    targetScore: 100,
    status: 'COMPLETED',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    players: [
      { id: 'p1', name: 'Winner Alice', initials: 'A', color: '#E5A93C' },
      { id: 'p2', name: 'Second Bob', initials: 'B', color: '#6A9C78' },
      { id: 'p3', name: 'Third Charlie', initials: 'C', color: '#D96B43' },
      { id: 'p4', name: 'Fourth David', initials: 'D', color: '#3B5998' },
    ],
    rounds: [
      {
        roundNumber: 1,
        timestamp: new Date().toISOString(),
        scores: {
          p1: { playerId: 'p1', points: 100 },
          p2: { playerId: 'p2', points: 80 },
          p3: { playerId: 'p3', points: 60 },
          p4: { playerId: 'p4', points: 40 },
        },
      },
    ],
  };

  it('shows the low-score champion and preserves both actions', () => {
    const close = vi.fn();
    const rematch = vi.fn();
    const view = render(
      <GameOverModal game={{ ...mockGame, scoringMode: 'RACE_LOW' }} onClose={close} onRematch={rematch} />,
    );
    expect(view.getByText('Fourth David Wins!')).toBeTruthy();
    fireEvent.click(view.getByText(/Rematch/));
    fireEvent.click(view.getByText('Home'));
    expect(rematch).toHaveBeenCalledTimes(1);
    expect(close).toHaveBeenCalledTimes(1);
  });

  it('renders champion banner, podium (1st, 2nd, 3rd), and 4th place standings', () => {
    const html = renderToString(<GameOverModal onClose={vi.fn()} game={mockGame} onRematch={vi.fn()} />);

    expect(html).toContain('Winner Alice');
    expect(html).toContain('Second Bob');
    expect(html).toContain('Third Charlie');
    expect(html).toContain('Fourth David');
    expect(html).toContain('🔄 Rematch');
  });

  it('renders the match name with the champion', () => {
    const html = renderToString(<GameOverModal onClose={vi.fn()} game={mockGame} onRematch={vi.fn()} />);

    expect(html).toContain('Championship Match');
    expect(html).toContain('Winner Alice');
  });
});
