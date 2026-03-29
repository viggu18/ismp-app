import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../theme';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';

interface CampaignCardProps {
  title: string;
  companyName: string;
  companyLogo?: string;
  status?: string;
  platforms: string[];
  deliverables?: string[];
  budgetRange: string;
  onPress: () => void;
  onApply?: () => void;
}

const platformIcons: Record<string, string> = {
  Instagram: 'logo-instagram',
  YouTube: 'logo-youtube',
  TikTok: 'musical-notes',
};

export function CampaignCard({
  title,
  companyName,
  companyLogo,
  status,
  platforms,
  deliverables = [],
  budgetRange,
  onPress,
  onApply,
}: CampaignCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Avatar uri={companyLogo} name={companyName} size="md" />
        <View style={styles.headerText}>
          <Text style={styles.title} numberOfLines={2}>{title}</Text>
          <Text style={styles.company}>{companyName}</Text>
        </View>
        {status && (
          <Badge
            label={status}
            variant={status === 'Active' ? 'success' : status === 'New' ? 'primary' : 'default'}
          />
        )}
      </View>

      {/* Platforms */}
      <View style={styles.platformsRow}>
        {platforms.map((platform) => (
          <View key={platform} style={styles.platformBadge}>
            <Ionicons
              name={(platformIcons[platform] || 'globe-outline') as any}
              size={14}
              color={colors.primary}
            />
            <Text style={styles.platformText}>{platform}</Text>
          </View>
        ))}
      </View>

      {/* Deliverables */}
      {deliverables.length > 0 && (
        <View style={styles.deliverablesRow}>
          {deliverables.map((d) => (
            <View key={d} style={styles.deliverableChip}>
              <Text style={styles.deliverableText}>{d}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.budgetLabel}>EST. PAYOUT</Text>
          <Text style={styles.budgetValue}>{budgetRange}</Text>
        </View>
        {onApply && (
          <TouchableOpacity onPress={onApply} style={styles.applyBtn}>
            <Text style={styles.applyText}>Apply Now</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii['3xl'],
    padding: spacing[4],
    marginBottom: spacing[4],
    ...shadows.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing[3],
  },
  headerText: {
    flex: 1,
    marginLeft: spacing[3],
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  company: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  platformsRow: {
    flexDirection: 'row',
    gap: spacing[2],
    marginBottom: spacing[3],
  },
  platformBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: radii.full,
    gap: 4,
  },
  platformText: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.xs,
    color: colors.primary,
  },
  deliverablesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
    marginBottom: spacing[3],
  },
  deliverableChip: {
    backgroundColor: colors.border,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: radii.full,
  },
  deliverableText: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing[3],
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  budgetLabel: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  budgetValue: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.lg,
    color: colors.textPrimary,
  },
  applyBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[5],
    borderRadius: radii.full,
  },
  applyText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: colors.textInverse,
  },
});
