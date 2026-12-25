import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  View,
  ActivityIndicator,
} from 'react-native';
import { colors, spacing, borderRadius } from '../constants/theme';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  helperText?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  helperText,
  accessibilityLabel,
  accessibilityHint,
}) => {
  const isDisabled = disabled || loading;

  return (
    <View style={styles.wrapper}>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          isDisabled ? styles.buttonDisabled : styles.buttonActive,
          pressed && !isDisabled && styles.buttonPressed,
        ]}
        onPress={onPress}
        disabled={isDisabled}
        accessible={true}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled }}
        accessibilityLabel={accessibilityLabel || title}
        accessibilityHint={accessibilityHint}
      >
        {loading ? (
          <ActivityIndicator color={colors.textWhite} size="small" />
        ) : (
          <Text
            style={[
              styles.buttonText,
              disabled && styles.buttonTextDisabled,
            ]}
          >
            {title}
          </Text>
        )}
      </Pressable>

      {helperText ? (
        <Text
          style={styles.helperText}
          accessible={true}
          accessibilityRole="text"
        >
          {helperText}
        </Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    width: '100%',
    minWidth: spacing.minTouchTarget,
    minHeight: 52,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  buttonActive: {
    backgroundColor: colors.primary,
  },
  buttonPressed: {
    backgroundColor: colors.primaryDark,
  },
  buttonDisabled: {
    backgroundColor: '#9CBFEA',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textWhite,
    textAlign: 'center',
  },
  buttonTextDisabled: {
    color: '#F0F4FA',
  },
  helperText: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs + 2,
  },
});
