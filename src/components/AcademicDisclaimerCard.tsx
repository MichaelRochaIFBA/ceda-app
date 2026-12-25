import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../constants/theme';

interface AcademicDisclaimerCardProps {
  title: string;
  description: string;
}

export const AcademicDisclaimerCard: React.FC<AcademicDisclaimerCardProps> = ({
  title,
  description,
}) => {
  return (
    <View
      style={styles.card}
      accessible={true}
      accessibilityRole="text"
      accessibilityLabel={`Aviso acadêmico: ${title}. ${description}`}
    >
      <View style={styles.iconContainer} accessibilityElementsHidden={true} importantForAccessibility="no">
        <View style={styles.iconCircle}>
          <Ionicons name="information" size={16} color={colors.warningText} />
        </View>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warningBackground,
    borderWidth: 1,
    borderColor: colors.warningBorder,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginVertical: spacing.sm,
  },
  iconContainer: {
    marginRight: spacing.md,
    alignSelf: 'flex-start',
    paddingTop: 2,
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.warningIconBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.warningText,
    marginBottom: 2,
  },
  description: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.warningText,
    lineHeight: 18,
  },
});
