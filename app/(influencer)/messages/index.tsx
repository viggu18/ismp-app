import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { Avatar } from '../../../src/components/ui/Avatar';

const MOCK_CONVERSATIONS = [
  { id: '1', name: 'Luxe Fashion Co.', lastMsg: 'We\'d love to discuss a collaboration...', time: '2:15 PM', unread: 1, online: true },
  { id: '2', name: 'GadgetHub', lastMsg: 'Content approved! Payment releasing soon.', time: 'Yesterday', unread: 0, online: false },
  { id: '3', name: 'PureSkin Labs', lastMsg: 'Can you submit the revised version?', time: 'Mon', unread: 3, online: false },
];

export default function InfluencerMessagesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
      </View>
      <FlatList
        data={MOCK_CONVERSATIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} activeOpacity={0.7} onPress={() => router.push(`/(influencer)/messages/${item.id}` as any)}>
            <Avatar name={item.name} size="lg" showOnline={item.online} />
            <View style={styles.rowContent}>
              <View style={styles.rowTop}>
                <Text style={styles.rowName}>{item.name}</Text>
                <Text style={styles.rowTime}>{item.time}</Text>
              </View>
              <View style={styles.rowBottom}>
                <Text style={styles.rowMsg} numberOfLines={1}>{item.lastMsg}</Text>
                {item.unread > 0 && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unread}</Text>
                  </View>
                )}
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
  header: { paddingHorizontal: spacing[4], paddingVertical: spacing[4], backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize.xl, color: colors.textPrimary },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing[4], paddingVertical: spacing[3], backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border, gap: spacing[3] },
  rowContent: { flex: 1 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  rowName: { fontFamily: fontFamily.semiBold, fontSize: fontSize.base, color: colors.textPrimary },
  rowTime: { fontFamily: fontFamily.regular, fontSize: fontSize.xs, color: colors.textMuted },
  rowBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowMsg: { flex: 1, fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textSecondary },
  unreadBadge: { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginLeft: spacing[2] },
  unreadText: { fontFamily: fontFamily.bold, fontSize: 10, color: colors.textInverse },
});
