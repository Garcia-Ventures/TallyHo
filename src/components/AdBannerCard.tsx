import { Badge, Button, Card, CardContent, Text } from '@gv-tech/ui-native';
import { ExternalLink, Megaphone, Sparkles } from 'lucide-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Linking, Platform, View } from 'react-native';

import { resolveAndroidBannerUnitId } from '../constants/admob';
import { resolveAdSenseSlotConfig } from '../constants/adsense';
import { PALETTE } from '../constants/colors';
import type { AdContent } from '../constants/config';
import { AD_CONFIG } from '../constants/config';
import { nextHouseAd } from '../constants/houseAdRotation';
import { trackEvent } from '../services/analytics';
import { useSettingsStore } from '../stores/useSettingsStore';
import type { AdBannerPlacement } from './adBannerPlacement';
import { AdSenseSlot, adsenseAdsSupported } from './AdSenseSlot';
import { NativeAdSlot, nativeAdsSupported } from './NativeAdSlot';
import { RemoveAdsModal } from './RemoveAdsModal';

interface AdBannerCardProps {
  placement?: AdBannerPlacement;
  className?: string;
}

export function AdBannerCard({ placement = 'home', className = '' }: AdBannerCardProps) {
  const settings = useSettingsStore((state) => state.settings);
  const settingsLoaded = useSettingsStore((state) => state.settingsLoaded);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [networkUnavailable, setNetworkUnavailable] = useState(false);
  const [networkLoaded, setNetworkLoaded] = useState(false);
  const [adContent, setAdContent] = useState<AdContent>(AD_CONFIG.houseAds[0]);
  const impressionKey = useRef<string | null>(null);
  const onNetworkUnavailable = useCallback(() => {
    setNetworkUnavailable(true);
    setNetworkLoaded(false);
  }, []);
  const onNetworkLoaded = useCallback(() => setNetworkLoaded(true), []);

  // Metro only inlines EXPO_PUBLIC variables accessed directly by name.
  const unitId = nativeAdsSupported
    ? resolveAndroidBannerUnitId({
        EXPO_PUBLIC_SHOW_TEST_ADS: process.env.EXPO_PUBLIC_SHOW_TEST_ADS,
        EXPO_PUBLIC_ADMOB_BANNER_ANDROID: process.env.EXPO_PUBLIC_ADMOB_BANNER_ANDROID,
      })
    : null;
  const adSenseSlot =
    Platform.OS === 'web' && adsenseAdsSupported && placement !== 'settings'
      ? resolveAdSenseSlotConfig(
          {
            EXPO_PUBLIC_ADSENSE_ENABLED: process.env.EXPO_PUBLIC_ADSENSE_ENABLED,
            EXPO_PUBLIC_ADSENSE_SITE_READY: process.env.EXPO_PUBLIC_ADSENSE_SITE_READY,
            EXPO_PUBLIC_ADSENSE_CONSENT_CONFIGURED: process.env.EXPO_PUBLIC_ADSENSE_CONSENT_CONFIGURED,
            EXPO_PUBLIC_ADSENSE_PUBLISHER_ID: process.env.EXPO_PUBLIC_ADSENSE_PUBLISHER_ID,
            EXPO_PUBLIC_ADSENSE_HOME_SLOT: process.env.EXPO_PUBLIC_ADSENSE_HOME_SLOT,
            EXPO_PUBLIC_ADSENSE_GAME_OVER_SLOT: process.env.EXPO_PUBLIC_ADSENSE_GAME_OVER_SLOT,
          },
          placement,
        )
      : null;
  const canAttemptNative =
    settingsLoaded &&
    !settings.isAdFree &&
    !settings.isAdBlocked &&
    nativeAdsSupported &&
    Boolean(unitId) &&
    !networkUnavailable;
  const canAttemptWeb =
    settingsLoaded &&
    !settings.isAdFree &&
    !settings.isAdBlocked &&
    Platform.OS === 'web' &&
    adsenseAdsSupported &&
    Boolean(adSenseSlot) &&
    !networkUnavailable;
  const showNetwork = canAttemptNative && networkLoaded;
  // AdSense must stay visible while its request is pending; never hide it behind
  // a house ad. A no-fill, blocked script, or timeout switches to the house card.
  const showWebNetwork = canAttemptWeb;
  const showHouseAd = !showNetwork && !showWebNetwork;

  // Select ad content on mount & track impression.
  // The ref skips a second run of the same placement (React strict mode)
  // so the rotation advances once per real impression.
  useEffect(() => {
    if (!settingsLoaded || settings.isAdFree || showNetwork || showWebNetwork) {
      return;
    }

    const key = `${placement}:${settings.isAdBlocked}`;
    if (impressionKey.current === key) {
      return;
    }
    impressionKey.current = key;

    // Hermes on Android does not provide a global `crypto` object (REACT-NATIVE-N/M).
    // Use getRandomValues when available, otherwise fall back to Math.random.
    const getRandomIndex = (length: number): number => {
      try {
        const cryptoObj = typeof globalThis !== 'undefined' ? (globalThis as { crypto?: Crypto }).crypto : undefined;
        if (cryptoObj?.getRandomValues) {
          const array = new Uint32Array(1);
          cryptoObj.getRandomValues(array);
          return array[0] % length;
        }
      } catch {
        // fall through to Math.random below
      }
      return Math.floor(Math.random() * length);
    };

    const selectedAd = settings.isAdBlocked
      ? AD_CONFIG.adBlockerFallbackAd
      : nextHouseAd(AD_CONFIG.houseAds, getRandomIndex);

    setAdContent(selectedAd);

    trackEvent('ad_impression', {
      adId: selectedAd.id,
      placement,
      badge: selectedAd.badge,
    });
  }, [placement, settings.isAdBlocked, settings.isAdFree, settingsLoaded, showNetwork, showWebNetwork]);

  if (!settingsLoaded || settings.isAdFree) {
    return null;
  }

  const handleAction = () => {
    trackEvent('ad_click', {
      adId: adContent.id,
      placement,
      badge: adContent.badge,
      hasExternalLink: Boolean(adContent.linkUrl),
    });

    if (adContent.linkUrl) {
      void Linking.openURL(adContent.linkUrl);
    } else {
      setIsUpgradeModalOpen(true);
    }
  };

  const isFallback = settings.isAdBlocked;

  return (
    <View className={className}>
      {/* Keep one NativeAdSlot mounted so a successful fill does not remount the banner. */}
      {canAttemptNative && unitId ? (
        <View
          pointerEvents={showNetwork ? 'auto' : 'none'}
          accessibilityElementsHidden={!showNetwork}
          importantForAccessibility={showNetwork ? 'yes' : 'no-hide-descendants'}
          style={showNetwork ? undefined : { position: 'absolute', opacity: 0, left: 0, right: 0, zIndex: -1 }}
        >
          <Card className="border-border bg-card overflow-visible rounded-2xl border p-5 shadow-xs">
            <CardContent className="gap-3.5 p-0">
              <View className="flex-row items-center justify-between">
                <Badge variant="secondary" className="bg-chip-mustard/20 px-2.5 py-0.5">
                  <Text className="text-chip-mustard text-[9px] font-black tracking-wider uppercase">Ad</Text>
                </Badge>
                <Text className="text-muted-foreground text-[10px] font-medium">Supports Free TallyHo</Text>
              </View>
              <NativeAdSlot
                unitId={unitId}
                placement={placement}
                onUnavailable={onNetworkUnavailable}
                onLoaded={onNetworkLoaded}
              />
            </CardContent>
          </Card>
        </View>
      ) : null}

      {showWebNetwork && adSenseSlot ? (
        <Card className="border-border bg-card overflow-visible rounded-2xl border p-5 shadow-xs">
          <CardContent className="gap-3.5 p-0">
            <View className="flex-row items-center justify-between">
              <Badge variant="secondary" className="bg-chip-mustard/20 px-2.5 py-0.5">
                <Text className="text-chip-mustard text-[9px] font-black tracking-wider uppercase">Ad</Text>
              </Badge>
              <Text className="text-muted-foreground text-[10px] font-medium">Supports Free TallyHo</Text>
            </View>
            <AdSenseSlot
              publisherId={adSenseSlot.publisherId}
              slotId={adSenseSlot.slotId}
              placement={placement}
              onUnavailable={onNetworkUnavailable}
              onLoaded={onNetworkLoaded}
            />
          </CardContent>
        </Card>
      ) : null}

      {showHouseAd ? (
        <>
          <Card className="border-border bg-card rounded-2xl border p-5 shadow-xs">
            <CardContent className="gap-3.5 p-0">
              <View className="flex-row items-center justify-between">
                <Badge
                  variant="secondary"
                  className={isFallback ? 'bg-chip-purple/20 px-2.5 py-0.5' : 'bg-chip-mustard/20 px-2.5 py-0.5'}
                >
                  <Text
                    className={`text-[9px] font-black tracking-wider uppercase ${
                      isFallback ? 'text-chip-purple' : 'text-chip-mustard'
                    }`}
                  >
                    {adContent.badge}
                  </Text>
                </Badge>

                <Text className="text-muted-foreground text-[10px] font-medium">Supports Free TallyHo</Text>
              </View>

              <View className="flex-row items-start gap-3">
                <View className="bg-chip-mustard/15 mt-0.5 h-9 w-9 items-center justify-center rounded-xl">
                  {isFallback ? (
                    <Megaphone size={18} color={PALETTE.chip.purple} />
                  ) : adContent.linkUrl ? (
                    <ExternalLink size={18} color={PALETTE.chip.mustard} />
                  ) : (
                    <Sparkles size={18} color={PALETTE.chip.mustard} />
                  )}
                </View>

                <View className="flex-1 gap-1">
                  <Text className="text-foreground text-sm font-black">{adContent.title}</Text>
                  <Text className="text-muted-foreground text-xs leading-relaxed font-medium">
                    {adContent.description}
                  </Text>
                </View>
              </View>

              <Button
                onPress={handleAction}
                variant="outline"
                className="border-chip-mustard/40 bg-chip-mustard/10 h-10 w-full items-center justify-center rounded-xl"
              >
                <Text className="text-chip-mustard text-xs font-black">{adContent.actionText}</Text>
              </Button>
            </CardContent>
          </Card>

          <RemoveAdsModal isOpen={isUpgradeModalOpen} onClose={() => setIsUpgradeModalOpen(false)} />
        </>
      ) : null}
    </View>
  );
}
