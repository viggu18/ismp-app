import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { StatCard } from '../../../src/components/ui/StatCard';

export default function EarningsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Spending Overview</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.statsRow}>
          <StatCard value="₹1.2L" label="Total Spent" />
          <StatCard value="₹45K" label="In Escrow" />
          <StatCard value="8" label="Campaigns" />
        </View>
        <View style={styles.infoCard}>
          <Ionicons name="information-circle-outline" size={20} color={colors.info} />
          <Text style={styles.infoText}>Payment tracking and invoice details will appear here once you create campaigns and manage offers.</Text>
        </View>
      </View>
      <View style={{ height: spacing[16] }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing[4], paddingVertical: spacing[4], backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize.xl, color: colors.textPrimary },
  content: { padding: spacing[4] },
  statsRow: { flexDirection: 'row', gap: spacing[3], marginBottom: spacing[6] },
  infoCard: { flexDirection: 'row', gap: spacing[3], padding: spacing[4], backgroundColor: colors.infoSoft, borderRadius: radii.xl, alignItems: 'flex-start' },
  infoText: { flex: 1, fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textSecondary, lineHeight: 20 },
});
