import { Platform } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';

import { useTallyHoTheme } from '../../hooks/useTallyHoTheme';
import { markPaths, wordmarkPaths } from './brandPaths';

type InkProps = { ink: string };

export function BrandMark({ ink }: InkProps) {
  return (
    <G>
      {markPaths(ink).map((path) => (
        <Path key={path.d} {...path} />
      ))}
    </G>
  );
}

export function BrandWordmark({ ink }: InkProps) {
  return (
    <G>
      {wordmarkPaths(ink).map((path) => (
        <Path key={path.d} {...path} />
      ))}
    </G>
  );
}

export function BrandLogo({ width = 140, height = 40 }: { width?: number; height?: number }) {
  const { ink } = useTallyHoTheme();
  const accessibility =
    Platform.OS === 'web'
      ? { role: 'img' as const, 'aria-label': 'TallyHo Logo' }
      : { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel: 'TallyHo Logo' };
  return (
    <Svg width={width} height={height} viewBox="0 0 1376 405" {...accessibility}>
      <BrandMark ink={ink} />
      <BrandWordmark ink={ink} />
    </Svg>
  );
}
