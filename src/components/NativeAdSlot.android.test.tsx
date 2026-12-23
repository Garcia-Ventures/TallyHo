import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { BannerAd } from 'react-native-google-mobile-ads';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const sdk = vi.hoisted(() => ({
  gatherConsent: vi.fn(),
  getConsentInfo: vi.fn(),
  initialize: vi.fn(),
  trackEvent: vi.fn(),
}));

vi.mock('../services/analytics', () => ({ trackEvent: sdk.trackEvent }));
vi.mock('react-native', () => ({
  View: ({ children, onLayout }: { children: React.ReactNode; onLayout: (event: unknown) => void }) => (
    <div>
      <button onClick={() => onLayout({ nativeEvent: { layout: { width: 320.5 } } })}>Layout</button>
      {children}
    </div>
  ),
}));
vi.mock('react-native-google-mobile-ads', () => ({
  AdsConsent: sdk,
  default: () => sdk,
  BannerAdSize: { ANCHORED_ADAPTIVE_BANNER: 'adaptive' },
  BannerAd: (props: React.ComponentProps<typeof BannerAd>) => (
    <div>
      <span>{JSON.stringify([props.unitId, props.width, props.requestOptions])}</span>
      <button onClick={() => props.onAdLoaded?.({ width: 320, height: 50 })}>Load</button>
      <button onClick={() => props.onAdImpression?.()}>Impression</button>
      <button onClick={() => props.onAdFailedToLoad?.(new Error('no fill'))}>Fail</button>
    </div>
  ),
}));

async function mountSlot() {
  const { NativeAdSlot } = await import('./NativeAdSlot.android');
  const callbacks = { onUnavailable: vi.fn(), onLoaded: vi.fn() };
  render(<NativeAdSlot placement="home" unitId="unit" {...callbacks} />);
  fireEvent.click(screen.getByText('Layout'));
  return callbacks;
}

describe('Android banner', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.resetAllMocks();
    sdk.getConsentInfo.mockResolvedValue({ canRequestAds: true });
  });

  it.each(['blocked', 'error'])('falls back without initializing when consent is %s', async (reason) => {
    if (reason === 'blocked') sdk.getConsentInfo.mockResolvedValue({ canRequestAds: false });
    else sdk.gatherConsent.mockRejectedValue(new Error('offline'));
    const { onUnavailable } = await mountSlot();
    await waitFor(() => expect(onUnavailable).toHaveBeenCalledOnce());
    expect(sdk.initialize).not.toHaveBeenCalled();
    expect(screen.queryByText('Load')).toBeNull();
  });

  it('reveals a fill before counting an actual impression', async () => {
    const { onLoaded, onUnavailable } = await mountSlot();
    fireEvent.click(await screen.findByText('Load'));
    expect(sdk.gatherConsent).toHaveBeenCalledBefore(sdk.initialize);
    expect(screen.getByText('["unit",320,{"requestNonPersonalizedAdsOnly":true}]')).toBeDefined();
    expect(onLoaded).toHaveBeenCalledOnce();
    expect(sdk.trackEvent).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText('Impression'));
    expect(sdk.trackEvent).toHaveBeenCalledWith('ad_impression', expect.objectContaining({ placement: 'home' }));
    expect(onLoaded).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByText('Fail'));
    expect(onUnavailable).toHaveBeenCalledOnce();
  });
});
