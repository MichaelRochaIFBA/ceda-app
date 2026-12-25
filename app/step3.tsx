import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../src/components/ScreenContainer';
import { CedaHeader } from '../src/components/CedaHeader';
import { SelectableOptionGroup } from '../src/components/SelectableOptionGroup';
import { AcademicDisclaimerCard } from '../src/components/AcademicDisclaimerCard';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { useDemoFlow } from '../src/context/DemoFlowContext';
import { SITUATION_OPTIONS, SEVERITY_OPTIONS } from '../src/constants/mockData';
import { SituationId, SeverityId } from '../src/types/flow';
import { colors, spacing, borderRadius, typography } from '../src/constants/theme';

export default function Screen3Details() {
  const router = useRouter();
  const {
    state,
    selectSituation,
    selectSeverity,
    canAdvanceFromStep,
  } = useDemoFlow();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSelectSituation = (id: SituationId) => {
    selectSituation(id);
    setErrorMessage(null);
  };

  const handleSelectSeverity = (id: SeverityId) => {
    selectSeverity(id);
    setErrorMessage(null);
  };

  const handleContinue = () => {
    const validation = canAdvanceFromStep(3);
    if (!validation.isValid) {
      setErrorMessage(validation.instructionMessage || 'Selecione as opções antes de continuar.');
      return;
    }
    router.push('/step4');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenContainer
      header={
        <CedaHeader
          currentStep={3}
          showBack={true}
          onBack={handleBack}
        />
      }
      footer={
        <PrimaryButton
          title="Continuar"
          onPress={handleContinue}
          accessibilityLabel="Continuar para a etapa 4"
          accessibilityHint="Avança para a tela de imagem de apoio"
        />
      }
    >
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          O que aconteceu?
        </Text>
        <Text style={styles.subtitle}>
          Escolha uma opção para o cenário fictício.
        </Text>

        {/* Mensagem de validação clara se faltar alguma seleção */}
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

        {/* Seção Situação (Grade 2x2) */}
        <Text style={styles.sectionHeader}>SITUAÇÃO</Text>
        <SelectableOptionGroup
          options={SITUATION_OPTIONS}
          selectedId={state.situation}
          onSelect={handleSelectSituation}
          layout="grid"
          groupLabel="Opções de situação fictícia"
        />

        {/* Seção Gravidade Percebida (Linha 1x3) */}
        <Text style={[styles.sectionHeader, { marginTop: spacing.md }]}>
          GRAVIDADE PERCEBIDA
        </Text>
        <Text style={styles.helperText}>
          Indicação informada no cenário, não é triagem.
        </Text>
        <SelectableOptionGroup
          options={SEVERITY_OPTIONS}
          selectedId={state.severity}
          onSelect={handleSelectSeverity}
          layout="row"
          groupLabel="Opções de gravidade percebida no cenário"
        />

        {/* Card de aviso acadêmico */}
        <AcademicDisclaimerCard
          title="Cenário acadêmico"
          description="Não use como orientação médica."
        />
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
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  helperText: {
    ...typography.caption,
    marginBottom: spacing.sm,
  },
  errorBanner: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#F87171',
    borderRadius: borderRadius.md,
    padding: spacing.sm + 2,
    marginBottom: spacing.md,
  },
  errorText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#991B1B',
  },
});
