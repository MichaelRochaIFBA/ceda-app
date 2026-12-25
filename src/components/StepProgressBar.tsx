import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../constants/theme';

interface StepProgressBarProps {
  currentStep: number; // 1 a 6
  totalSteps?: number;
}

export const StepProgressBar: React.FC<StepProgressBarProps> = ({
  currentStep,
  totalSteps = 6,
}) => {
  return (
    <View
      style={styles.container}
      accessible={true}
      accessibilityRole="progressbar"
      accessibilityLabel={`Etapa ${currentStep} de ${totalSteps}`}
      accessibilityValue={{
        min: 1,
        max: totalSteps,
        now: currentStep,
        text: `Etapa ${currentStep} de ${totalSteps}`,
      }}
    >
      <View style={styles.barsRow}>
        {Array.from({ length: totalSteps }).map((_, index) => {
          const stepNumber = index + 1;
          const isFilled = stepNumber <= currentStep;
          return (
            <View
              key={stepNumber}
              style={[
                styles.segment,
                isFilled ? styles.segmentFilled : styles.segmentUnfilled,
              ]}
            />
          );
        })}
      </View>
      <Text style={styles.stepLabel}>{`ETAPA ${currentStep} DE ${totalSteps}`}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: spacing.xs,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: borderRadius.sm,
    marginHorizontal: 2,
  },
  segmentFilled: {
    backgroundColor: colors.primary,
  },
  segmentUnfilled: {
    backgroundColor: colors.border,
  },
  stepLabel: {
    ...typography.labelUppercase,
    marginTop: spacing.xs,
  },
});
