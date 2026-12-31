import { render } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';

const motion = vi.hoisted(() => ({ reduced: false, timing: vi.fn(), cancel: vi.fn() }));
vi.mock('@gv-tech/ui-native', () => ({ useTheme: () => ({ resolvedTheme: 'light' }), Text: 'span' }));
vi.mock('react-native', () => ({ View: ({ children }: React.PropsWithChildren) => <div>{children}</div> }));
vi.mock('react-native-svg', () => ({ default: 'svg', Path: 'path' }));
vi.mock('react-native-reanimated', async () => {
  const { useRef } = await import('react');
  return {
    default: { View: ({ children }: React.PropsWithChildren) => <div>{children}</div> },
    useSharedValue: () => useRef({ value: 1 }).current,
    useReducedMotion: () => motion.reduced,
    useAnimatedStyle: vi.fn(),
    cancelAnimation: motion.cancel,
    withTiming: motion.timing,
  };
});

import { LiveMarker } from './LiveMarker';

beforeEach(() => {
  vi.clearAllMocks();
  motion.reduced = false;
});

it('draws only on a round increase', () => {
  const view = render(<LiveMarker round={2} />);
  expect(motion.timing).not.toHaveBeenCalled();
  view.rerender(<LiveMarker round={3} />);
  view.rerender(<LiveMarker round={3} />);
  view.rerender(<LiveMarker round={2} />);
  expect(motion.timing).toHaveBeenCalledTimes(1);
});

it('draws once for victory and cancels on exit', () => {
  const view = render(<LiveMarker victory />);
  view.rerender(<LiveMarker victory />);
  expect(motion.timing).toHaveBeenCalledTimes(1);
  view.unmount();
  expect(motion.cancel).toHaveBeenCalledTimes(1);
});

it('keeps the label visible without animating for reduced motion', () => {
  motion.reduced = true;
  const view = render(<LiveMarker victory />);
  expect(view.getByText('Game Night Champion')).toBeTruthy();
  expect(motion.timing).not.toHaveBeenCalled();
});
