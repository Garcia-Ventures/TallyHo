import { Button, Text } from '@gv-tech/ui-native';
import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';

import { useTallyHoTheme } from '../hooks/useTallyHoTheme';
import type { GameSession } from '../types/game';
import { calculatePlayerTotals, getSortedPlayers } from '../utils/scoring';
import { ScreenContainer } from './ScreenContainer';
import { MarkerLabel } from './stationery/MarkerLabel';
import { PaperCard } from './stationery/PaperCard';

interface HistoryLogModalProps {
  history: GameSession[];
  onClearHistory: () => void;
}

export const HistoryLogModal: React.FC<HistoryLogModalProps> = ({ history, onClearHistory }) => {
  const { ink, marginInk, rule } = useTallyHoTheme();
  const renderedHistory = useMemo(() => {
    return history.map((game) => {
      const totals = calculatePlayerTotals(game);
      const winner = game.winnerId
        ? game.players.find((p) => p.id === game.winnerId)
        : getSortedPlayers(game, totals)[0];

      return (
        <PaperCard key={game.id}>
          <View
            className="flex-row flex-wrap items-center justify-between gap-2 border-b pb-2"
            style={{ borderColor: rule }}
          >
            <Text className="max-w-full text-lg font-black" style={{ color: ink }}>
              {game.name}
            </Text>
            <Text className="text-xs" style={{ color: marginInk }}>
              {new Date(game.createdAt).toLocaleDateString()}
            </Text>
          </View>
          {winner && (
            <View className="flex-row flex-wrap items-center gap-2">
              <MarkerLabel>Winner</MarkerLabel>
              <Text className="max-w-full text-base font-bold" style={{ color: ink, fontVariant: ['tabular-nums'] }}>
                {winner.name} ({totals[winner.id]} pts)
              </Text>
            </View>
          )}
          <Text className="text-xs" style={{ color: ink }}>
            {game.players.length === 1 ? '1 Player' : `${game.players.length} Players`} •{' '}
            {game.rounds.length === 1 ? '1 Round' : `${game.rounds.length} Rounds`} Logged
          </Text>
        </PaperCard>
      );
    });
  }, [history, ink, marginInk, rule]);

  return (
    <ScreenContainer scrollable={false} className="w-full flex-1">
      <View className="w-full flex-1 justify-between gap-4">
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, paddingBottom: 16 }}
        >
          {history.length === 0 ? (
            <PaperCard>
              <Text className="text-sm font-bold" style={{ color: ink }}>
                No completed matches archived yet.
              </Text>
            </PaperCard>
          ) : (
            renderedHistory
          )}
        </ScrollView>

        {history.length > 0 && (
          <Button onPress={onClearHistory} variant="outline" className="h-auto min-h-12 rounded-xl shadow-none">
            <Text className="text-sm font-bold" style={{ color: marginInk }}>
              Clear All History
            </Text>
          </Button>
        )}
      </View>
    </ScreenContainer>
  );
};
