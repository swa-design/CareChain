export const Colors = {
  light: {
    primary: '#0891B2',
    primaryLight: '#22D3EE',
    primaryDark: '#0E7490',
    secondary: '#10B981',
    secondaryLight: '#34D399',
    accent: '#F59E0B',
    accentLight: '#FBBF24',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceSecondary: '#F1F5F9',
    text: '#1E293B',
    textSecondary: '#64748B',
    textMuted: '#94A3B8',
    border: '#E2E8F0',
    error: '#EF4444',
    errorLight: '#FEE2E2',
    warning: '#F59E0B',
    warningLight: '#FEF3C7',
    success: '#10B981',
    successLight: '#D1FAE5',
    info: '#3B82F6',
    infoLight: '#DBEAFE',
    cardGlass: 'rgba(255, 255, 255, 0.8)',
    overlay: 'rgba(0, 0, 0, 0.5)',
    aiGlow: '#22D3EE',
    pulseGlow: '#10B981',
  },
  dark: {
    primary: '#22D3EE',
    primaryLight: '#67E8F9',
    primaryDark: '#0891B2',
    secondary: '#34D399',
    secondaryLight: '#6EE7B7',
    accent: '#FBBF24',
    accentLight: '#FCD34D',
    background: '#0F172A',
    surface: '#1E293B',
    surfaceSecondary: '#334155',
    text: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#94A3B8',
    border: '#475569',
    error: '#F87171',
    errorLight: 'rgba(248, 113, 113, 0.2)',
    warning: '#FBBF24',
    warningLight: 'rgba(251, 191, 36, 0.2)',
    success: '#34D399',
    successLight: 'rgba(52, 211, 153, 0.2)',
    info: '#60A5FA',
    infoLight: 'rgba(96, 165, 250, 0.2)',
    cardGlass: 'rgba(30, 41, 59, 0.8)',
    overlay: 'rgba(0, 0, 0, 0.7)',
    aiGlow: '#22D3EE',
    pulseGlow: '#34D399',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
];

export const SYMPTOM_TYPES = [
  { id: 'pain', label: 'Pain', icon: 'activity' },
  { id: 'swelling', label: 'Swelling', icon: 'circle' },
  { id: 'rash', label: 'Rash', icon: 'alert-circle' },
  { id: 'burning', label: 'Burning', icon: 'flame' },
  { id: 'fever', label: 'Fever', icon: 'thermometer' },
  { id: 'weakness', label: 'Weakness', icon: 'trending-down' },
  { id: 'numbness', label: 'Numbness', icon: 'zap-off' },
  { id: 'bleeding', label: 'Bleeding', icon: 'droplet' },
  { id: 'injury', label: 'Injury', icon: 'alert-triangle' },
  { id: 'dizziness', label: 'Dizziness', icon: 'rotate-ccw' },
  { id: 'nausea', label: 'Nausea', icon: 'frown' },
  { id: 'headache', label: 'Headache', icon: 'head' },
] as const;

export const BODY_PARTS = {
  front: { label: 'Head', region: 'head' },
  neck: { label: 'Neck', region: 'neck' },
  chest: { label: 'Chest', region: 'torso' },
  stomach: { label: 'Stomach', region: 'torso' },
  leftArm: { label: 'Left Arm', region: 'arm' },
  rightArm: { label: 'Right Arm', region: 'arm' },
  leftLeg: { label: 'Left Leg', region: 'leg' },
  rightLeg: { label: 'Right Leg', region: 'leg' },
  back: { label: 'Back', region: 'back' },
  leftHand: { label: 'Left Hand', region: 'hand' },
  rightHand: { label: 'Right Hand', region: 'hand' },
  leftFoot: { label: 'Left Foot', region: 'foot' },
  rightFoot: { label: 'Right Foot', region: 'foot' },
};

export const RISK_LEVELS = {
  low: { label: 'Low Risk', color: '#10B981', bgColor: '#D1FAE5' },
  moderate: { label: 'Moderate Risk', color: '#F59E0B', bgColor: '#FEF3C7' },
  high: { label: 'High Risk', color: '#EF4444', bgColor: '#FEE2E2' },
  critical: { label: 'Immediate Attention', color: '#DC2626', bgColor: '#FECACA' },
} as const;

export type RiskLevel = keyof typeof RISK_LEVELS;
