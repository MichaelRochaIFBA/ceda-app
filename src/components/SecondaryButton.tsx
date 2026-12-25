import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../constants/theme';

interface SecondaryButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'outline' | 'text';
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  title,
  onPress,
  variant = 'outline',
  accessibilityLabel,
  accessibilityHint,
}) => {
  const isOutline = variant === 'outline';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        isOutline ? styles.buttonOutline : styles.buttonTextOnly,
        pressed && (isOutline ? styles.buttonOutlinePressed : styles.buttonTextPressed),
      ]}
      onPress={onPress}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
    >
      <Text
        style={[
          styles.text,
          isOutline ? styles.textOutline : styles.textOnly,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    minWidth: spacing.minTouchTarget,
    minHeight: spacing.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginVertical: spacing.xs,
    borderRadius: borderRadius.lg,
  },
  buttonOutline: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  buttonOutlinePressed: {
    backgroundColor: colors.primaryLight,
  },
  buttonTextOnly: {
    backgroundColor: 'transparent',
  },
  buttonTextPressed: {
    backgroundColor: colors.primaryLight,
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  textOutline: {
    color: colors.primary,
  },
  textOnly: {
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});
