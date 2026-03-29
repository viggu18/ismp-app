import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { Header } from '../../../src/components/layout/Header';
import { BottomAction } from '../../../src/components/layout/BottomAction';
import { Section } from '../../../src/components/layout/Section';
import { Badge } from '../../../src/components/ui/Badge';
import { Avatar } from '../../../src/components/ui/Avatar';
import { Button } from '../../../src/components/ui/Button';
import { TextInput } from '../../../src/components/ui/TextInput';
import { TagRow } from '../../../src/components/ui/Tag';

const MOCK = {
  campaignTitle: 'Summer Vibe Launch',
  influencerName: 'Priya Sharma',
  caption: 'Soaking up the sun with the new Summer Vibe collection! ☀️ These colors are everything. Can\'t wait for you guys to see the full launch next week!',
  tags: ['#SummerVibe', '#SunKissed', '#NewLaunch'],
  creatorNotes: '"I used the custom audio track provided. Let me know if the lighting in the home/studio at 0:15 works for the brand aesthetic!"',
  history: [
    { name: 'Marcus Chen', date: 'OCT 24, 2023', text: 'Please adjust the color grading to be slightly warmer in the first 3 seconds to match the brand guidelines.' },
    { name: 'Sarah Miller', date: 'OCT 22, 2023', text: 'The logo overlay in the corner needs to be a bit more prominent. Can we increase the opacity to 80%?' },
  ],
};

export default function ReviewSubmissionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { submissionId } = useLocalSearchParams<{ submissionId: string }>();
  const [feedback, setFeedback] = useState('');

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Header title="Review Submission" onBack={() => router.back()} rightAction={<Ionicons name="ellipsis-vertical" size={24} color={colors.textPrimary} />} />

        {/* Header card */}
        <View style={styles.section}>
          <View style={styles.campaignCard}>
            <View style={styles.campaignLogo}>
              <Ionicons name="business" size={24} color={colors.primary} />
            </View>
            <View style={styles.campaignInfo}>
              <Text style={styles.campaignTitle}>{MOCK.campaignTitle}</Text>
              <Text style={styles.influencerName}>{MOCK.influencerName} • Influencer</Text>
            </View>
            <Badge label="DRAFT" variant="success" />
          </View>
        </View>

        {/* Video Preview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SUBMISSION PREVIEW</Text>
          <View style={styles.videoPreview}>
            <View style={styles.videoOverlay}>
              <View style={styles.expandBtn}>
                <Ionicons name="expand" size={16} color={colors.textInverse} />
              </View>
              <View style={styles.playBtn}>
                <Ionicons name="play" size={32} color={colors.textInverse} style={{ marginLeft: 4 }} />
              </View>
              <View style={styles.videoControls}>
                <Text style={styles.timeText}>0:12</Text>
                <View style={styles.progressBar}>
                  <View style={styles.progressFill} />
                </View>
                <Text style={styles.timeText}>0:45</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Caption & Tags */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CAPTION & TAGS</Text>
          <View style={styles.card}>
            <Text style={styles.captionText}>{MOCK.caption}</Text>
            <View style={styles.tagsWrapper}>
              {MOCK.tags.map((t) => (
                <View key={t} style={styles.tagPill}>
                  <Text style={styles.tagText}>{t}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Creator Notes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CREATOR NOTES</Text>
          <View style={styles.card}>
            <Text style={styles.notesText}>{MOCK.creatorNotes}</Text>
          </View>
        </View>

        {/* History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>REVISION HISTORY</Text>
          {MOCK.history.map((h, i) => (
            <View key={i} style={styles.historyCard}>
              <View style={styles.historyHeader}>
                <View style={styles.historyUser}>
                  <Avatar name={h.name} size="xs" />
                  <Text style={styles.historyName}>{h.name}</Text>
                </View>
                <Text style={styles.historyDate}>{h.date}</Text>
              </View>
              <Text style={styles.historyText}>{h.text}</Text>
            </View>
          ))}
        </View>

        {/* Feedback Input */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>FEEDBACK</Text>
          <TextInput
            placeholder="Add revision notes (optional)..."
            value={feedback}
            onChangeText={setFeedback}
            multiline
          />
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      <BottomAction>
        <View style={styles.bottomRow}>
          <View style={{ flex: 1 }}>
            <Button title="Request Revision" onPress={() => {}} variant="outline" size="lg" />
          </View>
          <View style={{ flex: 1 }}>
            <Button title="Approve Content" onPress={() => {}} size="lg" />
          </View>
        </View>
      </BottomAction>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: spacing[4] },
  section: { paddingHorizontal: spacing[4], marginBottom: spacing[5] },
  campaignCard: { flexDirection: 'row', alignItems: 'center', gap: spacing[3], backgroundColor: colors.surface, padding: spacing[4], borderRadius: radii['xl'], borderWidth: 1, borderColor: colors.border, ...shadows.sm },
  campaignLogo: { width: 48, height: 48, borderRadius: radii.md, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  campaignInfo: { flex: 1 },
  campaignTitle: { fontFamily: fontFamily.bold, fontSize: fontSize.md, color: colors.textPrimary },
  influencerName: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: colors.primary, marginTop: 2 },
  sectionTitle: { fontFamily: fontFamily.bold, fontSize: 11, color: colors.textMuted, letterSpacing: 1.5, marginBottom: spacing[3] },
  videoPreview: { height: 400, backgroundColor: colors.textSecondary, borderRadius: radii['2xl'], overflow: 'hidden' },
  videoOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.1)', justifyContent: 'space-between', padding: spacing[4] },
  expandBtn: { alignSelf: 'flex-end', width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  playBtn: { alignSelf: 'center', width: 64, height: 64, borderRadius: 32, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', ...shadows.md },
  videoControls: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  timeText: { fontFamily: fontFamily.medium, fontSize: fontSize.xs, color: colors.textInverse },
  progressBar: { flex: 1, height: 4, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2 },
  progressFill: { width: '30%', height: '100%', backgroundColor: colors.primary, borderRadius: 2 },
  card: { backgroundColor: colors.surface, padding: spacing[4], borderRadius: radii['xl'], borderWidth: 1, borderColor: colors.border },
  captionText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textSecondary, lineHeight: 22, marginBottom: spacing[3] },
  tagsWrapper: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[2] },
  tagPill: { backgroundColor: colors.primarySoft, paddingHorizontal: spacing[2], paddingVertical: 4, borderRadius: radii.full },
  tagText: { fontFamily: fontFamily.semiBold, fontSize: 11, color: colors.primary },
  notesText: { fontStyle: 'italic', fontSize: fontSize.sm, color: colors.textSecondary, lineHeight: 22, borderLeftWidth: 3, borderLeftColor: colors.primary, paddingLeft: spacing[3] },
  historyCard: { backgroundColor: colors.surface, padding: spacing[4], borderRadius: radii['xl'], borderWidth: 1, borderColor: colors.border, marginBottom: spacing[3] },
  historyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing[2] },
  historyUser: { flexDirection: 'row', alignItems: 'center', gap: spacing[2] },
  historyName: { fontFamily: fontFamily.bold, fontSize: fontSize.xs, color: colors.textPrimary },
  historyDate: { fontFamily: fontFamily.medium, fontSize: 10, color: colors.textMuted },
  historyText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textSecondary, lineHeight: 20 },
  bottomRow: { flexDirection: 'row', gap: spacing[3] },
});
