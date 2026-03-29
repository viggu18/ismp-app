import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { Button } from '../../../src/components/ui/Button';
import { Badge } from '../../../src/components/ui/Badge';
import { TagRow } from '../../../src/components/ui/Tag';

const STATUS_TABS = ['All', 'Active', 'Draft', 'Completed'];

const MOCK_CAMPAIGNS = [
  { id: '1', title: 'Summer Fashion Campaign', status: 'ACTIVE', apps: 12, budget: '₹25,000', date: 'Mar 15' },
  { id: '2', title: 'Tech Product Review', status: 'DRAFT', apps: 0, budget: '₹35,000', date: 'Mar 12' },
  { id: '3', title: 'Health & Wellness Push', status: 'COMPLETED', apps: 8, budget: '₹18,000', date: 'Feb 28' },
];

const statusBadgeVariant = (s: string) => {
  switch (s) {
    case 'ACTIVE': return 'success';
    case 'DRAFT': return 'default';
    case 'COMPLETED': return 'info';
    default: return 'default';
  }
};

export default function CampaignsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('All');

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>My Campaigns</Text>
        <Button title="+ Create" onPress={() => router.push('/(hirer)/campaigns/create' as any)} size="sm" />
      </View>
      <TagRow tags={STATUS_TABS} activeTag={activeTab} onTagPress={setActiveTab} />
      <FlatList
        data={MOCK_CAMPAIGNS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={() => router.push(`/(hirer)/campaigns/${item.id}` as any)}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
              <Badge label={item.status} variant={statusBadgeVariant(item.status) as any} />
            </View>
            <View style={styles.cardMeta}>
              <View style={styles.metaItem}>
                <Ionicons name="people-outline" size={14} color={colors.textMuted} />
                <Text style={styles.metaText}>{item.apps} applications</Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="cash-outline" size={14} color={colors.textMuted} />
                <Text style={styles.metaText}>{item.budget}</Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
                <Text style={styles.metaText}>{item.date}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing[4], paddingVertical: spacing[4], backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize.xl, color: colors.textPrimary },
  list: { padding: spacing[4], paddingBottom: spacing[12] },
  card: { backgroundColor: colors.surface, borderRadius: radii['2xl'], padding: spacing[4], marginBottom: spacing[3], ...shadows.sm },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing[3] },
  cardTitle: { flex: 1, fontFamily: fontFamily.semiBold, fontSize: fontSize.base, color: colors.textPrimary, marginRight: spacing[2] },
  cardMeta: { flexDirection: 'row', gap: spacing[4] },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontFamily: fontFamily.regular, fontSize: fontSize.xs, color: colors.textMuted },
});
