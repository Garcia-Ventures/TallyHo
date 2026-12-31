import { CardContent, CardDescription, CardHeader, CardTitle, Switch, Text } from '@gv-tech/ui-native';
import { Moon, Smartphone, Sun, Vibrate, Volume2 } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { useTallyHoTheme } from '../../hooks/useTallyHoTheme';
import { nativeSound } from '../../services/audio';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { PaperCard } from '../stationery/PaperCard';

export function SettingsAppearanceSection() {
  const { marginInk, marker, markerInk, rule, ink, paper } = useTallyHoTheme();
  const settings = useSettingsStore((state) => state.settings);
  const updateSettings = useSettingsStore((state) => state.updateSettings);

  const handleThemeChange = (mode: 'system' | 'light' | 'dark') => {
    nativeSound.playPresetSelect();
    updateSettings({ themeMode: mode });
  };

  return (
    <>
      <PaperCard>
        <CardHeader className="gap-1 p-0">
          <View className="flex-row items-center gap-2">
            <View className="bg-chip-sage/15 h-8 w-8 items-center justify-center rounded-full">
              <Sun size={18} color={marginInk} />
            </View>
            <CardTitle className="text-foreground text-lg font-bold italic">Appearance</CardTitle>
          </View>
          <CardDescription className="text-muted-foreground text-xs font-medium">
            Choose your visual presentation theme.
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-3 p-0">
          <View className="flex-row flex-wrap gap-2">
            {(
              [
                ['system', 'System', Smartphone],
                ['light', 'Light', Sun],
                ['dark', 'Dark', Moon],
              ] as const
            ).map(([mode, label, Icon]) => {
              const selected = settings.themeMode === mode;
              const color = selected ? markerInk : ink;
              return (
                <Pressable
                  key={mode}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => handleThemeChange(mode)}
                  className="min-h-12 min-w-[76px] flex-1 items-center justify-center gap-1 rounded-xl border-2 py-2 active:opacity-80"
                  style={{ backgroundColor: selected ? marker : paper, borderColor: selected ? marginInk : rule }}
                >
                  <Icon size={18} color={color} />
                  <Text className="text-xs font-bold" style={{ color }}>
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </CardContent>
      </PaperCard>

      <PaperCard>
        <CardHeader className="gap-1 p-0">
          <View className="flex-row items-center gap-2">
            <View className="bg-chip-mustard/15 h-8 w-8 items-center justify-center rounded-full">
              <Volume2 size={18} color={marginInk} />
            </View>
            <CardTitle className="text-foreground text-lg font-bold italic">Sensory Feedback</CardTitle>
          </View>
          <CardDescription className="text-muted-foreground text-xs font-medium">
            Configure app sound effects and tactile vibrations.
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-4 p-0">
          <View className="flex-row items-center justify-between gap-3">
            <View className="min-w-0 flex-1 flex-row items-center gap-2.5 pr-2">
              <Volume2 size={16} color={marginInk} className="shrink-0" />
              <View className="min-w-0 flex-1">
                <Text className="text-foreground text-xs font-bold">Sound Effects</Text>
                <Text className="text-muted-foreground text-[10px] leading-tight font-medium">
                  Play audio feedback during gameplay and taps
                </Text>
              </View>
            </View>
            <Switch
              className="shrink-0"
              checked={settings.soundEnabled}
              onCheckedChange={(val: boolean) => {
                updateSettings({ soundEnabled: val });
                if (val) {
                  nativeSound.playPresetSelect();
                }
              }}
            />
          </View>

          <View className="flex-row items-center justify-between gap-3">
            <View className="min-w-0 flex-1 flex-row items-center gap-2.5 pr-2">
              <Vibrate size={16} color={marginInk} className="shrink-0" />
              <View className="min-w-0 flex-1">
                <Text className="text-foreground text-xs font-bold">Haptic Feedback</Text>
                <Text className="text-muted-foreground text-[10px] leading-tight font-medium">
                  Tactile vibrations for keypad and score taps
                </Text>
              </View>
            </View>
            <Switch
              className="shrink-0"
              checked={settings.hapticsEnabled}
              onCheckedChange={(val: boolean) => updateSettings({ hapticsEnabled: val })}
            />
          </View>
        </CardContent>
      </PaperCard>
    </>
  );
}
