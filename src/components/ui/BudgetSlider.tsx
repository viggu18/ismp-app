import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../theme';

interface BudgetSliderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  currency?: string;
  onValueChange: (value: number) => void;
}

export function BudgetSlider({
  value,
  min = 500,
  max = 50000,
  step = 500,
  currency = '$',
  onValueChange,
}: BudgetSliderProps) {
  const formatValue = (v: number) => {
    if (v >= 1000) return `${currency}${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}K`;
    return `${currency}${v}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>BUDGET ALLOCATION</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.sublabel}>Campaign Total</Text>
        <Text style={styles.value}>
          {currency}{value.toLocaleString('en-US', { minimumFractionDigits: 0 })}
        </Text>
        <Slider
          style={styles.slider}
          minimumValue={min}
          maximumValue={max}
          step={step}
          value={value}
          onValueChange={onValueChange}
          minimumTrackTintColor={colors.primary}
          maximumTrackTintColor="rgba(255,255,255,0.3)"
          thumbTintColor={colors.textInverse}
        />
        <View style={styles.rangeRow}>
          <Text style={styles.rangeText}>MIN {formatValue(min)}</Text>
          <Text style={styles.rangeText}>MAX {formatValue(max)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  header: {
    paddingHorizontal: spacing[1],
  },
  label: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: radii['2xl'],
    padding: spacing[6],
    alignItems: 'center',
    ...shadows.md,
  },
  sublabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: spacing[1],
  },
  value: {
    fontFamily: fontFamily.extraBold,
    fontSize: 36,
    color: '#FFFFFF',
    marginBottom: spacing[4],
  },
  slider: {
    width: '100%',
    height: 40,
  },
  rangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: spacing[1],
  },
  rangeText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: 0.5,
  },
});
