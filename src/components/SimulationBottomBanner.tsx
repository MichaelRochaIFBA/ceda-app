import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../constants/theme';
import { SIMULATION_BANNER_TEXT } from '../constants/mockData';

export const SimulationBottomBanner: React.FC = () => {
  return (
    <View
      style={styles.bannerContainer}
      accessible={true}
      accessibilityRole="text"
      accessibilityLabel="Simulação acadêmica. Nenhum envio real."
    >
      <Text style={styles.bannerText}>{SIMULATION_BANNER_TEXT}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bannerContainer: {
    width: '100%',
    backgroundColor: colors.warningBackground,
    borderWidth: 1,
    borderColor: colors.warningBorder,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  bannerText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: colors.warningText,
    textAlign: 'center',
  },
});
