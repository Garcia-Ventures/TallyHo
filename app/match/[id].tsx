import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { FlipCardContainer } from '../../src/components/FlipCardContainer';
import { PlayModeView } from '../../src/components/PlayModeView';
import { ScoreboardView } from '../../src/components/ScoreboardView';
import { nativeSound } from '../../src/services/audio';
import { useGameStore } from '../../src/stores/useGameStore';
import type { Player, RoundScore } from '../../src/types/game';
import { confirmAction } from '../../src/utils/confirm';

export default function MatchScreen() {
  const router = useRouter();
  const activeGame = useGameStore((state) => state.activeGame);
  const isPlayMode = useGameStore((state) => state.isPlayMode);
  const setIsPlayMode = useGameStore((state) => state.setIsPlayMode);
  const submitRoundScore = useGameStore((state) => state.submitRoundScore);
  const reorderPlayers = useGameStore((state) => state.reorderPlayers);
  const endMatchManually = useGameStore((state) => state.endMatchManually);

  useEffect(() => {
    if (!activeGame) {
      router.dismissTo('/');
    }
  }, [activeGame, router]);

  if (!activeGame) {
    return null;
  }

  const handleOpenScoreKeypad = (player: Player) => {
    router.push({
      pathname: '/modal/keypad',
      params: { playerId: player.id },
    });
  };

  const handleOpenRoundHistory = () => {
    router.push('/modal/round-history');
  };

  const handleToggleFlip = (targetPlayMode: boolean) => {
    nativeSound.playPaperRustle();
    setIsPlayMode(targetPlayMode);
  };

  const handleSubmitScore = (score: RoundScore) => {
    nativeSound.playPenClick();
    const result = submitRoundScore(score);
    if (result.hasWinner) {
      router.push('/modal/game-over');
    }
  };

  const handleEndMatch = async () => {
    const confirmed = await confirmAction(
      'End match?',
      'This will crown a winner from the current scores and archive the match.',
      'End Match',
    );
    if (!confirmed) {
      return;
    }
    endMatchManually();
    router.push('/modal/game-over');
  };

  return (
    <View className="bg-background flex-1">
      <FlipCardContainer
        isFlipped={isPlayMode}
        frontComponent={
          <ScoreboardView
            game={activeGame}
            onOpenScoreKeypad={handleOpenScoreKeypad}
            onOpenRoundHistory={handleOpenRoundHistory}
            onFlipToPlayMode={() => handleToggleFlip(true)}
            onEndMatch={() => {
              void handleEndMatch();
            }}
            onReorderPlayers={reorderPlayers}
          />
        }
        backComponent={
          <PlayModeView
            game={activeGame}
            onScoreSubmitted={handleSubmitScore}
            onFlipToDashboard={() => handleToggleFlip(false)}
            onEndMatch={() => {
              void handleEndMatch();
            }}
          />
        }
      />
    </View>
  );
}
