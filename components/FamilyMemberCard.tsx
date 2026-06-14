import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { Profile } from '@/types/database';
import { HealthScoreCard } from './HealthScoreCard';
import { RiskIndicator } from './RiskIndicator';

interface FamilyMemberCardProps {
  member: Profile & { health_score: number; last_checkin: string; medication_status: string; risk_level: 'low' | 'moderate' | 'high' | 'critical' };
  onPress?: () => void;
}

export function FamilyMemberCard({ member, onPress }: FamilyMemberCardProps) {
  const { colors } = useApp();

  const getMedicationStatusColor = () => {
    switch (member.medication_status) {
      case 'taken': return colors.success;
      case 'pending': return colors.warning;
      case 'missed': return colors.error;
      default: return colors.textMuted;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          {member.profile_image_url ? (
            <Image source={{ uri: member.profile_image_url }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatarPlaceholder, { backgroundColor: colors.primary }]}>
              <Text style={styles.avatarText}>{member.full_name?.charAt(0) || 'U'}</Text>
            </View>
          )}
        </View>
        <View style={styles.memberInfo}>
          <Text style={[styles.name, { color: colors.text }]}>{member.full_name || 'Unknown'}</Text>
          <Text style={[styles.lastCheckIn, { color: colors.textSecondary }]}>Last check-in: {member.last_checkin}</Text>
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, { backgroundColor: getMedicationStatusColor() }]} />
            <Text style={[styles.statusText, { color: colors.textSecondary }]}>{member.medication_status}</Text>
          </View>
        </View>
        <HealthScoreCard score={member.health_score} size="sm" showGlow={false} />
      </View>
      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <RiskIndicator level={member.risk_level} size="sm" />
        <Text style={[styles.viewDetails, { color: colors.primary }]}>View Details</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  avatarContainer: {
    width: 56,
    height: 56,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  memberInfo: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
  },
  lastCheckIn: {
    fontSize: FontSizes.sm,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: FontSizes.sm,
    textTransform: 'capitalize',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
  },
  viewDetails: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
});
