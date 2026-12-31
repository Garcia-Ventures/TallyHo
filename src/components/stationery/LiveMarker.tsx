import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { useTallyHoTheme } from '../../hooks/useTallyHoTheme';
import { MarkerLabel } from './MarkerLabel';

type LiveMarkerProps = { round: number } | { victory: true };

export function LiveMarker(props: LiveMarkerProps) {
  const round = 'round' in props ? props.round : undefined;
  const previous = useRef(round);
  const reduced = useReducedMotion();
  const { marker } = useTallyHoTheme();
  const progress = useSharedValue(1);

  useEffect(() => {
    const draw = round === undefined || (previous.current !== undefined && round > previous.current);
    previous.current = round;
    if (draw && !reduced) {
      progress.value = 0;
      progress.value = withTiming(1, { duration: 260 });
    } else {
      progress.value = 1;
    }
    return () => cancelAnimation(progress);
  }, [progress, reduced, round]);

  const stroke = useAnimatedStyle(() => ({
    transform: [{ scaleX: progress.value }],
  }));

  return (
    <View className="max-w-full self-start">
      <MarkerLabel>{round === undefined ? 'Game Night Champion' : `Round ${round}`}</MarkerLabel>
      <View aria-hidden pointerEvents="none" className="absolute inset-x-2 bottom-0">
        <Animated.View style={[{ height: 5, transformOrigin: 'left center' }, stroke]}>
          <Svg width="100%" height="100%" viewBox="0 0 160 5" preserveAspectRatio="none">
            <Path fill={marker} d="M0 4Q72 0 157 0L160 2Q91 2 5 5Z" />
          </Svg>
        </Animated.View>
      </View>
    </View>
  );
}
