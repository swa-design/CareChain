import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  X,
  Bell,
  Calendar,
  Clock,
  Phone,
  Pill,
  Syringe,
  Heart,
  Check,
  Edit3,
  Trash2,
} from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { GlassCard, GlowOrb } from '@/components';

const reminders = [
  {
    id: '1',
    type: 'medication',
    title: 'Blood Pressure Medication',
    description: 'Metformin 500mg',
    time: '8:00 AM & 8:00 PM',
    callEnabled: true,
    nextCall: 'Today at 8:00 AM',
    status: 'active',
  },
  {
    id: '2',
    type: 'appointment',
    title: "Doctor's Appointment",
    description: 'Dr. Sharma - Cardiologist',
    time: 'Tomorrow at 10:30 AM',
    callEnabled: true,
    nextCall: 'Tonight at 8:00 PM',
    status: 'upcoming',
  },
  {
    id: '3',
    type: 'vaccination',
    title: 'Flu Vaccine Reminder',
    description: 'Annual flu shot',
    time: 'Due next week',
    callEnabled: true,
    nextCall: 'Monday at 9:00 AM',
    status: 'pending',
  },
  {
    id: '4',
    type: 'checkup',
    title: 'Monthly Health Check',
    description: 'Blood pressure monitoring',
    time: 'Weekly on Sundays',
    callEnabled: true,
    nextCall: 'Sunday at 10:00 AM',
    status: 'active',
  },
];

const callHistory = [
  { id: '1', date: 'Today, 8:00 AM', duration: '1:32', status: 'completed', response: 'Medication confirmed taken' },
  { id: '2', date: 'Yesterday, 8:00 PM', duration: '0:45', status: 'completed', response: 'Reminder acknowledged' },
  { id: '3', date: 'Yesterday, 8:00 AM', duration: '0:30', status: 'completed', response: 'Medication taken' },
  { id: '4', date: 'June 11, 8:00 PM', duration: '-', status: 'missed', response: 'No response' },
];

export default function ReminderCallsScreen() {
  const { colors } = useApp();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<'reminders' | 'history'>('reminders');

  const getIcon = (type: string) => {
    switch (type) {
      case 'medication':
        return <Pill size={20} color={colors.primary} />;
      case 'appointment':
        return <Calendar size={20} color={colors.success} />;
      case 'vaccination':
        return <Syringe size={20} color={colors.warning} />;
      case 'checkup':
        return <Heart size={20} color={colors.error} />;
      default:
        return <Bell size={20} color={colors.text} />;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <SafeAreaView edges={['top']} style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <X size={24} color={colors.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Reminder Calls
        </Text>

        <TouchableOpacity onPress={() => {}}>
          <Text style={[styles.addButtonText, { color: colors.primary }]}>
            + Add
          </Text>
        </TouchableOpacity>
      </SafeAreaView>

      {/* Tabs */}
      <View style={styles.tabsSection}>
        <TouchableOpacity
          style={[
            styles.tab,
            {
              borderBottomColor:
                activeTab === 'reminders' ? colors.primary : 'transparent',
            },
          ]}
          onPress={() => setActiveTab('reminders')}
        >
          <Text
            style={[
              styles.tabText,
              {
                color:
                  activeTab === 'reminders'
                    ? colors.primary
                    : colors.textSecondary,
              },
            ]}
          >
            Reminders
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            {
              borderBottomColor:
                activeTab === 'history' ? colors.primary : 'transparent',
            },
          ]}
          onPress={() => setActiveTab('history')}
        >
          <Text
            style={[
              styles.tabText,
              {
                color:
                  activeTab === 'history'
                    ? colors.primary
                    : colors.textSecondary,
              },
            ]}
          >
            History
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'reminders' ? (
          <>
            {/* AI Section */}
            <View style={styles.aiSection}>
              <GlowOrb size={60} pulse color="primary" />
              <Text style={[styles.aiTitle, { color: colors.text }]}>
                AI Call Assistant
              </Text>
              <Text style={[styles.aiDesc, { color: colors.textSecondary }]}>
                Automated reminder calls for medications and checkups.
              </Text>
            </View>

            {/* Reminders */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Active Reminders
              </Text>

              {reminders.map((reminder) => (
                <GlassCard key={reminder.id} style={styles.reminderCard}>
                  <View style={styles.reminderHeader}>
                    <View style={styles.reminderIcon}>
                      {getIcon(reminder.type)}
                    </View>

                    <View style={styles.reminderInfo}>
                      <Text style={[styles.reminderTitle, { color: colors.text }]}>
                        {reminder.title}
                      </Text>
                      <Text
                        style={[styles.reminderDesc, { color: colors.textSecondary }]}
                      >
                        {reminder.description}
                      </Text>
                    </View>

                    <View style={styles.reminderActions}>
                      <Edit3 size={16} color={colors.textMuted} />
                      <Trash2 size={16} color={colors.error} />
                    </View>
                  </View>

                  <View style={styles.nextCallRow}>
                    <Text style={{ color: colors.textSecondary }}>
                      Next:
                    </Text>
                    <Text style={{ color: colors.primary }}>
                      {reminder.nextCall}
                    </Text>
                  </View>
                </GlassCard>
              ))}
            </View>
          </>
        ) : (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Call History
            </Text>

            {callHistory.map((call) => (
              <View
                key={call.id}
                style={[styles.historyItem, { backgroundColor: colors.surface }]}
              >
                <View>
                  <Text style={{ color: colors.text }}>{call.date}</Text>
                  <Text style={{ color: colors.textSecondary }}>
                    {call.response}
                  </Text>
                </View>

                <Text style={{ color: colors.textMuted }}>
                  {call.duration}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: Spacing.lg,
  },

  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
  },

  addButtonText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },

  tabsSection: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
  },

  tab: {
    marginRight: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 2,
  },

  tabText: {
    fontSize: FontSizes.md,
    fontWeight: '500',
  },

  content: {
    paddingBottom: 40,
  },

  aiSection: {
    alignItems: 'center',
    padding: Spacing.lg,
  },

  aiTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    marginTop: Spacing.md,
  },

  aiDesc: {
    textAlign: 'center',
    marginTop: Spacing.sm,
  },

  section: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
  },

  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    marginBottom: Spacing.md,
  },

  reminderCard: {
    marginBottom: Spacing.sm,
  },

  reminderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  reminderIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  reminderInfo: {
    flex: 1,
    marginLeft: Spacing.sm,
  },

  reminderTitle: {
    fontWeight: '600',
  },

  reminderActions: {
    flexDirection: 'row',
    gap: 8,
  },

  nextCallRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
  },

  historyItem: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
});