import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons, FontAwesome6 } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../constants/theme';
import { FontAwesome6IconName } from '../types/flow';

interface OptionItem<T extends string> {
  id: T;
  label: string;
  iconName?: FontAwesome6IconName;
}

interface SelectableOptionGroupProps<T extends string> {
  options: OptionItem<T>[];
  selectedId: T | null;
  onSelect: (id: T) => void;
  layout?: 'grid' | 'row';
  groupLabel?: string;
}

export function SelectableOptionGroup<T extends string>({
  options,
  selectedId,
  onSelect,
  layout = 'grid',
  groupLabel,
}: SelectableOptionGroupProps<T>) {
  const isGrid = layout === 'grid';
  const hasIcons = options.some((option) => Boolean(option.iconName));
  const useVerticalCard = isGrid && hasIcons;

  return (
    <View
      style={isGrid ? styles.gridContainer : styles.rowContainer}
      accessibilityRole="radiogroup"
      accessibilityLabel={groupLabel || 'Grupo de opções'}
    >
      {options.map((option) => {
        const isSelected = selectedId === option.id;
        return (
          <Pressable
            key={option.id}
            style={({ pressed }) => [
              styles.optionButton,
              isGrid ? styles.gridButton : styles.rowButton,
              useVerticalCard && styles.verticalCardButton,
              isSelected ? styles.optionButtonSelected : styles.optionButtonUnselected,
              pressed && styles.optionButtonPressed,
            ]}
            onPress={() => onSelect(option.id)}
            accessible={true}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`${option.label}${isSelected ? ', selecionado' : ''}`}
          >
            {isSelected && (
              <Ionicons
                name="checkmark-circle"
                size={16}
                color={colors.primary}
                style={useVerticalCard ? styles.selectedIconCorner : styles.selectedIcon}
                accessibilityElementsHidden={true}
                importantForAccessibility="no"
              />
            )}
            {option.iconName && (
              <FontAwesome6
                name={option.iconName}
                solid
                size={useVerticalCard ? 22 : 18}
                color={isSelected ? colors.primary : colors.textSecondary}
                style={useVerticalCard ? styles.optionIconVertical : styles.optionIconHorizontal}
                accessibilityElementsHidden={true}
                importantForAccessibility="no"
              />
            )}
            <Text
              style={[
                styles.optionText,
                isSelected ? styles.optionTextSelected : styles.optionTextUnselected,
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: spacing.xs,
    gap: spacing.sm,
  },
  rowContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: spacing.xs,
    gap: spacing.sm,
  },
  optionButton: {
    flexDirection: 'row',
    minWidth: spacing.minTouchTarget,
    minHeight: spacing.minTouchTarget,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  gridButton: {
    flexBasis: '47%',
    flexGrow: 1,
  },
  verticalCardButton: {
    flexDirection: 'column',
    minHeight: 76,
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    position: 'relative',
  },
  rowButton: {
    flexGrow: 1,
    minWidth: 96,
  },
  optionButtonUnselected: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  optionButtonSelected: {
    backgroundColor: '#F0F6FF',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  optionButtonPressed: {
    backgroundColor: '#DCEBFA',
  },
  selectedIcon: {
    marginRight: 6,
  },
  selectedIconCorner: {
    position: 'absolute',
    top: 6,
    right: 6,
  },
  optionIconVertical: {
    marginBottom: spacing.xs + 2,
  },
  optionIconHorizontal: {
    marginRight: 6,
  },
  optionText: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    flexShrink: 1,
  },
  optionTextUnselected: {
    color: colors.textPrimary,
  },
  optionTextSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
});
