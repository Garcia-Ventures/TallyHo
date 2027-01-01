import type { NativeAdSlotProps } from './adBannerPlacement';

// Metro resolves WebAdSlot.web.tsx in the browser.
export function getHomeUnit(): { client: string; slot: string } | null {
  return null;
}

export function WebAdSlot(_props: NativeAdSlotProps & { client: string }) {
  return null;
}
