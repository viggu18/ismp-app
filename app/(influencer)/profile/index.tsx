import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { Avatar } from '../../../src/components/ui/Avatar';
import { Badge } from '../../../src/components/ui/Badge';
import { StatCard } from '../../../src/components/ui/StatCard';
import { TagRow } from '../../../src/components/ui/Tag';
import { Button } from '../../../src/components/ui/Button';
import { Section, Divider } from '../../../src/components/layout/Section';
import { ReviewCard } from '../../../src/components/domain/SharedCards';
import { useAuthStore } from '../../../src/store/auth.store';

const NICHES = ['Fashion', 'Lifestyle', 'Travel'];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuthStore();

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header bar */}
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Influence</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity><Ionicons name="share-outline" size={22} color={colors.textPrimary} /></TouchableOpacity>
        </View>
      </View>

      {/* Profile hero */}
      <View style={styles.profileHero}>
        <Avatar name={user?.name || 'User'} size="xl" />
        <Text style={styles.profileName}>{user?.name || 'Your Name'}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color={colors.textMuted} />
          <Text style={styles.locationText}>Mumbai, India</Text>
        </View>

        {/* Niche tags */}
        <View style={styles.nichesRow}>
          {NICHES.map((n) => (
            <View key={n} style={styles.nicheBadge}>
              <Text style={styles.nicheText}>{n}</Text>
            </View>
          ))}
        </View>

        {/* Action buttons */}
        <View style={styles.actionRow}>
          <Button title="Collaborate" onPress={() => {}} variant="secondary" size="sm" />
          <Button title="Message" onPress={() => {}} variant="primary" size="sm" />
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <StatCard value="1.2M" label="Followers" />
        <StatCard value="4.8%" label="Engagement" />
        <StatCard value="+12%" label="Growth" color={colors.success} />
      </View>

      <View style={styles.content}>
        {/* Bio */}
        <Section title="Bio">
          <Text style={styles.bioText}>
            Passionate storyteller bringing the vibrant colors of Indian fashion to a global stage.
            Helping brands reach Gen Z through authentic, high-engagement visual content.
          </Text>
        </Section>

        {/* Settings section */}
        <Section title="Settings">
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="person-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.settingText}>Edit Profile</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="key-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.settingText}>Change Password</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="link-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.settingText}>Connected Accounts</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow} onPress={logout}>
            <Ionicons name="log-out-outline" size={20} color={colors.error} />
            <Text style={[styles.settingText, { color: colors.error }]}>Log Out</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        </Section>

        {/* Reviews */}
        <Section title="Recent Reviews" actionLabel="See All" onAction={() => {}}>
          <ReviewCard
            reviewerName="Aura Cosmetics"
            rating={5}
            comment="Amazing job on a summer product launch. Very accessible for all our requests!"
          />
          <ReviewCard
            reviewerName="EcoVibe India"
            rating={4}
            comment="Professional, on time, and very creative. Highly recommended for any brand."
          />
        </Section>
      </View>

      <View style={{ height: spacing[16] }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  headerBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing[4], paddingVertical: spacing[3], backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  headerTitle: { fontFamily: fontFamily.bold, fontSize: fontSize.xl, color: colors.textPrimary },
  headerActions: { flexDirection: 'row', gap: spacing[4] },
  profileHero: { alignItems: 'center', paddingVertical: spacing[6], backgroundColor: colors.surface },
  profileName: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], color: colors.textPrimary, marginTop: spacing[3] },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing[1] },
  locationText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textMuted },
  nichesRow: { flexDirection: 'row', gap: spacing[2], marginTop: spacing[3] },
  nicheBadge: { backgroundColor: colors.primarySoft, paddingHorizontal: spacing[3], paddingVertical: spacing[1], borderRadius: radii.full },
  nicheText: { fontFamily: fontFamily.semiBold, fontSize: fontSize.xs, color: colors.primary, textTransform: 'uppercase' },
  actionRow: { flexDirection: 'row', gap: spacing[3], marginTop: spacing[4] },
  statsRow: { flexDirection: 'row', gap: spacing[3], paddingHorizontal: spacing[4], marginTop: -spacing[4], marginBottom: spacing[4] },
  content: { paddingHorizontal: spacing[4], paddingTop: spacing[4] },
  bioText: { fontFamily: fontFamily.regular, fontSize: fontSize.md, color: colors.textSecondary, lineHeight: 24 },
  settingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing[3], gap: spacing[3], borderBottomWidth: 1, borderBottomColor: colors.border },
  settingText: { flex: 1, fontFamily: fontFamily.medium, fontSize: fontSize.base, color: colors.textPrimary },
});
