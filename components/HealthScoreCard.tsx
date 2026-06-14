import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';

interface HealthScoreCardProps {
  score: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  showGlow?: boolean;
}

export function HealthScoreCard({ score, label = 'Health Score', size = 'md', showGlow = true }: HealthScoreCardProps) {
  const { colors } = useApp();

  const getScoreColor = () => {
    if (score >= 80) return colors.success;
    if (score >= 60) return colors.warning;
    return colors.error;
  };

  const sizeConfig = {
    sm: { width: 80, height: 80, strokeWidth: 6, fontSize: 20 },
    md: { width: 120, height: 120, strokeWidth: 8, fontSize: 32 },
    lg: { width: 160, height: 160, strokeWidth: 10, fontSize: 44 },
  };

  const config = sizeConfig[size];
  const radius = (Math.min(config.width, config.height) - config.strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const progress = (score / 100) * circumference;
  const scoreColor = getScoreColor();

  return (
    <View style={[styles.container, { width: config.width }]}>
      <View style={[styles.circleContainer, { width: config.width, height: config.height }]}>
        <View style={[styles.backgroundCircle, { width: config.width, height: config.height, borderRadius: config.width / 2 }]} />
        {showGlow && (
          <View style={[styles.glowCircle, { width: config.width * 1.2, height: config.height * 1.2, borderRadius: config.width * 0.6, backgroundColor: scoreColor, opacity: 0.15 }]} />
        )}
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={[styles.innerCircle, { width: config.width - 16, height: config.height - 16, borderRadius: (config.width - 16) / 2 }]}
        >
          <Text style={[styles.scoreText, { fontSize: config.fontSize, color: scoreColor }]}>{score}</Text>
          <Text style={[styles.scoreLabelSmall, { color: colors.textSecondary }]}>{label}</Text>
        </LinearGradient>
      </View>
      <Text style={[styles.scoreLabel, { color: colors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  circleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  backgroundCircle: {
    position: 'absolute',
    borderWidth: 4,
    borderColor: 'rgba(200, 200, 200, 0.2)',
  },
  glowCircle: {
    position: 'absolute',
  },
  innerCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    fontWeight: '700',
  },
  scoreLabelSmall: {
    fontSize: FontSizes.xs,
    marginTop: 2,
  },
  scoreLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
});
