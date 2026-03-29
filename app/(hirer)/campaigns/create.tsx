import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useMutation } from '@tanstack/react-query';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { Header } from '../../../src/components/layout/Header';
import { BottomAction } from '../../../src/components/layout/BottomAction';
import { Button } from '../../../src/components/ui/Button';
import { TextInput } from '../../../src/components/ui/TextInput';
import { TagRow } from '../../../src/components/ui/Tag';
import { ProgressSteps } from '../../../src/components/ui/ProgressSteps';
import { BudgetSlider } from '../../../src/components/ui/BudgetSlider';
import { campaignService } from '../../../src/services/campaign.service';

const PLATFORMS = ['Instagram', 'YouTube', 'TikTok'];
const STEPS = ['DETAILS', 'NICHE', 'BUDGET'];

export default function CreateCampaignScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [currentStep, setCurrentStep] = useState(2); // Show budget step (matches Stitch screenshot)
  const [platform, setPlatform] = useState('Instagram');
  const [tone, setTone] = useState('Professional & Corporate');
  const [hashtags, setHashtags] = useState('#SummerVibes #BrandLaunch');
  const [contentDos, setContentDos] = useState('');
  const [contentDonts, setContentDonts] = useState('');
  const [budget, setBudget] = useState(2500);

  const mutation = useMutation({
    mutationFn: (data: any) => campaignService.create(data),
    onSuccess: () => {
      router.back();
    },
    onError: (error) => {
      Alert.alert('Error', 'Failed to create campaign');
    }
  });

  const handleSubmit = () => {
    mutation.mutate({
      title: 'New Campaign ' + new Date().toISOString().slice(0, 10), // Mocked for remaining multistep UI
      description: `Tone: ${tone}`,
      platform: platform.toUpperCase(),
      contentDos,
      contentDonts,
      hashtags: hashtags.split(' ').filter(Boolean),
      budgetMin: Math.floor(budget * 0.8),
      budgetMax: budget,
      deliverables: ['1x Integration'],
      requirements: [],
    });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Campaign</Text>
          <TouchableOpacity>
            <Text style={styles.saveDraft}>Save Draft</Text>
          </TouchableOpacity>
        </View>

        {/* Steps */}
        <View style={styles.section}>
          <ProgressSteps steps={STEPS} currentStep={currentStep} />
        </View>

        {/* Platform */}
        <View style={styles.section}>
          <Text style={styles.label}>Target Platform</Text>
          <TagRow tags={PLATFORMS} activeTag={platform} onTagPress={setPlatform} />
        </View>

        {/* Form fields */}
        <View style={styles.section}>
          <TextInput
            label="Campaign Tone"
            placeholder="How would the influencer convey your brand?"
            value={tone}
            onChangeText={setTone}
            icon={<Ionicons name="mic-outline" size={18} color={colors.textMuted} />}
          />
          <TextInput
            label="Required Hashtags"
            placeholder="#SummerVibe #BrandLaunch"
            value={hashtags}
            onChangeText={setHashtags}
            icon={<Ionicons name="pricetag-outline" size={18} color={colors.textMuted} />}
          />
          <TextInput
            label="Content Do's"
            placeholder="e.g. Store product clearly, use natural lighting"
            value={contentDos}
            onChangeText={setContentDos}
            multiline
          />
          <TextInput
            label="Content Don'ts"
            placeholder="e.g. Mention competitors, use dark filters"
            value={contentDonts}
            onChangeText={setContentDonts}
            multiline
          />
        </View>

        {/* Budget Slider */}
        <View style={styles.section}>
          <BudgetSlider value={budget} onValueChange={setBudget} />
        </View>

        {/* Upload Reference */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.uploadArea} activeOpacity={0.7}>
            <Ionicons name="cloud-upload-outline" size={24} color={colors.textMuted} />
            <Text style={styles.uploadText}>Upload Reference Materials</Text>
            <Text style={styles.uploadHint}>PDF, PNG, JPG • MAX 5MB</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom */}
      <BottomAction>
        <View style={styles.bottomRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => setCurrentStep(Math.max(0, currentStep - 1))}>
            <Text style={styles.backBtnText}>Back</Text>
          </TouchableOpacity>
          <View style={{ flex: 2 }}>
            <Button title="Post Campaign Brief" onPress={handleSubmit} loading={mutation.isPending} fullWidth size="lg" />
          </View>
        </View>
      </BottomAction>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { paddingBottom: spacing[4] },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: { fontFamily: fontFamily.bold, fontSize: fontSize.lg, color: colors.textPrimary },
  saveDraft: { fontFamily: fontFamily.semiBold, fontSize: fontSize.sm, color: colors.primary },
  section: { paddingHorizontal: spacing[4], marginTop: spacing[5] },
  label: { fontFamily: fontFamily.semiBold, fontSize: fontSize.sm, color: colors.textPrimary, marginBottom: spacing[2] },
  uploadArea: {
    borderWidth: 2,
    borderColor: colors.borderMedium,
    borderStyle: 'dashed',
    borderRadius: radii.xl,
    padding: spacing[6],
    alignItems: 'center',
    gap: spacing[1],
    backgroundColor: colors.surface,
  },
  uploadText: { fontFamily: fontFamily.semiBold, fontSize: fontSize.sm, color: colors.textSecondary },
  uploadHint: { fontFamily: fontFamily.regular, fontSize: fontSize.xs, color: colors.textMuted },
  bottomRow: { flexDirection: 'row', gap: spacing[3], alignItems: 'center' },
  backBtn: {
    flex: 1,
    paddingVertical: spacing[4],
    borderRadius: radii['2xl'],
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.borderMedium,
    alignItems: 'center',
  },
  backBtnText: { fontFamily: fontFamily.bold, fontSize: fontSize.base, color: colors.textSecondary },
});
