import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: string;
}

export function StatCard({ icon, title, value, subtitle, color }: StatCardProps) {
  const { colors } = useApp();
  const accentColor = color || colors.primary;

  return (
    <View style={[styles.statContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={[styles.statIconBg, { backgroundColor: `${accentColor}20` }]}>
        {icon}
      </View>
      <Text style={[styles.statTitle, { color: colors.textSecondary }]}>{title}</Text>
      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
      {subtitle && <Text style={[styles.statSubtitle, { color: accentColor }]}>{subtitle}</Text>}
    </View>
  );
}

interface StreakCardProps {
  streakType: string;
  currentStreak: number;
  longestStreak: number;
}

export function StreakCard({ streakType, currentStreak, longestStreak }: StreakCardProps) {
  const { colors } = useApp();
  const isActive = currentStreak > 0;

  return (
    <View style={[styles.streakContainer, { borderColor: isActive ? colors.success : colors.border }]}>
      <LinearGradient
        colors={isActive ? [colors.successLight, colors.success] : [colors.surfaceSecondary, colors.surfaceSecondary]}
        style={styles.streakGradient}
      >
        <Text style={[styles.streakType, { color: colors.text }]}>{streakType} Streak</Text>
        <Text style={[styles.streakCount, { color: isActive ? '#FFFFFF' : colors.text }]}>
          {currentStreak}
        </Text>
        <Text style={[styles.streakDays, { color: isActive ? 'rgba(255,255,255,0.8)' : colors.textSecondary }]}>days</Text>
        <Text style={[styles.streakLongest, { color: colors.surfaceSecondary }]}>
          Best: {longestStreak}
        </Text>
      </LinearGradient>
    </View>
  );
}

interface AchievementBadgeProps {
  type: string;
  title: string;
  earned: boolean;
  earnedAt?: string;
}

export function AchievementBadge({ type, title, earned, earnedAt }: AchievementBadgeProps) {
  const { colors } = useApp();

  return (
    <View style={[styles.badgeContainer, { opacity: earned ? 1 : 0.5 }]}>
      <View style={[styles.badgeCircle, { backgroundColor: earned ? colors.accent : colors.surfaceSecondary }]}>
        <Text style={styles.badgeEmoji}>
          {getBadgeEmoji(type, earned)}
        </Text>
      </View>
      <Text style={[styles.badgeTitle, { color: colors.text }]}>{title}</Text>
      {earned && earnedAt && (
        <Text style={[styles.badgeDate, { color: colors.textMuted }]}>{earnedAt}</Text>
      )}
    </View>
  );
}

function getBadgeEmoji(type: string, earned: boolean): string {
  if (!earned) return '🔒';
  switch (type) {
    case 'first_checkin': return '🌟';
    case 'streak_7': return '🔥';
    case 'streak_30': return '💎';
    case 'medication_all': return '💊';
    case 'family_connected': return '👨‍👩‍👧‍👦';
    case 'first_symptom': return '🩺';
    default: return '🏆';
  }
}

const styles = StyleSheet.create({
  statContainer: {
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    padding: Spacing.md,
    alignItems: 'center',
    minWidth: 100,
  },
  statIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  statTitle: {
    fontSize: FontSizes.xs,
    marginBottom: 4,
  },
  statValue: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
  },
  statSubtitle: {
    fontSize: FontSizes.xs,
    marginTop: 2,
  },
  streakContainer: {
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    overflow: 'hidden',
    width: 100,
  },
  streakGradient: {
    padding: Spacing.md,
    alignItems: 'center',
  },
  streakType: {
    fontSize: FontSizes.xs,
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  streakCount: {
    fontSize: FontSizes.xxl,
    fontWeight: '800',
  },
  streakDays: {
    fontSize: FontSizes.sm,
    marginTop: -4,
  },
  streakLongest: {
    fontSize: FontSizes.xs,
    marginTop: Spacing.sm,
  },
  badgeContainer: {
    alignItems: 'center',
    width: 80,
  },
  badgeCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  badgeEmoji: {
    fontSize: 24,
  },
  badgeTitle: {
    fontSize: FontSizes.xs,
    fontWeight: '500',
    textAlign: 'center',
  },
  badgeDate: {
    fontSize: 10,
    marginTop: 2,
  },
});
