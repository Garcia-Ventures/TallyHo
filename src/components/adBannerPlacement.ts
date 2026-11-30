export type AdBannerPlacement = 'home' | 'game-over' | 'settings';

export interface NativeAdSlotProps {
  unitId: string;
  placement: AdBannerPlacement;
  onUnavailable: () => void;
  /** Fired once when the network banner has a fill and is ready to display. */
  onLoaded?: () => void;
}
