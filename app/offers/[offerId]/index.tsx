import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { Header } from '../../../src/components/layout/Header';
import { BottomAction } from '../../../src/components/layout/BottomAction';
import { Button } from '../../../src/components/ui/Button';
import { DeliverableItem, TimelineItem } from '../../../src/components/domain/SharedCards';

const MOCK = {
  campaignTitle: 'Summer Vibe Launch',
  brandName: 'Fashion Forward Co.',
  verified: true,
  deliverables: [
    { icon: 'videocam' as const, type: '2 Instagram Reels', description: 'High-quality video content featuring summer collection' },
    { icon: 'layers' as const, type: '3 Instagram Stories', description: 'Includes link stickers and brand tags' },
  ],
  timeline: [
    { title: 'Contract Signed', date: 'Today, Jun 15', completed: true },
    { title: 'Draft Due Date', date: 'Jun 22, 2024 · 5:00 PM', completed: false },
    { title: 'Posting Period', date: 'Jul 01 – Jul 05, 2024', completed: false },
  ],
  totalAmount: '$1,200.00',
  milestones: [
    { label: 'Milestone 1: Post Approval', amount: '$600.00', completed: true },
    { label: 'Milestone 2: Final Completion', amount: '$600.00', completed: false },
  ],
};

export default function OfferDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { offerId } = useLocalSearchParams<{ offerId: string }>();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Header title="Offer Details" onBack={() => router.back()} />

        {/* Campaign Header Card */}
        <View style={styles.section}>
          <View style={styles.campaignCard}>
            <View style={styles.campaignLogo}>
              <Ionicons name="business" size={32} color={colors.primary} />
            </View>
            <View style={styles.campaignInfo}>
              <Text style={styles.campaignTitle}>{MOCK.campaignTitle}</Text>
              <Text style={styles.brandName}>{MOCK.brandName}</Text>
              {MOCK.verified && (
                <View style={styles.verifiedRow}>
                  <Ionicons name="checkmark-circle" size={14} color={colors.textMuted} />
                  <Text style={styles.verifiedText}>Verified Brand</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Deliverables */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Deliverables</Text>
            <View style={styles.totalBadge}>
              <Text style={styles.totalBadgeText}>5 TOTAL</Text>
            </View>
          </View>
          {MOCK.deliverables.map((d, i) => (
            <View key={i} style={styles.deliverableCard}>
              <View style={styles.deliverableIcon}>
                <Ionicons name={d.icon} size={22} color={colors.primary} />
              </View>
              <View style={styles.deliverableText}>
                <Text style={styles.deliverableType}>{d.type}</Text>
                <Text style={styles.deliverableDesc}>{d.description}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Timeline */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Timeline</Text>
          <View style={styles.timelineCard}>
            <View style={styles.timelineLine}>
              {MOCK.timeline.map((t, i) => (
                <View key={i} style={styles.timelineRow}>
                  <View style={styles.timelineDotCol}>
                    <View style={[styles.timelineDot, t.completed && styles.timelineDotActive]} />
                    {i < MOCK.timeline.length - 1 && <View style={styles.timelineConnector} />}
                  </View>
                  <View style={styles.timelineContent}>
                    <Text style={styles.timelineTitle}>{t.title}</Text>
                    <Text style={styles.timelineDate}>{t.date}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Payment Terms */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Terms</Text>
          <View style={styles.paymentCard}>
            <View style={styles.paymentHeader}>
              <View>
                <Text style={styles.paymentLabel}>TOTAL OFFER AMOUNT</Text>
                <Text style={styles.paymentValue}>{MOCK.totalAmount}</Text>
              </View>
              <View style={styles.paymentIcon}>
                <Ionicons name="card-outline" size={28} color={colors.primary} />
              </View>
            </View>
            <View style={styles.paymentDivider} />
            {MOCK.milestones.map((m, i) => (
              <View key={i} style={styles.milestoneRow}>
                <View style={styles.milestoneLeft}>
                  <Ionicons
                    name={m.completed ? 'checkmark-circle' : 'radio-button-off'}
                    size={20}
                    color={m.completed ? colors.primary : colors.textMuted}
                  />
                  <Text style={styles.milestoneLabel}>{m.label}</Text>
                </View>
                <Text style={styles.milestoneAmount}>{m.amount}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 160 }} />
      </ScrollView>

      {/* Bottom Actions */}
      <BottomAction>
        <Button title="Accept Offer" onPress={() => {}} fullWidth size="lg" />
        <View style={styles.secondaryActions}>
          <TouchableOpacity style={styles.secondaryBtn} activeOpacity={0.8}>
            <Text style={styles.secondaryBtnText}>Counter</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} activeOpacity={0.8}>
            <Text style={styles.secondaryBtnText}>Decline</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.legalRow}>
          <Ionicons name="lock-closed" size={12} color={colors.textMuted} />
          <Text style={styles.legalText}>BY ACCEPTING, YOU AGREE TO THE PLATFORM TERMS OF SERVICE</Text>
        </View>
      </BottomAction>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: spacing[4] },
  section: { paddingHorizontal: spacing[4], marginBottom: spacing[5] },
  // Campaign card
  campaignCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
    backgroundColor: colors.surface,
    padding: spacing[5],
    borderRadius: radii['2xl'],
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  campaignLogo: {
    width: 80,
    height: 80,
    borderRadius: radii.xl,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  campaignInfo: { flex: 1 },
  campaignTitle: { fontFamily: fontFamily.extraBold, fontSize: fontSize.xl, color: colors.textPrimary },
  brandName: { fontFamily: fontFamily.bold, fontSize: fontSize.base, color: colors.primary, marginTop: 2 },
  verifiedRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing[1] },
  verifiedText: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: colors.textMuted },
  // Section header
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing[3] },
  sectionTitle: { fontFamily: fontFamily.bold, fontSize: fontSize.lg, color: colors.textPrimary, marginBottom: spacing[3] },
  totalBadge: { backgroundColor: colors.primarySoft, paddingHorizontal: spacing[2], paddingVertical: 2, borderRadius: radii.md, borderWidth: 1, borderColor: colors.primaryBorder },
  totalBadgeText: { fontFamily: fontFamily.bold, fontSize: 10, color: colors.primary, letterSpacing: 0.5 },
  // Deliverables
  deliverableCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
    backgroundColor: colors.surface,
    padding: spacing[4],
    borderRadius: radii['2xl'],
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing[3],
    ...shadows.sm,
  },
  deliverableIcon: {
    width: 48,
    height: 48,
    borderRadius: radii.xl,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deliverableText: { flex: 1 },
  deliverableType: { fontFamily: fontFamily.bold, fontSize: fontSize.base, color: colors.textPrimary },
  deliverableDesc: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textMuted, marginTop: 2 },
  // Timeline
  timelineCard: {
    backgroundColor: colors.surface,
    padding: spacing[6],
    borderRadius: radii['2xl'],
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  timelineLine: {},
  timelineRow: { flexDirection: 'row', marginBottom: spacing[6] },
  timelineDotCol: { alignItems: 'center', width: 24, marginRight: spacing[3] },
  timelineDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.textMuted, borderWidth: 4, borderColor: colors.surface },
  timelineDotActive: { backgroundColor: colors.primary },
  timelineConnector: { width: 2, flex: 1, backgroundColor: colors.primarySoft, marginTop: 4 },
  timelineContent: { flex: 1, paddingTop: 0 },
  timelineTitle: { fontFamily: fontFamily.bold, fontSize: fontSize.sm, color: colors.textPrimary },
  timelineDate: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: colors.textMuted, marginTop: 2 },
  // Payment
  paymentCard: {
    backgroundColor: colors.surface,
    padding: spacing[6],
    borderRadius: radii['2xl'],
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  paymentHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  paymentLabel: { fontFamily: fontFamily.bold, fontSize: fontSize.xs, color: colors.textMuted, letterSpacing: 1, marginBottom: spacing[1] },
  paymentValue: { fontFamily: fontFamily.extraBold, fontSize: 30, color: colors.textPrimary },
  paymentIcon: { width: 56, height: 56, borderRadius: radii['2xl'], backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  paymentDivider: { height: 1, backgroundColor: colors.border, marginVertical: spacing[5] },
  milestoneRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing[4] },
  milestoneLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing[2], flex: 1 },
  milestoneLabel: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: colors.textSecondary },
  milestoneAmount: { fontFamily: fontFamily.bold, fontSize: fontSize.base, color: colors.textPrimary },
  // Bottom actions
  secondaryActions: { flexDirection: 'row', gap: spacing[3], marginTop: spacing[3] },
  secondaryBtn: {
    flex: 1,
    paddingVertical: spacing[3] + 2,
    borderRadius: radii['2xl'],
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.borderMedium,
    alignItems: 'center',
  },
  secondaryBtnText: { fontFamily: fontFamily.bold, fontSize: fontSize.base, color: colors.textSecondary },
  legalRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, marginTop: spacing[4] },
  legalText: { fontFamily: fontFamily.bold, fontSize: 10, color: colors.textMuted, letterSpacing: 0.5 },
});
