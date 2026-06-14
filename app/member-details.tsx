import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  X,
  Phone,
  MessageCircle,
  Calendar,
  Activity,
  AlertTriangle,
  Bell,
} from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { GlassCard, HealthScoreCard, RiskIndicator, AIInsightCard } from '@/components';

export default function MemberDetailsScreen() {
  const { colors } = useApp();
  const router = useRouter();

  const member = {
    name: 'Mom',
    relationship: 'Mother',
    healthScore: 68,
    riskLevel: 'moderate' as const,
    lastCheckIn: '1 day ago',
    nextAppointment: 'June 20, 2025',

    medications: [
      { name: 'Metformin 500mg', adherence: 92, missed: 2 },
      { name: 'Losartan 50mg', adherence: 88, missed: 3 },
      { name: 'Atorvastatin 10mg', adherence: 95, missed: 1 },
    ],

    symptoms: [
      { date: 'June 11', symptoms: ['Headache', 'Fatigue'], severity: 5 },
      { date: 'June 10', symptoms: ['Headache'], severity: 6 },
      { date: 'June 9', symptoms: ['Dizziness'], severity: 4 },
    ],

    alerts: [
      'Missed Metformin dose today',
      'Health score dropped in last 48 hours',
      'Missed daily check-in yesterday',
    ],
  };

  const handleCall = () => {
    Linking.openURL('tel:+919876543210');
  };

  const handleMessage = () => {
    Alert.alert('CareChain', 'Message sent to family member');
  };

  const handleNotify = () => {
    Alert.alert(
      'CareChain Alert',
      'Emergency summary sent to all caregivers'
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>

      {/* HEADER */}
      <SafeAreaView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <X size={24} color={colors.text} />
        </TouchableOpacity>

        <Text style={[styles.title, { color: colors.text }]}>
          Care Overview
        </Text>

        <TouchableOpacity onPress={handleNotify}>
          <Bell size={22} color={colors.primary} />
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>

        {/* PROFILE */}
        <View style={styles.profile}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>{member.name[0]}</Text>
          </View>

          <Text style={[styles.name, { color: colors.text }]}>
            {member.name}
          </Text>

          <Text style={{ color: colors.textSecondary }}>
            {member.relationship}
          </Text>

          <RiskIndicator level={member.riskLevel} />
        </View>

        {/* HEALTH SCORE */}
        <View style={styles.scoreRow}>
          <HealthScoreCard
            score={member.healthScore}
            label="Health Score"
            size="lg"
          />

          <View style={styles.quickStats}>
            <Text style={[styles.statText, { color: colors.text }]}>
              Last check-in: {member.lastCheckIn}
            </Text>
          </View>
        </View>

        {/* AI INSIGHT */}
        <AIInsightCard
          type="warning"
          title="CareChain AI Insight"
          message="Health pattern shows increased symptom frequency + missed medication correlation. Recommend caregiver follow-up within 24–48 hours."
          confidence={0.87}
        />

        {/* ACTIONS */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: colors.success }]}
            onPress={handleCall}
          >
            <Phone size={18} color="#fff" />
            <Text style={styles.btnText}>Call</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: colors.primary }]}
            onPress={handleMessage}
          >
            <MessageCircle size={18} color="#fff" />
            <Text style={styles.btnText}>Message</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: colors.warning }]}
          >
            <Calendar size={18} color="#fff" />
            <Text style={styles.btnText}>Appointment</Text>
          </TouchableOpacity>
        </View>

        {/* MEDICATION */}
        <GlassCard>
          <Text style={styles.sectionTitle}>Medication Adherence</Text>

          {member.medications.map((m, i) => (
            <View key={i} style={styles.row}>
              <Text style={{ color: colors.text }}>{m.name}</Text>
              <Text style={{ color: colors.text }}>
                {m.adherence}% ({m.missed} missed)
              </Text>
            </View>
          ))}
        </GlassCard>

        {/* SYMPTOMS */}
        <GlassCard>
          <Text style={styles.sectionTitle}>Recent Symptoms</Text>

          {member.symptoms.map((s, i) => (
            <View key={i} style={styles.row}>
              <View>
                <Text style={{ color: colors.text }}>
                  {s.symptoms.join(', ')}
                </Text>
                <Text style={{ color: colors.textSecondary }}>
                  {s.date}
                </Text>
              </View>

              <Text style={{ color: colors.warning }}>
                {s.severity}/10
              </Text>
            </View>
          ))}
        </GlassCard>

        {/* ALERTS */}
        <GlassCard>
          <Text style={styles.sectionTitle}>AI Alerts</Text>

          {member.alerts.map((a, i) => (
            <View key={i} style={styles.alertRow}>
              <AlertTriangle size={16} color={colors.warning} />
              <Text style={{ color: colors.text }}>{a}</Text>
            </View>
          ))}
        </GlassCard>

        {/* APPOINTMENT */}
        <GlassCard variant="gradient">
          <Text style={styles.sectionTitle}>Next Appointment</Text>
          <Text style={{ color: colors.text }}>
            {member.nextAppointment} - Dr. Prasad
          </Text>
        </GlassCard>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
  },

  content: {
    padding: 16,
    paddingBottom: 40,
  },

  profile: {
    alignItems: 'center',
    marginBottom: 20,
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },

  name: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 10,
  },

  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  quickStats: {
    justifyContent: 'center',
  },

  statText: {
    fontSize: 12,
  },

  actions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },

  btn: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },

  btnText: {
    color: '#fff',
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },

  alertRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 6,
  },
});