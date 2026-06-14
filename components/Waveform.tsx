import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, ViewStyle } from 'react-native';
import { useApp } from '@/context/AppContext';
import { Spacing } from '@/constants/theme';

interface WaveformProps {
  isActive: boolean;
  barCount?: number;
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export function Waveform({ isActive, barCount = 5, size = 'md', style }: WaveformProps) {
  const { colors } = useApp();
  const animations = useRef<Animated.Value[]>(
    Array.from({ length: barCount }, () => new Animated.Value(0.3))
  ).current;

  useEffect(() => {
    if (isActive) {
      const animationsList = animations.map((anim) =>
        Animated.loop(
          Animated.sequence([
            Animated.timing(anim, {
              toValue: 1,
              duration: 300 + Math.random() * 200,
              useNativeDriver: true,
            }),
            Animated.timing(anim, {
              toValue: 0.3,
              duration: 300 + Math.random() * 200,
              useNativeDriver: true,
            }),
          ])
        )
      );
      animationsList.forEach((anim) => anim.start());

      return () => animationsList.forEach((anim) => anim.stop());
    } else {
      animations.forEach((anim) => {
        Animated.timing(anim, {
          toValue: 0.3,
          duration: 200,
          useNativeDriver: true,
        }).start();
      });
    }
  }, [isActive, animations]);

  const sizeConfig = {
    sm: { width: 3, maxHeight: 20 },
    md: { width: 4, maxHeight: 40 },
    lg: { width: 6, maxHeight: 60 },
  };

  const config = sizeConfig[size];

  return (
    <View style={[styles.container, style]}>
      {animations.map((anim, index) => (
        <Animated.View
          key={index}
          style={[
            styles.bar,
            {
              width: config.width,
              backgroundColor: colors.primary,
              transform: [
                {
                  scaleY: anim,
                },
              ],
              height: config.maxHeight,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    height: 60,
  },
  bar: {
    borderRadius: 100,
  },
});
