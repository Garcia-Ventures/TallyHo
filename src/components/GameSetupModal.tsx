import { Button, Input, Text } from '@gv-tech/ui-native';
import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { GAME_PRESETS } from '../games/catalog';
import type { GamePreset } from '../games/types';
import { useTallyHoTheme } from '../hooks/useTallyHoTheme';
import { nativeSound } from '../services/audio';
import { usePlayerLibraryStore } from '../stores/usePlayerLibraryStore';
import type { Player, RoundScoringType, ScoringMode } from '../types/game';
import { PLAYER_COLORS } from '../types/game';
import { generateId } from '../utils/uuid';
import { ScreenContainer } from './ScreenContainer';
import { MarkerButton } from './stationery/MarkerButton';
import { MarkerLabel } from './stationery/MarkerLabel';
import { PaperCard } from './stationery/PaperCard';

interface GameSetupModalProps {
  preset: GamePreset | null;
  onStartGame: (setup: {
    name: string;
    presetId?: string;
    scoringMode: ScoringMode;
    roundScoringType: RoundScoringType;
    targetScore?: number;
    players: Player[];
  }) => void;
}

export const GameSetupModal: React.FC<GameSetupModalProps> = ({ preset, onStartGame }) => {
  const [selectedPresetId, setSelectedPresetId] = useState<string | undefined>(preset?.id);
  const [matchName, setMatchName] = useState(preset?.name || 'Friday Game Night');
  const [scoringMode, setScoringMode] = useState<ScoringMode>(preset?.scoringMode || 'RACE_HIGH');
  const [roundScoringType, setRoundScoringType] = useState<RoundScoringType>(
    preset?.roundScoringType || 'EVERY_PLAYER',
  );
  const [targetScoreStr, setTargetScoreStr] = useState(
    preset?.defaultTargetScore ? String(preset.defaultTargetScore) : '100',
  );
  const [players, setPlayers] = useState<Player[]>([
    { id: 'p1', name: 'Player 1', initials: 'P1', color: PLAYER_COLORS[0].hex },
    { id: 'p2', name: 'Player 2', initials: 'P2', color: PLAYER_COLORS[1].hex },
  ]);
  const [newPlayerName, setNewPlayerName] = useState('');

  const library = usePlayerLibraryStore((state) => state.players);
  const rememberRoster = usePlayerLibraryStore((state) => state.rememberRoster);
  const rosterNames = new Set(players.map((player) => player.name.toLowerCase()));
  const available = library.filter((player) => !rosterNames.has(player.name.toLowerCase()));
  const name = newPlayerName.trim();
  const duplicate = rosterNames.has(name.toLowerCase());
  const target = targetScoreStr.trim();
  const targetScore = target ? Number(target) : undefined;
  const invalidTarget =
    targetScore !== undefined && (!/^\d+$/.test(target) || !Number.isSafeInteger(targetScore) || targetScore < 1);
  const canStart = !invalidTarget && !duplicate && (players.length > 0 || Boolean(name));

  const pendingPlayer = (): Player => {
    const saved = available.find((player) => player.name.toLowerCase() === name.toLowerCase());
    if (saved) return saved;
    const color = PLAYER_COLORS[players.length % PLAYER_COLORS.length].hex;
    return { id: generateId('p'), name, initials: name.slice(0, 2).toUpperCase(), color };
  };

  const addPlayer = (player: Player) => {
    nativeSound.playKeypadTap();
    setPlayers((prev) => (prev.some((entry) => entry.id === player.id) ? prev : [...prev, player]));
    if (player.name.toLowerCase() === name.toLowerCase()) setNewPlayerName('');
  };

  const handleAddPlayer = () => {
    if (name && !duplicate) addPlayer(pendingPlayer());
  };

  const handleRemovePlayer = (id: string) => {
    nativeSound.playUndo();
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSelectPreset = (p: GamePreset) => {
    nativeSound.playPresetSelect();
    setSelectedPresetId(p.id);
    setMatchName(p.name);
    setScoringMode(p.scoringMode);
    setRoundScoringType(p.roundScoringType);
    if (p.defaultTargetScore) {
      setTargetScoreStr(String(p.defaultTargetScore));
    }
  };

  const handleStart = () => {
    if (!canStart) return;
    const roster = name ? [...players, pendingPlayer()] : players;
    rememberRoster(roster);
    onStartGame({
      name: matchName.trim() || 'Game Night',
      presetId: selectedPresetId,
      scoringMode,
      roundScoringType,
      targetScore,
      players: roster,
    });
  };

  const { ink, card, paper, rule, marginInk, marker, markerInk } = useTallyHoTheme();
  const fieldStyle = { backgroundColor: paper, color: ink, borderColor: rule };

  return (
    <ScreenContainer scrollable={false} className="w-full flex-1">
      <ScrollView
        className="flex-1"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24, gap: 18 }}
      >
        {/* Preset Selector */}
        <View className="gap-1.5">
          <MarkerLabel>Choose a rulebook</MarkerLabel>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="flex-row"
            contentContainerStyle={{ gap: 10, paddingRight: 12 }}
          >
            {GAME_PRESETS.map((p) => {
              const isSelected = selectedPresetId === p.id;
              return (
                <Pressable
                  key={p.id}
                  onPress={() => handleSelectPreset(p)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  className="min-w-[145px] shrink-0 gap-1 rounded-xl border-2 p-3 active:opacity-80"
                  style={{ backgroundColor: isSelected ? marker : card, borderColor: isSelected ? marginInk : rule }}
                >
                  <View className="flex-row items-center justify-between gap-2">
                    <Text className="text-2xl">{p.icon}</Text>
                    {isSelected && (
                      <Text className="text-xs font-bold" style={{ color: markerInk }}>
                        ✓ Selected
                      </Text>
                    )}
                  </View>
                  <Text className="text-sm font-black" style={{ color: isSelected ? markerInk : ink }}>
                    {p.name}
                  </Text>
                  <Text className="text-xs font-medium" style={{ color: isSelected ? markerInk : marginInk }}>
                    {p.badgeText}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <PaperCard>
          <View className="gap-1">
            <Text className="text-sm font-bold" style={{ color: ink }}>
              Match Name
            </Text>
            <Input
              accessibilityLabel="Match Name"
              style={fieldStyle}
              value={matchName}
              onChangeText={setMatchName}
              className="h-auto min-h-12 rounded-lg px-3 text-base shadow-none"
              placeholder="e.g. Scrabble Finals"
              placeholderTextColor={marginInk}
            />
          </View>

          {/* Target Score */}
          <View className="gap-1">
            <Text className="text-sm font-bold" style={{ color: ink }}>
              Target Winning Score
            </Text>
            <Input
              accessibilityLabel="Target Winning Score"
              style={fieldStyle}
              value={targetScoreStr}
              onChangeText={setTargetScoreStr}
              keyboardType="numeric"
              className="h-auto min-h-12 rounded-lg px-3 text-base shadow-none"
              placeholder="No target"
              placeholderTextColor={marginInk}
            />
            <Text
              accessibilityLiveRegion="polite"
              className="text-xs"
              style={{ color: invalidTarget ? marginInk : ink }}
            >
              {invalidTarget
                ? 'Enter a positive whole number or leave the target blank.'
                : 'Leave blank to end the match manually.'}
            </Text>
          </View>
        </PaperCard>
        <PaperCard>
          <View className="gap-2">
            <MarkerLabel>{`Players (${players.length})`}</MarkerLabel>
            {players.map((p) => (
              <View key={p.id} className="flex-row items-center gap-2 border-b pb-1" style={{ borderColor: rule }}>
                <View
                  className="h-9 w-9 items-center justify-center rounded-full border-2"
                  style={{ borderColor: p.color, backgroundColor: paper }}
                >
                  <Text className="text-xs font-bold" style={{ color: ink }}>
                    {p.initials}
                  </Text>
                </View>
                <Text className="min-w-0 flex-1 text-sm font-bold" style={{ color: ink }}>
                  {p.name}
                </Text>
                <Button
                  accessibilityLabel={`Remove ${p.name}`}
                  onPress={() => handleRemovePlayer(p.id)}
                  variant="ghost"
                  className="min-h-11 px-1"
                >
                  <Text className="text-sm font-bold" style={{ color: marginInk }}>
                    Remove
                  </Text>
                </Button>
              </View>
            ))}

            {available.length > 0 && (
              <ScrollView
                horizontal
                keyboardShouldPersistTaps="handled"
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8 }}
              >
                {available.map((player) => (
                  <Button
                    key={player.id}
                    variant="outline"
                    className="min-h-11 rounded-full shadow-none"
                    onPress={() => addPlayer(player)}
                  >
                    <Text style={{ color: ink }}>+ {player.name}</Text>
                  </Button>
                ))}
              </ScrollView>
            )}

            <View className="mt-1 flex-row items-center gap-2">
              <Input
                accessibilityLabel="Player name"
                style={fieldStyle}
                value={newPlayerName}
                onChangeText={setNewPlayerName}
                onSubmitEditing={handleAddPlayer}
                returnKeyType="done"
                placeholder="Add player name..."
                placeholderTextColor={marginInk}
                className="h-auto min-h-12 min-w-0 flex-1 rounded-lg px-3 text-base shadow-none"
              />
              <Button
                onPress={handleAddPlayer}
                disabled={!name || duplicate}
                className="bg-primary h-12 min-h-[48px] shrink-0 items-center justify-center rounded-xl px-4 py-0"
              >
                <Text className="text-primary-foreground text-xs leading-none font-bold">+ Add</Text>
              </Button>
            </View>
            <Text accessibilityLiveRegion="polite" className="text-xs" style={{ color: duplicate ? marginInk : ink }}>
              {duplicate
                ? 'That name is already playing. Use a different name.'
                : !players.length && !name
                  ? 'Add at least one player to start.'
                  : 'New players are saved on this device when the match starts.'}
            </Text>
          </View>
        </PaperCard>
        <MarkerButton onPress={handleStart} disabled={!canStart}>
          🚀 Start Match
        </MarkerButton>
      </ScrollView>
    </ScreenContainer>
  );
};
