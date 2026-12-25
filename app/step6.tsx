import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../src/components/ScreenContainer';
import { CedaHeader } from '../src/components/CedaHeader';
import { SummaryCard } from '../src/components/SummaryCard';
import { AcademicDisclaimerCard } from '../src/components/AcademicDisclaimerCard';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { SecondaryButton } from '../src/components/SecondaryButton';
import { useDemoFlow } from '../src/context/DemoFlowContext';
import { colors, spacing, borderRadius, typography } from '../src/constants/theme';

export default function Screen6Review() {
  const router = useRouter();
  const { state, completeFlow, reopenReview, resetFlow } = useDemoFlow();

  const handleComplete = () => {
    // Registra apenas o estado local de conclusão em memória; sem chamadas de rede
    completeFlow();
  };

  const handleReturnToReview = () => {
    reopenReview();
  };

  const handleRestart = () => {
    // Limpa integralmente o estado em memória e retorna à Tela 1
    resetFlow();
    router.replace('/');
  };

  const handleBack = () => {
    if (state.completed) {
      reopenReview();
      return;
    }
    router.back();
  };

  const handleEditStep = (stepNumber: number) => {
    // Ao sair para editar uma escolha após concluir, retorna ao estado de revisão
    // exigindo nova confirmação explícita para concluir novamente (RF-06).
    reopenReview();
    switch (stepNumber) {
      case 2:
        router.push('/step2');
        break;
      case 3:
        router.push('/step3');
        break;
      case 4:
        router.push('/step4');
        break;
      case 5:
        router.push('/step5');
        break;
      default:
        break;
    }
  };

  return (
    <ScreenContainer
      header={
        <CedaHeader
          currentStep={6}
          showBack={true}
          onBack={handleBack}
          backLabel={state.completed ? 'Voltar ao resumo' : 'Voltar'}
          backAccessibilityLabel={
            state.completed ? 'Voltar ao resumo' : 'Voltar para a etapa anterior'
          }
          backAccessibilityHint={
            state.completed
              ? 'Fecha a confirmação e retorna ao resumo mantendo suas escolhas'
              : 'Retorna à etapa de localização mantendo suas opções salvas'
          }
        />
      }
      footer={
        state.completed ? (
          <PrimaryButton
            title="Voltar ao início"
            onPress={handleRestart}
            accessibilityLabel="Voltar ao início"
            accessibilityHint="Limpa todas as escolhas e reinicia a demonstração na tela inicial"
          />
        ) : (
          <PrimaryButton
            title="Concluir demonstração"
            onPress={handleComplete}
            helperText="Apenas confirmação local — nenhuma informação será enviada"
            accessibilityLabel="Concluir demonstração"
            accessibilityHint="Exibe a confirmação de que a demonstração terminou sem enviar dados"
          />
        )
      }
    >
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          {state.completed ? 'Confirmação da demonstração' : 'Revise e conclua'}
        </Text>
        <Text style={styles.subtitle}>
          {state.completed
            ? 'Você pode voltar ao resumo, editar qualquer resposta ou reiniciar a demonstração.'
            : 'Confira as informações fictícias abaixo. A conclusão só será exibida após sua confirmação.'}
        </Text>

        {/* Confirmação exibida somente após ação explícita do usuário (RF-06) */}
        {state.completed && (
          <View style={styles.completedSection}>
            <View
              style={styles.successCard}
              accessible={true}
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
              accessibilityLabel="Demonstração concluída. Nenhum chamado ou informação foi enviado."
            >
              <View
                style={styles.checkCircle}
                accessibilityElementsHidden={true}
                importantForAccessibility="no"
              >
                <Ionicons name="checkmark" size={18} color={colors.textWhite} />
              </View>

              <View style={styles.successTextContainer}>
                <Text style={styles.successTitle}>Demonstração concluída</Text>
                <Text style={styles.successDescription}>
                  Nenhum chamado ou informação foi enviado.
                </Text>
              </View>
            </View>

            <SecondaryButton
              title="Voltar ao resumo"
              variant="outline"
              onPress={handleReturnToReview}
              accessibilityLabel="Voltar ao resumo"
              accessibilityHint="Retorna ao estado de revisão mantendo as escolhas feitas"
            />
          </View>
        )}

        {/* Resumo das escolhas com controles "Alterar" (>= 48x48) */}
        <SummaryCard state={state} onEditStep={handleEditStep} />

        {/* Avisos permanentes sobre os limites acadêmicos do protótipo */}
        <AcademicDisclaimerCard
          title="Aviso importante"
          description="Este protótipo não presta socorro, não faz triagem e não substitui canais oficiais de emergência."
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
    marginBottom: spacing.xs,
  },
  completedSection: {
    width: '100%',
    gap: spacing.xs,
  },
  successCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.successBackground,
    borderWidth: 1.5,
    borderColor: colors.successBorder,
    borderRadius: borderRadius.lg,
    padding: spacing.md + 2,
    marginVertical: spacing.sm,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.successIcon,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    flexShrink: 0,
  },
  successTextContainer: {
    flex: 1,
  },
  successTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.successText,
    marginBottom: 2,
  },
  successDescription: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.successText,
    lineHeight: 20,
  },
});
