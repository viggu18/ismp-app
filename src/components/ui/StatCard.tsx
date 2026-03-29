import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../theme';

interface StatCardProps {
  value: string;
  label: string;
  trend?: string;
  color?: string;
}

export function StatCard({ value, label, trend, color }: StatCardProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.value, color ? { color } : undefined]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {trend && (
        <Text
          style={[
            styles.trend,
            { color: trend.startsWith('+') ? colors.success : colors.error },
          ]}
        >
          {trend}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[2],
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    ...shadows.sm,
  },
  value: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.lg,
    color: colors.textPrimary,
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  trend: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
});
