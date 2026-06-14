import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  Plus,
  Users,
  Bell,
  MessageCircle,
  Phone,
  Heart,
  Activity,
  Calendar,
  Pill,
  AlertTriangle,
  Eye,
  Settings,
  ChevronRight,
} from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { GlassCard, HealthScoreCard, RiskIndicator, GlowOrb, AIInsightCard } from '@/components';

const familyMembers = [
  {
    id: '1',
    name: 'Grandma',
    relationship: 'Grandparent',
    healthScore: 72,
    lastCheckIn: '2 hours ago',
    medicationStatus: 'All taken',
    riskLevel: 'low' as const,
    alerts: 0,
  },
  {
    id: '2',
    name: 'Dad',
    relationship: 'Father',
    healthScore: 85,
    lastCheckIn: '5 hours ago',
    medicationStatus: 'All taken',
    riskLevel: 'low' as const,
    alerts: 1,
  },
  {
    id: '3',
    name: 'Mom',
    relationship: 'Mother',
    healthScore: 68,
    lastCheckIn: '1 day ago',
    medicationStatus: '2 missed',
    riskLevel: 'moderate' as const,
    alerts: 3,
  },
];

export default function FamilyTab() {
  const { colors } = useApp();
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={styles.header}>
        <View style={styles.headerContent}>
          <Users size={28} color={colors.primary} />
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Family Health</Text>
            <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
              Monitor your loved ones
            </Text>
          </View>
        </View>
        <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.primaryLight }]}>
          <Plus size={24} color={colors.primaryDark} />
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>
        {/* AI Insight Card */}
        <View style={styles.section}>
          <AIInsightCard
            type="warning"
            title="Attention Required"
            message="Mom has missed 2 medications this week and hasn't checked in for 24 hours. Consider reaching out to check on her well-being."
            confidence={0.95}
          />
        </View>

        {/* Family Overview Cards */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Family Members</Text>
          {familyMembers.map(member => (
            <TouchableOpacity
              key={member.id}
              style={[styles.memberCard, { backgroundColor: colors.surface }]}
            >
              <View style={styles.memberHeader}>
                <View style={[styles.avatar, { backgroundColor: colors.primaryLight }]}>
                  <Text style={[styles.avatarText, { color: colors.primaryDark }]}>
                    {member.name.charAt(0)}
                  </Text>
                </View>
                <View style={styles.memberInfo}>
                  <View style={styles.memberNameRow}>
                    <Text style={[styles.memberName, { color: colors.text }]}>{member.name}</Text>
                    {member.alerts > 0 && (
                      <View style={[styles.alertBadge, { backgroundColor: colors.error }]}>
                        <Text style={styles.alertBadgeText}>{member.alerts}</Text>
                      </View>
                    )}
                  </View>
                  <Text style={[styles.memberRelation, { color: colors.textSecondary }]}>
                    {member.relationship}
                  </Text>
                </View>
                <HealthScoreCard score={member.healthScore} size="sm" showGlow={false} />
              </View>

              <View style={[styles.memberStats, { borderTopColor: colors.border }]}>
                <View style={styles.stat}>
                  <View style={[styles.statDot, { backgroundColor: member.medicationStatus.includes('missed') ? colors.error : colors.success }]} />
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Meds</Text>
                  <Text style={[styles.statValue, { color: colors.text }]}>{member.medicationStatus}</Text>
                </View>
                <View style={styles.stat}>
                  <Activity size={14} color={colors.textMuted} />
                  <Text style={[styles.statValueSecond, { color: colors.textSecondary }]}>
                    Checked in {member.lastCheckIn}
                  </Text>
                </View>
                <RiskIndicator level={member.riskLevel} size="sm" />
              </View>

              <View style={styles.memberActions}>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.successLight }]}>
                  <Phone size={18} color={colors.success} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.primaryLight }]}>
                  <MessageCircle size={18} color={colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: colors.infoLight }]}>
                  <Eye size={18} color={colors.info} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Family Alerts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Alerts</Text>
            <TouchableOpacity>
              <Text style={[styles.markAllText, { color: colors.primary }]}>Mark All Read</Text>
            </TouchableOpacity>
          </View>
          <GlassCard>
            <View style={styles.alertItem}>
              <View style={[styles.alertIcon, { backgroundColor: colors.warningLight }]}>
                <Pill size={16} color={colors.warning} />
              </View>
              <View style={styles.alertContent}>
                <Text style={[styles.alertTitle, { color: colors.text }]}>Mom missed medication</Text>
                <Text style={[styles.alertTime, { color: colors.textMuted }]}>
                  Today, 8:00 AM
                </Text>
              </View>
            </View>
            <View style={styles.alertItem}>
              <View style={[styles.alertIcon, { backgroundColor: colors.errorLight }]}>
                <AlertTriangle size={16} color={colors.error} />
              </View>
              <View style={styles.alertContent}>
                <Text style={[styles.alertTitle, { color: colors.text }]}>Mom hasn't checked in</Text>
                <Text style={[styles.alertTime, { color: colors.textMuted }]}>Last check-in: 1 day ago</Text>
              </View>
            </View>
            <View style={styles.alertItem}>
              <View style={[styles.alertIcon, { backgroundColor: colors.successLight }]}>
                <Heart size={16} color={colors.success} />
              </View>
              <View style={styles.alertContent}>
                <Text style={[styles.alertTitle, { color: colors.text }]}>Grandma completed check-in</Text>
                <Text style={[styles.alertTime, { color: colors.textMuted }]}>2 hours ago</Text>
              </View>
            </View>
          </GlassCard>
        </View>

        {/* Add Family Member CTA */}
        <View style={styles.section}>
          <TouchableOpacity style={[styles.addMemberCard, { borderColor: colors.primary }]}>
            <View style={[styles.addIconBg, { backgroundColor: colors.primaryLight }]}>
              <Plus size={28} color={colors.primary} />
            </View>
            <View style={styles.addMemberContent}>
              <Text style={[styles.addMemberTitle, { color: colors.text }]}>
                Add Family Member
              </Text>
              <Text style={[styles.addMemberDesc, { color: colors.textSecondary }]}>
                Invite family members to get notified about their health
              </Text>
            </View>
            <ChevronRight size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Caregiver Tools */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Caregiver Tools</Text>
          <View style={styles.toolGrid}>
            <GlassCard style={styles.toolCard}>
              <Calendar size={24} color={colors.primary} />
              <Text style={[styles.toolName, { color: colors.text }]}>Appointments</Text>
              <Text style={[styles.toolCount, { color: colors.textSecondary }]}>3 upcoming</Text>
            </GlassCard>
            <GlassCard style={styles.toolCard}>
              <Pill size={24} color={colors.success} />
              <Text style={[styles.toolName, { color: colors.text }]}>Medications</Text>
              <Text style={[styles.toolCount, { color: colors.textSecondary }]}>5 active</Text>
            </GlassCard>
            <GlassCard style={styles.toolCard}>
              <Bell size={24} color={colors.warning} />
              <Text style={[styles.toolName, { color: colors.text }]}>Reminders</Text>
              <Text style={[styles.toolCount, { color: colors.textSecondary }]}>8 set</Text>
            </GlassCard>
            <GlassCard style={styles.toolCard}>
              <Eye size={24} color={colors.info} />
              <Text style={[styles.toolName, { color: colors.text }]}>Reports</Text>
              <Text style={[styles.toolCount, { color: colors.textSecondary }]}>View all</Text>
            </GlassCard>
          </View>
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
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
  },
  headerSubtitle: {
    fontSize: FontSizes.sm,
    marginTop: 2,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingBottom: 20,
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
  markAllText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  memberCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  memberHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
  },
  memberInfo: {
    flex: 1,
  },
  memberNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  memberName: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
  },
  alertBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  alertBadgeText: {
    color: '#FFFFFF',
    fontSize: FontSizes.xs,
    fontWeight: '700',
  },
  memberRelation: {
    fontSize: FontSizes.sm,
    marginTop: 2,
  },
  memberStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.md,
    marginTop: Spacing.md,
    borderTopWidth: 1,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statLabel: {
    fontSize: FontSizes.xs,
  },
  statValue: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    marginLeft: Spacing.xs,
  },
  statValueSecond: {
    fontSize: FontSizes.sm,
  },
  memberActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  alertIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: FontSizes.md,
    fontWeight: '500',
  },
  alertTime: {
    fontSize: FontSizes.sm,
    marginTop: 2,
  },
  addMemberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  addIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addMemberContent: {
    flex: 1,
  },
  addMemberTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  addMemberDesc: {
    fontSize: FontSizes.sm,
    marginTop: 2,
  },
  toolGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  toolCard: {
    width: '48%',
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  toolName: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    marginTop: Spacing.sm,
  },
  toolCount: {
    fontSize: FontSizes.xs,
    marginTop: 2,
  },
});
