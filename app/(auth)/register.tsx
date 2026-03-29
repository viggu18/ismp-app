import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../src/theme';
import { TextInput } from '../../src/components/ui/TextInput';
import { Button } from '../../src/components/ui/Button';
import { authService } from '../../src/services/auth.service';
import { useAuthStore } from '../../src/store/auth.store';
import { Role } from '../../src/types';

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { role } = useLocalSearchParams<{ role: string }>();
  const { setAuth } = useAuthStore();

  const selectedRole: Role = (role as Role) || 'INFLUENCER';
  const isHirer = selectedRole === 'HIRER';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Name is required';
    if (!email.trim()) e.email = 'Email is required';
    if (password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const result = await authService.register({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        password,
        role: selectedRole,
      });
      await setAuth(result.user, result.token);
    } catch (err: any) {
      Alert.alert('Registration Failed', err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + spacing[6] }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Back */}
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.roleBadge, isHirer && styles.roleBadgeHirer]}>
            <Ionicons
              name={isHirer ? 'business-outline' : 'happy-outline'}
              size={16}
              color={colors.primary}
            />
            <Text style={styles.roleBadgeText}>
              {isHirer ? 'Brand Account' : 'Creator Account'}
            </Text>
          </View>
          <Text style={styles.title}>Create your account</Text>
          <Text style={styles.subtitle}>
            {isHirer
              ? 'Start discovering top creators for your campaigns'
              : 'Build your profile and start earning from your content'}
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <TextInput
            label={isHirer ? 'Full Name / Company Name' : 'Full Name'}
            placeholder={isHirer ? 'Acme Corp.' : 'Jane Doe'}
            value={name}
            onChangeText={setName}
            error={errors.name}
            icon={<Ionicons name="person-outline" size={18} color={colors.textMuted} />}
          />
          <TextInput
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            icon={<Ionicons name="mail-outline" size={18} color={colors.textMuted} />}
          />
          <TextInput
            label="Phone (optional)"
            placeholder="+91 98765 43210"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            icon={<Ionicons name="call-outline" size={18} color={colors.textMuted} />}
          />
          <TextInput
            label="Password"
            placeholder="Min. 6 characters"
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            secureTextEntry
            autoCapitalize="none"
            icon={<Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} />}
          />
        </View>

        <Button
          title="Create Account"
          onPress={handleRegister}
          loading={loading}
          fullWidth
          size="lg"
        />

        {/* Footer */}
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing[4] }]}>
          <Text style={styles.footerText}>
            Already have an account?{' '}
            <Text style={styles.footerLink} onPress={() => router.replace('/(auth)/login')}>
              Log In
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing[6],
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[4],
  },
  header: {
    marginBottom: spacing[8],
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing[2],
    paddingVertical: spacing[1] + 2,
    paddingHorizontal: spacing[4],
    borderRadius: radii.full,
    backgroundColor: colors.primarySoft,
    marginBottom: spacing[4],
  },
  roleBadgeHirer: {},
  roleBadgeText: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xs,
    color: colors.primary,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: fontFamily.extraBold,
    fontSize: fontSize['2xl'],
    color: colors.textPrimary,
    marginBottom: spacing[2],
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  form: {
    marginBottom: spacing[6],
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing[6],
  },
  footerText: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  footerLink: {
    fontFamily: fontFamily.bold,
    color: colors.primary,
  },
});
