import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  User,
  Globe,
  Bell,
  Moon,
  Shield,
  Users,
  Heart,
  Download,
  HelpCircle,
  Settings,
  ChevronRight,
  LogOut,
  Activity,
  Pill,
  Calendar,
  Award,
} from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes, SUPPORTED_LANGUAGES } from '@/constants/theme';
import { GlassCard, HealthScoreCard, AchievementBadge, StreakCard } from '@/components';

export default function ProfileTab() {
  const { colors, theme, toggleTheme, language, setLanguage } = useApp();
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);
  const [darkMode, setDarkMode] = useState(theme === 'dark');

  const achievements = [
    { type: 'first_checkin', title: 'First Check-in', earned: true, earnedAt: 'Jun 1' },
    { type: 'streak_7', title: '7 Day Streak', earned: true, earnedAt: 'Jun 8' },
    { type: 'medication_all', title: 'Perfect Meds', earned: true, earnedAt: 'Jun 10' },
    { type: 'streak_30', title: '30 Day Streak', earned: false },
    { type: 'family_connected', title: 'Family Care', earned: true, earnedAt: 'Jun 5' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
        <TouchableOpacity>
          <Settings size={24} color={colors.text} />
        </TouchableOpacity>
      </SafeAreaView>

      <ScrollView contentContainerStyle={styles.content}>
        {/* User Card */}
        <View style={styles.userSection}>
          <GlassCard variant="gradient">
            <View style={styles.userHeader}>
              <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                <Text style={styles.avatarText}>P</Text>
              </View>
              <View style={styles.userInfo}>
                <Text style={[styles.userName, { color: colors.text }]}>Priya Sharma</Text>
                <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
                  priya.sharma@email.com
                </Text>
                <TouchableOpacity style={[styles.editBtn, { borderColor: colors.primary }]}>
                  <Text style={[styles.editBtnText, { color: colors.primary }]}>Edit Profile</Text>
                </TouchableOpacity>
              </View>
              <HealthScoreCard score={78} size="sm" />
            </View>
          </GlassCard>
        </View>

        {/* Streaks */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Progress</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <StreakCard streakType="Check-in" currentStreak={12} longestStreak={30} />
            <StreakCard streakType="Medication" currentStreak={7} longestStreak={15} />
            <StreakCard streakType="Health" currentStreak={5} longestStreak={21} />
          </ScrollView>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Achievements</Text>
          <View style={styles.achievementGrid}>
            {achievements.map((achievement, idx) => (
              <AchievementBadge
                key={idx}
                type={achievement.type}
                title={achievement.title}
                earned={achievement.earned}
                earnedAt={achievement.earnedAt}
              />
            ))}
          </View>
        </View>

        {/* Health Summary */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Health Summary</Text>
          <View style={styles.summaryGrid}>
            <GlassCard style={styles.summaryItem}>
              <Activity size={20} color={colors.primary} />
              <Text style={[styles.summaryValue, { color: colors.text }]}>24</Text>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Symptoms Logged</Text>
            </GlassCard>
            <GlassCard style={styles.summaryItem}>
              <Pill size={20} color={colors.success} />
              <Text style={[styles.summaryValue, { color: colors.text }]}>92%</Text>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Med Adherence</Text>
            </GlassCard>
            <GlassCard style={styles.summaryItem}>
              <Calendar size={20} color={colors.info} />
              <Text style={[styles.summaryValue, { color: colors.text }]}>15</Text>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Check-ins</Text>
            </GlassCard>
            <GlassCard style={styles.summaryItem}>
              <Award size={20} color={colors.warning} />
              <Text style={[styles.summaryValue, { color: colors.text }]}>5</Text>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Reports Generated</Text>
            </GlassCard>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Settings</Text>
          <GlassCard>
            <TouchableOpacity
              style={[styles.settingItem, { borderBottomColor: colors.border }]}
              onPress={() => setShowLanguagePicker(!showLanguagePicker)}
            >
              <View style={styles.settingLeft}>
                <Globe size={20} color={colors.primary} />
                <Text style={[styles.settingLabel, { color: colors.text }]}>Language</Text>
              </View>
              <View style={styles.settingRight}>
                <Text style={[styles.settingValue, { color: colors.textSecondary }]}>
                  {SUPPORTED_LANGUAGES.find(l => l.code === language)?.nativeName || 'English'}
                </Text>
                <ChevronRight size={18} color={colors.textMuted} />
              </View>
            </TouchableOpacity>

            {showLanguagePicker && (
              <View style={styles.languagePicker}>
                {SUPPORTED_LANGUAGES.map(lang => (
                  <TouchableOpacity
                    key={lang.code}
                    style={[
                      styles.langOption,
                      { backgroundColor: language === lang.code ? colors.primaryLight : colors.surfaceSecondary },
                    ]}
                    onPress={() => setLanguage(lang.code)}
                  >
                    <Text style={[styles.langName, { color: language === lang.code ? colors.primaryDark : colors.text }]}>
                      {lang.nativeName}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
              <View style={styles.settingLeft}>
                <Moon size={20} color={colors.warning} />
                <Text style={[styles.settingLabel, { color: colors.text }]}>Dark Mode</Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={(value) => { setDarkMode(value); toggleTheme(); }}
                trackColor={{ false: colors.surfaceSecondary, true: colors.primary }}
              />
            </View>

            <View style={[styles.settingItem, { borderBottomColor: colors.border }]}>
              <View style={styles.settingLeft}>
                <Bell size={20} color={colors.success} />
                <Text style={[styles.settingLabel, { color: colors.text }]}>Notifications</Text>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: colors.surfaceSecondary, true: colors.primary }}
              />
            </View>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Users size={20} color={colors.info} />
                <Text style={[styles.settingLabel, { color: colors.text }]}>Family Members</Text>
              </View>
              <View style={styles.settingRight}>
                <Text style={[styles.settingValue, { color: colors.textSecondary }]}>3</Text>
                <ChevronRight size={18} color={colors.textMuted} />
              </View>
            </TouchableOpacity>
          </GlassCard>
        </View>

        {/* Additional Options */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>More</Text>
          <GlassCard>
            <TouchableOpacity style={[styles.moreItem, { borderBottomColor: colors.border }]}>
              <Shield size={20} color={colors.success} />
              <Text style={[styles.moreLabel, { color: colors.text }]}>Privacy & Security</Text>
              <ChevronRight size={18} color={colors.textMuted} />
            </TouchableOpacity>

            <TouchableOpacity style={[styles.moreItem, { borderBottomColor: colors.border }]}>
              <Download size={20} color={colors.primary} />
              <Text style={[styles.moreLabel, { color: colors.text }]}>Export Health Data</Text>
              <ChevronRight size={18} color={colors.textMuted} />
            </TouchableOpacity>

            <TouchableOpacity style={[styles.moreItem, { borderBottomColor: colors.border }]}>
              <HelpCircle size={20} color={colors.warning} />
              <Text style={[styles.moreLabel, { color: colors.text }]}>Help & Support</Text>
              <ChevronRight size={18} color={colors.textMuted} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.moreItem}>
              <Heart size={20} color={colors.error} />
              <Text style={[styles.moreLabel, { color: colors.text }]}>About CareChain</Text>
              <ChevronRight size={18} color={colors.textMuted} />
            </TouchableOpacity>
          </GlassCard>
        </View>

        {/* Logout */}
        <View style={styles.section}>
          <TouchableOpacity style={[styles.logoutBtn, { borderColor: colors.error }]}>
            <LogOut size={20} color={colors.error} />
            <Text style={[styles.logoutText, { color: colors.error }]}>Log Out</Text>
          </TouchableOpacity>
        </View>

        {/* Version */}
        <Text style={[styles.version, { color: colors.textMuted }]}>CareChain v1.0.0</Text>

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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
  },
  content: {
    paddingBottom: 20,
  },
  userSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
  },
  userEmail: {
    fontSize: FontSizes.sm,
    marginTop: 2,
  },
  editBtn: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  editBtnText: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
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
  achievementGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    justifyContent: 'space-between',
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  summaryItem: {
    width: '48%',
    padding: Spacing.md,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    marginTop: Spacing.sm,
  },
  summaryLabel: {
    fontSize: FontSizes.xs,
    marginTop: 2,
    textAlign: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  settingLabel: {
    fontSize: FontSizes.md,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  settingValue: {
    fontSize: FontSizes.sm,
  },
  languagePicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    marginTop: Spacing.sm,
  },
  langOption: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  langName: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
  },
  moreItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    gap: Spacing.md,
  },
  moreLabel: {
    flex: 1,
    fontSize: FontSizes.md,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  logoutText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  version: {
    textAlign: 'center',
    fontSize: FontSizes.sm,
    marginTop: Spacing.lg,
  },
});
