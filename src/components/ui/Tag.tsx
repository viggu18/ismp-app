import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ScrollView, View } from 'react-native';
import { colors, fontFamily, fontSize, radii, spacing } from '../../theme';

interface TagProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
}

export function Tag({ label, active = false, onPress }: TagProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.tag, active && styles.tagActive]}
    >
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

interface TagRowProps {
  tags: string[];
  activeTag?: string;
  onTagPress?: (tag: string) => void;
}

export function TagRow({ tags, activeTag, onTagPress }: TagRowProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ flexGrow: 0 }}
      contentContainerStyle={styles.row}
    >
      {tags.map((tag) => (
        <Tag
          key={tag}
          label={tag}
          active={tag === activeTag}
          onPress={() => onTagPress?.(tag)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderRadius: radii.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing[2],
  },
  tagActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  text: {
    fontFamily: fontFamily.semiBold,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  textActive: {
    color: colors.textInverse,
  },
  row: {
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
  },
});
