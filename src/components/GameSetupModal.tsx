import { Button, Card, CardContent, Input, Text } from '@gv-tech/ui-native';
import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { PALETTE } from '../constants/colors';
import { nativeSound } from '../services/audio';
import { usePlayerLibraryStore } from '../stores/usePlayerLibraryStore';
import type { GamePreset, Player, RoundScoringType, ScoringMode } from '../types/game';
import { GAME_PRESETS, PLAYER_COLORS } from '../types/game';
import { generateId } from '../utils/uuid';
import { ScreenContainer } from './ScreenContainer';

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

  const content = (
    <ScreenContainer scrollable={false} className="w-full flex-1">
      <ScrollView
        className="flex-1"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24, gap: 18 }}
      >
        {/* Preset Selector */}
        <View className="gap-1.5">
          <Text className="text-muted-foreground text-xs font-bold">Select Preset Rulebook:</Text>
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
                  className={`will-change-variable min-w-[145px] shrink-0 rounded-2xl border p-3.5 ${
                    isSelected ? 'border-ink-stamp bg-ink-stamp/10 border-2 shadow-sm' : 'border-border bg-card'
                  }`}
                >
                  <View className="mb-1 flex-row items-center justify-between">
                    <Text className="text-2xl">{p.icon}</Text>
                    {isSelected && (
                      <View className="bg-ink-stamp rounded-full px-2 py-0.5">
                        <Text className="text-[9px] font-black text-white">SELECTED</Text>
                      </View>
                    )}
                  </View>
                  <Text className="text-foreground text-xs font-black">{p.name}</Text>
                  <Text className="text-muted-foreground mt-0.5 text-[10px] font-medium">{p.badgeText}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Match Name Input */}
        <View className="gap-1">
          <Text className="text-muted-foreground text-xs font-bold">Match Name</Text>
          <Input
            value={matchName}
            onChangeText={setMatchName}
            className="border-border bg-popover text-foreground h-12 rounded-xl border px-3.5 text-sm font-bold"
            placeholder="e.g. Scrabble Finals"
            placeholderTextColor={PALETTE.ink.light}
          />
        </View>

        {/* Target Score */}
        <View className="gap-1">
          <Text className="text-muted-foreground text-xs font-bold">Target Winning Score</Text>
          <Input
            value={targetScoreStr}
            onChangeText={setTargetScoreStr}
            keyboardType="numeric"
            className="border-border bg-popover text-foreground h-12 rounded-xl border px-3.5 text-sm font-bold"
            placeholder="No target"
            placeholderTextColor={PALETTE.ink.light}
          />
          <Text
            accessibilityLiveRegion="polite"
            className={invalidTarget ? 'text-xs text-red-500' : 'text-muted-foreground text-xs'}
          >
            {invalidTarget
              ? 'Enter a positive whole number or leave the target blank.'
              : 'Leave blank to end the match manually.'}
          </Text>
        </View>

        {/* Player Roster */}
        <View className="gap-2">
          <Text className="text-muted-foreground text-xs font-bold">Players ({players.length}):</Text>

          <View className="gap-2">
            {players.map((p) => (
              <Card
                key={p.id}
                className="border-border bg-popover flex-row items-center justify-between rounded-xl border p-3"
              >
                <CardContent className="w-full flex-row items-center justify-between gap-2 p-0">
                  <View className="min-w-0 flex-1 flex-row items-center gap-2.5 pr-2">
                    <View
                      className="h-7 w-7 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: p.color }}
                    >
                      <Text className="text-xs font-black text-white">{p.initials}</Text>
                    </View>
                    <Text className="text-foreground flex-1 text-xs font-bold" numberOfLines={1}>
                      {p.name}
                    </Text>
                  </View>
                  <Button
                    onPress={() => handleRemovePlayer(p.id)}
                    variant="ghost"
                    size="sm"
                    className="h-8 min-h-[32px] shrink-0 p-1"
                  >
                    <Text className="text-xs leading-none font-bold text-red-500">Remove</Text>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </View>

          {available.length > 0 && (
            <ScrollView
              horizontal
              keyboardShouldPersistTaps="handled"
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {available.map((player) => (
                <Button key={player.id} variant="outline" size="sm" onPress={() => addPlayer(player)}>
                  <Text>+ {player.name}</Text>
                </Button>
              ))}
            </ScrollView>
          )}

          <View className="mt-1 flex-row items-center gap-2">
            <Input
              value={newPlayerName}
              onChangeText={setNewPlayerName}
              onSubmitEditing={handleAddPlayer}
              returnKeyType="done"
              placeholder="Add player name..."
              placeholderTextColor={PALETTE.ink.light}
              className="border-border bg-popover text-foreground h-12 min-h-[48px] flex-1 rounded-xl border px-3 text-xs font-bold"
            />
            <Button
              onPress={handleAddPlayer}
              disabled={!name || duplicate}
              className="bg-primary h-12 min-h-[48px] shrink-0 items-center justify-center rounded-xl px-4 py-0"
            >
              <Text className="text-primary-foreground text-xs leading-none font-bold">+ Add</Text>
            </Button>
          </View>
          <Text accessibilityLiveRegion="polite" className="text-muted-foreground text-xs">
            {duplicate
              ? 'That name is already playing. Use a different name.'
              : !players.length && !name
                ? 'Add at least one player to start.'
                : 'New players are saved on this device when the match starts.'}
          </Text>
        </View>

        {/* Start Game Action */}
        <Button
          onPress={handleStart}
          disabled={!canStart}
          className="bg-ink-stamp mt-2 h-14 items-center justify-center rounded-2xl py-0 shadow"
        >
          <Text className="text-base leading-none font-black text-white">🚀 Start Match</Text>
        </Button>
      </ScrollView>
    </ScreenContainer>
  );

  return content;
};
