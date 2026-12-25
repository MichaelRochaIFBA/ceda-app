import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../src/components/ScreenContainer';
import { CedaHeader } from '../src/components/CedaHeader';
import { AcademicDisclaimerCard } from '../src/components/AcademicDisclaimerCard';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { colors, spacing, borderRadius, typography } from '../src/constants/theme';

export default function Screen1Intro() {
  const router = useRouter();

  const handleStart = () => {
    router.push('/step2');
  };

  return (
    <ScreenContainer
      header={<CedaHeader currentStep={1} />}
      footer={
        <PrimaryButton
          title="Começar demonstração"
          onPress={handleStart}
          helperText="Sem câmera, GPS ou envio de dados"
          accessibilityLabel="Começar demonstração"
          accessibilityHint="Inicia o fluxo demonstrativo de seis etapas"
        />
      }
    >
      <View style={styles.content}>
        {/* Título e introdução */}
        <Text style={styles.title} accessibilityRole="header">
          Apoio com informação visual
        </Text>
        <Text style={styles.subtitle}>
          O CEDA organiza informações de uma ocorrência em um fluxo demonstrativo.
        </Text>

        {/* Card de aviso acadêmico destacado */}
        <AcademicDisclaimerCard
          title="Protótipo acadêmico"
          description="Nenhuma chamada será enviada."
        />

        {/* Área ilustrativa com avatar fictício */}
        <View
          style={styles.illustrationContainer}
          accessible={true}
          accessibilityRole="image"
          accessibilityLabel="Ilustração de cenário fictício de demonstração"
        >
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={48} color={colors.textWhite} />
          </View>

          <View style={styles.scenarioBadge}>
            <Text style={styles.scenarioBadgeText}>Cenário fictício de demonstração</Text>
          </View>
        </View>

        {/* Texto explicativo das etapas */}
        <Text style={styles.supportText}>
          Você verá seis etapas em uma situação fictícia, sem acesso a serviços reais.
        </Text>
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
    marginBottom: spacing.md,
  },
  illustrationContainer: {
    width: '100%',
    minHeight: 190,
    backgroundColor: colors.cardLight,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
    marginVertical: spacing.md,
    borderWidth: 1,
    borderColor: '#DFEAF6',
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  scenarioBadge: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs + 2,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  scenarioBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  supportText: {
    ...typography.body,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
});
