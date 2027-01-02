import { describe, expect, it } from 'vitest';

import { resolveAdSenseSlotConfig } from './adsense';

const publisherId = 'ca-pub-2441210659621996';
const baseEnv = {
  EXPO_PUBLIC_ADSENSE_ENABLED: 'true',
  EXPO_PUBLIC_ADSENSE_SITE_READY: 'true',
  EXPO_PUBLIC_ADSENSE_CONSENT_CONFIGURED: 'true',
  EXPO_PUBLIC_ADSENSE_PUBLISHER_ID: publisherId,
  EXPO_PUBLIC_ADSENSE_HOME_SLOT: '1234567890',
  EXPO_PUBLIC_ADSENSE_GAME_OVER_SLOT: '9876543210',
};

describe('resolveAdSenseSlotConfig', () => {
  it('returns the requested slot when every readiness gate is enabled', () => {
    expect(resolveAdSenseSlotConfig(baseEnv, 'home')).toEqual({ publisherId, slotId: '1234567890' });
    expect(resolveAdSenseSlotConfig(baseEnv, 'game-over')).toEqual({ publisherId, slotId: '9876543210' });
  });

  it.each([
    'EXPO_PUBLIC_ADSENSE_ENABLED',
    'EXPO_PUBLIC_ADSENSE_SITE_READY',
    'EXPO_PUBLIC_ADSENSE_CONSENT_CONFIGURED',
  ] as const)('keeps ads disabled unless %s is explicitly true', (key) => {
    expect(resolveAdSenseSlotConfig({ ...baseEnv, [key]: 'false' }, 'home')).toBeNull();
  });

  it('rejects malformed publisher and slot identifiers', () => {
    expect(resolveAdSenseSlotConfig({ ...baseEnv, EXPO_PUBLIC_ADSENSE_PUBLISHER_ID: '' }, 'home')).toBeNull();
    expect(resolveAdSenseSlotConfig({ ...baseEnv, EXPO_PUBLIC_ADSENSE_HOME_SLOT: 'abc' }, 'home')).toBeNull();
    expect(resolveAdSenseSlotConfig({ ...baseEnv, EXPO_PUBLIC_ADSENSE_PUBLISHER_ID: 'pub-123' }, 'home')).toBeNull();
  });
});
