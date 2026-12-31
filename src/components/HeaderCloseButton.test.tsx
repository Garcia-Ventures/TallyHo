import { fireEvent, render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

const router = vi.hoisted(() => ({ back: vi.fn(), canGoBack: vi.fn(), replace: vi.fn() }));
vi.mock('expo-router', () => ({ useRouter: () => router }));
vi.mock('../services/audio', () => ({ nativeSound: { playNavigationTap: vi.fn() } }));

vi.mock('react-native', () => ({
  Pressable: ({
    children,
    accessibilityLabel,
    onPress,
  }: React.ComponentProps<'button'> & { accessibilityLabel?: string; onPress?: () => void }) => (
    <button aria-label={accessibilityLabel} onClick={onPress}>
      {children}
    </button>
  ),
}));

vi.mock('lucide-react-native', () => ({
  X: () => <svg />,
}));

import { HeaderCloseButton } from './HeaderCloseButton';

describe('HeaderCloseButton Component', () => {
  it('replaces a direct entry with home, and goes back when there is history', () => {
    const view = render(<HeaderCloseButton />);
    const close = view.getByLabelText('Close modal');
    router.canGoBack.mockReturnValue(false);
    fireEvent.click(close);
    expect(router.back).not.toHaveBeenCalled();
    expect(router.replace).toHaveBeenCalledWith('/');
    router.canGoBack.mockReturnValue(true);
    fireEvent.click(close);
    expect(router.back).toHaveBeenCalledTimes(1);
    expect(router.replace).toHaveBeenCalledTimes(1);
  });

  it('renders modal close button with accessibility label', () => {
    const html = renderToString(<HeaderCloseButton />);
    expect(html).toContain('aria-label="Close modal"');
  });
});
