import '../src/styles';
import '../src/shim-require';
import { ThemeProvider } from '@gv-tech/ui-native';
import * as Sentry from '@sentry/react-native';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { BrandLogo } from '../src/components/brand/BrandLogo';
import { CustomHeader, type CustomHeaderProps } from '../src/components/CustomHeader';
import { ErrorBoundary } from '../src/components/ErrorBoundary';
import { HeaderBackButton } from '../src/components/HeaderBackButton';
import { HeaderCloseButton } from '../src/components/HeaderCloseButton';
import { RulebookButton } from '../src/components/RulebookButton';
import { useTallyHoTheme } from '../src/hooks/useTallyHoTheme';
import { initAnalytics } from '../src/services/analytics';
import {
  initPurchases,
  setProGrantListener,
  setProRevokeListener,
  syncProEntitlement,
} from '../src/services/purchases';
import { hydrateStorage } from '../src/services/storage';
import { useGameStore } from '../src/stores/useGameStore';
import { usePlayerLibraryStore } from '../src/stores/usePlayerLibraryStore';
import { useSettingsStore } from '../src/stores/useSettingsStore';
import { initAppSentry } from '../src/utils/initSentry';
import { AppToaster } from '../src/utils/toast';

initAppSentry();
setProGrantListener(() => {
  useSettingsStore.getState().purchaseRemoveAds();
});
setProRevokeListener(() => {
  useSettingsStore.getState().resetAdFreeStatus();
});

// Stable module-scope header components (avoids redefining components during render).
function WebHeader(props: CustomHeaderProps) {
  return <CustomHeader {...props} />;
}

function AppLogoTitle() {
  return <BrandLogo />;
}

function MatchRulesButton() {
  const presetId = useGameStore((state) => state.activeGame?.presetId);
  return <RulebookButton presetId={presetId} />;
}

function ThemedHeaderCloseButton() {
  const { ink: tintColor } = useTallyHoTheme();
  return <HeaderCloseButton tintColor={tintColor} />;
}

function GameOverHeaderCloseButton() {
  const { ink: tintColor } = useTallyHoTheme();
  return (
    <HeaderCloseButton
      tintColor={tintColor}
      onPress={() => {
        useGameStore.getState().clearActiveGame();
      }}
    />
  );
}

function PrivacyHeaderBackButton() {
  const { ink: tintColor } = useTallyHoTheme();
  return <HeaderBackButton tintColor={tintColor} />;
}

function ThemedStack() {
  const { ink, card, paper } = useTallyHoTheme();
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: card,
        },
        headerTintColor: ink,
        headerTitleStyle: { fontWeight: '900' },
        headerTitleAlign: 'center',
        contentStyle: {
          backgroundColor: paper,
        },
        header: Platform.OS === 'web' ? WebHeader : undefined,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerTitle: AppLogoTitle,
          headerTitleAlign: 'center',
        }}
      />
      <Stack.Screen
        name="match/[id]"
        options={{
          title: 'Active Match',
          headerRight: MatchRulesButton,
          headerBackTitle: 'Home',
        }}
      />
      <Stack.Screen
        name="modal/setup"
        options={{
          presentation: 'modal',
          title: 'New Game Setup',
          headerShown: true,
          headerBackVisible: false,
          headerLeft: () => null,
          headerRight: ThemedHeaderCloseButton,
        }}
      />
      <Stack.Screen
        name="modal/rules"
        options={{
          presentation: 'modal',
          title: 'Game Rules',
          headerShown: true,
          headerBackVisible: false,
          headerLeft: () => null,
          headerRight: ThemedHeaderCloseButton,
        }}
      />
      <Stack.Screen
        name="modal/game-request"
        options={{
          presentation: 'modal',
          title: 'Request a Game',
          headerShown: true,
          headerBackVisible: false,
          headerLeft: () => null,
          headerRight: ThemedHeaderCloseButton,
        }}
      />
      <Stack.Screen
        name="modal/keypad"
        options={{
          presentation: 'modal',
          title: 'Enter Score',
          headerShown: true,
          headerBackVisible: false,
          headerLeft: () => null,
          headerRight: ThemedHeaderCloseButton,
        }}
      />
      <Stack.Screen
        name="modal/game-over"
        options={{
          presentation: 'modal',
          title: '🏆 Game Night Champion',
          headerShown: true,
          headerBackVisible: false,
          headerLeft: () => null,
          headerRight: GameOverHeaderCloseButton,
        }}
      />
      <Stack.Screen
        name="modal/history-log"
        options={{
          presentation: 'modal',
          title: 'Match History',
          headerShown: true,
          headerBackVisible: false,
          headerLeft: () => null,
          headerRight: ThemedHeaderCloseButton,
        }}
      />
      <Stack.Screen
        name="modal/round-history"
        options={{
          presentation: 'modal',
          title: 'Round History',
          headerShown: true,
          headerBackVisible: false,
          headerLeft: () => null,
          headerRight: ThemedHeaderCloseButton,
        }}
      />
      <Stack.Screen
        name="modal/settings"
        options={{
          presentation: 'modal',
          title: 'App Settings',
          headerShown: true,
          headerBackVisible: false,
          headerLeft: () => null,
          headerRight: ThemedHeaderCloseButton,
        }}
      />
      <Stack.Screen
        name="privacy"
        options={{
          title: 'Privacy Policy',
          headerShown: true,
          headerLeft: PrivacyHeaderBackButton,
        }}
      />
    </Stack>
  );
}

export default Sentry.wrap(function RootLayout() {
  const loadInitialData = useGameStore((state) => state.loadInitialData);
  const loadPlayers = usePlayerLibraryStore((state) => state.loadPlayers);
  const loadSettings = useSettingsStore((state) => state.loadSettings);
  const themeMode = useSettingsStore((state) => state.settings.themeMode);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      initAnalytics();
      await hydrateStorage();
      if (cancelled) {
        return;
      }
      loadInitialData();
      loadPlayers();
      loadSettings();
      // Configure RevenueCat early and align local Pro with the store so
      // reinstalls, cross-device buys, and expired subscriptions stay correct.
      await initPurchases();
      if (cancelled) {
        return;
      }
      await syncProEntitlement();
    })();
    return () => {
      cancelled = true;
    };
  }, [loadInitialData, loadPlayers, loadSettings]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        void syncProEntitlement();
      }
    });
    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider value={themeMode}>
        <ThemedStack />
        <AppToaster />
      </ThemeProvider>
    </ErrorBoundary>
  );
});
