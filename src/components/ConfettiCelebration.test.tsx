import { render, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  platform: { OS: 'web' },
  reduced: false,
  fire: Object.assign(vi.fn(), { reset: vi.fn() }),
  cancel: vi.fn(),
  timing: vi.fn(),
}));
vi.mock('canvas-confetti', () => ({ default: mocks.fire }));
vi.mock('react-native', () => ({
  Platform: mocks.platform,
  useWindowDimensions: () => ({ width: 400, height: 800 }),
  View: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
vi.mock('react-native-reanimated', async () => {
  const { useRef } = await import('react');
  return {
    default: { View: () => <i /> },
    Easing: { linear: vi.fn() },
    cancelAnimation: mocks.cancel,
    useSharedValue: () => useRef({ value: 0 }).current,
    useReducedMotion: () => mocks.reduced,
    useAnimatedStyle: vi.fn(),
    withTiming: mocks.timing,
    withDelay: vi.fn(),
  };
});

import { ConfettiCelebration } from './ConfettiCelebration';

describe('ConfettiCelebration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.platform.OS = 'web';
    mocks.reduced = false;
  });
  it('fires one pair of canvas bursts and resets on exit', async () => {
    const view = render(<ConfettiCelebration />);
    view.rerender(<ConfettiCelebration />);
    await waitFor(() => expect(mocks.fire).toHaveBeenCalledTimes(2));
    expect(view.container.childElementCount).toBe(0);
    view.unmount();
    expect(mocks.fire.reset).toHaveBeenCalledTimes(1);
  });
  it('does not restart native particles on rerender', () => {
    mocks.platform.OS = 'android';
    const view = render(<ConfettiCelebration />);
    view.rerender(<ConfettiCelebration />);
    expect(mocks.timing).toHaveBeenCalledTimes(50);
    view.unmount();
    expect(mocks.cancel).toHaveBeenCalledTimes(50);
  });
  it.each(['web', 'android'])('skips reduced motion on %s', async (os) => {
    mocks.platform.OS = os;
    mocks.reduced = true;
    const view = render(<ConfettiCelebration />);
    await vi.dynamicImportSettled();
    expect(view.container.childElementCount).toBe(0);
    expect(mocks.fire).not.toHaveBeenCalled();
  });
});
