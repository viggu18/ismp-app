import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { BottomAction } from '../../../src/components/layout/BottomAction';
import { Badge } from '../../../src/components/ui/Badge';
import { Button } from '../../../src/components/ui/Button';
import { TextInput } from '../../../src/components/ui/TextInput';

export default function RateExperienceScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { offerId } = useLocalSearchParams<{ offerId: string }>();

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const TAGS = [
    { id: 'communication', label: 'Great Communication', icon: 'sparkles' },
    { id: 'time', label: 'On Time', icon: 'time-outline' },
    { id: 'quality', label: 'High Quality Content', icon: 'image-outline' },
    { id: 'professional', label: 'Professional', icon: 'briefcase-outline' },
  ];

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.back();
    }, 1500);
  };

  const toggleTag = (id: string) => {
    setSelectedTags((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
            <Ionicons name="close" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Rate Experience</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Campaign Card */}
        <View style={styles.section}>
          <View style={styles.campaignCard}>
            <View style={styles.campaignLogo}>
              <Ionicons name="image" size={32} color={colors.textInverse} />
            </View>
            <View style={styles.campaignInfo}>
              <Text style={styles.campaignTitle}>Summer Glow Skincare Launch</Text>
              <Text style={styles.partnerText}>Partner: @alexa_vibe_creative</Text>
              <View style={{ alignSelf: 'flex-start', marginTop: 4 }}>
                <Badge label="COMPLETED" variant="success" />
              </View>
            </View>
          </View>
        </View>

        {/* Rating Prompt */}
        <View style={[styles.section, styles.ratingSection]}>
          <Text style={styles.promptTitle}>How was the collaboration?</Text>
          <Text style={styles.promptSubtitle}>Your feedback helps the community grow</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                style={[styles.starBtn, rating >= star && styles.starBtnActive]}
                onPress={() => setRating(star)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="star"
                  size={32}
                  color={rating >= star ? '#f59e0b' : colors.textMuted}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Review Text */}
        <View style={styles.section}>
          <View style={styles.inputHeader}>
            <Text style={styles.inputLabel}>Write your review</Text>
            <Text style={styles.optionalBadge}>OPTIONAL</Text>
          </View>
          <TextInput
            placeholder="What did you enjoy about working together? Any feedback on communication or quality of work?"
            value={review}
            onChangeText={setReview}
            multiline
          />
        </View>

        {/* Tags */}
        <View style={styles.section}>
          <View style={styles.tagsGrid}>
            {TAGS.map((tag) => {
              const isActive = selectedTags.includes(tag.id);
              return (
                <TouchableOpacity
                  key={tag.id}
                  style={[styles.tagPill, isActive && styles.tagPillActive]}
                  onPress={() => toggleTag(tag.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={tag.icon as any}
                    size={16}
                    color={isActive ? colors.primary : colors.textSecondary}
                  />
                  <Text style={[styles.tagText, isActive && styles.tagTextActive]}>
                    {tag.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom Action */}
      <BottomAction>
        <Button
          title="Submit Review"
          onPress={handleSubmit}
          disabled={rating === 0}
          loading={loading}
          fullWidth
          size="lg"
        />
        <View style={styles.legalRow}>
          <Ionicons name="lock-closed" size={12} color={colors.textMuted} />
          <Text style={styles.legalText}>REVIEW WILL BE PUBLIC ON PROFILE</Text>
        </View>
      </BottomAction>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: spacing[4] },
  section: { paddingHorizontal: spacing[4], marginBottom: spacing[6] },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing[4], paddingVertical: spacing[3], marginBottom: spacing[2] },
  closeBtn: { padding: spacing[1], marginLeft: -spacing[1] },
  headerTitle: { fontFamily: fontFamily.bold, fontSize: fontSize.lg, color: colors.textPrimary },
  skipText: { fontFamily: fontFamily.bold, fontSize: fontSize.sm, color: colors.primary },
  campaignCard: { flexDirection: 'row', gap: spacing[4], backgroundColor: colors.surface, padding: spacing[4], borderRadius: radii['2xl'], borderWidth: 1, borderColor: colors.border, ...shadows.sm },
  campaignLogo: { width: 64, height: 64, borderRadius: radii.xl, backgroundColor: '#86a789', alignItems: 'center', justifyContent: 'center' },
  campaignInfo: { flex: 1, justifyContent: 'center' },
  campaignTitle: { fontFamily: fontFamily.bold, fontSize: fontSize.base, color: colors.textPrimary },
  partnerText: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: colors.textMuted, marginTop: 2 },
  ratingSection: { alignItems: 'center', marginVertical: spacing[2] },
  promptTitle: { fontFamily: fontFamily.extraBold, fontSize: fontSize['2xl'], color: colors.textPrimary, textAlign: 'center' },
  promptSubtitle: { fontFamily: fontFamily.medium, fontSize: fontSize.sm, color: colors.textSecondary, marginTop: spacing[2], textAlign: 'center' },
  starsRow: { flexDirection: 'row', gap: spacing[3], marginTop: spacing[6] },
  starBtn: { width: 64, height: 64, borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', ...shadows.sm },
  starBtnActive: { borderColor: '#f59e0b', backgroundColor: '#fef3c7' },
  inputHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing[2] },
  inputLabel: { fontFamily: fontFamily.bold, fontSize: fontSize.sm, color: colors.textPrimary },
  optionalBadge: { fontFamily: fontFamily.bold, fontSize: 10, color: colors.textMuted, letterSpacing: 1 },
  tagsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[3] },
  tagPill: { flexDirection: 'row', alignItems: 'center', gap: spacing[2], backgroundColor: colors.surface, paddingVertical: spacing[3], paddingHorizontal: spacing[4], borderRadius: radii.full, borderWidth: 1, borderColor: colors.border, ...shadows.sm },
  tagPillActive: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  tagText: { fontFamily: fontFamily.semiBold, fontSize: fontSize.sm, color: colors.textSecondary },
  tagTextActive: { color: colors.primary },
  legalRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: spacing[4] },
  legalText: { fontFamily: fontFamily.bold, fontSize: 10, color: colors.textMuted, letterSpacing: 0.5 },
});
