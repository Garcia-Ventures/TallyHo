import { Text } from '@gv-tech/ui-native';
import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { useTallyHoTheme } from '../hooks/useTallyHoTheme';
import { nativeSound } from '../services/audio';
import type { Player, RoundScore } from '../types/game';
import { applyKeypadDigit, ScoreKeypadGrid } from './ScoreKeypadGrid';
import { MarkerButton } from './stationery/MarkerButton';
import { PaperCard } from './stationery/PaperCard';

interface ScoreKeypadModalProps {
  player: Player;
  onSubmitScore: (score: RoundScore) => void;
}

export const ScoreKeypadModal: React.FC<ScoreKeypadModalProps> = ({ player, onSubmitScore }) => {
  const [pointsStr, setPointsStr] = useState('');
  const [bonusStr, setBonusStr] = useState('');
  const [penaltyStr, setPenaltyStr] = useState('');

  const handleKeyPress = (val: string) => {
    if (val === 'DEL' || val === 'CLR') {
      nativeSound.playKeypadClear();
    } else {
      nativeSound.playKeypadTap();
    }

    if (val === 'CLR') {
      setPointsStr('');
      setBonusStr('');
      setPenaltyStr('');
      return;
    }
    setPointsStr((prev) => applyKeypadDigit(prev, val));
  };

  const handleSubmit = () => {
    nativeSound.playRoundSubmit();
    const pts = parseInt(pointsStr || '0', 10);

    const bonus = parseInt(bonusStr || '0', 10);
    const penalty = parseInt(penaltyStr || '0', 10);

    // Parent route owns navigation (back to match or replace to game-over).
    // Do not call onClose() here — that double-pops the stack on web.
    onSubmitScore({
      playerId: player.id,
      points: pts,
      bonusPoints: bonus > 0 ? bonus : undefined,
      penaltyPoints: penalty > 0 ? penalty : undefined,
    });
  };

  const { ink, paper, marginInk, rule } = useTallyHoTheme();
  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: paper }}
      contentContainerStyle={{ padding: 16, flexGrow: 1, alignItems: 'center' }}
    >
      <View className="w-full max-w-sm grow justify-between gap-4">
        <PaperCard>
          <View className="flex-row items-center gap-3 border-b pb-3" style={{ borderColor: rule }}>
            <View
              className="h-10 w-10 items-center justify-center rounded-full border-2"
              style={{ borderColor: player.color, backgroundColor: paper }}
            >
              <Text className="text-sm font-bold" style={{ color: ink }}>
                {player.initials}
              </Text>
            </View>
            <View className="min-w-0 flex-1">
              <Text className="text-xs" style={{ color: marginInk }}>
                Entering score for
              </Text>
              <Text className="text-lg font-black" style={{ color: ink }}>
                {player.name}
              </Text>
            </View>
          </View>
          <Text className="text-center text-xs font-bold tracking-widest" style={{ color: marginInk }}>
            SCORE
          </Text>
          <Text
            accessibilityLiveRegion="polite"
            numberOfLines={1}
            adjustsFontSizeToFit
            className="text-center text-5xl font-black"
            style={{ color: ink, fontVariant: ['tabular-nums'] }}
          >
            {pointsStr || '0'}
          </Text>
        </PaperCard>
        <ScoreKeypadGrid onKey={handleKeyPress} />
        <MarkerButton onPress={handleSubmit}>Save Round Score</MarkerButton>
      </View>
    </ScrollView>
  );
};
