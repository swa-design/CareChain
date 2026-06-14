import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Bell,
  Calendar,
  ChevronRight,
  Clock,
  Heart,
  MessageCircle,
  Moon,
  Sun,
  TrendingUp,
  Users,
  Pill,
  Activity,
} from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import {
  GlowOrb,
  VoiceButton,
  HealthScoreCard,
  GlassCard,
  AIInsightCard,
  EmergencyButton,
  StreakCard,
  MedicationReminder,
} from '@/components';

const { width: screenWidth } = Dimensions.get('window');

export default function HomeScreen() {
  const { colors, user } = useApp();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const greeting = getGreeting();
  const userName = 'Priya';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header with gradient background */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <SafeAreaView edges={['top']} style={styles.headerContent}>
            <View style={styles.headerTop}>
              <View>
                <Text style={styles.greeting}>{greeting},</Text>
                <Text style={styles.userName}>{userName}</Text>
              </View>
              <View style={styles.headerActions}>
                <TouchableOpacity style={styles.headerButton}>
                  <Bell size={24} color="#FFFFFF" />
                  <View style={styles.notificationDot} />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        </LinearGradient>

        {/* AI Orb Section */}
        <View style={styles.aiSection}>
          <View style={[styles.orbBackground, { backgroundColor: colors.primaryLight }]}>
            <GlowOrb size={120} pulse color="primary" />
          </View>

          {/* Voice Assistant Prompt */}
          <View style={styles.voicePrompt}>
            <Text style={[styles.promptTitle, { color: colors.text }]}>How are you feeling today?</Text>
            <Text style={[styles.promptSubtitle, { color: colors.textSecondary }]}>
              Tap to speak with your AI health companion
            </Text>
          </View>

          <VoiceButton size={90} onPress={() => router.push('/voice-check')} label="Ask AI Doctor" />
        </View>

        {/* Health Score Card */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Health Score</Text>
            <TouchableOpacity style={styles.moreButton}>
              <Text style={[styles.moreText, { color: colors.primary }]}>Details</Text>
            </TouchableOpacity>
          </View>

          <GlassCard variant="gradient" onPress={() => router.push('/symptom-analysis')}>
            <View style={styles.healthScoreRow}>
              <HealthScoreCard score={78} label="Overall" size="lg" />
              <View style={styles.healthMetrics}>
                <MetricItem icon={<Heart size={16} color={colors.success} />} label="Heart" value="Good" colors={colors} />
                <MetricItem icon={<Activity size={16} color={colors.warning} />} label="Sleep" value="Fair" colors={colors} />
                <MetricItem icon={<Users size={16} color={colors.primary} />} label="Stress" value="Low" colors={colors} />
              </View>
            </View>
          </GlassCard>
        </View>

        {/* AI Insight of the Day */}
        <View style={styles.section}>
          <AIInsightCard
            type="info"
            title="Sleep Patterns Detected"
            message="Your headaches were frequently associated with reduced sleep duration. Consider establishing a consistent sleep schedule."
            confidence={0.87}
          />
        </View>

        {/* Medication Reminders */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Upcoming Medications</Text>
            <TouchableOpacity onPress={() => router.push('/reminder-calls')}>
              <Text style={[styles.moreText, { color: colors.primary }]}>View All</Text>
            </TouchableOpacity>
          </View>

          <MedicationReminder
            medicationName="Metformin"
            dosage="500mg - 1 tablet"
            scheduledTime="8:00 AM"
            onTake={() => {}}
            onSkip={() => {}}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <QuickActionCard
              icon={<Activity size={28} color={colors.text} />}
              title="Log Symptom"
              subtitle="Report how you feel"
              colors={colors}
              onPress={() => router.push('/body-map')}
            />
            <QuickActionCard
              icon={<Calendar size={28} color={colors.text} />}
              title="Appointments"
              subtitle="3 upcoming"
              colors={colors}
              onPress={() => {}}
            />
            <QuickActionCard
              icon={<MessageCircle size={28} color={colors.text} />}
              title="Daily Check-in"
              subtitle="Complete today"
              colors={colors}
              onPress={() => router.push('/daily-checkin')}
            />
            <QuickActionCard
              icon={<TrendingUp size={28} color={colors.text} />}
              title="Health Trends"
              subtitle="View progress"
              colors={colors}
              onPress={() => router.push('/trends')}
            />
          </View>
        </View>

        {/* Health Streaks */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Streaks</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <StreakCard streakType="Check-in" currentStreak={12} longestStreak={30} />
            <StreakCard streakType="Medication" currentStreak={7} longestStreak={15} />
            <StreakCard streakType="Exercise" currentStreak={0} longestStreak={5} />
          </ScrollView>
        </View>

        {/* Family Member Status Preview */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Family Health</Text>
            <TouchableOpacity onPress={() => router.push('/family')}>
              <Text style={[styles.moreText, { color: colors.primary }]}>View All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <FamilyPreviewCard
              name="Grandma"
              healthScore={72}
              status="Last checked in 2h ago"
              colors={colors}
            />
            <FamilyPreviewCard
              name="Dad"
              healthScore={85}
              status="All medications taken"
              colors={colors}
            />
          </ScrollView>
        </View>

        {/* Recent Activity Timeline */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Activity</Text>
          <GlassCard>
            <View style={styles.timeline}>
              <TimelineItem
                icon={<Activity size={16} color={colors.primary} />}
                title="Headache reported"
                time="Today, 9:30 AM"
                colors={colors}
              />
              <TimelineItem
                icon={<Pill size={16} color={colors.success} />}
                title="Medication taken"
                time="Today, 8:00 AM"
                colors={colors}
              />
              <TimelineItem
                icon={<MessageCircle size={16} color={colors.info} />}
                title="Daily check-in completed"
                time="Today, 7:15 AM"
                colors={colors}
              />
            </View>
          </GlassCard>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating SOS Button */}
      <View style={styles.sosButton}>
        <EmergencyButton onPress={() => router.push('/emergency')} size={56} />
      </View>
    </View>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function MetricItem({ icon, label, value, colors }: { icon: React.ReactNode; label: string; value: string; colors: any }) {
  return (
    <View style={styles.metricItem}>
      <View style={[styles.metricIcon, { backgroundColor: colors.surfaceSecondary }]}>
        {icon}
      </View>
      <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>{label}</Text>
      <Text style={[styles.metricValue, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

function QuickActionCard({
  icon,
  title,
  subtitle,
  colors: themeColors,
  onPress,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  colors: any;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={[styles.quickActionCard, { backgroundColor: themeColors.surface }]} onPress={onPress}>
      <LinearGradient
        colors={[themeColors.surface, themeColors.surfaceSecondary]}
        style={styles.quickActionGradient}
      >
        <View style={[styles.quickActionIcon, { backgroundColor: themeColors.primaryLight }]}>
          {icon}
        </View>
        <Text style={[styles.quickActionTitle, { color: themeColors.text }]}>{title}</Text>
        <Text style={[styles.quickActionSubtitle, { color: themeColors.textSecondary }]}>{subtitle}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

function FamilyPreviewCard({
  name,
  healthScore,
  status,
  colors: themeColors,
}: {
  name: string;
  healthScore: number;
  status: string;
  colors: any;
}) {
  const scoreColor = healthScore >= 80 ? themeColors.success : healthScore >= 60 ? themeColors.warning : themeColors.error;

  return (
    <View style={[styles.familyPreviewCard, { backgroundColor: themeColors.surface }]}>
      <View style={[styles.familyAvatar, { backgroundColor: themeColors.primaryLight }]}>
        <Text style={[styles.familyAvatarText, { color: themeColors.primaryDark }]}>{name.charAt(0)}</Text>
      </View>
      <Text style={[styles.familyName, { color: themeColors.text }]}>{name}</Text>
      <View style={[styles.familyScoreBadge, { backgroundColor: `${scoreColor}20` }]}>
        <Text style={[styles.familyScoreText, { color: scoreColor }]}>{healthScore}</Text>
      </View>
      <Text style={[styles.familyStatus, { color: themeColors.textSecondary }]}>{status}</Text>
    </View>
  );
}

function TimelineItem({
  icon,
  title,
  time,
  colors: themeColors,
}: {
  icon: React.ReactNode;
  title: string;
  time: string;
  colors: any;
}) {
  return (
    <View style={styles.timelineItem}>
      <View style={[styles.timelineDot, { backgroundColor: themeColors.surfaceSecondary }]}>{icon}</View>
      <View style={styles.timelineContent}>
        <Text style={[styles.timelineTitle, { color: themeColors.text }]}>{title}</Text>
        <Text style={[styles.timelineTime, { color: themeColors.textMuted }]}>{time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  headerGradient: {
    paddingBottom: 60,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    paddingHorizontal: Spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: Spacing.md,
  },
  greeting: {
    fontSize: FontSizes.md,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  userName: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 4,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },
  aiSection: {
    alignItems: 'center',
    marginTop: -80,
    marginBottom: Spacing.lg,
  },
  orbBackground: {
    width: 180,
    height: 180,
    borderRadius: 90,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.2,
    marginTop: 20,
  },
  voicePrompt: {
    marginTop: -60,
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  promptTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    textAlign: 'center',
  },
  promptSubtitle: {
    fontSize: FontSizes.sm,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    marginBottom: Spacing.md,
  },
  moreButton: {
    padding: Spacing.sm,
  },
  moreText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  healthScoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  healthMetrics: {
    flex: 1,
    marginLeft: Spacing.lg,
    gap: Spacing.md,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  metricIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricLabel: {
    fontSize: FontSizes.sm,
    flex: 1,
  },
  metricValue: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: -Spacing.xs,
  },
  quickActionCard: {
    width: (screenWidth - Spacing.lg * 2 - Spacing.sm) / 2,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  quickActionGradient: {
    padding: Spacing.md,
    alignItems: 'flex-start',
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  quickActionTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  quickActionSubtitle: {
    fontSize: FontSizes.xs,
    marginTop: 2,
  },
  timeline: {
    gap: Spacing.sm,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  timelineDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: FontSizes.md,
    fontWeight: '500',
  },
  timelineTime: {
    fontSize: FontSizes.xs,
    marginTop: 2,
  },
  familyPreviewCard: {
    width: 120,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  familyAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  familyAvatarText: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
  },
  familyName: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  familyScoreBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.xs,
  },
  familyScoreText: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  familyStatus: {
    fontSize: FontSizes.xs,
    textAlign: 'center',
  },
  sosButton: {
    position: 'absolute',
    bottom: 100,
    right: Spacing.lg,
  },
});
