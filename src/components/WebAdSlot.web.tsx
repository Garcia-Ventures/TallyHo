import { useEffect, useRef } from 'react';

import { trackEvent } from '../services/analytics';
import type { NativeAdSlotProps } from './adBannerPlacement';
import { homeUnit, loadAdSense } from './webAds';

export function getHomeUnit() {
  if (__DEV__ || typeof window === 'undefined' || process.env.EXPO_PUBLIC_SHOW_TEST_ADS === 'true') return null;
  return homeUnit(
    window.location.hostname,
    process.env.EXPO_PUBLIC_ADSENSE_ENABLED,
    process.env.EXPO_PUBLIC_ADSENSE_CLIENT,
    process.env.EXPO_PUBLIC_ADSENSE_HOME_SLOT,
  );
}

export function WebAdSlot({ client, unitId, placement, onUnavailable }: NativeAdSlotProps & { client: string }) {
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let active = true;
    const details = { placement, provider: 'adsense' };
    const observer = new MutationObserver(checkStatus);
    const timer = setTimeout(() => finish('timeout'), 15000);

    function stop() {
      active = false;
      observer.disconnect();
      clearTimeout(timer);
    }

    function finish(result: string) {
      if (!active) return;
      stop();
      if (result !== 'filled') onUnavailable();
      trackEvent('web_ad_result', { ...details, result });
    }

    function checkStatus() {
      const status = element?.getAttribute('data-ad-status');
      if (status === 'filled' || status === 'unfilled') finish(status);
    }

    observer.observe(element, { attributes: true, attributeFilter: ['data-ad-status'] });
    void loadAdSense(client)
      .then(() => {
        if (!active) return;
        const google = window as Window & { adsbygoogle?: { push: (options: object) => unknown } };
        trackEvent('web_ad_requested', details);
        (google.adsbygoogle ??= [] as object[]).push({});
        checkStatus();
      })
      .catch(() => finish('error'));
    return stop;
  }, [client, unitId, placement, onUnavailable]);

  return (
    <ins
      ref={ref}
      className="adsbygoogle"
      style={{ display: 'block', width: '100%', minHeight: 90 }}
      data-ad-client={client}
      data-ad-slot={unitId}
      data-ad-format="horizontal"
    />
  );
}
