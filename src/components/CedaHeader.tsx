import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../constants/theme';
import { StepProgressBar } from './StepProgressBar';

interface CedaHeaderProps {
  currentStep: number;
  onBack?: () => void;
  showBack?: boolean;
  backLabel?: string;
  backAccessibilityLabel?: string;
  backAccessibilityHint?: string;
}

export const CedaHeader: React.FC<CedaHeaderProps> = ({
  currentStep,
  onBack,
  showBack = false,
  backLabel = 'Voltar',
  backAccessibilityLabel = 'Voltar para a etapa anterior',
  backAccessibilityHint = 'Retorna à tela anterior mantendo suas opções salvas',
}) => {
  return (
    <View style={styles.headerRoot}>
      {/* Barra superior de marca e selo DEMO */}
      <View style={styles.brandRow}>
        <View style={styles.brandGroup}>
          <View style={styles.iconCircle} accessibilityElementsHidden={true} importantForAccessibility="no">
            <Ionicons name="chatbubble-outline" size={20} color={colors.primary} />
          </View>
          <View style={styles.brandTextContainer}>
            <Text style={styles.brandTitle}>CEDA</Text>
            <Text style={styles.brandSubtitle}>APOIO VISUAL</Text>
          </View>
        </View>

        <View
          style={styles.demoBadge}
          accessible={true}
          accessibilityRole="text"
          accessibilityLabel="Modo demonstração acadêmica"
        >
          <Text style={styles.demoBadgeText}>DEMO</Text>
        </View>
      </View>

      {/* Indicador de progresso das 6 etapas */}
      <StepProgressBar currentStep={currentStep} />

      {/* Botão de navegação voltar */}
      {showBack && onBack && (
        <Pressable
          onPress={onBack}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={backAccessibilityLabel}
          accessibilityHint={backAccessibilityHint}
        >
          <Ionicons
            name="chevron-back"
            size={18}
            color={colors.primary}
            accessibilityElementsHidden={true}
            importantForAccessibility="no"
          />
          <Text style={styles.backText}>{backLabel}</Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerRoot: {
    width: '100%',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
    backgroundColor: colors.background,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    marginRight: spacing.sm,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  brandTextContainer: {
    justifyContent: 'center',
    flexShrink: 1,
  },
  brandTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: 0.5,
    lineHeight: 22,
  },
  brandSubtitle: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    lineHeight: 15,
  },
  demoBadge: {
    backgroundColor: colors.demoBadgeBackground,
    borderWidth: 1,
    borderColor: colors.warningBorder,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  demoBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.demoBadgeText,
    letterSpacing: 0.8,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    minWidth: spacing.minTouchTarget,
    minHeight: spacing.minTouchTarget,
    paddingVertical: spacing.xs,
    paddingRight: spacing.md,
    paddingLeft: spacing.xs,
    borderRadius: borderRadius.md,
    marginTop: spacing.xs,
  },
  backButtonPressed: {
    backgroundColor: colors.primaryLight,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: 2,
  },
});
