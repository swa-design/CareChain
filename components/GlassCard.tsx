import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';

interface GlassCardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'gradient';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onPress?: () => void;
  style?: any;
}

export function GlassCard({ children, variant = 'default', padding = 'md', onPress, style }: GlassCardProps) {
  const { colors } = useApp();

  const paddingSize = {
    none: 0,
    sm: Spacing.sm,
    md: Spacing.md,
    lg: Spacing.lg,
  }[padding];

  const content = (
    <View
      style={[
        styles.card,
        {
          padding: paddingSize,
          backgroundColor: variant === 'gradient' ? undefined : colors.cardGlass,
          borderColor: colors.border,
        },
        style,
      ]}
    >
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        {variant === 'gradient' ? (
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.card, { padding: paddingSize }, style]}
          >
            {children}
          </LinearGradient>
        ) : (
          content
        )}
      </TouchableOpacity>
    );
  }

  if (variant === 'gradient') {
    return (
      <LinearGradient
        colors={[colors.surface, colors.surfaceSecondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, { padding: paddingSize }, style]}
      >
        {children}
      </LinearGradient>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
});
