import { useEffect, useRef } from 'react';

import { trackEvent } from '../services/analytics';
import type { AdSenseSlotProps } from './AdSenseSlot';

export type { AdSenseSlotProps };

export const adsenseAdsSupported = true;

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

const AD_STATUS_TIMEOUT_MS = 15000;

// Share one script across placements without retaining callbacks from unmounted slots.
function getScript(publisherId: string) {
  const src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`;
  const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
  if (existing) return existing;
  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = src;
  script.addEventListener(
    'load',
    () => {
      script.dataset.loaded = 'true';
    },
    { once: true },
  );
  script.addEventListener('error', () => script.remove(), { once: true });
  return script;
}

/**
 * The ad element remains visible while AdSense evaluates the request. It is
 * never hidden behind a house ad; an unfilled/blocked request switches to the
 * existing house-ad card in AdBannerCard.
 */
export function AdSenseSlot({ publisherId, slotId, placement, onUnavailable, onLoaded }: AdSenseSlotProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const script = getScript(publisherId);
    let settled = false;
    let requested = false;
    function cleanup() {
      settled = true;
      observer.disconnect();
      window.clearTimeout(timeoutId);
      script.removeEventListener('load', request);
      script.removeEventListener('error', unavailable);
    }
    function unavailable() {
      if (settled) return;
      cleanup();
      trackEvent('ad_provider_unavailable', { provider: 'adsense', placement });
      onUnavailable();
    }
    function request() {
      if (settled || requested) return;
      requested = true;
      try {
        trackEvent('ad_provider_request', { provider: 'adsense', placement });
        (window.adsbygoogle ??= []).push({});
      } catch {
        unavailable();
      }
    }

    const adElement = document.createElement('ins');
    adElement.className = 'adsbygoogle';
    adElement.style.display = 'block';
    adElement.style.width = '100%';
    adElement.dataset.adClient = publisherId;
    adElement.dataset.adSlot = slotId;
    adElement.dataset.adFormat = 'auto';
    adElement.dataset.fullWidthResponsive = 'true';
    container.replaceChildren(adElement);

    const observer = new MutationObserver(() => {
      if (settled) return;
      const status = adElement.dataset.adStatus;
      if (status === 'unfilled') unavailable();
      if (status === 'filled' || status === 'unfill-optimized') {
        cleanup();
        if (status === 'filled') {
          trackEvent('ad_provider_fill', { provider: 'adsense', placement });
          onLoaded?.();
        }
      }
    });
    observer.observe(adElement, { attributes: true, attributeFilter: ['data-ad-status'] });
    const timeoutId = window.setTimeout(unavailable, AD_STATUS_TIMEOUT_MS);
    script.addEventListener('load', request);
    script.addEventListener('error', unavailable);
    if (!script.isConnected) document.head.appendChild(script);
    else if (script.dataset.loaded === 'true' || window.adsbygoogle) queueMicrotask(request);
    return cleanup;
  }, [onLoaded, onUnavailable, placement, publisherId, slotId]);

  return <section ref={containerRef} className="w-full" style={{ minHeight: 90 }} aria-label="Advertisement" />;
}
