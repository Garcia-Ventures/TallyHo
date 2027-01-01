import { Text } from '@gv-tech/ui-native';
import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { useTallyHoTheme } from '../hooks/useTallyHoTheme';

export function GameRequestLink() {
  const router = useRouter();
  const { marginInk, rule } = useTallyHoTheme();
  return (
    <Pressable
      accessibilityRole="button"
      className="min-h-11 justify-center rounded-xl border px-3 active:opacity-75"
      style={{ borderColor: rule }}
      onPress={() => router.push('/modal/game-request')}
    >
      <Text className="text-center text-sm font-bold" style={{ color: marginInk }}>
        Request a game →
      </Text>
    </Pressable>
  );
}
