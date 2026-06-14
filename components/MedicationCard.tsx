import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Pill, Clock, Check, AlertCircle } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { Medication } from '@/types/database';

interface MedicationCardProps {
  medication: Medication;
  isTaken?: boolean;
  onPress?: () => void;
  showStatus?: boolean;
}

export function MedicationCard({ medication, isTaken, onPress, showStatus = true }: MedicationCardProps) {
  const { colors } = useApp();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={[styles.iconContainer, { backgroundColor: colors.primaryLight }]}>
          <Pill size={20} color={colors.primary} />
        </View>
        <View style={styles.content}>
          <Text style={[styles.name, { color: colors.text }]}>{medication.name}</Text>
          <View style={styles.details}>
            {medication.dosage && (
              <Text style={[styles.dosage, { color: colors.textSecondary }]}>{medication.dosage}</Text>
            )}
            {medication.frequency && (
              <View style={styles.frequencyRow}>
                <Clock size={12} color={colors.textMuted} />
                <Text style={[styles.frequency, { color: colors.textMuted }]}>{medication.frequency}</Text>
              </View>
            )}
          </View>
        </View>
        {showStatus && (
          <View style={[styles.statusBadge, { backgroundColor: isTaken ? colors.successLight : colors.warningLight }]}>
            {isTaken ? (
              <Check size={16} color={colors.success} />
            ) : (
              <AlertCircle size={16} color={colors.warning} />
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

interface MedicationReminderProps {
  medicationName: string;
  dosage: string;
  scheduledTime: string;
  onTake: () => void;
  onSkip: () => void;
}

export function MedicationReminder({ medicationName, dosage, scheduledTime, onTake, onSkip }: MedicationReminderProps) {
  const { colors } = useApp();

  return (
    <View style={[styles.reminderContainer, { backgroundColor: colors.surface, borderColor: colors.primary }]}>
      <View style={styles.reminderHeader}>
        <View style={[styles.reminderIconBg, { backgroundColor: colors.primaryLight }]}>
          <Pill size={24} color={colors.primary} />
        </View>
        <View style={styles.reminderInfo}>
          <Text style={[styles.reminderTitle, { color: colors.text }]}>{medicationName}</Text>
          <Text style={[styles.reminderDosage, { color: colors.textSecondary }]}>{dosage}</Text>
        </View>
        <Text style={[styles.reminderTime, { color: colors.primary }]}>{scheduledTime}</Text>
      </View>
      <View style={styles.reminderActions}>
        <TouchableOpacity
          style={[styles.takeButton, { backgroundColor: colors.success }]}
          onPress={onTake}
        >
          <Check size={18} color="#FFFFFF" />
          <Text style={styles.takeButtonText}>Mark as Taken</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.skipButton, { borderColor: colors.border }]}
          onPress={onSkip}
        >
          <Text style={[styles.skipButtonText, { color: colors.textMuted }]}>Skip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.md,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  details: {
    gap: 2,
  },
  dosage: {
    fontSize: FontSizes.sm,
  },
  frequencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  frequency: {
    fontSize: FontSizes.xs,
  },
  statusBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderContainer: {
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  reminderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  reminderIconBg: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderInfo: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
  },
  reminderDosage: {
    fontSize: FontSizes.sm,
  },
  reminderTime: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
  },
  reminderActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  takeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  takeButtonText: {
    color: '#FFFFFF',
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  skipButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipButtonText: {
    fontSize: FontSizes.md,
    fontWeight: '500',
  },
});
