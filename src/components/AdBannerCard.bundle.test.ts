// @vitest-environment node
import { transformFileSync } from '@babel/core';
import { expect, it, vi } from 'vitest';

it('inlines the production Android banner settings with the Expo Babel preset', { timeout: 20000 }, () => {
  // A normal component test has Node's full process.env, unlike the app bundle.
  const unit = 'ca-app-pub-1234567890123456/1234567890';
  vi.stubEnv('NODE_ENV', 'production');
  vi.stubEnv('EXPO_PUBLIC_SHOW_TEST_ADS', 'false');
  vi.stubEnv('EXPO_PUBLIC_ADMOB_BANNER_ANDROID', unit);
  try {
    const caller = { name: 'metro', platform: 'android', isDev: false };
    const code = transformFileSync('src/components/AdBannerCard.tsx', { caller })?.code;
    expect(code).toContain(unit);
    expect(code).toMatch(/EXPO_PUBLIC_SHOW_TEST_ADS["']?\s*:\s*["']false["']/);
  } finally {
    vi.unstubAllEnvs();
  }
});
