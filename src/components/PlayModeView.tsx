import { Button, Text } from '@gv-tech/ui-native';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { useTallyHoTheme } from '../hooks/useTallyHoTheme';
import { nativeSound } from '../services/audio';
import type { GameSession, Player, RoundScore } from '../types/game';
import { calculatePlayerTotals } from '../utils/scoring';
import { applyKeypadDigit, ScoreKeypadGrid } from './ScoreKeypadGrid';
import { ScreenContainer } from './ScreenContainer';
import { MarkerButton } from './stationery/MarkerButton';
import { MarkerLabel } from './stationery/MarkerLabel';
import { PaperCard } from './stationery/PaperCard';
import { ScoreNumber } from './stationery/ScoreNumber';

interface PlayModeViewProps {
  game: GameSession;
  onScoreSubmitted: (score: RoundScore) => void;
  onFlipToDashboard: () => void;
  onEndMatch: () => void;
}

export const PlayModeView: React.FC<PlayModeViewProps> = ({
  game,
  onScoreSubmitted,
  onFlipToDashboard,
  onEndMatch,
}) => {
  const { ink, paper, card, marker, markerInk, marginInk, rule } = useTallyHoTheme();
  const isUno = game.presetId === 'uno';
  const [selectedPlayerIndex, setSelectedPlayerIndex] = useState(0);
  const [scoreInput, setScoreInput] = useState('');
  const [bonusInput, setBonusInput] = useState('');
  const [penaltyInput, setPenaltyInput] = useState('');

  const activePlayer: Player | undefined = game.players[selectedPlayerIndex];
  const totals = useMemo(() => calculatePlayerTotals(game), [game]);
  const currentRoundNumber = game.rounds.at(-1)?.roundNumber ?? 1;

  const handleKeyTap = (key: string) => {
    if (key === 'DEL' || key === 'CLR') {
      nativeSound.playKeypadClear();
    } else {
      nativeSound.playKeypadTap();
    }

    if (key === 'CLR') {
      setScoreInput('');
      setBonusInput('');
      setPenaltyInput('');
      return;
    }
    setScoreInput((prev) => applyKeypadDigit(prev, key));
  };

  const handleSubmit = () => {
    if (!activePlayer) {
      return;
    }
    nativeSound.playRoundSubmit();
    const points = parseInt(scoreInput || '0', 10);
    const bonus = parseInt(bonusInput || '0', 10);
    const penalty = parseInt(penaltyInput || '0', 10);

    onScoreSubmitted({
      playerId: activePlayer.id,
      points,
      bonusPoints: bonus > 0 ? bonus : undefined,
      penaltyPoints: penalty > 0 ? penalty : undefined,
    });

    setScoreInput('');
    setBonusInput('');
    setPenaltyInput('');

    if (isUno) return;

    // Advance to next player in turn order
    if (selectedPlayerIndex < game.players.length - 1) {
      setSelectedPlayerIndex((prev) => prev + 1);
    } else {
      setSelectedPlayerIndex(0);
    }
  };

  return (
    <ScreenContainer maxWidth="4xl">
      <View className="gap-4">
        {/* Header Controls */}
        <PaperCard>
          <View className="flex-row flex-wrap items-center justify-between gap-2">
            <View className="gap-1">
              <Text className="text-xs font-bold" style={{ color: marginInk }}>
                {isUno ? 'Uno Play Mode' : 'Turn-by-Turn Play Mode'}
              </Text>
              <MarkerLabel>{`Round ${currentRoundNumber}`}</MarkerLabel>
            </View>
            <View className="flex-row flex-wrap items-center gap-2">
              <Button
                onPress={() => {
                  nativeSound.playNavigationTap();
                  onFlipToDashboard();
                }}
                variant="outline"
                className="border-border bg-popover h-11 min-h-[44px] shrink-0 flex-row items-center justify-center rounded-xl px-3 py-0"
              >
                <Text className="text-foreground text-xs leading-none font-bold">📋 Dashboard</Text>
              </Button>
              <Button
                onPress={() => {
                  nativeSound.playNavigationTap();
                  onEndMatch();
                }}
                className="bg-ink-stamp h-11 min-h-[44px] shrink-0 flex-row items-center justify-center rounded-xl px-3.5 py-0"
              >
                <Text className="text-xs leading-none font-bold text-white">🏆 End</Text>
              </Button>
            </View>
          </View>
        </PaperCard>

        {isUno && (
          <Text className="text-foreground text-sm">
            Select the round winner and enter the combined value of all opponents’ remaining cards.
          </Text>
        )}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="flex-row"
          contentContainerStyle={{ gap: 10, paddingRight: 10 }}
        >
          {game.players.map((player, idx) => {
            const isSelected = idx === selectedPlayerIndex;
            return (
              <Pressable
                key={player.id}
                onPress={() => {
                  nativeSound.playPlayerSwitch();
                  setSelectedPlayerIndex(idx);
                }}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                accessibilityLabel={player.name}
                className="max-w-[200px] min-w-[115px] shrink-0 items-center gap-1 rounded-xl border-2 p-3"
                style={{ backgroundColor: isSelected ? marker : card, borderColor: isSelected ? marginInk : rule }}
              >
                <View
                  className="h-8 w-8 items-center justify-center rounded-full"
                  style={{ backgroundColor: player.color }}
                >
                  <Text className="text-xs font-black text-white">{player.initials}</Text>
                </View>
                <Text className="text-sm font-bold" style={{ color: isSelected ? markerInk : ink }} numberOfLines={1}>
                  {isSelected ? '✓ ' : ''}
                  {player.name}
                </Text>
                <Text
                  className="text-xs font-bold"
                  style={{ color: isSelected ? markerInk : ink, fontVariant: ['tabular-nums'] }}
                >
                  Total: {totals[player.id] || 0} pts
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Score Input Card */}
        {activePlayer && (
          <PaperCard>
            <View
              className="flex-row flex-wrap items-center justify-between gap-2 border-b pb-3"
              style={{ borderColor: rule }}
            >
              <View className="min-w-[120px] flex-1 flex-row items-center gap-2.5">
                <View
                  className="h-9 w-9 items-center justify-center rounded-full"
                  style={{ backgroundColor: activePlayer.color }}
                >
                  <Text className="text-sm font-black text-white">{activePlayer.initials}</Text>
                </View>
                <View className="min-w-0 flex-1">
                  <Text className="text-muted-foreground text-xs">{isUno ? 'Round winner' : 'Logging score for:'}</Text>
                  <Text className="text-foreground text-base font-black">{activePlayer.name}</Text>
                </View>
              </View>

              <View
                className="max-w-full items-end rounded-lg border px-3 py-1"
                style={{ backgroundColor: paper, borderColor: rule }}
              >
                <Text className="text-xs" style={{ color: marginInk }}>
                  Points Entry
                </Text>
                <ScoreNumber>{scoreInput || '0'}</ScoreNumber>
              </View>
            </View>

            <View className="mx-auto w-full max-w-xs">
              <ScoreKeypadGrid onKey={handleKeyTap} />
            </View>

            {/* Submit Button */}
            <MarkerButton onPress={handleSubmit}>✓ Submit Round Score</MarkerButton>
          </PaperCard>
        )}
      </View>
    </ScreenContainer>
  );
};
