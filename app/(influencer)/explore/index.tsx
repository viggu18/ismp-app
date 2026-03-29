import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { colors, fontFamily, fontSize, radii, spacing } from '../../../src/theme';
import { TagRow } from '../../../src/components/ui/Tag';
import { CampaignCard } from '../../../src/components/domain/CampaignCard';
import { campaignService } from '../../../src/services/campaign.service';

const PLATFORM_TABS = ['All Campaigns', 'Instagram', 'YouTube', 'TikTok'];

export default function ExploreScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('All Campaigns');

  const { data, isLoading, isError } = useQuery({
    queryKey: ['campaigns', activeTab],
    queryFn: () => campaignService.list(activeTab !== 'All Campaigns' ? { platform: activeTab.toUpperCase() } : {}),
  });

  const campaigns = data?.data || [];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.logoRow}>
            <View style={styles.logoIcon}>
              <Ionicons name="flash" size={18} color={colors.textInverse} />
            </View>
            <Text style={styles.headerTitle}>CAMPAIGNS</Text>
          </View>
        </View>
      </View>

      {/* Platform tabs */}
      <TagRow
        tags={PLATFORM_TABS}
        activeTag={activeTab}
        onTagPress={setActiveTab}
      />

      {/* Campaign list */}
      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : isError ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>Failed to load campaigns.</Text>
        </View>
      ) : (
        <FlatList
          data={campaigns}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>No campaigns found.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <CampaignCard
              title={item.title}
              companyName={item.hirer?.companyName || 'Unknown Brand'}
              status={item.status}
              platforms={[item.platform]}
              deliverables={item.deliverables || []}
              budgetRange={`₹${item.budgetMin} – ₹${item.budgetMax}`}
              onPress={() => router.push(`/(influencer)/explore/${item.id}` as any)}
              onApply={() => {}}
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
    paddingBottom: spacing[2],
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
    fontSize: fontSize.lg,
    color: colors.textPrimary,
    letterSpacing: 1,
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
