import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../constants/theme';

interface SelectableCardProps {
  title: string;
  subtitle: string;
  selected?: boolean;
  disabled?: boolean;
  badgeText?: string;
  onPress?: () => void;
  iconName?: keyof typeof Ionicons.glyphMap;
  accessibilityLabel?: string;
}

export const SelectableCard: React.FC<SelectableCardProps> = ({
  title,
  subtitle,
  selected = false,
  disabled = false,
  badgeText,
  onPress,
  iconName,
  accessibilityLabel,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        disabled && styles.cardDisabled,
        selected && styles.cardSelected,
      ]}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      activeOpacity={0.8}
      accessible={true}
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      accessibilityLabel={
        accessibilityLabel ||
        `${title}, ${subtitle}${selected ? ', selecionado' : ''}${disabled ? ', desativado' : ''}`
      }
    >
      <View style={styles.contentRow}>
        {/* Ícone à esquerda */}
        {iconName && (
          <View
            style={[
              styles.iconBox,
              disabled ? styles.iconBoxDisabled : styles.iconBoxActive,
            ]}
            accessibilityElementsHidden={true}
            importantForAccessibility="no-hide-descendants"
          >
            <Ionicons
              name={iconName}
              size={22}
              color={disabled ? colors.disabledText : colors.primary}
              accessibilityElementsHidden={true}
              importantForAccessibility="no"
            />
          </View>
        )}

        {/* Textos centrais */}
        <View style={styles.textColumn}>
          <Text
            style={[
              styles.title,
              disabled && styles.textDisabled,
              selected && styles.titleSelected,
            ]}
          >
            {title}
          </Text>
          <Text
            style={[
              styles.subtitle,
              disabled && styles.textDisabled,
            ]}
          >
            {subtitle}
          </Text>
        </View>

        {/* Indicador de rádio / seleção à direita */}
        {!disabled && (
          <View
            style={[
              styles.radioOuter,
              selected ? styles.radioOuterSelected : styles.radioOuterUnselected,
            ]}
            accessibilityElementsHidden={true}
            importantForAccessibility="no-hide-descendants"
          >
            {selected && <View style={styles.radioInner} />}
          </View>
        )}
      </View>

      {/* Badge inferior "Selecionado" quando ativo */}
      {selected && badgeText ? (
        <View style={[styles.badgeWrapper, !iconName && styles.badgeWrapperNoIcon]}>
          <View style={styles.selectedBadge}>
            <Text style={styles.selectedBadgeText}>{badgeText}</Text>
          </View>
        </View>
      ) : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: spacing.md + 2,
    marginVertical: spacing.xs,
    minHeight: spacing.minTouchTarget + 16,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: '#F0F6FF',
  },
  cardDisabled: {
    backgroundColor: colors.disabledBackground,
    borderColor: colors.disabledBorder,
    opacity: 0.85,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  iconBoxActive: {
    backgroundColor: colors.primaryLight,
  },
  iconBoxDisabled: {
    backgroundColor: colors.disabledBorder,
  },
  textColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  titleSelected: {
    color: colors.primary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  textDisabled: {
    color: colors.disabledText,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  radioOuterUnselected: {
    borderColor: colors.border,
  },
  radioOuterSelected: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  badgeWrapper: {
    marginTop: spacing.sm,
    alignItems: 'flex-start',
    paddingLeft: 44 + spacing.md,
  },
  badgeWrapperNoIcon: {
    paddingLeft: 0,
  },
  selectedBadge: {
    backgroundColor: colors.selectedBadgeBg,
    borderRadius: borderRadius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  selectedBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.selectedBadgeText,
  },
});
