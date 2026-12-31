import { useTheme } from '@gv-tech/ui-native';

import { PALETTE } from '../constants/colors';

const light = {
  isDark: false,
  ink: PALETTE.ink.primary,
  paper: PALETTE.paper[50],
  card: PALETTE.paper[100],
} as const;

const dark = {
  isDark: true,
  ink: PALETTE.dark.foreground,
  paper: PALETTE.dark.background,
  card: PALETTE.dark.card,
} as const;

export function useTallyHoTheme() {
  return useTheme().resolvedTheme === 'dark' ? dark : light;
}
