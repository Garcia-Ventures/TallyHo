import { Text } from '@gv-tech/ui-native';
import { useLocalSearchParams } from 'expo-router';

import { RuleSource } from '../../src/components/RuleSource';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { MarkerLabel } from '../../src/components/stationery/MarkerLabel';
import { PaperCard } from '../../src/components/stationery/PaperCard';
import { getRulebook } from '../../src/games/rulebook';
import { useTallyHoTheme } from '../../src/hooks/useTallyHoTheme';

export default function RulesRoute() {
  const { presetId } = useLocalSearchParams<{ presetId?: string }>();
  const book = getRulebook(presetId);
  const { ink, marginInk } = useTallyHoTheme();
  return (
    <ScreenContainer maxWidth="2xl" contentClassName="gap-4">
      {book ? (
        <>
          <MarkerLabel>{book.name}</MarkerLabel>
          {book.sections.map((section) => (
            <PaperCard key={section.title}>
              <Text accessibilityRole="header" className="text-base font-black" style={{ color: marginInk }}>
                {section.title}
              </Text>
              <Text className="text-base leading-relaxed" style={{ color: ink }}>
                {section.body}
              </Text>
            </PaperCard>
          ))}
          <RuleSource key={book.id} source={book.source} />
        </>
      ) : (
        <Text style={{ color: ink }}>No rulebook is available for this game.</Text>
      )}
    </ScreenContainer>
  );
}
