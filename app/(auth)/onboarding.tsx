import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../src/theme';

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing[10] }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <Ionicons name="flash" size={28} color={colors.textInverse} />
        </View>
        <Text style={styles.title}>Welcome to VibeWire</Text>
        <Text style={styles.subtitle}>Connect. Collaborate. Grow.</Text>
      </View>

      {/* Selection Cards */}
      <View style={styles.cards}>
        {/* Brand / Hirer Option */}
        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => router.push({ pathname: '/(auth)/register', params: { role: 'HIRER' } })}
        >
          <View style={styles.cardContent}>
            <View style={styles.cardIcon}>
              <Ionicons name="business-outline" size={24} color={colors.primary} />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>Join as a Brand</Text>
              <Text style={styles.cardDesc}>
                Post campaigns, search top influencers, and scale your reach.
              </Text>
              <View style={styles.cardBadge}>
                <Text style={styles.cardBadgeText}>GET STARTED</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* Creator / Influencer Option */}
        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => router.push({ pathname: '/(auth)/register', params: { role: 'INFLUENCER' } })}
        >
          <View style={styles.cardContent}>
            <View style={styles.cardIcon}>
              <Ionicons name="happy-outline" size={24} color={colors.primary} />
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>Join as a Creator</Text>
              <Text style={styles.cardDesc}>
                Connect social accounts, set your rate card, and earn from your content.
              </Text>
              <View style={styles.cardBadge}>
                <Text style={styles.cardBadgeText}>CREATE PROFILE</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing[4] }]}>
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>ALREADY HAVE AN ACCOUNT?</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity
          style={styles.loginBtn}
          activeOpacity={0.85}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.loginBtnText}>Log In</Text>
        </TouchableOpacity>

        <Text style={styles.legal}>
          By continuing, you agree to our{' '}
          <Text style={styles.legalLink}>Terms of Service</Text> and{' '}
          <Text style={styles.legalLink}>Privacy Policy</Text>.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing[6],
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    paddingBottom: spacing[4],
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[6],
    backgroundColor: colors.primary,
    ...shadows.brand,
  },
  title: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize['3xl'],
    color: colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: spacing[2],
  },
  subtitle: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.lg,
    color: colors.textSecondary,
  },
  cards: {
    gap: spacing[4],
    paddingVertical: spacing[6],
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii['3xl'],
    padding: spacing[6],
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[4],
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: radii.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: colors.textPrimary,
    marginBottom: spacing[1],
  },
  cardDesc: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  cardBadge: {
    marginTop: spacing[4],
    alignSelf: 'flex-start',
    paddingVertical: spacing[1] + 2,
    paddingHorizontal: spacing[4],
    borderRadius: radii.full,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  cardBadgeText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.primary,
    letterSpacing: 1,
  },
  footer: {
    gap: spacing[4],
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[3],
  },
  dividerLine: {
    width: 24,
    height: 1,
    backgroundColor: colors.borderMedium,
  },
  dividerText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    letterSpacing: 1,
  },
  loginBtn: {
    width: '100%',
    paddingVertical: spacing[4],
    backgroundColor: colors.surface,
    borderRadius: radii['2xl'],
    borderWidth: 1,
    borderColor: colors.borderMedium,
    alignItems: 'center',
    ...shadows.sm,
  },
  loginBtnText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  legal: {
    textAlign: 'center',
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.textMuted,
    letterSpacing: 0.3,
    lineHeight: 18,
    paddingHorizontal: spacing[4],
  },
  legalLink: {
    textDecorationLine: 'underline',
  },
});
