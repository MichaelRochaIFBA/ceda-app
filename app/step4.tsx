import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '../src/components/ScreenContainer';
import { CedaHeader } from '../src/components/CedaHeader';
import { SecondaryButton } from '../src/components/SecondaryButton';
import { AcademicDisclaimerCard } from '../src/components/AcademicDisclaimerCard';
import { PrimaryButton } from '../src/components/PrimaryButton';
import { useDemoFlow } from '../src/context/DemoFlowContext';
import { colors, spacing, borderRadius, typography } from '../src/constants/theme';

export default function Screen4Image() {
  const router = useRouter();
  const { state, toggleImage, setImageSelected } = useDemoFlow();

  const handleToggle = () => {
    // Altera exclusivamente o estado em memória local, sem abrir seletores
    toggleImage();
  };

  const handleContinue = () => {
    router.push('/step5');
  };

  const handleSkip = () => {
    setImageSelected(false);
    router.push('/step5');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenContainer
      header={
        <CedaHeader
          currentStep={4}
          showBack={true}
          onBack={handleBack}
        />
      }
      footer={
        <View style={styles.footerWrapper}>
          <PrimaryButton
            title="Continuar"
            onPress={handleContinue}
            accessibilityLabel="Continuar para a etapa 5"
            accessibilityHint="Avança para a localização de exemplo"
          />
          {!state.imageSelected && (
            <SecondaryButton
              title="Pular esta etapa"
              variant="text"
              onPress={handleSkip}
              accessibilityLabel="Pular esta etapa"
              accessibilityHint="Avança para a próxima etapa sem anexar imagem fictícia"
            />
          )}
        </View>
      }
    >
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Imagem de apoio
        </Text>
        <Text style={styles.subtitle}>
          A inclusão é opcional nesta demonstração.
        </Text>

        {/* Card Ilustrativo com ícone de câmera */}
        <View
          style={[
            styles.illustrationCard,
            state.imageSelected && styles.illustrationCardSelected,
          ]}
          accessible={true}
          accessibilityRole="image"
          accessibilityLiveRegion="polite"
          accessibilityLabel={
            state.imageSelected
              ? 'Imagem fictícia selecionada. Estado simulado mantido em memória.'
              : 'Espaço ilustrativo para imagem, nenhum arquivo carregado.'
          }
        >
          <View
            style={[
              styles.cameraCircle,
              state.imageSelected && styles.cameraCircleSelected,
            ]}
          >
            <Ionicons
              name={state.imageSelected ? 'checkmark-circle' : 'camera-outline'}
              size={36}
              color={state.imageSelected ? colors.successIcon : colors.primary}
            />
          </View>

          <Text style={styles.illustrationTitle}>
            {state.imageSelected ? 'Imagem fictícia selecionada' : 'Imagem ilustrativa'}
          </Text>
          <Text style={styles.illustrationSubtitle}>
            {state.imageSelected
              ? 'Estado simulado mantido em memória'
              : 'Nenhum arquivo será carregado.'}
          </Text>
        </View>

        {/* Botão de simulação da seleção */}
        <SecondaryButton
          title={
            state.imageSelected
              ? 'Remover imagem simulada'
              : 'Selecionar imagem (simulado)'
          }
          variant="outline"
          onPress={handleToggle}
          accessibilityLabel={
            state.imageSelected
              ? 'Remover imagem simulada'
              : 'Selecionar imagem de demonstração'
          }
          accessibilityHint="Alterna apenas o estado visual fictício em memória, sem acessar arquivos do aparelho"
        />

        {/* Aviso de câmera/galeria inativas */}
        <AcademicDisclaimerCard
          title="Câmera e galeria inativas"
          description="Use apenas conteúdo fictício."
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
  illustrationCard: {
    width: '100%',
    minHeight: 180,
    backgroundColor: colors.cardLight,
    borderRadius: borderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    marginVertical: spacing.sm,
    borderWidth: 1.5,
    borderColor: '#DFEAF6',
  },
  illustrationCardSelected: {
    backgroundColor: '#F0FDF4',
    borderColor: colors.successBorder,
  },
  cameraCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#DCEBFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  cameraCircleSelected: {
    backgroundColor: '#DCFCE7',
  },
  illustrationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  illustrationSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  footerWrapper: {
    width: '100%',
  },
});
