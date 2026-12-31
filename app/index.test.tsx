import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const push = vi.hoisted(() => vi.fn());
vi.mock('expo-router', () => ({
  useRouter: () => ({ push }),
}));

vi.mock('react-native', () => ({
  View: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  Pressable: ({ children, onPress }: { children?: React.ReactNode; onPress?: () => void }) => (
    <button type="button" onClick={onPress}>
      {children}
    </button>
  ),
}));

vi.mock('react-native-svg', () => ({ default: 'svg', Path: 'path' }));
vi.mock('@gv-tech/ui-native', () => ({
  useTheme: () => ({ resolvedTheme: 'light' }),
  Badge: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  Button: ({ children, onPress }: { children?: React.ReactNode; onPress?: () => void }) => (
    <button type="button" onClick={onPress}>
      {children}
    </button>
  ),
  Card: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  CardContent: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  Text: ({ children }: { children?: React.ReactNode }) => <span>{children}</span>,
}));

vi.mock('../src/components/AdBannerCard', () => ({
  AdBannerCard: () => null,
}));

vi.mock('../src/components/ScreenContainer', () => ({
  ScreenContainer: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
}));

import { storage } from '../src/services/storage';
import { useGameStore } from '../src/stores/useGameStore';
import { GAME_PRESETS } from '../src/types/game';
import HomeScreen from './index';

function createMatch() {
  useGameStore.getState().createGame({
    name: 'Friday Rummy',
    scoringMode: 'RACE_HIGH',
    roundScoringType: 'EVERY_PLAYER',
    targetScore: 500,
    players: [{ id: 'p1', name: 'Ada', initials: 'A', color: '#E5A93C' }],
  });
}

describe('home screen', () => {
  beforeEach(() => {
    push.mockClear();
    storage.clearAll();
    useGameStore.setState({ activeGame: null, matchHistory: [], isPlayMode: false });
  });

  it('displays the saved winner and opens full history', () => {
    createMatch();
    const game = useGameStore.getState().activeGame;
    if (!game) throw new Error('Expected a new match');
    useGameStore.setState({ activeGame: null, matchHistory: [{ ...game, status: 'COMPLETED', winnerId: 'p1' }] });
    render(<HomeScreen />);
    expect(screen.getByText('Ada')).toBeTruthy();
    expect(screen.queryByText('▶ Resume Game')).toBeNull();
    fireEvent.click(screen.getByText(/View All/));
    expect(push).toHaveBeenCalledWith('/modal/history-log');
  });

  it('shows the resume banner for an active match', () => {
    createMatch();
    render(<HomeScreen />);
    expect(screen.getByText('Friday Rummy')).toBeTruthy();
    expect(screen.getByText('Round 1')).toBeTruthy();
    fireEvent.click(screen.getByText('▶ Resume Game'));
    expect(push).toHaveBeenCalledWith(`/match/${useGameStore.getState().activeGame?.id}`);
  });

  it('opens each rulebook, custom setup and settings', () => {
    render(<HomeScreen />);
    for (const preset of GAME_PRESETS) {
      fireEvent.click(screen.getByText(preset.name));
      expect(push).toHaveBeenLastCalledWith({ pathname: '/modal/setup', params: { presetId: preset.id } });
    }
    fireEvent.click(screen.getByText('+ Custom Match'));
    expect(push).toHaveBeenLastCalledWith('/modal/setup');
    fireEvent.click(screen.getByText(/Settings/));
    expect(push).toHaveBeenLastCalledWith('/modal/settings');
  });
});
