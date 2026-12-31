import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@gv-tech/ui-native', () => ({
  useTheme: () => ({ resolvedTheme: 'dark' }),
  Button: ({ children, onPress, ...props }: React.ComponentProps<'button'> & { onPress?: () => void }) => (
    <button onClick={onPress} {...props}>
      {children}
    </button>
  ),
  Input: ({
    value,
    placeholder,
    onChangeText,
  }: React.ComponentProps<'input'> & { onChangeText: (value: string) => void }) => (
    <input value={value} placeholder={placeholder} onChange={(event) => onChangeText(event.target.value)} />
  ),
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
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
  ActivityIndicator: () => <div>Loading...</div>,
  StyleSheet: { create: (styles: unknown) => styles },
  Platform: { OS: 'web' },
}));

vi.mock('lucide-react-native', () => ({
  AlertCircle: () => <svg />,
  Mail: () => <svg />,
  Sparkles: () => <svg />,
  X: () => <svg />,
}));

vi.mock('../services/purchases', () => ({
  restoreAdFreePurchases: vi.fn().mockResolvedValue({ success: true, isPro: true }),
}));

vi.mock('../services/analytics', () => ({
  trackEvent: vi.fn(),
}));

vi.mock('../services/audio', () => ({ nativeSound: { playVictoryFanfare: vi.fn() } }));
vi.mock('../utils/toast', () => ({ showToast: vi.fn() }));

import { restoreAdFreePurchases } from '../services/purchases';
import { useSettingsStore } from '../stores/useSettingsStore';
import { RestorePurchaseModal } from './RestorePurchaseModal';

function submitRestore() {
  fireEvent.click(screen.getByText('Restore TallyHo Pro'));
}

describe('RestorePurchaseModal Component', () => {
  it('keeps the form open after a failed lookup and grants Pro only on a verified retry', async () => {
    const close = vi.fn();
    const restore = vi.mocked(restoreAdFreePurchases);
    restore
      .mockResolvedValueOnce({ success: false, isPro: false, error: 'offline' })
      .mockResolvedValueOnce({ success: false, isPro: false, noEntitlement: true })
      .mockResolvedValueOnce({ success: true, isPro: true });
    render(<RestorePurchaseModal isOpen onClose={close} />);
    fireEvent.change(screen.getByPlaceholderText('your.email@example.com'), { target: { value: ' Ada@Example.com ' } });
    submitRestore();
    expect(await screen.findByText(/Unable to verify/)).toBeDefined();
    expect(restore).toHaveBeenCalledWith('ada@example.com');
    submitRestore();
    expect(await screen.findByText(/No active TallyHo Pro purchase/)).toBeDefined();
    expect(close).not.toHaveBeenCalled();
    expect(useSettingsStore.getState().settings.isAdFree).toBe(false);
    submitRestore();
    await waitFor(() => expect(close).toHaveBeenCalledOnce());
    expect(useSettingsStore.getState().settings.isAdFree).toBe(true);
    useSettingsStore.getState().resetAdFreeStatus();
  });

  it('returns null when isOpen is false', () => {
    const html = renderToString(<RestorePurchaseModal isOpen={false} onClose={vi.fn()} />);
    expect(html).toBe('');
  });

  it('renders restore purchase modal with email input and action buttons when open', () => {
    const html = renderToString(<RestorePurchaseModal isOpen={true} onClose={vi.fn()} />);

    expect(html).toContain('Restore Pro Access');
    expect(html).toContain('Restore TallyHo Pro');
  });
});
