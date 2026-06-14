import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Phone, MapPin, AlertTriangle, Hospital } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';

interface EmergencyButtonProps {
  onPress: () => void;
  size?: number;
}

export function EmergencyButton({ onPress, size = 64 }: EmergencyButtonProps) {
  const { colors } = useApp();
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const ringAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );

    const ringAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(ringAnim, {
          toValue: 1.5,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(ringAnim, {
          toValue: 1,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );

    pulseAnimation.start();
    ringAnimation.start();

    return () => {
      pulseAnimation.stop();
      ringAnimation.stop();
    };
  }, [pulseAnim, ringAnim]);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <View style={styles.sosContainer}>
        <Animated.View
          style={[
            styles.sosRing,
            {
              width: size * 1.3,
              height: size * 1.3,
              borderRadius: (size * 1.3) / 2,
              transform: [{ scale: ringAnim }],
            },
          ]}
        />
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <LinearGradient
            colors={['#EF4444', '#DC2626', '#B91C1C']}
            style={[styles.sosButton, { width: size, height: size, borderRadius: size / 2 }]}
          >
            <AlertTriangle size={size * 0.4} color="#FFFFFF" strokeWidth={2.5} />
          </LinearGradient>
        </Animated.View>
        <Text style={styles.sosText}>SOS</Text>
      </View>
    </TouchableOpacity>
  );
}

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  gradient: readonly [string, string, ...string[]];
}

export function QuickAction({ icon, label, onPress, gradient }: QuickActionProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <LinearGradient
        colors={gradient}
        style={styles.quickAction}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {icon}
        <Text style={styles.quickActionLabel}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  sosContainer: {
    alignItems: 'center',
  },
  sosRing: {
    position: 'absolute',
    backgroundColor: 'rgba(239, 68, 68, 0.3)',
  },
  sosButton: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  sosText: {
    color: '#EF4444',
    fontSize: FontSizes.sm,
    fontWeight: '700',
    marginTop: Spacing.xs,
  },
  quickAction: {
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    minWidth: 100,
    gap: Spacing.sm,
  },
  quickActionLabel: {
    color: '#FFFFFF',
    fontSize: FontSizes.sm,
    fontWeight: '600',
    textAlign: 'center',
  },
});
