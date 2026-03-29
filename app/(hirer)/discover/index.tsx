import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { TagRow } from '../../../src/components/ui/Tag';
import { InfluencerCard } from '../../../src/components/domain/InfluencerCard';
import { TextInput as UITextInput } from '../../../src/components/ui/TextInput';
import { influencerService } from '../../../src/services/influencer.service';

const NICHES = ['All', 'Lifestyle', 'Fashion', 'Tech', 'Travel', 'Beauty', 'Fitness', 'Food'];

export default function DiscoverScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeNiche, setActiveNiche] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { data, isLoading, isError } = useQuery({
    queryKey: ['influencers', activeNiche],
    queryFn: () => influencerService.list({ 
      ...(activeNiche !== 'All' ? { niche: activeNiche.toUpperCase() } : {})
    }),
  });

  const influencers = data?.data || [];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.logoRow}>
            <View style={styles.logoIcon}>
              <Ionicons name="flash" size={18} color={colors.textInverse} />
            </View>
            <Text style={styles.headerTitle}>Discover</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="notifications-outline" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color={colors.textMuted} />
          <Text style={styles.searchPlaceholder}>
            {searchQuery || 'Search by name, city or niche...'}
          </Text>
        </View>
      </View>

      {/* Filter subtitle */}
      <View style={styles.filterSubtitle}>
        <Text style={styles.filterText}>Find your best fit</Text>
      </View>

      {/* Filter tags */}
      <TagRow
        tags={NICHES}
        activeTag={activeNiche}
        onTagPress={setActiveNiche}
      />

      {/* Results */}
      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : isError ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>Failed to load influencers.</Text>
        </View>
      ) : (
        <FlatList
          data={influencers}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>No influencers found.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <InfluencerCard
              name={item.user?.name || 'Unknown'}
              avatar={item.user?.profileImageUrl}
              location={`${item.city || ''}, ${item.state || ''}`.replace(/^, | , $/g, '') || 'Unknown Location'}
              followers={item.followersCount >= 1000000 ? (item.followersCount/1000000).toFixed(1) + 'M' : item.followersCount >= 1000 ? (item.followersCount/1000).toFixed(1) + 'k' : item.followersCount.toString()}
              engagement={`${item.engagementRate?.toFixed(1) || 0}%`}
              growth="+0%" // Mock for now
              niches={item.niches}
              verified={item.verified}
              portfolioImages={item.portfolioUrls}
              onPress={() => { router.push(`/(hirer)/discover/${item.id}` as any); }}
              onShortlist={() => {}}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing[4],
    paddingBottom: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing[3],
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: radii.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xl,
    color: colors.textPrimary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    gap: spacing[2],
  },
  searchPlaceholder: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.md,
    color: colors.textMuted,
  },
  filterSubtitle: {
    paddingHorizontal: spacing[4],
    paddingTop: spacing[4],
    paddingBottom: spacing[1],
  },
  filterText: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  list: {
    padding: spacing[4],
    paddingBottom: spacing[12],
    flexGrow: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing[10],
  },
  errorText: {
    fontFamily: fontFamily.medium,
    color: colors.error,
    fontSize: fontSize.md,
  },
  emptyText: {
    fontFamily: fontFamily.medium,
    color: colors.textSecondary,
    fontSize: fontSize.md,
  },
});
