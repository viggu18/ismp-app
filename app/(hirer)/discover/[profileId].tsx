import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity, FlatList, Dimensions, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { Header } from '../../../src/components/layout/Header';
import { Section } from '../../../src/components/layout/Section';
import { Avatar } from '../../../src/components/ui/Avatar';
import { Badge } from '../../../src/components/ui/Badge';
import { StatCard } from '../../../src/components/ui/StatCard';
import { Button } from '../../../src/components/ui/Button';
import { ReviewCard } from '../../../src/components/domain/SharedCards';
import { influencerService } from '../../../src/services/influencer.service';

const { width } = Dimensions.get('window');

// Keep mock reviews since backend doesn't return them directly inside influencer profile yet
const MOCK_REVIEWS = [
  { reviewerName: 'Aura Cosmetics', rating: 5, comment: 'Amazing job on a summer product launch. Very accessible for all our requests!' },
  { reviewerName: 'EcoVibe India', rating: 4, comment: 'Professional, on time, and very creative. Highly recommended for any brand.' },
];

export default function InfluencerProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profileId } = useLocalSearchParams<{ profileId: string }>();

  const { data: profile, isLoading, isError } = useQuery({
    queryKey: ['influencer', profileId],
    queryFn: () => influencerService.getById(profileId),
    enabled: !!profileId
  });

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (isError || !profile) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <Text style={styles.errorText}>Failed to load influencer profile.</Text>
        <Button title="Go Back" onPress={() => router.back()} />
      </View>
    );
  }

  const name = profile.user?.name || 'Unknown';
  const location = `${profile.city || ''}, ${profile.state || ''}`.replace(/^, | , $/g, '') || 'Unknown Location';
  const followersFormatted = profile.followersCount >= 1000000 
    ? (profile.followersCount/1000000).toFixed(1) + 'M' 
    : profile.followersCount >= 1000 ? (profile.followersCount/1000).toFixed(1) + 'k' : profile.followersCount.toString();
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header title="Influence" onBack={() => router.back()} />

        {/* Profile hero */}
        <View style={styles.hero}>
          <Avatar name={name} size="xl" uri={profile.user?.profileImageUrl} />
          <Text style={styles.name}>{name}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color={colors.textMuted} />
            <Text style={styles.location}>{location}</Text>
          </View>

          {/* Niche tags */}
          <View style={styles.nichesRow}>
            {profile.niches?.map((n) => (
              <View key={n} style={styles.nicheBadge}>
                <Text style={styles.nicheText}>{n}</Text>
              </View>
            ))}
          </View>

          {/* Actions */}
          <View style={styles.actionRow}>
            <Button title="Collaborate" onPress={() => {}} variant="secondary" size="sm" />
            <Button title="Message" onPress={() => {}} variant="primary" size="sm" />
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <StatCard value={followersFormatted} label="FOLLOWERS" />
          <StatCard value={`${profile.engagementRate?.toFixed(1) || 0}%`} label="ENGAGEMENT" />
          <StatCard value="+0%" label="GROWTH" color={colors.success} />
        </View>

        <View style={styles.content}>
          {/* Bio */}
          <Section title="Bio">
            <Text style={styles.bioText}>{profile.bio || 'No bio available.'}</Text>
            {profile.portfolioUrls && profile.portfolioUrls.length > 0 && (
               <View style={styles.websiteRow}>
                 <Ionicons name="link-outline" size={16} color={colors.primary} />
                 <Text style={styles.websiteText} numberOfLines={1}>{profile.portfolioUrls[0]}</Text>
               </View>
            )}
          </Section>

          {/* Portfolio */}
          {profile.portfolioUrls && profile.portfolioUrls.length > 0 && (
            <Section title="Portfolio" actionLabel="See All" onAction={() => {}}>
              <FlatList
                data={profile.portfolioUrls}
                keyExtractor={(_, i) => i.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.portfolioList}
                renderItem={({ item }) => (
                  <View style={styles.portfolioItem}>
                    {/* Assuming the url is an image. If it's a link, this would break or show nothing. */}
                    <Image source={{ uri: item }} style={styles.portfolioImage} />
                  </View>
                )}
              />
            </Section>
          )}

          {/* Reviews */}
          <Section title="Recent Reviews" actionLabel="See All" onAction={() => {}}>
            {MOCK_REVIEWS.map((r, i) => (
              <ReviewCard key={i} reviewerName={r.reviewerName} rating={r.rating} comment={r.comment} />
            ))}
          </Section>
        </View>

        <View style={{ height: spacing[16] }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { alignItems: 'center', justifyContent: 'center' },
  errorText: { color: colors.error, marginBottom: spacing[4], fontFamily: fontFamily.medium },
  hero: { alignItems: 'center', paddingVertical: spacing[6], backgroundColor: colors.surface },
  name: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], color: colors.textPrimary, marginTop: spacing[3] },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing[1] },
  location: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textMuted },
  nichesRow: { flexDirection: 'row', gap: spacing[2], marginTop: spacing[3], flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: spacing[4] },
  nicheBadge: { backgroundColor: colors.primarySoft, paddingHorizontal: spacing[3], paddingVertical: spacing[1], borderRadius: radii.full, marginBottom: spacing[2] },
  nicheText: { fontFamily: fontFamily.semiBold, fontSize: fontSize.xs, color: colors.primary, letterSpacing: 0.5 },
  actionRow: { flexDirection: 'row', gap: spacing[3], marginTop: spacing[4] },
  statsRow: { flexDirection: 'row', gap: spacing[3], paddingHorizontal: spacing[4], marginTop: -spacing[4], marginBottom: spacing[4] },
  content: { paddingHorizontal: spacing[4], paddingTop: spacing[4] },
  bioText: { fontFamily: fontFamily.regular, fontSize: fontSize.md, color: colors.textSecondary, lineHeight: 24, marginBottom: spacing[3] },
  websiteRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[2] },
  websiteText: { fontFamily: fontFamily.semiBold, fontSize: fontSize.sm, color: colors.primary, flex: 1 },
  portfolioList: { gap: spacing[3] },
  portfolioItem: { borderRadius: radii.xl, overflow: 'hidden' },
  portfolioImage: { width: (width - spacing[4] * 2 - spacing[3] * 2) / 3, height: 140, borderRadius: radii.xl },
});
