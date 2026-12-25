import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../constants/theme';
import { FlowState } from '../types/flow';
import { SITUATION_LABELS, SEVERITY_LABELS } from '../constants/mockData';

interface SummaryCardProps {
  state: FlowState;
  onEditStep?: (step: number) => void;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ state, onEditStep }) => {
  const serviceText = state.service === 'samu' ? 'SAMU · demonstração' : 'Não selecionado';
  const situationText = state.situation ? SITUATION_LABELS[state.situation] : 'Não informada';
  const severityText = state.severity ? SEVERITY_LABELS[state.severity] : 'Não informada';
  const imageText = state.imageSelected ? 'Imagem fictícia selecionada' : 'Não anexada';
  const locationText = state.locationSelected
    ? 'Eunápolis · BA (local fictício)'
    : 'Localização fictícia padrão';

  const rows = [
    { label: 'SERVIÇO', value: serviceText, step: 2 },
    { label: 'SITUAÇÃO', value: situationText, step: 3 },
    { label: 'GRAVIDADE', value: severityText, step: 3 },
    { label: 'IMAGEM', value: imageText, step: 4 },
    { label: 'LOCAL', value: locationText, step: 5 },
  ];

  return (
    <View
      style={styles.card}
      accessibilityRole="summary"
    >
      <Text
        style={styles.cardTitle}
        accessibilityRole="header"
      >
        Resumo das escolhas
      </Text>

      {rows.map((row, index) => {
        const isLast = index === rows.length - 1;
        return (
          <View key={row.label}>
            <View style={styles.row}>
              <View
                style={styles.textContainer}
                accessible={true}
                accessibilityRole="text"
                accessibilityLabel={`${row.label}: ${row.value}`}
              >
                <Text style={styles.label}>{row.label}</Text>
                <Text style={styles.value}>{row.value}</Text>
              </View>

              {onEditStep && (
                <Pressable
                  style={({ pressed }) => [
                    styles.editButton,
                    pressed && styles.editButtonPressed,
                  ]}
                  onPress={() => onEditStep(row.step)}
                  accessibilityRole="button"
                  accessibilityLabel={`Alterar ${row.label.toLowerCase()}`}
                  accessibilityHint={`Retorna para a etapa ${row.step} para editar e exige nova confirmação para concluir`}
                  testID={`edit-step-${row.label.toLowerCase()}`}
                >
                  <Ionicons
                    name="pencil-outline"
                    size={16}
                    color={colors.primary}
                    accessibilityElementsHidden={true}
                    importantForAccessibility="no"
                  />
                  <Text style={styles.editText}>Alterar</Text>
                </Pressable>
              )}
            </View>

            {!isLast && <View style={styles.divider} />}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    marginVertical: spacing.md,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm + 2,
    gap: spacing.sm,
  },
  textContainer: {
    flex: 1,
    minWidth: 140,
    paddingRight: spacing.xs,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
    width: '100%',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: spacing.minTouchTarget,
    minHeight: spacing.minTouchTarget,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primaryLight,
    borderWidth: 1.5,
    borderColor: colors.primarySoftBorder,
    flexShrink: 0,
  },
  editButtonPressed: {
    backgroundColor: '#D6E7FA',
    borderColor: colors.primary,
  },
  editText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
    marginLeft: 6,
  },
});
