import { Text } from '@gv-tech/ui-native';
import { useState } from 'react';
import { Linking, Pressable, View } from 'react-native';

import type { GameGuide } from '../games/types';
import { useTallyHoTheme } from '../hooks/useTallyHoTheme';

export function RuleSource({ source }: { source: GameGuide['source'] }) {
  const { ink, marginInk } = useTallyHoTheme();
  const [failed, setFailed] = useState(false);
  async function open() {
    try {
      await Linking.openURL(source.url);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }
  const label = source.kind === 'publisher' ? 'Official rules' : 'Traditional rules reference';
  return (
    <View className="gap-2">
      <Pressable accessibilityRole="link" onPress={() => void open()} className="min-h-11 justify-center">
        <Text className="text-sm font-bold underline" style={{ color: marginInk }}>
          {label} · {source.name} {source.url.endsWith('.pdf') ? '(PDF) ' : ''}↗
        </Text>
      </Pressable>
      {failed && (
        <View className="gap-1">
          <Text accessibilityRole="alert" style={{ color: ink }}>
            Couldn’t open the link. Copy it to try again later.
          </Text>
          <Text selectable style={{ color: ink }}>
            {source.url}
          </Text>
        </View>
      )}
    </View>
  );
}
