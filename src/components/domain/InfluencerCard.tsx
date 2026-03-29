import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../theme';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';

interface InfluencerCardProps {
  name: string;
  avatar?: string;
  location?: string;
  followers: string;
  engagement: string;
  growth?: string;
  niches: string[];
  verified?: boolean;
  portfolioImages?: string[];
  onPress: () => void;
  onShortlist?: () => void;
}

export function InfluencerCard({
  name,
  avatar,
  location,
  followers,
  engagement,
  growth,
  niches,
  verified,
  portfolioImages = [],
  onPress,
  onShortlist,
}: InfluencerCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.card}>
      {/* Portfolio images row */}
      {portfolioImages.length > 0 && (
        <View style={styles.portfolioRow}>
          {portfolioImages.slice(0, 3).map((img, i) => (
            <Image
              key={i}
              source={{ uri: img }}
              style={[
                styles.portfolioImage,
                i === 0 && styles.portfolioFirst,
                i === portfolioImages.length - 1 && styles.portfolioLast,
              ]}
            />
          ))}
        </View>
      )}

      {/* Profile info */}
      <View style={styles.info}>
        <View style={styles.profileRow}>
          <Avatar uri={avatar} name={name} size="lg" />
          <View style={styles.profileText}>
            <View style={styles.nameRow}>
              <Text style={styles.name} numberOfLines={1}>{name}</Text>
              {verified && (
                <Ionicons name="checkmark-circle" size={16} color={colors.primary} style={{ marginLeft: 4 }} />
              )}
            </View>
            {location && (
              <Text style={styles.location}>{location}</Text>
            )}
          </View>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{followers}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{engagement}</Text>
            <Text style={styles.statLabel}>Engagement</Text>
          </View>
          {growth && (
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: colors.success }]}>{growth}</Text>
              <Text style={styles.statLabel}>Growth</Text>
            </View>
          )}
        </View>

        {/* Niches */}
        <View style={styles.nichesRow}>
          {niches.slice(0, 3).map((niche) => (
            <View key={niche} style={styles.nicheBadge}>
              <Text style={styles.nicheText}>{niche}</Text>
            </View>
          ))}
        </View>

        {/* Shortlist button */}
        {onShortlist && (
          <TouchableOpacity onPress={onShortlist} style={styles.shortlistBtn}>
            <Text style={styles.shortlistText}>Shortlist</Text>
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
    marginBottom: spacing[4],
    overflow: 'hidden',
    ...shadows.md,
  },
  portfolioRow: {
    flexDirection: 'row',
    height: 140,
  },
  portfolioImage: {
    flex: 1,
    height: '100%',
    backgroundColor: colors.border,
  },
  portfolioFirst: {
    borderTopLeftRadius: radii['3xl'],
  },
  portfolioLast: {
    borderTopRightRadius: radii['3xl'],
  },
  info: {
    padding: spacing[4],
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[3],
  },
  profileText: {
    flex: 1,
    marginLeft: spacing[3],
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: colors.textPrimary,
  },
  location: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: spacing[3],
    gap: spacing[4],
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize.md,
    color: colors.textPrimary,
  },
  statLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginTop: 1,
  },
  nichesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
    marginBottom: spacing[3],
  },
  nicheBadge: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: radii.full,
  },
  nicheText: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.xs,
    color: colors.primary,
  },
  shortlistBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing[2],
    paddingHorizontal: spacing[5],
    borderRadius: radii.full,
    alignSelf: 'flex-end',
  },
  shortlistText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.sm,
    color: colors.textInverse,
  },
});
