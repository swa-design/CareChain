import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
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
import { Spacing, BorderRadius, FontSizes, RiskLevel } from '@/constants/theme';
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

  const getRiskColors = () => {
    if (riskLevel === 'low') return [colors.successLight, colors.success];
    if (riskLevel === 'moderate') return [colors.warningLight, colors.warning];
    return [colors.errorLight, colors.error];
  };

  const getRiskIconColor = () => {
    if (riskLevel === 'low') return colors.success;
    if (riskLevel === 'moderate') return colors.warning;
    return colors.error;
  };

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
        {/* Risk Card */}
        <View style={styles.riskCardSection}>
          <LinearGradient colors={getRiskColors()} style={styles.riskGradient}>
            <View style={styles.riskCardHeader}>
              <AlertTriangle size={32} color={getRiskIconColor()} />

              <Text style={styles.riskLabel}>
                {riskLevel.toUpperCase()} RISK
              </Text>
            </View>

            <Text style={styles.riskCardTitle}>
              Symptom Analysis Complete
            </Text>

            <Text style={styles.riskCardSubtitle}>
              Consultation recommended within 48 hours.
            </Text>
          </LinearGradient>
        </View>

        {/* Health Score */}
        <View style={styles.section}>
          <View style={styles.scoresRow}>
            <HealthScoreCard score={65} label="Current" size="md" />
            <View style={styles.scoresRight}>
              <RiskGauge score={severityScore} label="Risk Level" />
            </View>
          </View>
        </View>

        {/* Systems */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Body Systems Affected
          </Text>

          <View style={styles.systemTags}>
            {['Nervous', 'Cardiovascular', 'Musculoskeletal'].map((system) => (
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
            message="Symptoms suggest possible blood pressure fluctuation."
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
              <Activity size={16} color={colors.primary} />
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
              <Heart size={16} color={colors.warning} />
              <View style={styles.extractedContent}>
                <Text style={[styles.extractedTitle, { color: colors.text }]}>
                  Dizziness
                </Text>
                <Text style={[styles.extractedDesc, { color: colors.textSecondary }]}>
                  Occasional on standing
                </Text>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* Patterns */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Patterns
          </Text>

          <PatternCard
            pattern="Sleep Correlation"
            correlation={0.78}
            description="Symptoms linked with poor sleep."
          />
        </View>

        {/* Actions */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.primaryButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/doctor-report')}
          >
            <FileText size={20} color="#fff" />
            <Text style={styles.primaryButtonText}>Generate Report</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.secondaryButton, { borderColor: colors.border }]}>
            <QrCode size={20} color={colors.primary} />
            <Text style={[styles.secondaryButtonText, { color: colors.primary }]}>
              Share QR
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
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    padding: Spacing.lg,
    paddingBottom: 100,
  },

  riskCardSection: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },

  riskGradient: {
    padding: Spacing.lg,
  },

  riskCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },

  riskLabel: {
    color: '#fff',
    fontSize: FontSizes.lg,
    fontWeight: '700',
  },

  riskCardTitle: {
    color: '#fff',
    fontSize: FontSizes.xl,
    fontWeight: '700',
    marginTop: Spacing.sm,
  },

  riskCardSubtitle: {
    color: '#fff',
    marginTop: Spacing.sm,
  },

  section: {
    marginTop: Spacing.lg,
  },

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
    gap: Spacing.md,
    marginVertical: Spacing.sm,
    alignItems: 'center',
  },

  extractedContent: {
    flex: 1,
  },

  extractedTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },

  extractedDesc: {
    fontSize: FontSizes.sm,
    marginTop: 2,
  },

  actionButtons: {
    marginTop: Spacing.lg,
    gap: Spacing.sm,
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