import React from 'react';
import { View, ScrollView, StyleSheet, ViewStyle, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '../../theme';

interface ScreenWrapperProps {
  children: React.ReactNode;
  scrollable?: boolean;
  padded?: boolean;
  style?: ViewStyle;
  backgroundColor?: string;
}

export function ScreenWrapper({
  children,
  scrollable = true,
  padded = true,
  style,
  backgroundColor = colors.background,
}: ScreenWrapperProps) {
  const insets = useSafeAreaInsets();

  const content = (
    <View
      style={[
        styles.container,
        { backgroundColor, paddingTop: insets.top },
        padded && styles.padded,
        style,
      ]}
    >
      <StatusBar barStyle="dark-content" backgroundColor={backgroundColor} />
      {children}
    </View>
  );

  if (scrollable) {
    return (
      <ScrollView
        style={{ flex: 1, backgroundColor }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {content}
      </ScrollView>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: spacing[4],
  },
  scrollContent: {
    flexGrow: 1,
  },
});
