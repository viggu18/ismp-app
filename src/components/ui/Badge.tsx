import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, fontFamily, fontSize, radii, spacing } from '../../theme';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'escrow' | 'primary';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
  default: { bg: colors.border, text: colors.textSecondary },
  success: { bg: colors.successSoft, text: colors.success },
  warning: { bg: colors.warningSoft, text: colors.warning },
  error: { bg: colors.errorSoft, text: colors.error },
  info: { bg: colors.infoSoft, text: colors.info },
  escrow: { bg: colors.escrowSoft, text: colors.escrow },
  primary: { bg: colors.primarySoft, text: colors.primary },
};

export function Badge({ label, variant = 'default', style }: BadgeProps) {
  const colorScheme = variantColors[variant];

  return (
    <View style={[styles.container, { backgroundColor: colorScheme.bg }, style]}>
      <Text style={[styles.text, { color: colorScheme.text }]}>
        {label.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: radii.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    letterSpacing: 0.5,
  },
});
