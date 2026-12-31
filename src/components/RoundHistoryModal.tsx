import { Button, Input, Text } from '@gv-tech/ui-native';
import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { useTallyHoTheme } from '../hooks/useTallyHoTheme';
import { nativeSound } from '../services/audio';
import type { GameSession, Round } from '../types/game';
import { ScreenContainer } from './ScreenContainer';
import { MarkerLabel } from './stationery/MarkerLabel';
import { PaperCard } from './stationery/PaperCard';

interface RoundHistoryModalProps {
  game: GameSession;
  onClose: () => void;
  onUpdateRounds: (updatedRounds: Round[]) => void;
}

export const RoundHistoryModal: React.FC<RoundHistoryModalProps> = ({ game, onClose, onUpdateRounds }) => {
  const { ink, marginInk, rule } = useTallyHoTheme();
  const [editingRoundIndex, setEditingRoundIndex] = useState<number | null>(null);
  const [editScoreMap, setEditScoreMap] = useState<Record<string, string>>({});

  const handleStartEdit = (index: number, round: Round) => {
    nativeSound.playKeypadTap();
    setEditingRoundIndex(index);
    const map: Record<string, string> = {};
    game.players.forEach((p) => {
      map[p.id] = String(round.scores[p.id]?.points ?? 0);
    });
    setEditScoreMap(map);
  };

  const handleSaveEdit = (index: number) => {
    nativeSound.playRoundSubmit();
    const updated = [...game.rounds];
    const targetRound = { ...updated[index] };

    const newScores = { ...targetRound.scores };
    Object.entries(editScoreMap).forEach(([playerId, ptsStr]) => {
      const pts = parseInt(ptsStr, 10) || 0;
      newScores[playerId] = {
        ...(newScores[playerId] || { playerId }),
        points: pts,
      };
    });

    targetRound.scores = newScores;
    updated[index] = targetRound;

    onUpdateRounds(updated);
    setEditingRoundIndex(null);
  };

  const handleDeleteRound = (index: number) => {
    nativeSound.playUndo();
    const updated = game.rounds.filter((_, idx) => idx !== index);
    const renumbered = updated.map((r, i) => ({ ...r, roundNumber: i + 1 }));
    onUpdateRounds(renumbered);
  };

  return (
    <ScreenContainer scrollable={false} className="w-full flex-1">
      <View className="w-full flex-1 justify-between gap-4">
        {/* Content Sheet */}
        <ScrollView
          keyboardShouldPersistTaps="handled"
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, paddingBottom: 16 }}
        >
          {game.rounds.length === 0 ? (
            <PaperCard>
              <Text className="text-sm font-bold" style={{ color: ink }}>
                No rounds recorded yet. Log your first round on the score pad!
              </Text>
            </PaperCard>
          ) : (
            game.rounds.map((round, idx) => {
              const isEditing = editingRoundIndex === idx;

              return (
                <PaperCard key={round.roundNumber}>
                  <View className="flex-row flex-wrap items-center justify-between gap-2">
                    <MarkerLabel>{`Round ${round.roundNumber}`}</MarkerLabel>
                    <View className="flex-row items-center gap-2">
                      {isEditing ? (
                        <Button
                          onPress={() => handleSaveEdit(idx)}
                          className="h-11 min-h-11 flex-row items-center justify-center rounded-lg px-3 py-0"
                        >
                          <Text className="text-primary-foreground text-sm font-bold">✓ Save</Text>
                        </Button>
                      ) : (
                        <Button
                          onPress={() => handleStartEdit(idx, round)}
                          variant="ghost"
                          className="h-11 min-w-11 flex-row items-center justify-center rounded-lg px-2.5 py-0"
                        >
                          <Text className="text-muted-foreground text-xs leading-none font-bold">✏️ Edit</Text>
                        </Button>
                      )}

                      <Button
                        accessibilityLabel={`Delete round ${round.roundNumber}`}
                        onPress={() => handleDeleteRound(idx)}
                        variant="ghost"
                        className="h-11 min-w-11 flex-row items-center justify-center rounded-lg px-2 py-0"
                      >
                        <Text className="text-ink-stamp text-xs leading-none font-bold">🗑️</Text>
                      </Button>
                    </View>
                  </View>

                  {/* Player Scores Grid */}
                  <View className="gap-1">
                    {game.players.map((p) => {
                      const score = round.scores[p.id];
                      const pts = score?.points || 0;

                      return (
                        <View
                          key={p.id}
                          className="min-h-11 flex-row items-center justify-between gap-3 border-t pt-1"
                          style={{ borderColor: rule }}
                        >
                          <Text className="min-w-0 flex-1 text-sm font-bold" style={{ color: ink }}>
                            {p.name}
                          </Text>

                          {isEditing ? (
                            <Input
                              accessibilityLabel={`Round ${round.roundNumber} score for ${p.name}`}
                              keyboardType="numeric"
                              value={editScoreMap[p.id] ?? String(pts)}
                              onChangeText={(val: string) =>
                                setEditScoreMap({
                                  ...editScoreMap,
                                  [p.id]: val,
                                })
                              }
                              className="h-auto min-h-11 w-24 rounded-lg px-2 text-right text-base font-bold shadow-none"
                              style={{ color: ink, borderColor: marginInk, fontVariant: ['tabular-nums'] }}
                            />
                          ) : (
                            <Text
                              className="max-w-[55%] text-lg font-black"
                              style={{ color: ink, fontVariant: ['tabular-nums'] }}
                            >
                              {pts}
                            </Text>
                          )}
                        </View>
                      );
                    })}
                  </View>
                </PaperCard>
              );
            })
          )}
        </ScrollView>

        {/* Footer */}
        <View className="flex-row justify-end pt-2">
          <Button
            onPress={() => {
              nativeSound.playKeypadTap();
              onClose();
            }}
            className="bg-primary h-11 min-h-11 flex-row items-center justify-center rounded-xl px-6 py-0"
          >
            <Text className="text-primary-foreground text-xs leading-none font-extrabold">Done</Text>
          </Button>
        </View>
      </View>
    </ScreenContainer>
  );
};
