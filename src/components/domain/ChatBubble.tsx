import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontFamily, fontSize, radii, spacing } from '../../theme';
import { Avatar } from '../ui/Avatar';

interface ChatBubbleProps {
  message: string;
  timestamp: string;
  senderName?: string;
  senderAvatar?: string;
  isOwn: boolean;
}

export function ChatBubble({
  message,
  timestamp,
  senderName,
  senderAvatar,
  isOwn,
}: ChatBubbleProps) {
  return (
    <View style={[styles.wrapper, isOwn && styles.wrapperOwn]}>
      {!isOwn && (
        <View style={styles.senderRow}>
          <Avatar uri={senderAvatar} name={senderName} size="sm" />
          <Text style={styles.senderName}>{senderName}</Text>
        </View>
      )}
      {isOwn && senderName && (
        <Text style={[styles.senderName, styles.senderNameOwn]}>{senderName}</Text>
      )}
      <View style={[styles.bubble, isOwn ? styles.bubbleOwn : styles.bubbleOther]}>
        <Text style={[styles.message, isOwn && styles.messageOwn]}>{message}</Text>
      </View>
      <Text style={[styles.timestamp, isOwn && styles.timestampOwn]}>{timestamp}</Text>
    </View>
  );
}

interface NegotiationBannerProps {
  status: string;
  message: string;
}

export function NegotiationBanner({ status, message }: NegotiationBannerProps) {
  return (
    <View style={styles.banner}>
      <View style={styles.bannerDot} />
      <View style={styles.bannerContent}>
        <Text style={styles.bannerStatus}>{status}</Text>
        <Text style={styles.bannerDesc}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing[4],
    maxWidth: '80%',
    alignSelf: 'flex-start',
  },
  wrapperOwn: {
    alignSelf: 'flex-end',
  },
  senderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing[1],
    gap: spacing[2],
  },
  senderName: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing[1],
  },
  senderNameOwn: {
    textAlign: 'right',
  },
  bubble: {
    padding: spacing[4],
    borderRadius: radii['2xl'],
  },
  bubbleOwn: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: radii.sm,
  },
  bubbleOther: {
    backgroundColor: colors.surface,
    borderBottomLeftRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  message: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.md,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  messageOwn: {
    color: colors.textInverse,
  },
  timestamp: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: spacing[1],
  },
  timestampOwn: {
    textAlign: 'right',
  },
  // Negotiation banner
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: radii.xl,
    padding: spacing[4],
    marginVertical: spacing[3],
    marginHorizontal: spacing[2],
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  bannerDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    marginRight: spacing[3],
  },
  bannerContent: {
    flex: 1,
  },
  bannerStatus: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.md,
    color: colors.textPrimary,
  },
  bannerDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
