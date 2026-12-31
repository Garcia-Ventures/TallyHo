import { Text } from '@gv-tech/ui-native';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { BrandLogo } from '../../src/components/brand/BrandLogo';
import { RemoveAdsModal } from '../../src/components/RemoveAdsModal';
import { RestorePurchaseModal } from '../../src/components/RestorePurchaseModal';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { SettingsAppearanceSection } from '../../src/components/settings/SettingsAppearanceSection';
import { SettingsDataSection } from '../../src/components/settings/SettingsDataSection';
import { SettingsFeedbackSection } from '../../src/components/settings/SettingsFeedbackSection';
import { SettingsPurchasesSection } from '../../src/components/settings/SettingsPurchasesSection';
import { getAppVersionLabel } from '../../src/utils/appInfo';

export default function SettingsModal() {
  const [isRemoveAdsModalOpen, setIsRemoveAdsModalOpen] = useState(false);
  const [isRestoreModalOpen, setIsRestoreModalOpen] = useState(false);

  return (
    <ScreenContainer>
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16, paddingBottom: 40, gap: 16 }}>
        <SettingsPurchasesSection
          onUpgrade={() => setIsRemoveAdsModalOpen(true)}
          onNeedsEmail={() => setIsRestoreModalOpen(true)}
        />
        <SettingsAppearanceSection />
        <SettingsFeedbackSection />
        <SettingsDataSection />

        <View className="items-center justify-center gap-2 pt-2 pb-6">
          <BrandLogo />
          <Text className="text-muted-foreground text-center text-xs font-semibold">
            {`TallyHo ${getAppVersionLabel()} • Crafted by Garcia Ventures`}
          </Text>
        </View>
      </ScrollView>

      <RemoveAdsModal isOpen={isRemoveAdsModalOpen} onClose={() => setIsRemoveAdsModalOpen(false)} />
      <RestorePurchaseModal isOpen={isRestoreModalOpen} onClose={() => setIsRestoreModalOpen(false)} />
    </ScreenContainer>
  );
}
