import { Text } from '@gv-tech/ui-native';

import { useTallyHoTheme } from '../../hooks/useTallyHoTheme';

export function ScoreNumber({ children }: { children: number | string }) {
  const { ink } = useTallyHoTheme();
  return (
    <Text
      className="text-3xl font-black"
      style={{ color: ink, fontVariant: ['tabular-nums'] }}
      numberOfLines={1}
      adjustsFontSizeToFit
    >
      {children}
    </Text>
  );
}
