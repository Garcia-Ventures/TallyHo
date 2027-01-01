import { Button, Input, Text } from '@gv-tech/ui-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { HOME_PRESETS } from '../games/catalog';
import { searchGames } from '../games/library';
import { GAME_CATEGORIES, type GameCategory, type GamePreset } from '../games/types';
import { useTallyHoTheme } from '../hooks/useTallyHoTheme';
import { GameRequestLink } from './GameRequestLink';
import { RulebookButton } from './RulebookButton';

export function GameLibrary({ onSelect }: { onSelect: (preset: GamePreset) => void }) {
  const { ink, card, paper, marker, markerInk, marginInk, rule } = useTallyHoTheme();
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GameCategory | 'All'>('All');
  const games = expanded ? searchGames(query, category) : HOME_PRESETS;
  function resetFilters() {
    setQuery('');
    setCategory('All');
  }
  return (
    <View className="gap-3">
      <View className="flex-row flex-wrap items-center justify-between gap-2">
        <Text className="text-sm font-bold" style={{ color: ink }} accessibilityLiveRegion="polite">
          {expanded ? (games.length === 1 ? '1 game' : games.length + ' games') : 'Quick picks'}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded }}
          className="min-h-11 justify-center"
          onPress={() => {
            resetFilters();
            setExpanded(!expanded);
          }}
        >
          <Text className="text-sm font-black" style={{ color: marginInk }}>
            {expanded ? 'Back to quick picks' : 'Game Library →'}
          </Text>
        </Pressable>
      </View>
      {expanded && (
        <>
          <Input
            accessibilityLabel="Search games"
            placeholder="Search by name or alias"
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
            autoCapitalize="none"
            style={{ backgroundColor: paper, borderColor: rule, color: ink }}
          />
          <View className="flex-row flex-wrap gap-2">
            {(['All', ...GAME_CATEGORIES] as const).map((item) => {
              const selected = item === category;
              return (
                <Pressable
                  key={item}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setCategory(item)}
                  className="min-h-11 justify-center rounded-xl border px-3"
                  style={{ borderColor: selected ? marginInk : rule, backgroundColor: selected ? marker : card }}
                >
                  <Text className="text-sm font-bold" style={{ color: selected ? markerInk : ink }}>
                    {item}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <GameRequestLink />
          {!games.length && (
            <View className="items-center gap-2 py-4">
              <Text style={{ color: ink }}>No games match your search and filters.</Text>
              <Button variant="outline" onPress={resetFilters}>
                <Text style={{ color: ink }}>Clear filters</Text>
              </Button>
            </View>
          )}
        </>
      )}
      <View className="flex-row flex-wrap justify-between gap-y-3">
        {games.map((preset) => (
          <View
            key={preset.id}
            className="w-[48.5%] overflow-hidden rounded-xl border sm:w-[32%]"
            style={{ backgroundColor: card, borderColor: rule }}
          >
            <Pressable
              accessibilityRole="button"
              onPress={() => onSelect(preset)}
              className="grow gap-2 p-3 active:opacity-75 sm:p-4"
            >
              <View className="flex-row flex-wrap items-center gap-2 border-b pb-2" style={{ borderColor: rule }}>
                <Text className="text-xl">{preset.icon}</Text>
                <Text className="text-base font-black" style={{ color: ink }}>
                  {preset.name}
                </Text>
              </View>
              <Text className="grow text-xs leading-relaxed" style={{ color: ink }}>
                {preset.description}
              </Text>
              <Text className="text-xs font-bold italic" style={{ color: marginInk }}>
                {preset.badgeText}
              </Text>
            </Pressable>
            {expanded && <RulebookButton presetId={preset.id} />}
          </View>
        ))}
      </View>
    </View>
  );
}
