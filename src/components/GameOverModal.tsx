import { Button, Text } from '@gv-tech/ui-native';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useTallyHoTheme } from '../hooks/useTallyHoTheme';
import { nativeSound } from '../services/audio';
import type { GameSession } from '../types/game';
import { calculateGameHighlights, calculatePlayerTotals, getSortedPlayers } from '../utils/scoring';
import { AdBannerCard } from './AdBannerCard';
import { ScreenContainer } from './ScreenContainer';
import { MarkerButton } from './stationery/MarkerButton';
import { MarkerLabel } from './stationery/MarkerLabel';
import { PaperCard } from './stationery/PaperCard';

interface GameOverModalProps {
  onClose: () => void;
  game: GameSession;
  onRematch: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({ onClose, game, onRematch }) => {
  useEffect(() => {
    nativeSound.playVictoryFanfare();
  }, []);

  const { card, ink, marginInk, marker, markerInk, rule } = useTallyHoTheme();
  const totals = game?.players ? calculatePlayerTotals(game) : {};
  const sortedPlayers = game?.players ? getSortedPlayers(game, totals) : [];
  const winner = sortedPlayers[0];
  const secondPlace = sortedPlayers[1];
  const thirdPlace = sortedPlayers[2];
  const remainingPlayers = sortedPlayers.slice(3);
  const { highlights } = game?.rounds ? calculateGameHighlights(game) : { highlights: [] };

  return (
    <ScreenContainer scrollable={true} className="w-full flex-1" padding="normal">
      <View className="w-full gap-5">
        <PaperCard>
          <View className="items-center gap-2">
            <View aria-hidden pointerEvents="none">
              <Svg width={100} height={44} viewBox="0 0 100 44">
                <Path
                  fill={marker}
                  stroke={marginInk}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                  d="M49 3L56 17L74 15L61 26L66 41L50 32L35 40L40 25L27 16L44 17Z"
                />
                <Path
                  fill="none"
                  stroke={marginInk}
                  strokeLinecap="round"
                  strokeWidth={3}
                  d="M9 9L19 16M3 25L16 24M12 37L22 32M81 14L90 6M84 23L97 21M80 31L91 36"
                />
              </Svg>
            </View>
            <View className="max-w-full">
              <MarkerLabel>Game Night Champion</MarkerLabel>
            </View>
            <Text className="text-center text-2xl font-black" style={{ color: ink }}>
              {winner ? `${winner.name} Wins!` : 'Match Completed'}
            </Text>
            <Text className="text-center text-xs font-semibold" style={{ color: marginInk }}>
              {game.name || 'Match'} • {game.rounds.length} {game.rounds.length === 1 ? 'Round' : 'Rounds'} Logged
            </Text>
          </View>
        </PaperCard>

        <View className="flex-row items-end justify-center gap-2">
          {[
            { player: secondPlace, label: '2nd Place', height: 112 },
            { player: winner, label: 'Winner', height: 136 },
            { player: thirdPlace, label: '3rd Place', height: 100 },
          ].map(
            ({ player, label, height }) =>
              player && (
                <View
                  key={player.id}
                  className="min-w-0 flex-1 items-center gap-2 rounded-xl border px-1 py-3"
                  style={{
                    minHeight: height,
                    backgroundColor: card,
                    borderColor: player === winner ? marginInk : rule,
                  }}
                >
                  <Text
                    className="rounded px-1 py-0.5 text-center text-xs font-bold"
                    style={player === winner ? { backgroundColor: marker, color: markerInk } : { color: marginInk }}
                  >
                    {label}
                  </Text>
                  <Text className="w-full text-center text-sm font-bold" style={{ color: ink }} numberOfLines={2}>
                    {player.name}
                  </Text>
                  <Text
                    className="w-full text-center text-xl font-black"
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    style={{ color: ink, fontVariant: ['tabular-nums'] }}
                  >
                    {totals[player.id] ?? 0}
                  </Text>
                </View>
              ),
          )}
        </View>

        {remainingPlayers.length > 0 && (
          <PaperCard>
            <Text className="text-lg font-bold italic" style={{ color: marginInk }}>
              Final Standings
            </Text>
            {remainingPlayers.map((player, idx) => (
              <View key={player.id} className="flex-row items-center gap-2 border-t pt-2" style={{ borderColor: rule }}>
                <Text style={{ color: marginInk }}>{idx + 4}.</Text>
                <Text className="min-w-0 flex-1 font-bold" style={{ color: ink }}>
                  {player.name}
                </Text>
                <Text className="font-black" style={{ color: ink, fontVariant: ['tabular-nums'] }}>
                  {totals[player.id] ?? 0}
                </Text>
              </View>
            ))}
          </PaperCard>
        )}

        {highlights.length > 0 && (
          <PaperCard>
            <Text className="text-lg font-bold italic" style={{ color: marginInk }}>
              Match Highlights
            </Text>
            {highlights.map((h, idx) => (
              <View key={idx} className="gap-1 border-t pt-2" style={{ borderColor: rule }}>
                <View className="flex-row flex-wrap justify-between gap-1">
                  <Text className="font-bold" style={{ color: ink }}>
                    {h.title}
                  </Text>
                  <Text className="text-xs font-bold" style={{ color: marginInk }}>
                    {h.badge}
                  </Text>
                </View>
                <Text className="text-sm" style={{ color: ink }}>
                  {h.description}
                </Text>
              </View>
            ))}
          </PaperCard>
        )}

        {/* Post-Game Ad Surface */}
        <AdBannerCard placement="game-over" />

        {/* Action Buttons */}
        <View className="flex-row flex-wrap items-center gap-3 pt-2 pb-10">
          <MarkerButton compact onPress={onRematch}>
            🔄 Rematch
          </MarkerButton>
          <Button
            onPress={onClose}
            variant="outline"
            className="border-border bg-popover h-13 min-h-[52px] shrink-0 flex-row items-center justify-center rounded-2xl px-6 py-0"
          >
            <Text className="text-foreground text-sm leading-none font-bold">Home</Text>
          </Button>
        </View>
      </View>
    </ScreenContainer>
  );
};
