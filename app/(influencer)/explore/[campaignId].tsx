import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import {
  colors,
  fontFamily,
  fontSize,
  radii,
  spacing,
  shadows,
} from "../../../src/theme";
import { Header } from "../../../src/components/layout/Header";
import { BottomAction } from "../../../src/components/layout/BottomAction";
import { Button } from "../../../src/components/ui/Button";
import { DeliverableItem } from "../../../src/components/domain/SharedCards";
import { campaignService } from "../../../src/services/campaign.service";

export default function CampaignDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { campaignId } = useLocalSearchParams<{ campaignId: string }>();

  const { data: campaign, isLoading, isError } = useQuery({
    queryKey: ['campaign', campaignId],
    queryFn: () => campaignService.getById(campaignId),
    enabled: !!campaignId
  });

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (isError || !campaign) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.errorText}>Failed to load campaign details.</Text>
        <Button title="Go Back" onPress={() => router.back()} />
      </View>
    );
  }

  const brandName = campaign.hirer?.companyName || "Unknown Brand";
  const verified = campaign.hirer?.verified || false;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Header title="Campaign Brief" onBack={() => router.back()} showBack />

        <View style={styles.section}>
          <View style={styles.brandCard}>
            <View style={styles.brandLogo}>
              <Ionicons name="business" size={32} color={colors.primary} />
            </View>
            <View style={styles.brandInfo}>
              <Text style={styles.brandName}>{brandName}</Text>
              <Text style={styles.brandTag}>{campaign.platform} Campaign</Text>
              {verified && (
                <View style={styles.verifiedRow}>
                  <Ionicons
                    name="checkmark-circle"
                    size={14}
                    color={colors.primary}
                  />
                  <Text style={styles.verifiedText}>VERIFIED PARTNER</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.campaignTitle}>{campaign.title}</Text>
          <Text style={styles.description}>{campaign.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>DELIVERABLES</Text>
          {campaign.deliverables?.map((d, i) => (
            <DeliverableItem
              key={i}
              icon="layers"
              type={d}
              description=""
            />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>REQUIREMENTS</Text>
          {campaign.requirements?.map((r, i) => (
            <View key={i} style={styles.reqRow}>
              <Ionicons
                name="checkmark-circle-outline"
                size={18}
                color={colors.primary}
              />
              <Text style={styles.reqText}>{r}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ESTIMATED PAYOUT</Text>
          <View style={styles.payoutCard}>
            <Text style={styles.payoutRange}>
              ₹{campaign.budgetMin} – ₹{campaign.budgetMax}
              <Text style={styles.payoutSuffix}> / campaign</Text>
            </Text>
            <View style={styles.payoutMeta}>
              <View style={styles.payoutItem}>
                <Ionicons
                  name="calendar-outline"
                  size={14}
                  color={colors.textMuted}
                />
                <Text style={styles.payoutMetaText}>Open</Text>
              </View>
              <View style={styles.payoutItem}>
                <Ionicons
                  name="people-outline"
                  size={14}
                  color={colors.textMuted}
                />
                <Text style={styles.payoutMetaText}>Multiple Slots</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      <BottomAction>
        <Button title="Apply Now" onPress={() => {}} fullWidth size="lg" />
      </BottomAction>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { alignItems: 'center', justifyContent: 'center' },
  errorText: { color: colors.error, marginBottom: spacing[4], fontFamily: fontFamily.medium },
  scroll: { paddingBottom: spacing[4] },
  section: { paddingHorizontal: spacing[4], marginBottom: spacing[5] },
  brandCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[4],
    backgroundColor: colors.surface,
    padding: spacing[5],
    borderRadius: radii["2xl"],
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  brandLogo: {
    width: 80,
    height: 80,
    borderRadius: radii.xl,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  brandInfo: { flex: 1 },
  brandName: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.xl,
    color: colors.textPrimary,
  },
  brandTag: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  verifiedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: spacing[1],
  },
  verifiedText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.primary,
    letterSpacing: 0.5,
  },
  campaignTitle: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize["2xl"],
    color: colors.textPrimary,
    marginBottom: spacing[3],
  },
  description: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  sectionTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    letterSpacing: 1,
    marginBottom: spacing[3],
  },
  reqRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    marginBottom: spacing[2],
  },
  reqText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.md,
    color: colors.textPrimary,
    flex: 1,
  },
  payoutCard: {
    backgroundColor: colors.surface,
    borderRadius: radii["2xl"],
    padding: spacing[5],
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  payoutRange: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize["2xl"],
    color: colors.primary,
  },
  payoutSuffix: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
  payoutMeta: { flexDirection: "row", gap: spacing[6], marginTop: spacing[3] },
  payoutItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  payoutMetaText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    color: colors.textMuted,
  },
});
