import { useLocalSearchParams, useRouter } from 'expo-router';
import { View } from 'react-native';

import { GameSetupModal } from '../../src/components/GameSetupModal';
import { findGamePreset } from '../../src/games/catalog';
import { useGameStore } from '../../src/stores/useGameStore';

export default function SetupModalRoute() {
  const router = useRouter();
  const { presetId } = useLocalSearchParams<{ presetId?: string }>();
  const createGame = useGameStore((state) => state.createGame);

  const preset = findGamePreset(presetId);

  return (
    <View className="bg-background flex-1">
      <GameSetupModal
        preset={preset}
        onStartGame={(setup) => {
          createGame(setup);
          const activeGame = useGameStore.getState().activeGame;
          if (activeGame) {
            router.replace(`/match/${activeGame.id}`);
          }
        }}
      />
    </View>
  );
}
