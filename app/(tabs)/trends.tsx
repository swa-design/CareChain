import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  Filter,
  Activity,
  Heart,
  Moon,
  Droplet,
  Pill,
} from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { GlassCard, StatCard, StreakCard, AIInsightCard, PatternCard } from '@/components';

const { width: screenWidth } = Dimensions.get('window');

export default function TrendsTab() {
  const { colors } = useApp();
  const router = useRouter();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');

  const trendMetrics = [
    { id: 'wellness', label: 'Wellness', value: 78, trend: 'up', change: '+5%', icon: <Heart size={22} color={colors.success} />, color: colors.success },
    { id: 'symptoms', label: 'Symptoms', value: 12, trend: 'down', change: '-20%', icon: <Activity size={22} color={colors.warning} />, color: colors.warning },
    { id: 'medication', label: 'Meds', value: 92, trend: 'up', change: '+8%', icon: <Pill size={22} color={colors.primary} />, color: colors.primary },
    { id: 'sleep', label: 'Sleep', value: 6.5, trend: 'down', change: '-10%', icon: <Moon size={22} color={colors.info} />, color: colors.info },
  ];

  const weeklyData = [
    { day: 'Mon', wellness: 72, symptoms: 3, mood: 7 },
    { day: 'Tue', wellness: 75, symptoms: 2, mood: 8 },
    { day: 'Wed', wellness: 68, symptoms: 5, mood: 6 },
    { day: 'Thu', wellness: 70, symptoms: 4, mood: 7 },
    { day: 'Fri', wellness: 74, symptoms: 3, mood: 7 },
    { day: 'Sat', wellness: 78, symptoms: 2, mood: 8 },
    { day: 'Sun', wellness: 76, symptoms: 2, mood: 8 },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Health Trends</Text>
        <TouchableOpacity style={[styles.filterButton, { backgroundColor: colors.surface }]}>
          <Calendar size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </SafeAreaView>

      {/* Time Range Selector */}
      <View style={styles.timeRangeSection}>
        <View style={[styles.timeRangeToggle, { backgroundColor: colors.surfaceSecondary }]}>
          {(['week', 'month', 'year'] as const).map(range => (
            <TouchableOpacity
              key={range}
              style={[
                styles.timeRangeOption,
                { backgroundColor: timeRange === range ? colors.primary : 'transparent' },
              ]}
              onPress={() => setTimeRange(range)}
            >
              <Text
                style={[
                  styles.timeRangeText,
                  { color: timeRange === range ? '#FFFFFF' : colors.textSecondary },
                ]}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Summary Stats */}
        <View style={styles.statsGrid}>
          {trendMetrics.map(metric => (
            <View key={metric.id} style={[styles.statWrapper]}>
              <StatCard
                icon={metric.icon}
                title={metric.label}
                value={metric.value}
                subtitle={metric.change}
                color={metric.color}
              />
            </View>
          ))}
        </View>

        {/* Overall Wellness Chart */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Weekly Wellness Score</Text>
          <GlassCard variant="gradient">
            <View style={styles.chartPlaceholder}>
              <View style={styles.chartBars}>
                {weeklyData.map((data, index) => (
                  <View key={index} style={styles.chartBar}>
                    <View style={[styles.chartBarFillWrapper, { backgroundColor: colors.surfaceSecondary }]}>
                      <View
                        style={[
                          styles.chartBarFill,
                          { height: `${data.wellness}%`, backgroundColor: colors.primary },
                        ]}
                      />
                    </View>
                    <Text style={[styles.chartLabel, { color: colors.textSecondary }]}>{data.day}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.chartLegend}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: colors.primary }]} />
                  <Text style={[styles.legendText, { color: colors.textSecondary }]}>Wellness Score</Text>
                </View>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* Health Insight */}
        <View style={styles.section}>
          <AIInsightCard
            type="trend"
            title="Improving Trend Detected"
            message="Your wellness score has improved by 5% this week. Consistent sleep schedule and medication adherence appear to be contributing factors."
            confidence={0.89}
          />
        </View>

        {/* Symptom Frequency */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Symptom Frequency</Text>
          <GlassCard>
            <View style={styles.symptomList}>
              {[
                { name: 'Headache', count: 12, trend: 'down', color: colors.success },
                { name: 'Dizziness', count: 4, trend: 'stable', color: colors.warning },
                { name: 'Joint Pain', count: 2, trend: 'down', color: colors.success },
              ].map((symptom, idx) => (
                <View key={idx} style={[styles.symptomItem, { borderBottomColor: colors.border }]}>
                  <View style={styles.symptomLeft}>
                    <View style={[styles.symptomDot, { backgroundColor: symptom.color }]} />
                    <Text style={[styles.symptomName, { color: colors.text }]}>{symptom.name}</Text>
                  </View>
                  <View style={styles.symptomRight}>
                    <Text style={[styles.symptomCount, { color: colors.text }]}>
                      {symptom.count}x
                    </Text>
                    {symptom.trend === 'down' ? (
                      <TrendingDown size={16} color={colors.success} />
                    ) : symptom.trend === 'up' ? (
                      <TrendingUp size={16} color={colors.error} />
                    ) : (
                      <Minus size={16} color={colors.textMuted} />
                    )}
                  </View>
                </View>
              ))}
            </View>
          </GlassCard>
        </View>

        {/* Health Patterns */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Discovered Patterns</Text>
          <PatternCard
            pattern="Headache - Sleep Correlation"
            correlation={0.78}
            description="Your headaches decreased by 35% when sleeping 7+ hours consistently."
          />
          <PatternCard
            pattern="Medication Timing Effect"
            correlation={0.65}
            description="Symptom flare-ups aligned with delayed medication times."
          />
        </View>

        {/* Streaks */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Health Streaks</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <StreakCard streakType="Check-in" currentStreak={12} longestStreak={30} />
            <StreakCard streakType="Medication" currentStreak={8} longestStreak={15} />
            <StreakCard streakType="Water" currentStreak={5} longestStreak={14} />
          </ScrollView>
        </View>

        {/* Predictive Alerts */}
        <View style={styles.section}>
          <AIInsightCard
            type="warning"
            title="Upcoming Risk Window"
            message="Based on your patterns, you may experience headaches tomorrow. Consider maintaining good sleep tonight and staying hydrated."
            confidence={0.72}
          />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeRangeSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  timeRangeToggle: {
    flexDirection: 'row',
    borderRadius: BorderRadius.md,
    padding: Spacing.xs,
  },
  timeRangeOption: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
  },
  timeRangeText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  content: {
    paddingBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  statWrapper: {
    width: '48%',
  },
  section: {
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    marginBottom: Spacing.md,
  },
  chartPlaceholder: {
    padding: Spacing.sm,
  },
  chartBars: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
  },
  chartBar: {
    alignItems: 'center',
    width: 36,
  },
  chartBarFillWrapper: {
    width: 24,
    height: 100,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  chartBarFill: {
    width: '100%',
    borderRadius: BorderRadius.sm,
  },
  chartLabel: {
    fontSize: FontSizes.xs,
    marginTop: Spacing.xs,
    fontWeight: '500',
  },
  chartLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: FontSizes.sm,
  },
  symptomList: {
    gap: Spacing.sm,
  },
  symptomItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
  },
  symptomLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  symptomDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  symptomName: {
    fontSize: FontSizes.md,
    fontWeight: '500',
  },
  symptomRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  symptomCount: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
});
