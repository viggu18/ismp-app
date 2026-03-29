import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fontFamily, fontSize, spacing } from '../../theme';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  variant?: 'default' | 'brand';
  onBack?: () => void;
}

export function Header({
  title,
  showBack = false,
  rightAction,
  variant = 'default',
  onBack,
}: HeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isBrand = variant === 'brand';

  return (
    <View
      style={[
        styles.container,
        isBrand && styles.brandContainer,
        { paddingTop: insets.top + spacing[2] },
      ]}
    >
      <View style={styles.content}>
        {showBack ? (
          <TouchableOpacity
            onPress={onBack || (() => router.back())}
            style={styles.backButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={isBrand ? colors.textInverse : colors.textPrimary}
            />
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}

        <Text
          style={[styles.title, isBrand && styles.brandTitle]}
          numberOfLines={1}
        >
          {title}
        </Text>

        {rightAction ? (
          <View style={styles.rightAction}>{rightAction}</View>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    paddingBottom: spacing[3],
    paddingHorizontal: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  brandContainer: {
    backgroundColor: colors.primary,
    borderBottomWidth: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontFamily: fontFamily.bold,
    fontSize: fontSize.lg,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  brandTitle: {
    color: colors.textInverse,
  },
  placeholder: {
    width: 40,
  },
  rightAction: {
    width: 40,
    alignItems: 'flex-end',
  },
});
