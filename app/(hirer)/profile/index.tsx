import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing } from '../../../src/theme';
import { Avatar } from '../../../src/components/ui/Avatar';
import { Button } from '../../../src/components/ui/Button';
import { Section } from '../../../src/components/layout/Section';
import { useAuthStore } from '../../../src/store/auth.store';

export default function HirerProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuthStore();

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>
      <View style={styles.profileHero}>
        <Avatar name={user?.name || 'Brand'} size="xl" />
        <Text style={styles.name}>{user?.name || 'Your Brand'}</Text>
        <Text style={styles.role}>Brand Account</Text>
        <Button title="Edit Profile" onPress={() => {}} variant="secondary" size="sm" style={{ marginTop: spacing[3] }} />
      </View>
      <View style={styles.content}>
        <Section title="Account">
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="business-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.settingText}>Company Details</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="card-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.settingText}>Payment Methods</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow}>
            <Ionicons name="notifications-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.settingText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingRow} onPress={logout}>
            <Ionicons name="log-out-outline" size={20} color={colors.error} />
            <Text style={[styles.settingText, { color: colors.error }]}>Log Out</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        </Section>
      </View>
      <View style={{ height: spacing[16] }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing[4], paddingVertical: spacing[4], backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  title: { fontFamily: fontFamily.bold, fontSize: fontSize.xl, color: colors.textPrimary },
  profileHero: { alignItems: 'center', paddingVertical: spacing[6], backgroundColor: colors.surface },
  name: { fontFamily: fontFamily.bold, fontSize: fontSize['2xl'], color: colors.textPrimary, marginTop: spacing[3] },
  role: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: colors.textMuted, marginTop: spacing[1] },
  content: { padding: spacing[4] },
  settingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing[3], gap: spacing[3], borderBottomWidth: 1, borderBottomColor: colors.border },
  settingText: { flex: 1, fontFamily: fontFamily.medium, fontSize: fontSize.base, color: colors.textPrimary },
});
