import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';

interface AIInsightCardProps {
  type: 'info' | 'warning' | 'success' | 'trend' | 'pattern';
  title: string;
  message: string;
  confidence?: number;
}

export function AIInsightCard({ type, title, message, confidence }: AIInsightCardProps) {
  const { colors } = useApp();

  const typeConfig = {
    info: { bg: colors.infoLight, accent: colors.info },
    warning: { bg: colors.warningLight, accent: colors.warning },
    success: { bg: colors.successLight, accent: colors.success },
    trend: { bg: colors.infoLight, accent: colors.info },
    pattern: { bg: colors.primaryLight, accent: colors.primary },
  };

  const config = typeConfig[type];

  return (
    <View style={[styles.container, { backgroundColor: config.bg, borderColor: config.accent }]}>
      <View style={[styles.accentBar, { backgroundColor: config.accent }]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.aiTag, { color: config.accent }]}>AI Insight</Text>
          {confidence !== undefined && (
            <Text style={[styles.confidence, { color: colors.textMuted }]}>{Math.round(confidence * 100)}% confident</Text>
          )}
        </View>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
      </View>
    </View>
  );
}

interface PatternCardProps {
  pattern: string;
  correlation: number;
  description: string;
}

export function PatternCard({ pattern, correlation, description }: PatternCardProps) {
  const { colors } = useApp();

  return (
    <View style={[styles.patternContainer, { borderColor: colors.border }]}>
      <View style={styles.patternHeader}>
        <Text style={[styles.patternTitle, { color: colors.text }]}>{pattern}</Text>
        <View style={[styles.correlationBadge, { backgroundColor: colors.primaryLight }]}>
          <Text style={[styles.correlationText, { color: colors.primaryDark }]}>{Math.round(correlation * 100)}%</Text>
        </View>
      </View>
      <Text style={[styles.patternDescription, { color: colors.textSecondary }]}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  accentBar: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  aiTag: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  confidence: {
    fontSize: FontSizes.xs,
  },
  title: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  message: {
    fontSize: FontSizes.sm,
    lineHeight: FontSizes.sm * 1.4,
  },
  patternContainer: {
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  patternHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  patternTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    flex: 1,
  },
  correlationBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  correlationText: {
    fontSize: FontSizes.xs,
    fontWeight: '700',
  },
  patternDescription: {
    fontSize: FontSizes.sm,
    lineHeight: FontSizes.sm * 1.4,
  },
});
