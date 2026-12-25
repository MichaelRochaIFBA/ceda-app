import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../src/components/ScreenContainer';
import { CedaHeader } from '../src/components/CedaHeader';
import { SelectableCard } from '../src/components/SelectableCard';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { useDemoFlow } from '../src/context/DemoFlowContext';
import { colors, spacing, borderRadius, typography } from '../src/constants/theme';

export default function Screen2Service() {
  const router = useRouter();
  const { state, selectService, canAdvanceFromStep } = useDemoFlow();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isSelected = state.service === 'samu';

  const handleSelectSamu = () => {
    selectService('samu');
    setErrorMessage(null);
  };

  const handleContinue = () => {
    const validation = canAdvanceFromStep(2);
    if (!validation.isValid) {
      setErrorMessage(validation.instructionMessage || 'Selecione uma opção para continuar.');
      return;
    }
    router.push('/step3');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenContainer
      header={
        <CedaHeader
          currentStep={2}
          showBack={true}
          onBack={handleBack}
        />
      }
      footer={
        <PrimaryButton
          title="Continuar"
          onPress={handleContinue}
          accessibilityLabel="Continuar para a etapa 3"
          accessibilityHint="Avança para detalhes da ocorrência"
        />
      }
    >
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Escolha o atendimento
        </Text>
        <Text style={styles.subtitle}>
          Esta versão apresenta o fluxo histórico de prova de conceito do SAMU.
        </Text>

        {/* Mensagem de validação caso tente continuar sem selecionar */}
        {errorMessage && (
          <View
            style={styles.errorBanner}
            accessible={true}
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
            accessibilityLabel={errorMessage}
          >
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        )}

        {/* Seção Serviço Disponível */}
        <Text style={styles.sectionHeader}>SERVIÇO DISPONÍVEL</Text>
        <SelectableCard
          title="Atendimento de saúde"
          subtitle="SAMU · demonstração"
          selected={isSelected}
          badgeText="Selecionado"
          onPress={handleSelectSamu}
          iconName="medkit-outline"
        />

        {/* Seção Outros Serviços (Desativada) */}
        <View style={styles.disabledSection}>
          <SelectableCard
            title="Outros serviços"
            subtitle="Fora do escopo desta versão"
            disabled={true}
            iconName="lock-closed-outline"
            accessibilityLabel="Outros serviços, fora do escopo desta versão, opção desativada"
          />
        </View>

        {/* Card informativo sobre não conexão com SAMU */}
        <View
          style={styles.infoCard}
          accessible={true}
          accessibilityRole="text"
          accessibilityLabel="Informação importante: O protótipo não se conecta ao SAMU."
        >
          <Text style={styles.infoTitle}>Informação importante</Text>
          <Text style={styles.infoDescription}>
            O protótipo não se conecta ao SAMU.
          </Text>
        </View>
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
  sectionHeader: {
    ...typography.labelUppercase,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  disabledSection: {
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  infoCard: {
    backgroundColor: colors.cardLight,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: '#DFEAF6',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  errorBanner: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#F87171',
    borderRadius: borderRadius.md,
    padding: spacing.sm + 2,
    marginBottom: spacing.sm,
  },
  errorText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#991B1B',
  },
});
