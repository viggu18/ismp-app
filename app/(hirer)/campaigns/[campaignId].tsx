import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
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
import { Header } from "../../../src/components/layout/Header";
import { BottomAction } from "../../../src/components/layout/BottomAction";
import { Button } from "../../../src/components/ui/Button";
import { DeliverableItem } from "../../../src/components/domain/SharedCards";

const MOCK = {
  title: "Summer Fashion Campaign",
  status: "ACTIVE",
  description:
    "We are looking for fashion influencers to showcase our new summer collection. Create fun, engaging content highlighting the versatility of our pieces for different summer occasions.",
  deliverables: [
    {
      icon: "videocam" as const,
      type: "1× Instagram Reel",
      description: "30–60 second fashion haul",
    },
    {
      icon: "layers" as const,
      type: "3× Instagram Stories",
      description: "Behind the scenes + swipe up links",
    },
  ],
  requirements: [
    "Minimum 50K followers on Instagram",
    "Primary niche in Fashion or Lifestyle",
    "High engagement rate (> 3%)",
  ],
  budget: "₹25,000",
  duration: "30 Days",
  applicants: 12,
};

export default function HirerCampaignDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { campaignId } = useLocalSearchParams<{ campaignId: string }>();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Header */}
        <Header title="Campaign Details" onBack={() => router.back()} showBack />

        {/* Status card */}
        <View style={styles.section}>
          <View style={styles.statusCard}>
            <View style={styles.statusInfo}>
              <Text style={styles.statusLabel}>STATUS</Text>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>{MOCK.status}</Text>
              </View>
            </View>
            <View style={styles.statusInfo}>
              <Text style={styles.statusLabel}>APPLICANTS</Text>
              <Text style={styles.statusValue}>{MOCK.applicants}</Text>
            </View>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.campaignTitle}>{MOCK.title}</Text>
          <Text style={styles.description}>{MOCK.description}</Text>
        </View>

        {/* Deliverables */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>DELIVERABLES</Text>
          {MOCK.deliverables.map((d, i) => (
            <DeliverableItem
              key={i}
              icon={d.icon}
              type={d.type}
              description={d.description}
            />
          ))}
        </View>

        {/* Requirements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>REQUIREMENTS</Text>
          {MOCK.requirements.map((r, i) => (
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

        {/* Budget */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>BUDGET & TIMELINE</Text>
          <View style={styles.payoutCard}>
            <Text style={styles.payoutRange}>
              {MOCK.budget}
              <Text style={styles.payoutSuffix}> / influencer</Text>
            </Text>
            <View style={styles.payoutMeta}>
              <View style={styles.payoutItem}>
                <Ionicons
                  name="time-outline"
                  size={14}
                  color={colors.textMuted}
                />
                <Text style={styles.payoutMetaText}>{MOCK.duration}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom CTA */}
      <BottomAction>
        <Button
          title={`Review Applications (${MOCK.applicants})`}
          icon={<Ionicons name="people-outline" size={20} color={colors.textInverse} />}
          onPress={() => {}}
          fullWidth
          size="lg"
        />
      </BottomAction>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: spacing[4] },
  section: { paddingHorizontal: spacing[4], marginBottom: spacing[5] },
  statusCard: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    padding: spacing[5],
    borderRadius: radii["2xl"],
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: "space-between",
    ...shadows.sm,
  },
  statusInfo: { gap: spacing[1] },
  statusLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    letterSpacing: 1,
  },
  statusValue: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.xl,
    color: colors.textPrimary,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.successSoft,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: radii.full,
    marginTop: 2,
    gap: spacing[2],
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
  },
  statusText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: colors.success,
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
