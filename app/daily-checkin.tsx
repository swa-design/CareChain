import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  X,
  Send,
  Activity,
  Heart,
  Moon,
  Droplet,
  Dumbbell,
  Pill,
  MessageCircle,
  Check,
} from 'lucide-react-native';

import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { GlassCard, Waveform, VoiceButton, GlowOrb } from '@/components';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const TRACKERS = [
  { id: 'mood', label: 'Mood', icon: <Heart size={24} color="#F59E0B" />, max: 10 },
  { id: 'pain', label: 'Pain Level', icon: <Activity size={24} color="#EF4444" />, max: 10 },
  { id: 'sleep', label: 'Sleep Hours', icon: <Moon size={24} color="#3B82F6" />, max: 12 },
  { id: 'water', label: 'Water Glasses', icon: <Droplet size={24} color="#22D3EE" />, max: 8 },
  { id: 'exercise', label: 'Exercise Min', icon: <Dumbbell size={24} color="#10B981" />, max: 60 },
  { id: 'medication', label: 'Medications', icon: <Pill size={24} color="#8B5CF6" />, max: 5 },
];

export default function DailyCheckInScreen() {
  const { colors } = useApp();
  const router = useRouter();

  const [isVoiceActive, setIsVoiceActive] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Good evening! How are you feeling today?',
      timestamp: new Date(),
    },
  ]);

  const [trackerValues, setTrackerValues] = useState<Record<string, number>>({
    mood: 7,
    pain: 2,
    sleep: 6,
    water: 5,
    exercise: 30,
    medication: 3,
  });

  const [note, setNote] = useState('');

  const updateTracker = (id: string) => {
    setTrackerValues(prev => {
      const max = TRACKERS.find(t => t.id === id)?.max ?? 10;
      const next = (prev[id] + 1) % (max + 1);
      return { ...prev, [id]: next };
    });
  };

  const sendMessage = () => {
    if (!note.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: note,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newMsg]);
    setNote('');
  };

  const submitCheckIn = () => {
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>

      {/* HEADER */}
      <SafeAreaView edges={['top']} style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <X size={24} color={colors.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Daily Check-In
        </Text>

        <View style={[styles.headerStatus, { backgroundColor: colors.surface }]}>
          <Text style={[styles.headerStatusText, { color: colors.textSecondary }]}>
            Today
          </Text>
        </View>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>

        {/* AI HEADER */}
        <View style={styles.aiHeader}>
          <GlowOrb size={80} pulse color="primary" />
          <Text style={[styles.aiGreeting, { color: colors.text }]}>
            Your AI Health Companion
          </Text>
        </View>

        {/* CHAT */}
        <View style={styles.conversationSection}>
          {messages.map(msg => (
            <View
              key={msg.id}
              style={[
                styles.messageWrapper,
                msg.role === 'user'
                  ? styles.userMessageWrapper
                  : styles.assistantMessageWrapper,
              ]}
            >
              <View
                style={[
                  styles.messageBubble,
                  {
                    backgroundColor:
                      msg.role === 'user' ? colors.primary : colors.surface,
                  },
                ]}
              >
                <Text
                  style={{
                    color: msg.role === 'user' ? '#fff' : colors.text,
                  }}
                >
                  {msg.content}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* TRACKERS */}
        <View style={styles.trackerSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Quick Health Log
          </Text>

          <View style={styles.trackerGrid}>
            {TRACKERS.map(t => (
              <TouchableOpacity
                key={t.id}
                onPress={() => updateTracker(t.id)}
                style={[styles.trackerCard, { backgroundColor: colors.surface }]}
              >
                <View
                  style={[
                    styles.trackerIconBg,
                    { backgroundColor: colors.surfaceSecondary },
                  ]}
                >
                  {t.icon}
                </View>

                <Text style={{ color: colors.textSecondary }}>
                  {t.label}
                </Text>

                <Text style={{ color: colors.text }}>
                  {trackerValues[t.id]}/{t.max}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* JOURNAL */}
        <GlassCard variant="gradient">
          <Text style={{ color: colors.text, fontWeight: '600' }}>
            Add a Note
          </Text>

          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Type your health update..."
            placeholderTextColor={colors.textMuted}
            style={{
              marginTop: 10,
              padding: 10,
              backgroundColor: colors.surfaceSecondary,
              borderRadius: 10,
              color: colors.text,
            }}
            multiline
          />

          <TouchableOpacity
            onPress={sendMessage}
            style={{
              marginTop: 10,
              padding: 12,
              backgroundColor: colors.primary,
              borderRadius: 10,
              alignItems: 'center',
            }}
          >
            <Send color="#fff" />
          </TouchableOpacity>
        </GlassCard>

        {/* SUBMIT */}
        <TouchableOpacity
          onPress={submitCheckIn}
          style={[styles.submitButton, { backgroundColor: colors.success }]}
        >
          <Check color="#fff" />
          <Text style={{ color: '#fff', fontWeight: '600' }}>
            Complete Check-In
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* VOICE BAR */}
      <View style={[styles.voiceInterface, { backgroundColor: colors.surface }]}>
        <Waveform isActive={isVoiceActive} barCount={5} size="md" />

        <VoiceButton
          size={70}
          isActive={isVoiceActive}
          onPress={() => setIsVoiceActive(v => !v)}
        />
      </View>
    </View>
  );
}