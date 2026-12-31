import { useTheme } from '@gv-tech/ui-native';

import { PALETTE } from '../constants/colors';

const markerColors = {
  marker: PALETTE.stationery.marker,
  markerInk: PALETTE.ink.primary,
} as const;

const light = {
  ...markerColors,
  marginInk: PALETTE.stationery.burgundy,
  rule: PALETTE.stationery.rule,
  isDark: false,
  ink: PALETTE.ink.primary,
  paper: PALETTE.paper[50],
  card: PALETTE.paper[100],
} as const;

const dark = {
  ...markerColors,
  marginInk: PALETTE.stationery.rose,
  rule: PALETTE.stationery.darkRule,
  isDark: true,
  ink: PALETTE.dark.foreground,
  paper: PALETTE.dark.background,
  card: PALETTE.dark.card,
} as const;

export function useTallyHoTheme() {
  return useTheme().resolvedTheme === 'dark' ? dark : light;
}
