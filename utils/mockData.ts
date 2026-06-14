import { StyleSheet } from 'react-native';
import { Colors, Spacing, BorderRadius, FontSizes } from '@/constants/theme';

export const createStyles = (colors: typeof Colors.light) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Cards
  card: {
    backgroundColor: colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...createShadow(colors, 0.08),
  },
  cardGlass: {
    backgroundColor: colors.cardGlass,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardElevated: {
    backgroundColor: colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...createShadow(colors, 0.12),
  },

  // Typography
  title: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
    color: colors.text,
  },
  heading: {
    fontSize: FontSizes.xl,
    fontWeight: '600',
    color: colors.text,
  },
  subtitle: {
    fontSize: FontSizes.lg,
    fontWeight: '500',
    color: colors.text,
  },
  body: {
    fontSize: FontSizes.md,
    color: colors.text,
    lineHeight: FontSizes.md * 1.5,
  },
  caption: {
    fontSize: FontSizes.sm,
    color: colors.textSecondary,
  },
  label: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: colors.textSecondary,
    marginBottom: Spacing.xs,
  },

  // Buttons
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    minHeight: 52,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonSecondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  buttonGhost: {
    backgroundColor: 'transparent',
  },
  buttonLarge: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    minHeight: 60,
    borderRadius: BorderRadius.lg,
  },
  buttonText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  buttonTextSecondary: {
    color: colors.primary,
  },

  // Inputs
  input: {
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    fontSize: FontSizes.md,
    color: colors.text,
    minHeight: 52,
  },
  inputFocused: {
    borderColor: colors.primary,
  },

  // Container layouts
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  column: {
    flexDirection: 'column',
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Spacing
  paddingMd: {
    padding: Spacing.md,
  },
  paddingLg: {
    padding: Spacing.lg,
  },
  paddingXl: {
    padding: Spacing.xl,
  },
  marginMd: {
    margin: Spacing.md,
  },

  // Border
  roundedFull: {
    borderRadius: BorderRadius.full,
  },
  roundedLg: {
    borderRadius: BorderRadius.lg,
  },

  // Badge
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },

  // Shadow helpers
  shadowSm: createShadow(colors, 0.05),
  shadowMd: createShadow(colors, 0.08),
  shadowLg: createShadow(colors, 0.12),
});

function createShadow(colors: typeof Colors.light, opacity: number) {
  return {
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: opacity,
    shadowRadius: 12,
    elevation: 4,
  };
}

// Premium shadow for cards
export function createPremiumShadow(colors: typeof Colors.light) {
  return {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  };
}

// Glow effect for AI elements
export function createGlowEffect(colors: typeof Colors.light, size: number = 30) {
  return {
    shadowColor: colors.aiGlow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: size,
    elevation: 10,
  };
}

// Pulse animation values
export const pulseConfig = {
  from: { opacity: 0.6, scale: 0.95 },
  to: { opacity: 1, scale: 1 },
};

// Animation durations
export const durations = {
  fast: 200,
  normal: 300,
  slow: 500,
};
