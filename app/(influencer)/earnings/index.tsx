import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import {
  colors,
  fontFamily,
  fontSize,
  radii,
  spacing,
  shadows,
} from "../../../src/theme";
import { Button } from "../../../src/components/ui/Button";
import { StatCard } from "../../../src/components/ui/StatCard";
import { PayoutRow } from "../../../src/components/domain/SharedCards";
import { TagRow } from "../../../src/components/ui/Tag";
import { useRouter } from "expo-router";

export default function EarningsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [period, setPeriod] = useState("Jan - Jun");

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Ionicons
            name="arrow-back"
            size={24}
            color={colors.textInverse}
            onPress={router.back}
          />
          <Text style={styles.headerTitle}>Earnings</Text>
          <Ionicons
            name="help-circle-outline"
            size={24}
            color={colors.textInverse}
          />
        </View>

        {/* Total earnings card */}
        <View style={styles.earningsCard}>
          <Text style={styles.earningsLabel}>TOTAL EARNINGS</Text>
          <Text style={styles.earningsValue}>$12,450.00</Text>
          <Text style={styles.earningsTrend}>+12% vs last month</Text>
        </View>
      </View>

      {/* Quick stats */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>PENDING</Text>
          <Text style={styles.statValue}>$1,200.00</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>ACTIVE CAMPAIGNS</Text>
          <Text style={styles.statValue}>4</Text>
        </View>
      </View>

      {/* Withdraw */}
      <View style={styles.section}>
        <Button
          title="Withdraw Funds"
          onPress={() => {}}
          fullWidth
          size="lg"
          icon={
            <Ionicons
              name="wallet-outline"
              size={18}
              color={colors.textInverse}
            />
          }
        />
      </View>

      {/* Earnings Overview */}
      <View style={styles.chartSection}>
        <View style={styles.chartHeader}>
          <Text style={styles.sectionTitle}>Earnings Overview</Text>
          <Text style={styles.chartSubtitle}>Past 6 months performance</Text>
        </View>
        {/* Simplified chart placeholder */}
        <View style={styles.chartPlaceholder}>
          {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month, i) => (
            <View key={month} style={styles.barColumn}>
              <View
                style={[
                  styles.bar,
                  {
                    height: [60, 50, 80, 70, 90, 75][i],
                    backgroundColor:
                      i >= 4 ? colors.primary : colors.primarySoft,
                  },
                ]}
              />
              <Text style={styles.barLabel}>{month}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Recent Payouts */}
      <View style={styles.payoutsSection}>
        <View style={styles.payoutsHeader}>
          <Text style={styles.sectionTitle}>Recent Payouts</Text>
          <Text style={styles.viewAll}>View All</Text>
        </View>
        <PayoutRow
          campaignTitle="Summer Collection"
          brandName="Luxe Fashion Co."
          amount="+$850.00"
          status="paid"
        />
        <PayoutRow
          campaignTitle="Tech Review Series"
          brandName="GadgetHub"
          amount="+$1,200.00"
          status="escrow"
        />
        <PayoutRow
          campaignTitle="Glow Routine"
          brandName="PureSkin Labs"
          amount="+$450.00"
          status="processing"
        />
      </View>

      <View style={{ height: spacing[16] }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[6],
    borderBottomLeftRadius: radii["3xl"],
    borderBottomRightRadius: radii["3xl"],
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing[3],
  },
  headerTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: colors.textInverse,
  },
  earningsCard: { alignItems: "center", paddingVertical: spacing[6] },
  earningsLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: "rgba(255,255,255,0.7)",
    letterSpacing: 1,
  },
  earningsValue: {
    fontFamily: fontFamily.extraBold,
    fontSize: 36,
    color: colors.textInverse,
    marginVertical: spacing[1],
  },
  earningsTrend: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.sm,
    color: "#86efac",
  },
  statsRow: {
    flexDirection: "row",
    marginHorizontal: spacing[4],
    marginTop: -spacing[4],
    backgroundColor: colors.surface,
    borderRadius: radii["2xl"],
    paddingVertical: spacing[4],
    ...shadows.md,
  },
  statItem: { flex: 1, alignItems: "center" },
  statLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    letterSpacing: 0.5,
  },
  statValue: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.xl,
    color: colors.textPrimary,
    marginTop: spacing[1],
  },
  statDivider: { width: 1, backgroundColor: colors.border },
  section: { paddingHorizontal: spacing[4], paddingTop: spacing[6] },
  chartSection: {
    margin: spacing[4],
    backgroundColor: colors.surface,
    borderRadius: radii["2xl"],
    padding: spacing[4],
    ...shadows.sm,
  },
  chartHeader: { marginBottom: spacing[4] },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: colors.textPrimary,
  },
  chartSubtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  chartPlaceholder: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: 100,
    paddingTop: spacing[2],
  },
  barColumn: { alignItems: "center" },
  bar: { width: 28, borderRadius: radii.md },
  barLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: spacing[1],
  },
  payoutsSection: { paddingHorizontal: spacing[4], paddingTop: spacing[4] },
  payoutsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing[2],
  },
  viewAll: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.md,
    color: colors.primary,
  },
});
