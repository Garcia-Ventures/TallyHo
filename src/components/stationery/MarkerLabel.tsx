import { Text } from '@gv-tech/ui-native';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useTallyHoTheme } from '../../hooks/useTallyHoTheme';

export function MarkerLabel({ children }: { children: string }) {
  const { marker, markerInk } = useTallyHoTheme();

  return (
    <View className="relative max-w-full self-start px-4 py-1.5">
      <View className="absolute inset-0" pointerEvents="none" aria-hidden>
        <Svg width="100%" height="100%" viewBox="0 0 160 40" preserveAspectRatio="none">
          <Path
            fill={marker}
            d="M4 11L12 6L47 5L44 4L145 2L142 4L158 3L154 9L159 8L156 16L158 17L152 28L154 31L143 35L103 35L106 36L12 38L15 35L2 36L6 29L1 30L5 22L2 21L8 11Z"
          />
          <Path fill={marker} opacity={0.55} d="M2 14L10 4L79 2L13 8ZM70 39L151 33L159 22L153 36Z" />
        </Svg>
      </View>
      <Text className="text-lg font-bold italic" style={{ color: markerInk }}>
        {children}
      </Text>
    </View>
  );
}
