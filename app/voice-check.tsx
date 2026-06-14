import React from 'react';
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
  Share2,
  Activity,
  Heart,
  AlertTriangle,
  Check,
  FileText,
  QrCode,
} from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes, RiskLevel, RISK_LEVELS } from '@/constants/theme';
import {
  GlassCard,
  HealthScoreCard,
  RiskGauge,
  AIInsightCard,
  PatternCard,
} from '@/components';

export default function SymptomAnalysisScreen() {
  const { colors } = useApp();
  const router = useRouter();

  const riskLevel: RiskLevel = 'moderate';
  const severityScore = 45;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <SafeAreaView edges={['top']} style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <X size={24} color={colors.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Symptom Analysis
        </Text>

        <TouchableOpacity style={styles.shareButton}>
          <Share2 size={24} color={colors.primary} />
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Risk Assessment */}
        <View style={styles.riskCardSection}>
          <View
            style={[
              styles.riskGradient,
              {
                backgroundColor:
                  riskLevel === 'low'
                    ? colors.success
                    : riskLevel === 'moderate'
                    ? colors.warning
                    : colors.error,
              },
            ]}
          >
            <View style={styles.riskCardHeader}>
              <AlertTriangle
                size={32}
                color={
                  riskLevel === 'low'
                    ? colors.success
                    : riskLevel === 'moderate'
                    ? colors.warning
                    : colors.error
                }
              />

              <Text style={styles.riskLabel}>
                {RISK_LEVELS[riskLevel].label}
              </Text>
            </View>

            <Text style={styles.riskCardTitle}>
              Symptom Analysis Complete
            </Text>

            <Text style={styles.riskCardSubtitle}>
              Based on your input, we recommend consulting a doctor within 48 hours.
            </Text>
          </View>
        </View>

        {/* Health Score */}
        <View style={styles.section}>
          <View style={styles.scoresRow}>
            <HealthScoreCard score={65} label="Current" size="md" />

            <View style={styles.scoresRight}>
              <RiskGauge score={severityScore} label="Risk Level" />

              <View style={styles.statusRow}>
                <View style={[styles.statusDot, { backgroundColor: colors.warning }]} />
                <Text style={[styles.statusText, { color: colors.textSecondary }]}>
                  Monitoring Required
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Body Systems */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Body Systems Affected
          </Text>

          <View style={styles.systemTags}>
            {['Nervous System', 'Cardiovascular', 'Musculoskeletal'].map((system) => (
              <View
                key={system}
                style={[styles.systemTag, { backgroundColor: colors.surfaceSecondary }]}
              >
                <Activity size={14} color={colors.text} />
                <Text style={[styles.systemTagText, { color: colors.text }]}>
                  {system}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* AI Insight */}
        <View style={styles.section}>
          <AIInsightCard
            type="warning"
            title="Elevated Risk Detected"
            message="Symptoms suggest possible vascular involvement. Morning headaches + dizziness may indicate blood pressure fluctuations."
            confidence={0.75}
          />
        </View>

        {/* Symptoms */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Extracted Symptoms
          </Text>

          <GlassCard>
            <View style={styles.extractedItem}>
              <View style={[styles.extractedIcon, { backgroundColor: colors.primaryLight }]}>
                <Activity size={16} color={colors.primary} />
              </View>
              <View style={styles.extractedContent}>
                <Text style={[styles.extractedTitle, { color: colors.text }]}>
                  Headache
                </Text>
                <Text style={[styles.extractedDesc, { color: colors.textSecondary }]}>
                  Morning onset, severity 6/10
                </Text>
              </View>
            </View>

            <View style={styles.extractedItem}>
              <View style={[styles.extractedIcon, { backgroundColor: colors.warningLight }]}>
                <Heart size={16} color={colors.warning} />
              </View>
              <View style={styles.extractedContent}>
                <Text style={[styles.extractedTitle, { color: colors.text }]}>
                  Dizziness
                </Text>
                <Text style={[styles.extractedDesc, { color: colors.textSecondary }]}>
                  Triggered by standing quickly
                </Text>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* Patterns */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Discovered Patterns
          </Text>

          <PatternCard
            pattern="Sleep-Headache Correlation"
            correlation={0.78}
            description="Headaches occur more when sleep is under 6 hours."
          />

          <PatternCard
            pattern="Medication Timing"
            correlation={0.65}
            description="Symptoms increase when medication is missed or delayed."
          />
        </View>

        {/* Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Recommended Actions
          </Text>

          {[
            {
              icon: <FileText size={20} color={colors.primary} />,
              title: 'Generate Doctor Report',
              subtitle: 'Create full health summary',
            },
            {
              icon: <Check size={20} color={colors.success} />,
              title: 'Schedule Appointment',
              subtitle: 'Book doctor visit within 48h',
            },
            {
              icon: <Activity size={20} color={colors.warning} />,
              title: 'Monitor Blood Pressure',
              subtitle: 'Twice daily tracking',
            },
          ].map((a, i) => (
            <TouchableOpacity key={i} style={styles.actionCard}>
              <GlassCard>
                <View style={styles.actionContent}>
                  <View style={[styles.actionIconBg, { backgroundColor: colors.surfaceSecondary }]}>
                    {a.icon}
                  </View>

                  <View style={styles.actionText}>
                    <Text style={[styles.actionTitle, { color: colors.text }]}>
                      {a.title}
                    </Text>
                    <Text style={[styles.actionSubtitle, { color: colors.textSecondary }]}>
                      {a.subtitle}
                    </Text>
                  </View>
                </View>
              </GlassCard>
            </TouchableOpacity>
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/doctor-report')}
          >
            <FileText size={20} color="#fff" />
            <Text style={styles.primaryButtonText}>
              Generate Doctor Report
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.secondaryButton, { borderColor: colors.border }]}>
            <QrCode size={20} color={colors.primary} />
            <Text style={[styles.secondaryButtonText, { color: colors.primary }]}>
              Share via QR
            </Text>
          </TouchableOpacity>
        </View>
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

  shareButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  content: {
    paddingBottom: 100,
    paddingHorizontal: Spacing.lg,
  },

  riskCardSection: {
    marginBottom: Spacing.lg,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },

  riskGradient: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },

  riskCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },

  riskLabel: {
    color: '#fff',
    fontSize: FontSizes.lg,
    fontWeight: '700',
  },

  riskCardTitle: {
    color: '#fff',
    fontSize: FontSizes.xxl,
    fontWeight: '700',
  },

  riskCardSubtitle: {
    color: '#fff',
    opacity: 0.9,
    marginTop: Spacing.sm,
  },

  section: { marginBottom: Spacing.lg },

  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    marginBottom: Spacing.md,
  },

  scoresRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  scoresRight: {
    flex: 1,
    marginLeft: Spacing.lg,
    gap: Spacing.md,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  statusText: {
    fontSize: FontSizes.sm,
  },

  systemTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },

  systemTag: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: BorderRadius.full,
    gap: Spacing.sm,
  },

  systemTagText: {
    fontSize: FontSizes.sm,
  },

  extractedItem: {
    flexDirection: 'row',
    marginVertical: Spacing.sm,
    gap: Spacing.md,
  },

  extractedIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  extractedTitle: { fontWeight: '600' },

  extractedDesc: { fontSize: FontSizes.sm },

  actionCard: { marginBottom: Spacing.sm },

  actionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },

  actionIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionText: { flex: 1 },

  actionTitle: { fontWeight: '600' },

  actionSubtitle: { fontSize: FontSizes.sm },

  actionButtons: {
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },

  primaryButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    gap: Spacing.sm,
  },

  primaryButtonText: {
    color: '#fff',
    fontWeight: '600',
  },

  secondaryButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: Spacing.sm,
  },

  secondaryButtonText: {
    fontWeight: '600',
  },
});