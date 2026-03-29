import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { Header } from '../../../src/components/layout/Header';
import { BottomAction } from '../../../src/components/layout/BottomAction';
import { Button } from '../../../src/components/ui/Button';
import { TextInput } from '../../../src/components/ui/TextInput';
import { ProgressSteps } from '../../../src/components/ui/ProgressSteps';
import { Badge } from '../../../src/components/ui/Badge';
import { MediaUploadCard } from '../../../src/components/domain/MediaUploadCard';

const STEPS = ['DRAFT', 'SUBMITTED', 'REVIEW', 'APPROVED'];

export default function ContentSubmitScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { offerId } = useLocalSearchParams<{ offerId: string }>();

  const [reelUri, setReelUri] = useState<string | null>(null);
  const [storyUri, setStoryUri] = useState<string | null>(null);
  const [contentLink, setContentLink] = useState('');
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.back();
    }, 1500);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Header title="Submit Content" onBack={() => router.back()} />

        {/* Campaign info */}
        <View style={styles.section}>
          <Text style={styles.campaignTitle}>Summer Vibe Launch</Text>
          <View style={styles.brandRow}>
            <View style={styles.greenDot} />
            <Text style={styles.brandText}>Brand: Sun-Kissed Apparel</Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>SUBMISSION STATUS</Text>
            <Badge label="STEP 1 OF 4" variant="primary" />
          </View>
        </View>

        {/* Progress */}
        <View style={styles.section}>
          <ProgressSteps steps={STEPS} currentStep={0} />
        </View>

        {/* Upload */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upload Media</Text>
          <View style={styles.uploadRow}>
            <MediaUploadCard
              label="Add Reel"
              icon="videocam-outline"
              mediaUri={reelUri}
              onMediaSelected={setReelUri}
              onRemove={() => setReelUri(null)}
            />
            <MediaUploadCard
              label="Add Story"
              icon="image-outline"
              mediaUri={storyUri}
              onMediaSelected={setStoryUri}
              onRemove={() => setStoryUri(null)}
            />
          </View>
        </View>

        {/* Content Link */}
        <View style={styles.section}>
          <TextInput
            label="Content Link (Optional)"
            placeholder="https://instagram.com/p/..."
            value={contentLink}
            onChangeText={setContentLink}
            icon={<Ionicons name="link-outline" size={18} color={colors.textMuted} />}
          />
        </View>

        {/* Caption */}
        <View style={styles.section}>
          <TextInput
            label="Caption & Notes"
            placeholder="Write the caption you plan to use or any notes for the brand manager..."
            value={caption}
            onChangeText={setCaption}
            multiline
          />
          <View style={styles.charCount}>
            <Text style={styles.charCountText}>{caption.length}/500</Text>
          </View>
        </View>

        {/* Required tags */}
        <View style={styles.section}>
          <Text style={styles.hashtagLabel}>Include required tags: #SummerVibe #SunKissed</Text>
        </View>

        <View style={{ height: 140 }} />
      </ScrollView>

      <BottomAction>
        <Button
          title="Submit for Review ▸"
          onPress={handleSubmit}
          loading={loading}
          fullWidth
          size="lg"
        />
        <Text style={styles.legalText}>
          BY SUBMITTING, YOU AGREE TO THE CAMPAIGN TERMS & CONDITIONS
        </Text>
      </BottomAction>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: spacing[4] },
  section: { paddingHorizontal: spacing[4], marginBottom: spacing[5] },
  campaignTitle: { fontFamily: fontFamily.extraBold, fontSize: fontSize.xl, color: colors.textPrimary, marginBottom: spacing[1] },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[2], marginBottom: spacing[3] },
  greenDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success },
  brandText: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: colors.textMuted },
  statusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statusLabel: { fontFamily: fontFamily.bold, fontSize: fontSize.xs, color: colors.textMuted, letterSpacing: 1 },
  sectionTitle: { fontFamily: fontFamily.bold, fontSize: fontSize.base, color: colors.textPrimary, marginBottom: spacing[3] },
  uploadRow: { flexDirection: 'row', gap: spacing[4] },
  charCount: { alignItems: 'flex-end', marginTop: spacing[1] },
  charCountText: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: colors.textMuted },
  hashtagLabel: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: colors.primary },
  legalText: { fontFamily: fontFamily.bold, fontSize: 10, color: colors.textMuted, letterSpacing: 0.5, textAlign: 'center', marginTop: spacing[3] },
});
