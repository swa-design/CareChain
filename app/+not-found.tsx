import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';
import { Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { GlowOrb } from '@/components';

export default function NotFoundScreen() {
  const { colors } = useApp();
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView style={styles.content}>

        {/* AI presence indicator */}
        <GlowOrb size={120} pulse color="primary" />

        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: colors.text }]}>
            CareChain Assistant
          </Text>

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            I couldn’t find this screen, but your health journey is still safe.
            Let’s take you back to your dashboard.
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={() => router.replace('/')}
        >
          <Home size={20} color="#FFFFFF" />
          <Text style={styles.buttonText}>Return to Home</Text>
        </TouchableOpacity>

        {/* soft reassurance text */}
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          Your health data is always secure and uninterrupted.
        </Text>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
    marginTop: Spacing.lg,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FontSizes.md,
    marginTop: Spacing.sm,
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  footerText: {
    fontSize: FontSizes.sm,
    marginTop: Spacing.lg,
    textAlign: 'center',
    opacity: 0.7,
  },
});