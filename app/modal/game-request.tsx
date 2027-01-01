import { Input, Text } from '@gv-tech/ui-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { ScreenContainer } from '../../src/components/ScreenContainer';
import { MarkerButton } from '../../src/components/stationery/MarkerButton';
import { PaperCard } from '../../src/components/stationery/PaperCard';
import { emptyRequest, REQUEST_CATEGORIES, validateRequest, type GameRequest } from '../../src/games/request';
import { useTallyHoTheme } from '../../src/hooks/useTallyHoTheme';
import { sendFeedback } from '../../src/services/feedback';

export default function GameRequestScreen() {
  const { ink, marginInk, marker, markerInk, rule, paper } = useTallyHoTheme();
  const [draft, setDraft] = useState(emptyRequest);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const sending = status === 'sending';
  const { payload, error } = validateRequest(draft);
  function update(key: keyof GameRequest, value: string) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setStatus('idle');
  }
  async function submit() {
    if (!payload || sending) return;
    setStatus('sending');
    try {
      if (await sendFeedback(payload)) {
        setDraft(emptyRequest);
        setStatus('sent');
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  }
  function field(key: keyof GameRequest, label: string, placeholder: string) {
    const long = key === 'instructions' || key === 'notes';
    const address = key === 'email' || key === 'rulesUrl';
    return (
      <View className="gap-1">
        <Text className="text-sm font-bold" style={{ color: ink }}>
          {label}
        </Text>
        <Input
          accessibilityLabel={label}
          placeholder={placeholder}
          placeholderTextColor={marginInk}
          editable={!sending}
          value={draft[key]}
          onChangeText={(value: string) => update(key, value)}
          multiline={long}
          autoCapitalize={address ? 'none' : 'sentences'}
          autoCorrect={!address}
          keyboardType={key === 'email' ? 'email-address' : key === 'rulesUrl' ? 'url' : 'default'}
          style={{
            backgroundColor: paper,
            borderColor: rule,
            color: ink,
            minHeight: long ? 110 : 46,
            textAlignVertical: long ? 'top' : 'center',
          }}
        />
      </View>
    );
  }
  return (
    <ScreenContainer maxWidth="2xl" keyboardShouldPersistTaps="handled" contentClassName="gap-4">
      {status === 'sent' ? (
        <PaperCard>
          <Text accessibilityLiveRegion="polite" className="text-lg font-bold" style={{ color: ink }}>
            Thanks! Your game request was sent.
          </Text>
          <MarkerButton onPress={() => setStatus('idle')}>Request another game</MarkerButton>
        </PaperCard>
      ) : (
        <>
          <PaperCard>
            {field('gameName', 'Game name', 'Include the edition or variant')}
            <Text className="text-sm font-bold" style={{ color: ink }}>
              Game category
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {REQUEST_CATEGORIES.map((category) => {
                const selected = category === draft.gameCategory;
                return (
                  <Pressable
                    key={category}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    disabled={sending}
                    onPress={() => update('gameCategory', category)}
                    className="min-h-11 justify-center rounded-xl border px-3"
                    style={{ borderColor: selected ? marginInk : rule, backgroundColor: selected ? marker : paper }}
                  >
                    <Text className="text-sm font-bold" style={{ color: selected ? markerInk : ink }}>
                      {category}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </PaperCard>
          <PaperCard>
            <Text className="text-lg font-black" style={{ color: ink }}>
              How do you play?
            </Text>
            <Text style={{ color: ink }}>Share a public rules link, write the instructions, or provide both.</Text>
            {field('rulesUrl', 'Rules link', 'https://example.com/rules')}
            {field('instructions', 'Instructions', 'Describe setup, turns, scoring and how to win.')}
          </PaperCard>
          <PaperCard>
            {field('players', 'Players (optional)', '2–6 players')}
            {field('notes', 'Notes (optional)', 'House rules or scoring preferences')}
            {field('email', 'Reply email (optional)', 'name@example.com')}
          </PaperCard>
          <Text className="text-xs" style={{ color: ink }}>
            Your entries go to the TallyHo team through Formspree when you send. Please leave out private links and
            player names.
          </Text>
          {(error || status === 'error') && (
            <Text accessibilityLiveRegion="polite" style={{ color: marginInk }}>
              {error || 'Couldn’t send your request. Check your connection and try again.'}
            </Text>
          )}
          <MarkerButton disabled={!payload || sending} onPress={() => void submit()}>
            {sending ? 'Sending…' : status === 'error' ? 'Try again' : 'Send game request'}
          </MarkerButton>
        </>
      )}
    </ScreenContainer>
  );
}
