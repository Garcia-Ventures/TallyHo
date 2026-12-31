import { useLocalSearchParams, useRouter } from 'expo-router';
import { View } from 'react-native';

import { ScoreKeypadModal } from '../../src/components/ScoreKeypadModal';
import { useGameStore } from '../../src/stores/useGameStore';
import { backOrReplace } from '../../src/utils/backOrReplace';

export default function KeypadModalRoute() {
  const router = useRouter();
  const { playerId } = useLocalSearchParams<{ playerId?: string }>();
  const activeGame = useGameStore((state) => state.activeGame);
  const submitRoundScore = useGameStore((state) => state.submitRoundScore);

  const player = activeGame?.players.find((p) => p.id === playerId);

  if (!player || !activeGame) {
    return null;
  }

  return (
    <View className="bg-background flex-1">
      <ScoreKeypadModal
        player={player}
        onSubmitScore={(score) => {
          const result = submitRoundScore(score);
          if (result.hasWinner) {
            router.replace('/modal/game-over');
          } else {
            backOrReplace(router, `/match/${activeGame.id}`);
          }
        }}
      />
    </View>
  );
}
