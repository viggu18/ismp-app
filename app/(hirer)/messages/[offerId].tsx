import React, { useState, useRef } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontFamily, fontSize, radii, spacing, shadows } from '../../../src/theme';
import { Avatar } from '../../../src/components/ui/Avatar';
import { NegotiationBanner } from '../../../src/components/domain/ChatBubble';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'self' | 'other';
  senderName: string;
  time: string;
}

const MOCK_MESSAGES: ChatMessage[] = [
  { id: '1', text: "Hi! I saw your campaign brief for the new product launch. I'm really interested in the creative direction!", sender: 'other', senderName: 'Alex Rivers', time: '10:24 AM' },
  { id: '2', text: 'Great to hear, Alex! We think your style matches our brand perfectly. What are your standard rates for 2 Reels and 3 Stories?', sender: 'self', senderName: 'Brand Rep', time: '10:28 AM' },
  { id: '3', text: 'For that package, I usually charge around $1,200. Does that fit within your campaign budget?', sender: 'other', senderName: 'Alex Rivers', time: '10:31 AM' },
];

const PARTNER = { name: 'Alex Rivers', online: true };

export default function NegotiationChatScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { offerId } = useLocalSearchParams<{ offerId: string }>();
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      text: inputText.trim(),
      sender: 'self',
      senderName: 'You',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isSelf = item.sender === 'self';
    return (
      <View style={[styles.msgRow, isSelf && styles.msgRowSelf]}>
        {!isSelf && <Avatar name={item.senderName} size="sm" />}
        <View style={[styles.msgCol, isSelf && styles.msgColSelf]}>
          <Text style={styles.msgSender}>{item.senderName}</Text>
          <View style={[styles.bubble, isSelf ? styles.bubbleSelf : styles.bubbleOther]}>
            <Text style={[styles.bubbleText, isSelf && styles.bubbleTextSelf]}>{item.text}</Text>
          </View>
          <Text style={[styles.msgTime, isSelf && styles.msgTimeSelf]}>{item.time}</Text>
        </View>
        {isSelf && (
          <View style={styles.selfAvatar}>
            <Ionicons name="business" size={14} color={colors.primary} />
          </View>
        )}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={22} color={colors.textSecondary} />
          </TouchableOpacity>
          <Avatar name={PARTNER.name} size="md" showOnline={PARTNER.online} />
          <View>
            <Text style={styles.headerName}>{PARTNER.name}</Text>
            <Text style={styles.headerStatus}>ONLINE</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.viewOfferBtn} onPress={() => router.push(`/offers/${offerId || '1'}`)}>
          <Text style={styles.viewOfferText}>View Offer</Text>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.dateDivider}>
            <Text style={styles.dateDividerText}>TODAY</Text>
          </View>
        }
        ListFooterComponent={
          <NegotiationBanner
            status="negotiating"
            message="Waiting for brand to counter-offer or accept."
          />
        }
      />

      {/* Input bar */}
      <View style={[styles.inputBar, { paddingBottom: insets.bottom + spacing[2] }]}>
        <View style={styles.inputActions}>
          <TouchableOpacity><Ionicons name="add-circle-outline" size={24} color={colors.textMuted} /></TouchableOpacity>
          <TouchableOpacity><Ionicons name="image-outline" size={24} color={colors.textMuted} /></TouchableOpacity>
        </View>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor={colors.textMuted}
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleSend}
            returnKeyType="send"
          />
        </View>
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
          <Ionicons name="send" size={18} color={colors.textInverse} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: colors.primarySoft,
    backgroundColor: colors.background,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  backBtn: { marginRight: -spacing[1] },
  headerName: { fontFamily: fontFamily.bold, fontSize: fontSize.sm, color: colors.textPrimary },
  headerStatus: { fontFamily: fontFamily.medium, fontSize: 10, color: colors.primary, letterSpacing: 1 },
  viewOfferBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    borderRadius: radii.full,
    ...shadows.sm,
  },
  viewOfferText: { fontFamily: fontFamily.bold, fontSize: fontSize.xs, color: colors.textInverse },
  // Messages
  messagesList: { padding: spacing[4], gap: spacing[5] },
  dateDivider: { alignItems: 'center', marginBottom: spacing[2] },
  dateDividerText: {
    fontFamily: fontFamily.semiBold,
    fontSize: 11,
    color: colors.textMuted,
    letterSpacing: 2,
    backgroundColor: colors.background,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    borderRadius: radii.full,
    overflow: 'hidden',
    textTransform: 'uppercase',
  },
  msgRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing[2], maxWidth: '85%' },
  msgRowSelf: { alignSelf: 'flex-end', flexDirection: 'row-reverse' },
  msgCol: { flex: 1 },
  msgColSelf: { alignItems: 'flex-end' },
  msgSender: { fontFamily: fontFamily.medium, fontSize: 11, color: colors.textMuted, marginBottom: 4, marginHorizontal: spacing[1] },
  bubble: { padding: spacing[3], paddingHorizontal: spacing[4], maxWidth: '100%' },
  bubbleOther: {
    backgroundColor: colors.surface,
    borderRadius: radii['2xl'],
    borderBottomLeftRadius: 0,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  bubbleSelf: {
    backgroundColor: colors.primary,
    borderRadius: radii['2xl'],
    borderBottomRightRadius: 0,
    ...shadows.md,
  },
  bubbleText: { fontFamily: fontFamily.regular, fontSize: fontSize.sm, color: colors.textPrimary, lineHeight: 22 },
  bubbleTextSelf: { color: colors.textInverse },
  msgTime: { fontFamily: fontFamily.regular, fontSize: 10, color: colors.textMuted, marginTop: 4, marginHorizontal: spacing[1] },
  msgTimeSelf: { textAlign: 'right' },
  selfAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[1],
  },
  // Input
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    paddingHorizontal: spacing[4],
    paddingTop: spacing[3],
    borderTopWidth: 1,
    borderTopColor: colors.primarySoft,
    backgroundColor: colors.background,
  },
  inputActions: { flexDirection: 'row', gap: spacing[1] },
  inputWrapper: { flex: 1 },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radii.full,
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[5],
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    color: colors.textPrimary,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.brand,
  },
});
