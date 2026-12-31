import { render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('react-native', () => ({
  View: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
}));

const motion = vi.hoisted(() => ({ reduced: false, cancel: vi.fn(), timing: vi.fn() }));
vi.mock('react-native-reanimated', async () => {
  const { useRef } = await import('react');
  return {
    default: {
      View: ({
        children,
        style,
        'aria-hidden': hidden,
        pointerEvents,
      }: React.ComponentProps<'div'> & { pointerEvents: string }) => (
        <div aria-hidden={hidden} data-events={pointerEvents} style={style}>
          {children}
        </div>
      ),
    },
    useSharedValue: (value: number) => useRef({ value }).current,
    useAnimatedStyle: () => ({}),
    useReducedMotion: () => motion.reduced,
    cancelAnimation: motion.cancel,
    withTiming: motion.timing,
    Easing: { inOut: vi.fn(), cubic: vi.fn() },
  };
});

import { FlipCardContainer } from './FlipCardContainer';

const card = (flipped: boolean) => (
  <FlipCardContainer isFlipped={flipped} frontComponent="Scores" backComponent="Play" />
);

describe('FlipCardContainer Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    motion.reduced = false;
  });

  it('renders only the front face until the card is flipped', () => {
    const closed = renderToString(
      <FlipCardContainer
        isFlipped={false}
        frontComponent={<div>Front Face View</div>}
        backComponent={<div>Back Face View</div>}
      />,
    );
    expect(closed).toContain('Front Face View');
    expect(closed).not.toContain('Back Face View');

    const open = renderToString(
      <FlipCardContainer
        isFlipped={true}
        frontComponent={<div>Front Face View</div>}
        backComponent={<div>Back Face View</div>}
      />,
    );
    expect(open).toContain('Front Face View');
    expect(open).toContain('Back Face View');
  });

  it('cancels interrupted flips and hides the inactive face', () => {
    const view = render(card(false));
    view.rerender(card(true));
    expect(view.getByText('Scores').getAttribute('aria-hidden')).toBe('true');
    expect(view.getByText('Scores').getAttribute('data-events')).toBe('none');
    view.rerender(card(false));
    expect(view.getByText('Play').getAttribute('aria-hidden')).toBe('true');
    expect(view.getByText('Scores').getAttribute('aria-hidden')).toBe('false');
    expect(motion.timing).toHaveBeenLastCalledWith(0, expect.objectContaining({ duration: 350 }));
    expect(motion.cancel).toHaveBeenCalledTimes(2);
  });

  it('switches immediately with reduced motion', () => {
    motion.reduced = true;
    motion.timing.mockClear();
    const view = render(card(false));
    view.rerender(card(true));
    expect(view.getByText('Scores').style.display).toBe('none');
    expect(view.getByText('Play').style.display).toBe('flex');
    expect(motion.timing).not.toHaveBeenCalled();
  });
});
