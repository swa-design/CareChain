import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { RISK_LEVELS, RiskLevel } from '@/constants/theme';

interface RiskIndicatorProps {
  level: RiskLevel;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function RiskIndicator({ level, showLabel = true, size = 'md' }: RiskIndicatorProps) {
  const { colors } = useApp();
  const riskConfig = RISK_LEVELS[level];

  const sizeConfig = {
    sm: { dot: 8, spacing: 2 },
    md: { dot: 10, spacing: 4 },
    lg: { dot: 12, spacing: 6 },
  };

  const config = sizeConfig[size];

  return (
    <View style={styles.container}>
      <View style={[styles.dot, { width: config.dot, height: config.dot, backgroundColor: riskConfig.color }]} />
      {showLabel && (
        <Text style={[styles.label, { color: riskConfig.color, fontSize: size === 'sm' ? FontSizes.xs : FontSizes.sm }]}>
          {riskConfig.label}
        </Text>
      )}
    </View>
  );
}

interface RiskGaugeProps {
  score: number;
  label?: string;
}

export function RiskGauge({ score, label }: RiskGaugeProps) {
  const { colors } = useApp();

  const getLevel = (): RiskLevel => {
    if (score <= 25) return 'low';
    if (score <= 50) return 'moderate';
    if (score <= 75) return 'high';
    return 'critical';
  };

  const level = getLevel();
  const riskConfig = RISK_LEVELS[level];

  return (
    <View style={styles.gaugeContainer}>
      <View style={styles.gaugeWrapper}>
        <View style={[styles.gaugeBackground, { backgroundColor: colors.surfaceSecondary }]} />
        <View style={[styles.gaugeFill, { width: `${score}%`, backgroundColor: riskConfig.color }]} />
      </View>
      <View style={styles.gaugeLabels}>
        <Text style={[styles.gaugeLabel, { color: colors.textSecondary }]}>{label || 'Risk Score'}</Text>
        <View style={styles.gaugeValueRow}>
          <Text style={[styles.gaugeValue, { color: riskConfig.color }]}>{score}%</Text>
          <RiskIndicator level={level} size="sm" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dot: {
    borderRadius: 100,
  },
  label: {
    fontWeight: '600',
  },
  gaugeContainer: {
    gap: Spacing.sm,
  },
  gaugeWrapper: {
    height: 8,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  gaugeBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  gaugeFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  gaugeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gaugeLabel: {
    fontSize: FontSizes.sm,
  },
  gaugeValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  gaugeValue: {
    fontSize: FontSizes.md,
    fontWeight: '700',
  },
});
