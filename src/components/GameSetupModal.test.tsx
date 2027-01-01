import { fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const push = vi.hoisted(() => vi.fn());
vi.mock('expo-router', () => ({ useRouter: () => ({ push }) }));
const theme = vi.hoisted(() => ({ resolvedTheme: 'light' }));
vi.mock('react-native-svg', () => ({ default: 'svg', Path: 'path' }));
vi.mock('@gv-tech/ui-native', () => ({
  useTheme: () => theme,
  Button: ({ children, onPress, ...props }: React.ComponentProps<'button'> & { onPress?: () => void }) => (
    <button onClick={onPress} {...props}>
      {children}
    </button>
  ),
  Card: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  CardContent: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
  Input: ({
    onChangeText,
    onChange,
    ...props
  }: React.ComponentProps<'input'> & { onChangeText?: (text: string) => void }) => (
    <input
      onChange={(e) => {
        onChange?.(e);
        onChangeText?.(e.target.value);
      }}
      {...props}
    />
  ),
}));

vi.mock('react-native', () => ({
  Modal: ({ children, visible }: { children: React.ReactNode; visible?: boolean }) =>
    visible ? <div>{children}</div> : null,
  View: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
  Pressable: ({ children, onPress, ...props }: React.ComponentProps<'button'> & { onPress?: () => void }) => (
    <button onClick={onPress} {...props}>
      {children}
    </button>
  ),
  ScrollView: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
}));

vi.mock('../services/audio', () => ({
  nativeSound: {
    playUndo: vi.fn(),
    playKeypadTap: vi.fn(),
    playPresetSelect: vi.fn(),
    playGameStart: vi.fn(),
  },
}));

vi.mock('./ScreenContainer', () => ({
  ScreenContainer: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import { storage } from '../services/storage';
import { usePlayerLibraryStore } from '../stores/usePlayerLibraryStore';
import { GAME_PRESETS } from '../types/game';
import { GameSetupModal } from './GameSetupModal';

describe('GameSetupModal Component', () => {
  beforeEach(() => {
    theme.resolvedTheme = 'light';
    storage.clearAll();
    usePlayerLibraryStore.getState().loadPlayers();
  });

  it.each(['light', 'dark'])('switches rulebooks and submits the selected scoring rules in %s mode', (mode) => {
    theme.resolvedTheme = mode;
    const start = vi.fn();
    render(<GameSetupModal preset={null} onStartGame={start} />);
    const preset = GAME_PRESETS.find((item) => item.name === 'Hearts');
    if (!preset) throw new Error('Missing Hearts preset');
    fireEvent.click(screen.getByText(preset.name));
    expect(screen.getByText('✓ Selected').closest('button')?.textContent).toContain(preset.name);
    fireEvent.click(screen.getByText('🚀 Start Match'));
    expect(start).toHaveBeenCalledWith(
      expect.objectContaining({
        presetId: preset.id,
        scoringMode: preset.scoringMode,
        roundScoringType: preset.roundScoringType,
        targetScore: preset.defaultTargetScore,
      }),
    );
  });

  it('opens the selected rules while preserving pending setup edits', () => {
    const start = vi.fn();
    render(<GameSetupModal preset={null} onStartGame={start} />);
    fireEvent.click(screen.getByText('Hearts'));
    fireEvent.change(screen.getByPlaceholderText('No target'), { target: { value: '50' } });
    fireEvent.click(screen.getByText('Rules'));
    expect(push).toHaveBeenCalledWith({ pathname: '/modal/rules', params: { presetId: 'hearts' } });
    expect(start).not.toHaveBeenCalled();
    expect(screen.getByDisplayValue('50')).toBeTruthy();
  });
  it('includes a pending name and offers the saved profile in the next match', () => {
    const start = vi.fn();
    const first = render(<GameSetupModal preset={null} onStartGame={start} />);
    fireEvent.change(screen.getByPlaceholderText('Add player name...'), { target: { value: '  Maya  ' } });
    expect(usePlayerLibraryStore.getState().players).toHaveLength(4);
    fireEvent.click(screen.getByText('🚀 Start Match'));
    const player = start.mock.calls[0][0].players[2];
    expect(player.name).toBe('Maya');
    first.unmount();
    usePlayerLibraryStore.getState().loadPlayers();
    render(<GameSetupModal preset={null} onStartGame={start} />);
    fireEvent.click(screen.getByText('+ Maya'));
    expect(screen.queryByText('+ Maya')).toBeNull();
    fireEvent.click(screen.getByText('🚀 Start Match'));
    expect(start.mock.calls[1][0].players[2]).toEqual(player);
  });

  it('prevents duplicate names and explains an empty roster', () => {
    const start = vi.fn();
    render(<GameSetupModal preset={null} onStartGame={start} />);
    const input = screen.getByPlaceholderText('Add player name...');
    fireEvent.change(input, { target: { value: ' player 1 ' } });
    expect(screen.getByText(/already playing/)).toBeDefined();
    fireEvent.click(screen.getByText('🚀 Start Match'));
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.click(screen.getAllByText('Remove')[0]);
    fireEvent.click(screen.getByText('Remove'));
    expect(screen.getByText(/Add at least one/)).toBeDefined();
    fireEvent.click(screen.getByText('🚀 Start Match'));
    expect(start).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText('+ Player 2'));
    fireEvent.click(screen.getByText('🚀 Start Match'));
    expect(start.mock.calls[0][0].players).toHaveLength(1);
  });

  it('requires a positive integer target or a blank for manual scoring', () => {
    const start = vi.fn();
    render(<GameSetupModal preset={null} onStartGame={start} />);
    const input = screen.getByPlaceholderText('No target');
    for (const value of ['-1', '0', '23abc', '1.5', '9007199254740992']) {
      fireEvent.change(input, { target: { value } });
      expect(screen.getByText(/positive whole number/)).toBeDefined();
      fireEvent.click(screen.getByText('🚀 Start Match'));
    }
    expect(start).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.click(screen.getByText('🚀 Start Match'));
    expect(start.mock.calls[0][0].targetScore).toBeUndefined();
    fireEvent.change(input, { target: { value: '125' } });
    fireEvent.click(screen.getByText('🚀 Start Match'));
    expect(start.mock.calls[1][0].targetScore).toBe(125);
  });

  it('renders presets, player roster, and start button', () => {
    const html = renderToString(<GameSetupModal preset={GAME_PRESETS[0]} onStartGame={vi.fn()} />);

    expect(html).toContain('Rummy 500');
    expect(html).toContain('Player 1');
    expect(html).toContain('Player 2');
    expect(html).toContain('Start Match');
  });

  it('renders custom game configuration when preset is null', () => {
    const html = renderToString(<GameSetupModal preset={null} onStartGame={vi.fn()} />);

    expect(html).toContain('Start Match');
  });

  it('safely adds a new player when only crypto.getRandomValues is available', () => {
    const onStartGame = vi.fn();
    try {
      vi.stubGlobal('crypto', {
        getRandomValues: (arr: Uint8Array) => {
          for (let i = 0; i < arr.length; i++) {
            arr[i] = Math.floor(Math.random() * 256);
          }
          return arr;
        },
      });

      render(<GameSetupModal preset={GAME_PRESETS[0]} onStartGame={onStartGame} />);

      const input = screen.getByPlaceholderText('Add player name...');
      fireEvent.change(input, { target: { value: 'Charlie' } });

      const addButton = screen.getByText('+ Add');
      fireEvent.click(addButton);

      expect(screen.getByText('Charlie')).toBeDefined();

      const startButton = screen.getByText('🚀 Start Match');
      fireEvent.click(startButton);

      expect(onStartGame).toHaveBeenCalledTimes(1);
      const passedPlayers = onStartGame.mock.calls[0][0].players;
      expect(passedPlayers.length).toBe(3);
      const newPlayer = passedPlayers.find((p: { name: string }) => p.name === 'Charlie');
      expect(newPlayer).toBeDefined();
      expect(newPlayer.id.startsWith('p_')).toBe(true);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('adds a player when the runtime has no crypto (TALLYHO-S)', () => {
    const onStartGame = vi.fn();
    try {
      vi.stubGlobal('crypto', undefined);

      render(<GameSetupModal preset={GAME_PRESETS[0]} onStartGame={onStartGame} />);

      fireEvent.change(screen.getByPlaceholderText('Add player name...'), { target: { value: 'Dana' } });
      fireEvent.click(screen.getByText('+ Add'));

      expect(screen.getByText('Dana')).toBeDefined();
      fireEvent.click(screen.getByText('🚀 Start Match'));

      const passedPlayers = onStartGame.mock.calls[0][0].players;
      const added = passedPlayers.find((p: { name: string }) => p.name === 'Dana');
      expect(added.id).toMatch(/^p_[0-9a-f-]{36}$/i);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
