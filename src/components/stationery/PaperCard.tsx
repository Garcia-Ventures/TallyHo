import { Card, CardContent } from '@gv-tech/ui-native';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useTallyHoTheme } from '../../hooks/useTallyHoTheme';

export function PaperCard({ children }: { children: ReactNode }) {
  const { card, rule, marginInk } = useTallyHoTheme();
  return (
    <Card
      className="overflow-hidden rounded-xl border shadow-none"
      style={{ backgroundColor: card, borderColor: rule }}
    >
      <View
        aria-hidden
        pointerEvents="none"
        className="absolute inset-y-0 left-3 border-l"
        style={{ borderColor: marginInk }}
      />
      <CardContent className="gap-3 py-4 pr-3 pl-6">{children}</CardContent>
    </Card>
  );
}
