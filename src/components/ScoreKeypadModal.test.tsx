import { fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('react-native-svg', () => ({ default: 'svg', Path: 'path' }));
vi.mock('@gv-tech/ui-native', () => ({
  useTheme: () => ({ resolvedTheme: 'dark' }),
  Button: ({
    children,
    onPress,
    testID,
    ...props
  }: React.ComponentProps<'button'> & { onPress?: () => void; testID?: string }) => {
    return (
      <button onClick={onPress} data-testid={testID} {...props}>
        {children}
      </button>
    );
  },
  Card: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  CardContent: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
}));

vi.mock('react-native', () => ({
  ScrollView: ({ children }: React.ComponentProps<'div'>) => <div>{children}</div>,
  Pressable: ({ children, onPress }: React.ComponentProps<'button'> & { onPress: () => void }) => (
    <button onClick={onPress}>{children}</button>
  ),
  Modal: ({ children, visible }: { children: React.ReactNode; visible?: boolean }) =>
    visible ? <div>{children}</div> : null,
  View: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
}));

vi.mock('../services/audio', () => ({
  nativeSound: {
    playKeypadTap: vi.fn(),
    playKeypadClear: vi.fn(),
    playRoundSubmit: vi.fn(),
  },
}));

import type { Player } from '../types/game';
import { ScoreKeypadModal } from './ScoreKeypadModal';

describe('ScoreKeypadModal Component', () => {
  const mockPlayer: Player = {
    id: 'p1',
    name: 'Alice',
    color: '#E5A93C',
    initials: 'A',
  };

  it('renders the score pad for the selected player', () => {
    const handleSubmit = vi.fn();

    const html = renderToString(<ScoreKeypadModal player={mockPlayer} onSubmitScore={handleSubmit} />);

    expect(html).toContain('Alice');
    expect(html).toContain('Save Round Score');
  });

  it('submits the entered points so the parent can navigate once', () => {
    const handleSubmit = vi.fn();

    render(<ScoreKeypadModal player={mockPlayer} onSubmitScore={handleSubmit} />);
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(screen.getByRole('button', { name: '0' }));
    fireEvent.click(screen.getByRole('button', { name: 'Save Round Score' }));

    expect(handleSubmit).toHaveBeenCalledWith(expect.objectContaining({ playerId: 'p1', points: 50 }));
  });
});
