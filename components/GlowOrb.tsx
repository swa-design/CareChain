import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '@/context/AppContext';

interface GlowOrbProps {
  size?: number;
  pulse?: boolean;
  color?: 'primary' | 'secondary' | 'accent';
}

export function GlowOrb({ size = 80, pulse = true, color = 'primary' }: GlowOrbProps) {
  const { colors } = useApp();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    if (pulse) {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.1,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
      return () => animation.stop();
    }
  }, [pulse, scaleAnim]);

  const gradientColors = {
    primary: [colors.primaryLight, colors.primary, colors.primaryDark] as const,
    secondary: [colors.secondaryLight, colors.secondary, colors.secondary] as const,
    accent: [colors.accentLight, colors.accent, colors.accent] as const,
  }[color];

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: pulse ? scaleAnim : 1 }] }]}>
      <View style={[styles.glowOuter, { width: size * 1.5, height: size * 1.5 }]}>
        <View style={[styles.glowInner, { width: size * 1.5, height: size * 1.5, backgroundColor: gradientColors[0], opacity: 0.3 }]} />
      </View>
      <LinearGradient
        colors={gradientColors}
        style={[styles.orb, { width: size, height: size, borderRadius: size / 2 }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={[styles.innerHighlight, { width: size * 0.4, height: size * 0.4, borderRadius: size * 0.2 }]} />
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowOuter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowInner: {
    borderRadius: 100,
  },
  orb: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    padding: 8,
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  innerHighlight: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
});
