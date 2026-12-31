import { Button, Text } from '@gv-tech/ui-native';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { AdBannerCard } from '../src/components/AdBannerCard';
import { ScreenContainer } from '../src/components/ScreenContainer';
import { MarkerButton } from '../src/components/stationery/MarkerButton';
import { MarkerLabel } from '../src/components/stationery/MarkerLabel';
import { PaperCard } from '../src/components/stationery/PaperCard';
import { useTallyHoTheme } from '../src/hooks/useTallyHoTheme';
import { useGameStore } from '../src/stores/useGameStore';
import type { GamePreset } from '../src/types/game';
import { GAME_PRESETS } from '../src/types/game';
import { calculatePlayerTotals, getSortedPlayers } from '../src/utils/scoring';

export default function HomeScreen() {
  const { ink, card, marginInk, rule } = useTallyHoTheme();
  const router = useRouter();
  const activeGame = useGameStore((state) => state.activeGame);
  const matchHistory = useGameStore((state) => state.matchHistory);

  const recentMatches = useMemo(() => {
    return matchHistory.slice(0, 3).map((game) => {
      if (game.winnerId) {
        const winner = game.players.find((p) => p.id === game.winnerId);
        return { game, winner };
      }

      const totals = calculatePlayerTotals(game);
      const sorted = getSortedPlayers(game, totals);
      const winner = sorted[0];
      return { game, winner };
    });
  }, [matchHistory]);

  const handleSelectPreset = (preset: GamePreset) => {
    router.push({
      pathname: '/modal/setup',
      params: { presetId: preset.id },
    });
  };

  const handleResumeMatch = () => {
    if (activeGame) {
      router.push(`/match/${activeGame.id}`);
    }
  };

  return (
    <ScreenContainer>
      <View className="gap-8">
        {/* Active Game Resume Banner */}
        {activeGame && activeGame.status === 'ACTIVE' && (
          <PaperCard>
            <View className="flex-row flex-wrap items-center justify-between gap-2">
              <Text className="text-xs font-bold tracking-widest uppercase" style={{ color: marginInk }}>
                Active Match in Progress
              </Text>
              <MarkerLabel>{`Round ${activeGame.rounds.at(-1)?.roundNumber ?? 1}`}</MarkerLabel>
            </View>
            <Text className="border-b pb-2 text-xl font-black" style={{ color: ink, borderColor: rule }}>
              {activeGame.name}
            </Text>
            <MarkerButton onPress={handleResumeMatch}>▶ Resume Game</MarkerButton>
          </PaperCard>
        )}

        <View className="gap-4">
          <View className="flex-row flex-wrap items-center justify-between gap-3">
            <View className="max-w-full gap-1">
              <Text className="text-xs font-bold tracking-widest uppercase" style={{ color: marginInk }}>
                Start a Game
              </Text>
              <MarkerLabel>Rulebook Presets</MarkerLabel>
            </View>
            <View className="flex-row flex-wrap items-center gap-2">
              <Button
                onPress={() => router.push('/modal/settings')}
                variant="outline"
                className="h-auto min-h-11 rounded-xl shadow-none"
              >
                <Text className="text-sm font-bold" style={{ color: ink }}>
                  ⚙️ Settings
                </Text>
              </Button>
              <Button
                onPress={() => router.push('/modal/setup')}
                variant="outline"
                className="h-auto min-h-11 rounded-xl shadow-none"
              >
                <Text className="text-sm font-black" style={{ color: marginInk }}>
                  + Custom Match
                </Text>
              </Button>
            </View>
          </View>

          <View className="flex-row flex-wrap justify-between gap-y-3">
            {GAME_PRESETS.map((preset) => (
              <Pressable
                key={preset.id}
                accessibilityRole="button"
                onPress={() => handleSelectPreset(preset)}
                className="w-[48.5%] gap-2 rounded-xl border p-3 active:opacity-75 sm:w-[32%] sm:p-4"
                style={{ backgroundColor: card, borderColor: rule }}
              >
                <View className="flex-row flex-wrap items-center gap-2 border-b pb-2" style={{ borderColor: rule }}>
                  <Text className="text-xl">{preset.icon}</Text>
                  <Text className="text-base font-black" style={{ color: ink }}>
                    {preset.name}
                  </Text>
                </View>
                <Text className="grow text-xs leading-relaxed" style={{ color: ink }}>
                  {preset.description}
                </Text>
                <Text className="text-xs font-bold italic" style={{ color: marginInk }}>
                  {preset.badgeText}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <AdBannerCard placement="home" className="pt-2" />

        <PaperCard>
          <View className="flex-row flex-wrap items-center justify-between gap-2">
            <Text className="text-lg font-bold italic" style={{ color: ink }}>
              Recent Matches
            </Text>
            {matchHistory.length > 0 && (
              <Pressable
                accessibilityRole="button"
                className="min-h-11 justify-center"
                onPress={() => router.push('/modal/history-log')}
              >
                <Text className="text-sm font-bold" style={{ color: marginInk }}>
                  View All ({matchHistory.length}) →
                </Text>
              </Pressable>
            )}
          </View>
          {matchHistory.length === 0 && (
            <Text className="text-sm" style={{ color: ink }}>
              No completed matches yet.
            </Text>
          )}
          {recentMatches.map(({ game, winner }) => (
            <View
              key={game.id}
              className="flex-row flex-wrap items-center justify-between gap-2 border-t pt-3"
              style={{ borderColor: rule }}
            >
              <View className="min-w-[130px] flex-1 gap-1">
                <Text className="text-base font-bold" style={{ color: ink }}>
                  {game.name}
                </Text>
                <Text className="text-xs" style={{ color: ink }}>
                  {game.rounds.length === 1 ? '1 Round' : `${game.rounds.length} Rounds`} •{' '}
                  {game.players.length === 1 ? '1 Player' : `${game.players.length} Players`}
                </Text>
              </View>
              {winner && (
                <View className="max-w-full">
                  <Text className="text-xs font-bold uppercase" style={{ color: marginInk }}>
                    Winner
                  </Text>
                  <Text className="text-sm font-bold" style={{ color: ink }}>
                    {winner.name}
                  </Text>
                </View>
              )}
            </View>
          ))}
        </PaperCard>
      </View>
    </ScreenContainer>
  );
}
