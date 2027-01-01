import { useEffect, useRef } from 'react';

import { trackEvent } from '../services/analytics';
import type { AdSensePlacement } from '../constants/adsense';
import type { AdSenseSlotProps } from './AdSenseSlot';

export type { AdSenseSlotProps };

export const adsenseAdsSupported = true;

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

const AD_STATUS_TIMEOUT_MS = 15000;
let scriptPromise: Promise<void> | null = null;

function loadAdSenseScript(publisherId: string): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.reject(new Error('AdSense requires a browser environment.'));
  }

  const existingScript = document.querySelector<HTMLScriptElement>('script[src*="pagead/js/adsbygoogle.js"]');
  if (window.adsbygoogle && existingScript) {
    return Promise.resolve();
  }
  if (scriptPromise) {
    return scriptPromise;
  }

  let script = existingScript;
  scriptPromise = new Promise<void>((resolve, reject) => {
    if (!script) {
      script = document.createElement('script');
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`;
      script.crossOrigin = 'anonymous';
      script.dataset.adsensePublisher = publisherId;
    }

    if (script.dataset.loaded === 'true') {
      resolve();
      return;
    }

    script.addEventListener(
      'load',
      () => {
        if (script) script.dataset.loaded = 'true';
        resolve();
      },
      { once: true },
    );
    script.addEventListener('error', () => reject(new Error('AdSense script failed to load.')), { once: true });

    if (!script.isConnected) {
      document.head.appendChild(script);
    }
  }).catch((error: unknown) => {
    if (script && script.dataset.loaded !== 'true') {
      script.remove();
    }
    scriptPromise = null;
    throw error;
  });

  return scriptPromise;
}

/**
 * The ad element remains visible while AdSense evaluates the request. It is
 * never hidden behind a house ad; an unfilled/blocked request switches to the
 * existing house-ad card in AdBannerCard.
 */
export function AdSenseSlot({ publisherId, slotId, placement, onUnavailable, onLoaded }: AdSenseSlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let settled = false;
    let timeoutId: number | undefined;
    let observer: MutationObserver | undefined;

    const finish = (filled: boolean) => {
      if (disposed || settled) return;
      settled = true;
      observer?.disconnect();
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);

      if (filled) {
        trackEvent('ad_provider_fill', { provider: 'adsense', placement });
        onLoaded?.();
      } else {
        trackEvent('ad_provider_unavailable', { provider: 'adsense', placement });
        onUnavailable();
      }
    };

    const adElement = document.createElement('ins');
    adElement.className = 'adsbygoogle';
    adElement.style.display = 'block';
    adElement.style.width = '100%';
    adElement.dataset.adClient = publisherId;
    adElement.dataset.adSlot = slotId;
    adElement.dataset.adFormat = 'auto';
    adElement.dataset.fullWidthResponsive = 'true';
    container.replaceChildren(adElement);

    observer = new MutationObserver(() => {
      const status = adElement.getAttribute('data-ad-status');
      if (status === 'filled') finish(true);
      if (status === 'unfilled') finish(false);
    });
    observer.observe(adElement, { attributes: true, attributeFilter: ['data-ad-status'] });

    timeoutId = window.setTimeout(() => finish(false), AD_STATUS_TIMEOUT_MS);

    void loadAdSenseScript(publisherId)
      .then(() => {
        if (disposed) return;
        trackEvent('ad_provider_request', { provider: 'adsense', placement });
        const queue = window.adsbygoogle ?? [];
        window.adsbygoogle = queue;
        queue.push({});
      })
      .catch(() => finish(false));

    return () => {
      disposed = true;
      observer?.disconnect();
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [onLoaded, onUnavailable, placement, publisherId, slotId]);

  return <div ref={containerRef} className="w-full" style={{ minHeight: 90 }} role="region" aria-label="Advertisement" />;
}
