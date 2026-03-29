import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing } from '../../theme';
import { Badge } from '../ui/Badge';

// PayoutRow — for Earnings Dashboard
interface PayoutRowProps {
  campaignTitle: string;
  brandName: string;
  amount: string;
  status: 'paid' | 'escrow' | 'processing' | 'pending';
}

const statusVariantMap: Record<string, 'success' | 'escrow' | 'warning' | 'default'> = {
  paid: 'success',
  escrow: 'escrow',
  processing: 'warning',
  pending: 'default',
};

export function PayoutRow({ campaignTitle, brandName, amount, status }: PayoutRowProps) {
  return (
    <View style={styles.payoutContainer}>
      <View style={styles.payoutIcon}>
        <Ionicons name="briefcase-outline" size={20} color={colors.primary} />
      </View>
      <View style={styles.payoutInfo}>
        <Text style={styles.payoutTitle} numberOfLines={1}>{campaignTitle}</Text>
        <Text style={styles.payoutBrand}>{brandName}</Text>
      </View>
      <View style={styles.payoutRight}>
        <Text style={styles.payoutAmount}>{amount}</Text>
        <Badge label={status} variant={statusVariantMap[status]} />
      </View>
    </View>
  );
}

// DeliverableItem — for Offer Details
interface DeliverableItemProps {
  icon?: string;
  type: string;
  description?: string;
}

export function DeliverableItem({ icon, type, description }: DeliverableItemProps) {
  return (
    <View style={styles.deliverableContainer}>
      <View style={styles.deliverableIcon}>
        <Ionicons name={(icon || 'document-outline') as any} size={20} color={colors.primary} />
      </View>
      <View style={styles.deliverableContent}>
        <Text style={styles.deliverableTitle}>{type}</Text>
        {description && <Text style={styles.deliverableDesc}>{description}</Text>}
      </View>
    </View>
  );
}

// TimelineItem — for Offer Details
interface TimelineItemProps {
  label: string;
  date: string;
  isActive?: boolean;
  isLast?: boolean;
}

export function TimelineItem({ label, date, isActive, isLast }: TimelineItemProps) {
  return (
    <View style={styles.timelineContainer}>
      <View style={styles.timelineDotColumn}>
        <View style={[styles.timelineDot, isActive && styles.timelineDotActive]} />
        {!isLast && <View style={styles.timelineLine} />}
      </View>
      <View style={styles.timelineContent}>
        <Text style={[styles.timelineLabel, isActive && styles.timelineLabelActive]}>{label}</Text>
        <Text style={styles.timelineDate}>{date}</Text>
      </View>
    </View>
  );
}

// ReviewCard — for Profile/Reviews
interface ReviewCardProps {
  reviewerName: string;
  reviewerAvatar?: string;
  rating: number;
  comment: string;
}

export function ReviewCard({ reviewerName, rating, comment }: ReviewCardProps) {
  return (
    <View style={styles.reviewContainer}>
      <View style={styles.reviewHeader}>
        <View style={styles.reviewerDot}>
          <Text style={styles.reviewerInitial}>{reviewerName[0]}</Text>
        </View>
        <View style={styles.reviewerInfo}>
          <Text style={styles.reviewerName}>{reviewerName}</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Ionicons
                key={s}
                name={s <= rating ? 'star' : 'star-outline'}
                size={12}
                color={s <= rating ? colors.star : colors.starEmpty}
              />
            ))}
          </View>
        </View>
      </View>
      <Text style={styles.reviewComment}>{comment}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // PayoutRow
  payoutContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  payoutIcon: {
    width: 40,
    height: 40,
    borderRadius: radii.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[3],
  },
  payoutInfo: {
    flex: 1,
  },
  payoutTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.md,
    color: colors.textPrimary,
  },
  payoutBrand: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 1,
  },
  payoutRight: {
    alignItems: 'flex-end',
    gap: spacing[1],
  },
  payoutAmount: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.md,
    color: colors.success,
  },

  // DeliverableItem
  deliverableContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing[3],
  },
  deliverableIcon: {
    width: 40,
    height: 40,
    borderRadius: radii.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[3],
  },
  deliverableContent: {
    flex: 1,
  },
  deliverableTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.md,
    color: colors.textPrimary,
  },
  deliverableDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },

  // TimelineItem
  timelineContainer: {
    flexDirection: 'row',
    minHeight: 60,
  },
  timelineDotColumn: {
    alignItems: 'center',
    width: 24,
    marginRight: spacing[3],
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.border,
    borderWidth: 2,
    borderColor: colors.borderMedium,
  },
  timelineDotActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: colors.border,
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: spacing[4],
  },
  timelineLabel: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  timelineLabelActive: {
    color: colors.textPrimary,
  },
  timelineDate: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },

  // ReviewCard
  reviewContainer: {
    paddingVertical: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[2],
  },
  reviewerDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[2],
  },
  reviewerInitial: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: colors.primary,
  },
  reviewerInfo: {
    flex: 1,
  },
  reviewerName: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.md,
    color: colors.textPrimary,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 1,
    marginTop: 2,
  },
  reviewComment: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.md,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});
