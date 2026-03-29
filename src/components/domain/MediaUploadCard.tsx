import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { colors, fontFamily, fontSize, radii, spacing } from '../../theme';

interface MediaUploadCardProps {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  mediaUri?: string | null;
  onMediaSelected?: (uri: string) => void;
  onRemove?: () => void;
}

export function MediaUploadCard({
  label,
  icon = 'videocam-outline',
  mediaUri,
  onMediaSelected,
  onRemove,
}: MediaUploadCardProps) {
  const handlePick = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      onMediaSelected?.(result.assets[0].uri);
    }
  };

  if (mediaUri) {
    return (
      <View style={styles.container}>
        <View style={styles.filledCard}>
          <Ionicons name="checkmark-circle" size={28} color={colors.success} />
          <Text style={styles.filledLabel} numberOfLines={1}>Media added</Text>
          <TouchableOpacity onPress={onRemove} hitSlop={8}>
            <Ionicons name="close-circle" size={22} color={colors.textMuted} />
          </TouchableOpacity>
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.emptyCard} onPress={handlePick} activeOpacity={0.7}>
        <Ionicons name={icon} size={28} color={colors.textMuted} />
      </TouchableOpacity>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    gap: spacing[2],
  },
  emptyCard: {
    width: '100%',
    aspectRatio: 1,
    borderWidth: 2,
    borderColor: colors.borderMedium,
    borderStyle: 'dashed',
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  filledCard: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radii.xl,
    backgroundColor: colors.successSoft || '#f0fdf4',
    borderWidth: 1,
    borderColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[1],
    padding: spacing[2],
  },
  filledLabel: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    color: colors.success,
  },
  label: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});
