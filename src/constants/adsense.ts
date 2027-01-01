export type AdSensePlacement = 'home' | 'game-over';

export interface AdSenseEnv {
  EXPO_PUBLIC_ADSENSE_ENABLED?: string;
  EXPO_PUBLIC_ADSENSE_SITE_READY?: string;
  EXPO_PUBLIC_ADSENSE_CONSENT_CONFIGURED?: string;
  EXPO_PUBLIC_ADSENSE_PUBLISHER_ID?: string;
  EXPO_PUBLIC_ADSENSE_HOME_SLOT?: string;
  EXPO_PUBLIC_ADSENSE_GAME_OVER_SLOT?: string;
}

export interface AdSenseSlotConfig {
  publisherId: string;
  slotId: string;
}

/**
 * Network ads stay off until the site is approved, consent messages are
 * published, and the production feature flag is explicitly enabled.
 */
export function resolveAdSenseSlotConfig(
  env: AdSenseEnv,
  placement: AdSensePlacement,
): AdSenseSlotConfig | null {
  if (
    env.EXPO_PUBLIC_ADSENSE_ENABLED !== 'true' ||
    env.EXPO_PUBLIC_ADSENSE_SITE_READY !== 'true' ||
    env.EXPO_PUBLIC_ADSENSE_CONSENT_CONFIGURED !== 'true'
  ) {
    return null;
  }

  const publisherId = env.EXPO_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() ?? '';
  const slotId = (
    placement === 'home' ? env.EXPO_PUBLIC_ADSENSE_HOME_SLOT : env.EXPO_PUBLIC_ADSENSE_GAME_OVER_SLOT
  )?.trim();

  if (!/^ca-pub-\d{16}$/.test(publisherId) || !slotId || !/^\d+$/.test(slotId)) {
    return null;
  }

  return { publisherId, slotId };
}
