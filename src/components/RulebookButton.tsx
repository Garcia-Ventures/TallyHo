import { Text } from '@gv-tech/ui-native';
import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { getRulebook } from '../games/rulebook';
import { useTallyHoTheme } from '../hooks/useTallyHoTheme';

export function RulebookButton({ presetId }: { presetId?: string }) {
  const router = useRouter();
  const { marginInk } = useTallyHoTheme();
  const book = getRulebook(presetId);
  if (!book) return null;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Rules for ${book.name}`}
      className="min-h-11 items-center justify-center px-2 active:opacity-75"
      onPress={() => router.push({ pathname: '/modal/rules', params: { presetId: book.id } })}
    >
      <Text className="text-sm font-bold" style={{ color: marginInk }}>
        Rules
      </Text>
    </Pressable>
  );
}
