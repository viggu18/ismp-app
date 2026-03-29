import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { Badge } from '../../../src/components/ui/Badge';

const MOCK_APPLICATIONS = [
  { id: '1', title: 'Summer Fashion Campaign', brand: 'Luxe Fashion Co.', status: 'PENDING', date: 'Mar 15' },
  { id: '2', title: 'Tech Product Review', brand: 'GadgetHub', status: 'SHORTLISTED', date: 'Mar 12' },
  { id: '3', title: 'Health & Wellness', brand: 'PureSkin Labs', status: 'ACCEPTED', date: 'Mar 10' },
];

const badgeVariant = (s: string) => {
  switch (s) {
    case 'PENDING': return 'warning';
    case 'SHORTLISTED': return 'primary';
    case 'ACCEPTED': return 'success';
    case 'REJECTED': return 'error';
    default: return 'default';
  }
};

export default function ApplicationsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>My Applications</Text>
      </View>
      <FlatList
        data={MOCK_APPLICATIONS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
              <Badge label={item.status} variant={badgeVariant(item.status) as any} />
            </View>
            <View style={styles.cardMeta}>
              <Text style={styles.metaText}>{item.brand}</Text>
              <Text style={styles.metaDate}>{item.date}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing[4], paddingVertical: spacing[4], backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize.xl, color: colors.textPrimary },
  list: { padding: spacing[4], paddingBottom: spacing[12] },
  card: { backgroundColor: colors.surface, borderRadius: radii['2xl'], padding: spacing[4], marginBottom: spacing[3], ...shadows.sm },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing[2] },
  cardTitle: { flex: 1, fontFamily: fontFamily.semiBold, fontSize: fontSize.base, color: colors.textPrimary, marginRight: spacing[2] },
  cardMeta: { flexDirection: 'row', justifyContent: 'space-between' },
  metaText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textMuted },
  metaDate: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textMuted },
});
