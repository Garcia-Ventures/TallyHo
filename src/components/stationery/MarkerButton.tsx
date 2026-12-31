import { Text } from '@gv-tech/ui-native';
import { Pressable } from 'react-native';

import { useTallyHoTheme } from '../../hooks/useTallyHoTheme';

interface MarkerButtonProps {
  children: string;
  onPress: () => void;
  compact?: boolean;
  disabled?: boolean;
}

export function MarkerButton({ children, onPress, compact = false, disabled = false }: MarkerButtonProps) {
  const { marker, markerInk } = useTallyHoTheme();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={{ backgroundColor: marker, ...(disabled && { opacity: 0.5 }) }}
      className={`items-center justify-center rounded-xl px-3 py-2 active:opacity-80 ${compact ? 'min-h-11 min-w-[155px] flex-1' : 'mx-auto min-h-14 w-full max-w-xs'}`}
    >
      <Text className={`text-center font-black ${compact ? 'text-xs' : 'text-base'}`} style={{ color: markerInk }}>
        {children}
      </Text>
    </Pressable>
  );
}
