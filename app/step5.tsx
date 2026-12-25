import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../src/components/ScreenContainer';
import { CedaHeader } from '../src/components/CedaHeader';
import { StaticMapIllustration } from '../src/components/StaticMapIllustration';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { useDemoFlow } from '../src/context/DemoFlowContext';
import { MOCK_LOCATION } from '../src/constants/mockData';
import { colors, spacing, borderRadius, typography } from '../src/constants/theme';

export default function Screen5Location() {
  const router = useRouter();
  const { confirmLocation } = useDemoFlow();

  const handleUseMockLocation = () => {
    confirmLocation();
    router.push('/step6');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenContainer
      header={
        <CedaHeader
          currentStep={5}
          showBack={true}
          onBack={handleBack}
        />
      }
      footer={
        <PrimaryButton
          title="Usar localização de exemplo"
          onPress={handleUseMockLocation}
          accessibilityLabel="Usar localização de exemplo"
          accessibilityHint="Registra a localização fictícia em memória e avança para a revisão"
        />
      }
    >
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Localização
        </Text>
        <Text style={styles.subtitle}>Localização de exemplo, sem GPS.</Text>

        {/* Mapa Estático Fictício */}
        <StaticMapIllustration />

        {/* Card com o endereço simulado */}
        <View
          style={styles.addressCard}
          accessible={true}
          accessibilityRole="text"
          accessibilityLabel={`Local de exemplo: ${MOCK_LOCATION.title}, ${MOCK_LOCATION.address}`}
        >
          <View style={styles.iconCircle} accessibilityElementsHidden={true} importantForAccessibility="no">
            <Ionicons name="location" size={20} color={colors.primary} />
          </View>

          <View style={styles.addressTextContainer}>
            <Text style={styles.addressTitle}>{MOCK_LOCATION.title}</Text>
            <Text style={styles.addressSubtitle}>{MOCK_LOCATION.address}</Text>
          </View>
        </View>

        {/* Texto de apoio explicativo */}
        <Text style={styles.disclaimerText}>{MOCK_LOCATION.disclaimer}</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.sm,
  },
  title: {
    ...typography.title,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    marginBottom: spacing.xs,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  addressTextContainer: {
    flex: 1,
  },
  addressTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  addressSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  disclaimerText: {
    ...typography.caption,
    textAlign: 'left',
    marginTop: spacing.xs,
  },
});
