import type { AdSensePlacement } from '../constants/adsense';

export interface AdSenseSlotProps {
  publisherId: string;
  slotId: string;
  placement: AdSensePlacement;
  onUnavailable: () => void;
  onLoaded?: () => void;
}

/** Native platforms keep their existing provider-specific ad slots. */
export const adsenseAdsSupported = false;

export function AdSenseSlot(_props: AdSenseSlotProps) {
  return null;
}
