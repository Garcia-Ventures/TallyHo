import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { RoundHistoryModal } from '../../src/components/RoundHistoryModal';
import { useGameStore } from '../../src/stores/useGameStore';
import { backOrReplace } from '../../src/utils/backOrReplace';

export default function RoundHistoryModalRoute() {
  const router = useRouter();
  const activeGame = useGameStore((state) => state.activeGame);
  const updateRounds = useGameStore((state) => state.updateRounds);

  if (!activeGame) {
    return null;
  }

  return (
    <View className="bg-background flex-1">
      <RoundHistoryModal
        game={activeGame}
        onClose={() => backOrReplace(router, `/match/${activeGame.id}`)}
        onUpdateRounds={(updated) => updateRounds(updated)}
      />
    </View>
  );
}
