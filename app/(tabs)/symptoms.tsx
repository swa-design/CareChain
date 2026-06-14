import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Activity,
  Calendar,
  ChevronRight,
  Clock,
  Filter,
  Plus,
  Search,
  AlertCircle,
} from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { GlassCard, RiskIndicator, GlowOrb, AIInsightCard } from '@/components';

const recentSymptoms = [
  {
    id: '1',
    name: 'Headache',
    severity: 6,
    date: 'Today, 9:30 AM',
    risk_level: 'moderate' as const,
    symptoms: ['Morning onset', 'Pulsating pain'],
    ai_insight: 'May be associated with sleep patterns',
  },
  {
    id: '2',
    name: 'Dizziness',
    severity: 4,
    date: 'Yesterday',
    risk_level: 'low' as const,
    symptoms: ['After standing up', 'Brief duration'],
    ai_insight: 'Possible postural hypotension',
  },
  {
    id: '3',
    name: 'Joint Pain',
    severity: 5,
    date: '2 days ago',
    risk_level: 'moderate' as const,
    symptoms: ['Knee', 'Both sides'],
    ai_insight: 'Monitor for pattern changes',
  },
];

export default function SymptomsTab() {
  const { colors } = useApp();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'recent' | 'critical'>('all');

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Symptom Log</Text>
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/voice-check')}
          >
            <Plus size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Search and Filter */}
        <View style={styles.searchSection}>
          <View style={[styles.searchBar, { backgroundColor: colors.surface }]}>
            <Search size={20} color={colors.textMuted} />
            <Text style={[styles.searchPlaceholder, { color: colors.textMuted }]}>
              Search symptoms...
            </Text>
          </View>
          <View style={styles.filterChips}>
            {(['all', 'recent', 'critical'] as const).map(mode => (
              <TouchableOpacity
                key={mode}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor:
                      filterMode === mode ? colors.primary : colors.surface,
                    borderColor: filterMode === mode ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setFilterMode(mode)}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    { color: filterMode === mode ? '#FFFFFF' : colors.textSecondary },
                  ]}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
        contentContainerStyle={styles.scrollContent}
      >
        {/* Quick Stats */}
        <View style={styles.quickStats}>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Activity size={24} color={colors.primary} />
            <Text style={[styles.statNumber, { color: colors.text }]}>24</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>This Month</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <AlertCircle size={24} color={colors.warning} />
            <Text style={[styles.statNumber, { color: colors.text }]}>3</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>To Watch</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Calendar size={24} color={colors.success} />
            <Text style={[styles.statNumber, { color: colors.text }]}>78</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Health Score</Text>
          </View>
        </View>

        {/* AI Pattern Alert */}
        <View style={styles.section}>
          <AIInsightCard
            type="pattern"
            title="Recurring Pattern Detected"
            message="Your headaches appear more frequently on days with less than 6 hours of sleep. Consider improving sleep hygiene."
            confidence={0.82}
          />
        </View>

        {/* Recent Symptoms */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Symptoms</Text>
          {recentSymptoms.map(symptom => (
            <TouchableOpacity
              key={symptom.id}
              onPress={() => router.push('/symptom-analysis')}
            >
              <GlassCard style={styles.symptomCard}>
                <View style={styles.symptomHeader}>
                  <View style={[styles.symptomIconBg, { backgroundColor: colors.primaryLight }]}>
                    <Activity size={20} color={colors.primary} />
                  </View>
                  <View style={styles.symptomInfo}>
                    <Text style={[styles.symptomName, { color: colors.text }]}>
                      {symptom.name}
                    </Text>
                    <View style={styles.symptomMeta}>
                      <Clock size={12} color={colors.textMuted} />
                      <Text style={[styles.symptomTime, { color: colors.textMuted }]}>
                        {symptom.date}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.symptomRight}>
                    <View
                      style={[
                        styles.severityBadge,
                        {
                          backgroundColor:
                            symptom.risk_level === 'low'
                              ? colors.successLight
                              : symptom.risk_level === 'moderate'
                              ? colors.warningLight
                              : colors.errorLight,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.severityText,
                          {
                            color:
                              symptom.risk_level === 'low'
                                ? colors.success
                                : symptom.risk_level === 'moderate'
                                ? colors.warning
                                : colors.error,
                          },
                        ]}
                      >
                        {symptom.severity}/10
                      </Text>
                    </View>
                    <RiskIndicator level={symptom.risk_level} showLabel={false} size="sm" />
                  </View>
                </View>

                <View style={styles.symptomTags}>
                  {symptom.symptoms.map((tag, idx) => (
                    <View
                      key={idx}
                      style={[styles.symptomTag, { backgroundColor: colors.surfaceSecondary }]}
                    >
                      <Text style={[styles.symptomTagText, { color: colors.textSecondary }]}>
                        {tag}
                      </Text>
                    </View>
                  ))}
                </View>

                <View style={[styles.aiInsightRow, { borderTopColor: colors.border }]}>
                  <Activity size={12} color={colors.primary} />
                  <Text style={[styles.aiInsightText, { color: colors.textSecondary }]}>
                    {symptom.ai_insight}
                  </Text>
                </View>
              </GlassCard>
            </TouchableOpacity>
          ))}
        </View>

        {/* Voice Capture CTA */}
        <View style={styles.section}>
          <GlassCard variant="gradient" onPress={() => router.push('/voice-check')}>
            <View style={styles.ctaContent}>
              <GlowOrb size={60} pulse color="primary" />
              <View style={styles.ctaText}>
                <Text style={[styles.ctaTitle, { color: colors.text }]}>
                  Log a New Symptom
                </Text>
                <Text style={[styles.ctaSubtitle, { color: colors.textSecondary }]}>
                  Use your voice to describe how you feel naturally
                </Text>
              </View>
              <ChevronRight size={24} color={colors.textSecondary} />
            </View>
          </GlassCard>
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
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.sm,
  },
  headerTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchSection: {
    marginTop: Spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  searchPlaceholder: {
    fontSize: FontSizes.md,
  },
  filterChips: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  quickStats: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    marginVertical: Spacing.md,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  statNumber: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    marginTop: Spacing.sm,
  },
  statLabel: {
    fontSize: FontSizes.xs,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    marginBottom: Spacing.md,
  },
  symptomCard: {
    marginBottom: Spacing.sm,
  },
  symptomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  symptomIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symptomInfo: {
    flex: 1,
  },
  symptomName: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  symptomMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  symptomTime: {
    fontSize: FontSizes.sm,
  },
  symptomRight: {
    alignItems: 'flex-end',
    gap: Spacing.xs,
  },
  severityBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  severityText: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
  },
  symptomTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  symptomTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  symptomTagText: {
    fontSize: FontSizes.xs,
  },
  aiInsightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
  },
  aiInsightText: {
    fontSize: FontSizes.sm,
    flex: 1,
  },
  ctaContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  ctaText: {
    flex: 1,
  },
  ctaTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  ctaSubtitle: {
    fontSize: FontSizes.sm,
    marginTop: 2,
  },
});
