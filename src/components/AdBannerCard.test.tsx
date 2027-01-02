import { act, fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@gv-tech/ui-native', () => ({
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
  View: ({ children, ...props }: React.ComponentProps<'div'>) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: React.ComponentProps<'span'>) => <span {...props}>{children}</span>,
  Linking: { openURL: vi.fn() },
  StyleSheet: { create: (styles: unknown) => styles },
  Platform: { OS: 'web' },
}));

vi.mock('lucide-react-native', () => ({
  ExternalLink: () => <svg />,
  Megaphone: () => <svg />,
  Sparkles: () => <svg />,
}));

vi.mock('./RemoveAdsModal', () => ({
  RemoveAdsModal: () => <div id="remove-ads-modal" />,
}));

vi.mock('../services/analytics', () => ({
  trackEvent: vi.fn(),
}));

vi.mock('../constants/houseAdRotation', () => ({
  nextHouseAd: (ads: { badge: string }[]) => ads[1],
}));

let mockStoreState = {
  settingsLoaded: true,
  settings: {
    isAdFree: false,
    isAdBlocked: false,
    themeMode: 'system' as const,
    soundEnabled: true,
    hapticsEnabled: true,
    paperGridTexture: true,
  },
};

vi.mock('../stores/useSettingsStore', () => ({
  useSettingsStore: Object.assign(
    (selector?: (s: typeof mockStoreState) => unknown) => (selector ? selector(mockStoreState) : mockStoreState),
    {
      getState: () => mockStoreState,
      setState: (partial: Partial<typeof mockStoreState>) => {
        mockStoreState = { ...mockStoreState, ...partial };
      },
    },
  ),
}));

vi.mock('./AdSenseSlot', () => import('./AdSenseSlot.web'));
import { AdBannerCard } from './AdBannerCard';

describe('AdBannerCard Component', () => {
  afterEach(() => vi.unstubAllEnvs());
  beforeEach(() => {
    vi.stubEnv('EXPO_PUBLIC_ADSENSE_ENABLED', 'false');
    mockStoreState = {
      settingsLoaded: true,
      settings: {
        isAdFree: false,
        isAdBlocked: false,
        themeMode: 'system',
        soundEnabled: true,
        hapticsEnabled: true,
        paperGridTexture: true,
      },
    };
  });

  it('renders house ad banner when user is not ad-free', () => {
    const html = renderToString(<AdBannerCard placement="home" />);
    expect(html).toContain('TALLYHO PRO');
  });

  it('shows the next house ad in the rotation after mount', () => {
    render(<AdBannerCard placement="home" />);
    expect(screen.getByText('PARABLE BLOOM')).toBeDefined();
  });

  it('returns null until on-device settings have loaded', () => {
    mockStoreState.settingsLoaded = false;
    const html = renderToString(<AdBannerCard placement="home" />);
    expect(html).toBe('');
  });

  it('returns null and does not render when user isAdFree', () => {
    mockStoreState.settings.isAdFree = true;

    const html = renderToString(<AdBannerCard placement="home" />);
    expect(html).toBe('');
  });

  it('does not crash when crypto is undefined (React Native Hermes regression test for REACT-NATIVE-N/M)', () => {
    const originalCrypto = globalThis.crypto;
    try {
      // @ts-expect-error - simulating React Native environment where crypto is not defined
      delete globalThis.crypto;

      expect(() => render(<AdBannerCard placement="home" />)).not.toThrow();
      expect(screen.getByText('Supports Free TallyHo')).toBeDefined();
    } finally {
      globalThis.crypto = originalCrypto;
    }
  });
});

describe('web advertising', () => {
  const selector = 'script[src*="pagead/js/adsbygoogle.js"]';
  function script() {
    const node = document.querySelector(selector);
    if (!node) throw new Error('Missing provider script');
    return node;
  }
  beforeEach(() => {
    mockStoreState.settingsLoaded = true;
    mockStoreState.settings.isAdFree = false;
    mockStoreState.settings.isAdBlocked = false;
    vi.stubEnv('EXPO_PUBLIC_ADSENSE_ENABLED', 'true');
    vi.stubEnv('EXPO_PUBLIC_ADSENSE_SITE_READY', 'true');
    vi.stubEnv('EXPO_PUBLIC_ADSENSE_CONSENT_CONFIGURED', 'true');
    vi.stubEnv('EXPO_PUBLIC_ADSENSE_PUBLISHER_ID', 'ca-pub-1234567890123456');
    vi.stubEnv('EXPO_PUBLIC_ADSENSE_HOME_SLOT', '1234567890');
    vi.stubEnv('EXPO_PUBLIC_ADSENSE_GAME_OVER_SLOT', '0987654321');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.useRealTimers();
    document.querySelectorAll(selector).forEach((node) => node.remove());
    delete window.adsbygoogle;
  });
  it('never injects a script before hydration, for Pro, blocked ads or settings', () => {
    mockStoreState.settingsLoaded = false;
    const view = render(<AdBannerCard />);
    mockStoreState.settingsLoaded = true;
    mockStoreState.settings.isAdFree = true;
    view.rerender(<AdBannerCard />);
    mockStoreState.settings.isAdFree = false;
    mockStoreState.settings.isAdBlocked = true;
    view.rerender(<AdBannerCard />);
    mockStoreState.settings.isAdBlocked = false;
    view.rerender(<AdBannerCard placement="settings" />);
    expect(document.querySelector(selector)).toBeNull();
  });
  it('shares a script and keeps filled units while falling back only for unfilled slots', async () => {
    const view = render(
      <>
        <AdBannerCard />
        <AdBannerCard placement="game-over" />
      </>,
    );
    expect(document.querySelectorAll(selector)).toHaveLength(1);
    expect(screen.queryByText('PARABLE BLOOM')).toBeNull();
    fireEvent.load(script());
    expect(window.adsbygoogle).toHaveLength(2);
    const slots = view.container.querySelectorAll('ins');
    expect(slots[0].dataset.adSlot).toBe('1234567890');
    expect(slots[1].dataset.adSlot).toBe('0987654321');
    await act(async () => {
      slots[0].dataset.adStatus = 'filled';
      slots[1].dataset.adStatus = 'unfilled';
    });
    expect(screen.getByText('PARABLE BLOOM')).toBeDefined();
    expect(view.container.querySelector('ins')).toBe(slots[0]);
  });
  it('removes a failed script and permits retry on the next mount', () => {
    const view = render(<AdBannerCard />);
    const failed = script();
    fireEvent.error(failed);
    expect(screen.getByText('PARABLE BLOOM')).toBeDefined();
    view.unmount();
    render(<AdBannerCard />);
    expect(script()).not.toBe(failed);
  });
  it('ignores a late script after timeout or unmount', async () => {
    vi.useFakeTimers();
    const view = render(<AdBannerCard />);
    view.unmount();
    render(<AdBannerCard />);
    const delayed = script();
    await act(async () => {
      vi.advanceTimersByTime(15000);
    });
    expect(screen.getByText('PARABLE BLOOM')).toBeDefined();
    fireEvent.load(delayed);
    expect(window.adsbygoogle).toBeUndefined();
  });
});
