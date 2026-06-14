import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Pressable, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Mic } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius } from '@/constants/theme';

interface VoiceButtonProps {
  size?: number;
  onPress: () => void;
  isActive?: boolean;
  label?: string;
}

export function VoiceButton({ size = 80, onPress, isActive = false, label }: VoiceButtonProps) {
  const { colors } = useApp();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const ringAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isActive) {
      // Pulsing animation when active
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.15,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Expanding ring animation
      Animated.loop(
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
      ).start();
    } else {
      pulseAnim.setValue(1);
      ringAnim.setValue(1);
    }
  }, [isActive, pulseAnim, ringAnim]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      {isActive && (
        <Animated.View style={[styles.ring, { width: size, height: size, borderRadius: size / 2, transform: [{ scale: ringAnim }] }]} />
      )}
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
      >
        <Animated.View style={[{ transform: [{ scale: scaleAnim }, { scale: isActive ? pulseAnim : 1 }] }]}>
          <View style={[styles.buttonOuter, { width: size + 20, height: size + 20, borderRadius: (size + 20) / 2 }]}>
            <LinearGradient
              colors={isActive ? [colors.primaryLight, colors.primary, colors.primaryDark] : [colors.primary, colors.primaryDark]}
              style={[styles.buttonInner, { width: size, height: size, borderRadius: size / 2 }]}
              start={{ x: 0.3, y: 0.3 }}
              end={{ x: 1, y: 1 }}
            >
              <Mic
                size={size * 0.4}
                color="#FFFFFF"
                strokeWidth={2.5}
              />
            </LinearGradient>
          </View>
        </Animated.View>
      </Pressable>
      {label && (
        <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderColor: 'rgba(34, 211, 238, 0.5)',
    borderWidth: 3,
  },
  buttonOuter: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(34, 211, 238, 0.1)',
  },
  buttonInner: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0891B2',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: Spacing.md,
  },
});
