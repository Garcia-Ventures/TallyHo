import { useEffect, useState } from 'react';
import { Platform, useWindowDimensions, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { PALETTE } from '../constants/colors';

const colors = [
  PALETTE.stationery.marker,
  PALETTE.chip.sage,
  PALETTE.chip.terracotta,
  PALETTE.ink.stamp,
  PALETTE.chip.purple,
];

function Particle({ index, width, height }: { index: number; width: number; height: number }) {
  const [spec] = useState(() => ({
    x: Math.random(),
    drift: (Math.random() - 0.5) * 160,
    spin: Math.random() > 0.5 ? 720 : -720,
    delay: Math.random() * 600,
    duration: 2500 + Math.random() * 1200,
    width: Math.random() * 8 + 6,
    height: Math.random() * 12 + 8,
  }));
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withDelay(spec.delay, withTiming(1, { duration: spec.duration, easing: Easing.linear }));
    return () => cancelAnimation(progress);
  }, [progress, spec]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: spec.x * width + spec.drift * progress.value },
      { translateY: -30 + (height + 60) * progress.value },
      { rotate: `${spec.spin * progress.value}deg` },
    ],
    opacity: Math.min(1, (1 - progress.value) * 4),
  }));

  return (
    <Animated.View
      className="absolute rounded-xs"
      style={[style, { width: spec.width, height: spec.height, backgroundColor: colors[index % colors.length] }]}
    />
  );
}

function NativeConfetti() {
  const { width, height } = useWindowDimensions();
  return (
    <View aria-hidden pointerEvents="none" className="absolute inset-0 z-50 overflow-hidden">
      {Array.from({ length: 50 }, (_, index) => (
        <Particle key={index} index={index} width={width} height={height} />
      ))}
    </View>
  );
}

function WebConfetti() {
  useEffect(() => {
    let cancelled = false;
    let reset: (() => void) | undefined;
    void import('canvas-confetti')
      .then(({ default: fire }) => {
        if (cancelled) return;
        reset = () => fire.reset();
        for (const x of [0, 1]) {
          void fire({
            particleCount: 60,
            angle: x === 0 ? 60 : 120,
            spread: 55,
            origin: { x, y: 0.6 },
            colors,
            disableForReducedMotion: true,
          });
        }
      })
      .catch(() => {
        // The results remain usable if the optional canvas effect cannot load.
      });
    return () => {
      cancelled = true;
      reset?.();
    };
  }, []);
  return null;
}

export function ConfettiCelebration() {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return Platform.OS === 'web' ? <WebConfetti /> : <NativeConfetti />;
}
